/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include "s3handler.h"
#include "AmqpServer.h"
#include "ApiHandler.h"
#include "Auth.h"
#include "Buckets.h"
#include "ObjectReader.h"
#include "PayloadHash.h"
#include "SingleFileStorage.h"
#include "crypt.h"
#include "data.h"
#include "main.h"
#include "utils.h"
#include <algorithm>
#include <asm-generic/errno-base.h>
#include <asm-generic/errno.h>
#include <atomic>
#include <cstdint>
#include <cstdlib>
#include <expat.h>
#include <fmt/format.h>
#include <folly/Conv.h>
#include <folly/Format.h>
#include <folly/Random.h>
#include <folly/Range.h>
#include <folly/ScopeGuard.h>
#include <folly/String.h>
#include <folly/Uri.h>
#include <folly/base64.h>
#include <folly/executors/GlobalExecutor.h>
#include <folly/hash/Checksum.h>
#include <folly/hash/Hash.h>
#include <folly/io/IOBuf.h>
#include <folly/io/IOBufQueue.h>
#include <folly/lang/Bits.h>
#include <folly/logging/LogLevel.h>
#include <folly/logging/LogStreamProcessor.h>
#include <folly/logging/xlog.h>
#include <limits.h>
#include <limits>
#include <map>
#include <memory>
#include <mutex>
#include <nlohmann/json.hpp>
#include <openssl/core_names.h>
#include <openssl/crypto.h>
#include <openssl/md5.h>
#include <openssl/params.h>
#include <openssl/sha.h>
#include <openssl/types.h>
#include <optional>
#include <proxygen/lib/http/HTTPCommonHeaders.h>
#include <proxygen/lib/http/HTTPMethod.h>
#include <proxygen/lib/utils/HTTPTime.h>
#include <proxygen/lib/utils/ParseURL.h>
#include <set>
#include <string>
#include <string_view>
#include <vector>

using namespace proxygen;

const char c_commit_uuid[] = "a711e93e-93b4-4a9e-8a0b-688797470002";
const char c_stop_uuid[] = "3db7da22-8ce2-4420-a8ca-f09f0b8e0e61";
const char c_stop_uuid_fast[] = "3db7da22-8ce2-4420-a8ca-f09f0b8e0e61-fast";
const char unsigned_payload[] = "UNSIGNED-PAYLOAD";
const char streaming_unsigned_payload_trailer[] = "STREAMING-UNSIGNED-PAYLOAD-TRAILER";
const char streaming_sha256_payload[] = "STREAMING-AWS4-HMAC-SHA256-PAYLOAD";

DEFINE_string(aws_region, "us-east-1", "AWS region to return for location");
DEFINE_bool(with_stop_command, false, "Allow stopping via putting to stop object");
DEFINE_bool(allow_sig_v2, true, "Allow aws sig v2");
DEFINE_string(host_override, "", "Override host for s3 requests");
DEFINE_bool(pre_sync_commit, false, "Pre-sync data and index files before commit for potential performance gain");
DEFINE_int64(commit_after_ms, 30000, "If manual commit is enabled, wait this amount of milliseconds before automatically committing. 0 means not commiting automatically at all.");
DEFINE_bool(check_conditional_headers_before_upload, true, "Check conditional HTTP headers like If-Match before upload on PUT (for testing)");
DEFINE_int32(test_delay_before_modify_ms, 0, "Sleep before queueing an object overwrite/delete (for testing)");
DEFINE_int32(test_delay_after_protected_check_ms, 0, "Sleep after deciding if an object overwrite/delete needs a protected check and before queueing it (for testing)");
DEFINE_int32(test_delay_after_first_s3_change_prepare_ms, 0, "Sleep after preparing the messages of the first S3 change (posted to AMQP queues) and before queueing the change (for testing)");
DEFINE_int32(test_delay_get_prepare_ms, 0, "Sleep before preparing a GET/HEAD object read (for testing)");
DEFINE_int64(get_in_worker_threshold, 0, "Handle GET/HEAD object requests in the HTTP worker thread: run read_prepare there and read GET bodies smaller than this many bytes via read-only mmap of the data file without switching to the CPU executor. Larger bodies are read in the CPU executor. 0 disables this (read_prepare and all reads run in the CPU executor)");
DEFINE_int32(get_buffer_size, 1 * 1024 * 1024, "Buffer size to use for reading objects for GET requests");
DEFINE_bool(disable_md5_etag, false, "Disable using MD5 ETag for objects (not S3 compatible) to reduce PUT CPU usage");

namespace
{
    const std::string s3ChangesAmqpVhost = "/";

    // Sequencer in the body of S3 change messages without versioning, replaced by a version when the change is queued
    // (see SingleFileStorage::FragAction::AddWithVersion)
    constexpr std::string_view s3ChangeSequencerPlaceholder = "0000000000000000";
    // After the sequencer (the last value) at the end of the body: closes its string, the object, s3, the record, Records
    // and the message
    constexpr std::string_view s3ChangeSequencerSuffix = "\"}}}]}";

    int64_t s3ChangeTimeNs()
    {
        return std::chrono::duration_cast<std::chrono::nanoseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    }

    // Message id of the next S3 change. Starts at the time (ns since epoch) the process started, so it stays unique
    // across restarts (with fewer than one change per ns on average)
    std::atomic<int64_t> nextS3ChangeMessageId{ s3ChangeTimeNs() };

    // Event time like S3 event notifications (ISO 8601 with milliseconds, UTC)
    std::string formatEventTime(const int64_t timeNs)
    {
        const auto ms = timeNs / 1000000;
        const time_t secs = static_cast<time_t>(ms / 1000);
        std::tm tm{};
        gmtime_r(&secs, &tm);
        return fmt::format("{:04}-{:02}-{:02}T{:02}:{:02}:{:02}.{:03}Z", tm.tm_year + 1900, tm.tm_mon + 1, tm.tm_mday, tm.tm_hour, tm.tm_min, tm.tm_sec, ms % 1000);
    }
} // namespace

bool S3ChangesAmqp::init(AmqpServer& amqpServer, const std::string_view queueNames)
{
    std::vector<std::string_view> toks;
    folly::split(',', queueNames, toks);
    for (const auto tok : toks)
    {
        const auto name = folly::trimWhitespace(tok);
        if (name.empty())
            continue;
        auto queue = amqpServer.declareServerQueue(s3ChangesAmqpVhost, std::string(name));
        if (!queue)
            return false;
        queues.push_back(std::move(queue));
    }
    if (!queues.empty())
        server = &amqpServer;
    return true;
}

namespace
{
    // Change of an object, posted as S3 event notification
    struct S3ChangeEvent
    {
        // E.g. ObjectCreated:Put or ObjectRemoved:Delete
        std::string_view eventName;
        int64_t bucketId;
        std::string_view key;
        // Object size (-1 if not applicable)
        int64_t size = -1;
        // Hex ETag without quotes (empty if not applicable)
        std::string etag;
        // Encrypted version id (empty if none)
        std::string versionId;
        // Access key the request was authenticated with
        std::string_view accessKey;
        // Client IP of the request
        std::string_view sourceIp;
        // With versioning: The version of the new object version or delete marker, or a new version (get_next_version)
        // if a version is deleted (the latest version is the highest one, and a version is deleted after it was
        // added). Without versioning not set: Taken when the change is queued (ordered like the changes are applied,
        // see SingleFileStorage::FragAction::AddWithVersion)
        std::optional<int64_t> sequencer;
    };

    // Messages of an S3 change to the AMQP queues, linked to the storage change of the object (stored in the same
    // commit and only if the change is applied)
    class S3ChangeMessages
    {
    public:
        // Prepares the messages (none if S3 changes are not posted)
        S3ChangeMessages(const S3ChangesAmqp& s3ChangesAmqp, const S3ChangeEvent& event)
        {
            if (s3ChangesAmqp.server == nullptr)
                return;

            const auto timeNs = s3ChangeTimeNs();
            const auto bucketName = buckets::getBucketName(event.bucketId);

            // Like S3 event notifications. Key URL encoded like
            // application/x-www-form-urlencoded (space as '+'), keeping '/'
            std::string key;
            for (const auto ch : event.key)
            {
                if (ch == ' ')
                    key += '+';
                else
                    key += uriEscapeUpper<std::string>(std::string_view(&ch, 1), folly::UriEscapeMode::PATH);
            }
            // Ordered (insertion order) JSON, so the sequencer is at the end of the body (see s3ChangeSequencerSuffix)
            nlohmann::ordered_json object = { { "key", std::move(key) } };
            if (event.size >= 0)
                object["size"] = event.size;
            if (!event.etag.empty())
                object["eTag"] = event.etag;
            if (!event.versionId.empty())
                object["versionId"] = event.versionId;
            // Last value in the body
            object["sequencer"] = event.sequencer ? fmt::format("{:016X}", *event.sequencer) : std::string(s3ChangeSequencerPlaceholder);

            const AmqpServer::ServerMessageProps props = {
                .contentType = "application/json",
                // Unique per event (same for the queues)
                .messageId = fmt::format("{:016X}", nextS3ChangeMessageId.fetch_add(1, std::memory_order_relaxed)),
                .timestamp = static_cast<uint64_t>(timeNs / 1000000000),
                // For filtering without parsing the body (e.g. via a headers exchange)
                .headers = { { "eventName", std::string(event.eventName) } },
            };

            // configurationId: Name of the queue
            const auto makeBody = [&](const std::string& configurationId)
            {
                const nlohmann::ordered_json record = {
                    { "eventVersion", "2.1" },
                    { "eventSource", "aws:s3" },
                    { "awsRegion", FLAGS_aws_region },
                    { "eventTime", formatEventTime(timeNs) },
                    { "eventName", event.eventName },
                    { "userIdentity", { { "principalId", event.accessKey } } },
                    { "requestParameters", { { "sourceIPAddress", event.sourceIp } } },
                    // No request ids
                    { "responseElements", { { "x-amz-request-id", "" }, { "x-amz-id-2", "" } } },
                    { "s3", { { "s3SchemaVersion", "1.0" }, { "configurationId", configurationId }, { "bucket", { { "name", bucketName }, { "ownerIdentity", { { "principalId", "" } } }, { "arn", fmt::format("arn:aws:s3:::{}", bucketName) } } }, { "object", object } } }
                };
                const nlohmann::ordered_json msg = { { "Records", nlohmann::ordered_json::array({ record }) } };
                return msg.dump(-1, ' ', false, nlohmann::ordered_json::error_handler_t::replace);
            };

            server = s3ChangesAmqp.server;
            // Chains the frag infos of the messages (in the order of the queues)
            auto* tail = &frags;
            for (const auto& queue : s3ChangesAmqp.queues)
            {
                const auto body = makeBody(queue->name);
                std::optional<size_t> sequencerPos;
                if (!event.sequencer)
                {
                    assert(body.ends_with(fmt::format("\"sequencer\":\"{}{}", s3ChangeSequencerPlaceholder, s3ChangeSequencerSuffix)));
                    sequencerPos = body.size() - s3ChangeSequencerSuffix.size() - s3ChangeSequencerPlaceholder.size();
                }
                auto frag = server->prepareLinkedPublish(queue, props, body, sequencerPos);
                if (!frag)
                {
                    XLOGF(WARN, "Error posting S3 change {} of object {} to AMQP queue {}", event.eventName, event.key, queue->name);
                    continue;
                }
                messages.emplace_back(queue, frag->fn);
                *tail = std::move(frag);
                tail = &(*tail)->linked;
            }

            if (FLAGS_test_delay_after_first_s3_change_prepare_ms > 0)
            {
                static std::atomic<bool> firstChange{ true };
                if (firstChange.exchange(false))
                    std::this_thread::sleep_for(std::chrono::milliseconds(FLAGS_test_delay_after_first_s3_change_prepare_ms));
            }
        }

        // Frag infos adding the messages, to link with the storage change. Call once
        std::unique_ptr<SingleFileStorage::SFragInfo> link()
        {
            return std::move(frags);
        }

        // The storage change was applied and committed: Delivers the messages
        void applied()
        {
            for (const auto& [queue, fn] : messages)
                server->linkedPublishApplied(queue, fn);
        }

    private:
        AmqpServer* server = nullptr;
        std::unique_ptr<SingleFileStorage::SFragInfo> frags;
        // Queue and storage key of the messages
        std::vector<std::pair<std::shared_ptr<AmqpServer::Queue>, std::string>> messages;
    };
} // namespace

namespace
{
    // Fetched once, as HMAC() fetches the algorithms on each call. Must not be used during static initialization
    EVP_MAC* const hmacMac = EVP_MAC_fetch(nullptr, "HMAC", nullptr);

    struct EvpMacCtxFree
    {
        void operator()(EVP_MAC_CTX* ctx) const
        {
            EVP_MAC_CTX_free(ctx);
        }
    };
    using EvpMacCtxPtr = std::unique_ptr<EVP_MAC_CTX, EvpMacCtxFree>;

    // HMAC context with the digest set (so it is not fetched on each use)
    EvpMacCtxPtr newHmacCtx(const char* digest)
    {
        EvpMacCtxPtr ctx(EVP_MAC_CTX_new(hmacMac));
        OSSL_PARAM params[] = { OSSL_PARAM_construct_utf8_string(OSSL_MAC_PARAM_DIGEST, const_cast<char*>(digest), 0),
                                OSSL_PARAM_construct_end() };
        if (ctx == nullptr || EVP_MAC_CTX_set_params(ctx.get(), params) != 1)
        {
            XLOGF(FATAL, "Creating HMAC context for {} failed", digest);
        }
        return ctx;
    }

    std::string hmacBinary(EVP_MAC_CTX* ctx, const size_t macSize, const std::string& key, const std::string& payload)
    {
        std::string ret;
        ret.resize(macSize);
        size_t len = 0;
        if (EVP_MAC_init(ctx, reinterpret_cast<const unsigned char*>(key.data()), key.size(), nullptr) != 1 ||
            EVP_MAC_update(ctx, reinterpret_cast<const unsigned char*>(payload.data()), payload.size()) != 1 ||
            EVP_MAC_final(ctx, reinterpret_cast<unsigned char*>(&ret[0]), &len, ret.size()) != 1 ||
            len != macSize)
        {
            XLOG(FATAL) << "Calculating HMAC failed";
        }
        return ret;
    }
} // namespace

std::string hashSha256Hex(const std::string_view payload)
{
    unsigned char md[SHA256_DIGEST_LENGTH];
    unsigned int len = SHA256_DIGEST_LENGTH;
    if (EVP_Digest(payload.data(), payload.size(), md, &len, evpSha256, nullptr) != 1)
    {
        XLOG(FATAL) << "Calculating SHA256 failed";
    }
    return folly::hexlify<std::string>(
        folly::ByteRange(md, SHA256_DIGEST_LENGTH));
}

// SHA256 of the empty string
const std::string emptyPayloadHash = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

std::string hmacSha256Binary(const std::string& key,
                             const std::string& payload)
{
    thread_local const auto ctx = newHmacCtx("SHA256");
    return hmacBinary(ctx.get(), SHA256_DIGEST_LENGTH, key, payload);
}

// AWS SigV4 signing key of secret key, date (YYYYMMDD), region and service. Cached per thread,
// as deriving it needs four HMACs
std::string getSigV4SigningKey(const std::string& secretKey, const std::string_view date,
                               const std::string_view region, const std::string_view service)
{
    struct CacheEntry
    {
        std::string secretKey;
        std::string date;
        std::string region;
        std::string service;
        std::string signingKey;
    };
    constexpr size_t cacheSize = 4;
    thread_local std::array<CacheEntry, cacheSize> cache;
    thread_local size_t cacheNext = 0;

    for (const auto& entry : cache)
    {
        if (!entry.signingKey.empty() && entry.date == date && entry.region == region &&
            entry.service == service && entry.secretKey.size() == secretKey.size() &&
            CRYPTO_memcmp(entry.secretKey.data(), secretKey.data(), secretKey.size()) == 0)
            return entry.signingKey;
    }

    const auto dateKey = hmacSha256Binary("AWS4" + secretKey, std::string(date));
    const auto dateRegionKey = hmacSha256Binary(dateKey, std::string(region));
    const auto dateRegionServiceKey = hmacSha256Binary(dateRegionKey, std::string(service));
    auto signingKey = hmacSha256Binary(dateRegionServiceKey, "aws4_request");

    auto& entry = cache[cacheNext];
    cacheNext = (cacheNext + 1) % cacheSize;
    entry.secretKey = secretKey;
    entry.date = date;
    entry.region = region;
    entry.service = service;
    entry.signingKey = signingKey;
    return signingKey;
}

const size_t SHA1_DIGEST_LENGTH = 20;
constexpr size_t uploadIdNonceSize = 8;

std::string hmacSha1Binary(const std::string& key,
                           const std::string& payload)
{
    thread_local const auto ctx = newHmacCtx("SHA1");
    return hmacBinary(ctx.get(), SHA1_DIGEST_LENGTH, key, payload);
}

// Parses YYYYMMDDTHHMMSSZ (like std::get_time with "%Y%m%dT%H%M%SZ", but faster). Returns false if it has another format
bool parseIsoBasicDateTime(const std::string_view str, std::tm& t)
{
    if (str.size() != 16 || str[8] != 'T' || str[15] != 'Z')
        return false;

    int vals[6];
    const size_t offsets[6] = { 0, 4, 6, 9, 11, 13 };
    const size_t lens[6] = { 4, 2, 2, 2, 2, 2 };
    for (size_t i = 0; i < 6; ++i)
    {
        int val = 0;
        for (size_t j = offsets[i]; j < offsets[i] + lens[i]; ++j)
        {
            const auto ch = str[j];
            if (ch < '0' || ch > '9')
                return false;
            val = val * 10 + (ch - '0');
        }
        vals[i] = val;
    }

    if (vals[1] < 1 || vals[1] > 12 || vals[2] < 1 || vals[2] > 31 ||
        vals[3] > 23 || vals[4] > 59 || vals[5] > 60)
        return false;

    t = {};
    t.tm_year = vals[0] - 1900;
    t.tm_mon = vals[1] - 1;
    t.tm_mday = vals[2];
    t.tm_hour = vals[3];
    t.tm_min = vals[4];
    t.tm_sec = vals[5];
    return true;
}

std::string getDate(const std::tm& final_tm)
{
    std::array<char, 10> buffer;
    std::strftime(buffer.data(), buffer.size(), "%Y%m%d", &final_tm);
    return buffer.data();
}

std::string uploadIdToStr(int64_t uploadId)
{
    std::string key;
    if (uploadId < UCHAR_MAX)
    {
        key.resize(sizeof(unsigned char) + 1);
        unsigned char bnum = folly::Endian::big(static_cast<unsigned char>(uploadId));
        memcpy(&key[1], &bnum, sizeof(bnum));
    }
    else if (uploadId < USHRT_MAX)
    {
        key.resize(sizeof(unsigned short) + 1);
        unsigned short bnum = folly::Endian::big(static_cast<unsigned short>(uploadId));
        memcpy(&key[1], &bnum, sizeof(bnum));
    }
    else if (uploadId < UINT_MAX)
    {
        key.resize(sizeof(unsigned int) + 1);
        unsigned int bnum = folly::Endian::big(static_cast<unsigned int>(uploadId));
        memcpy(&key[1], &bnum, sizeof(bnum));
    }
    else
    {
        key.resize(sizeof(int64_t) + 1);
        uploadId = folly::Endian::big(uploadId);
        memcpy(&key[1], &uploadId, sizeof(uploadId));
    }
    return key;
}

int64_t uploadIdFromStr(const std::string& key)
{
    // Accidentally started this with a zero byte. Changing this
    // would need a migration
    if (key.size() == sizeof(unsigned char) + 1)
    {
        unsigned char bnum;
        memcpy(&bnum, &key[1], sizeof(bnum));
        return folly::Endian::big(bnum);
    }
    else if (key.size() == sizeof(unsigned short) + 1)
    {
        unsigned short bnum;
        memcpy(&bnum, &key[1], sizeof(bnum));
        return folly::Endian::big(bnum);
    }
    else if (key.size() == sizeof(unsigned int) + 1)
    {
        unsigned int bnum;
        memcpy(&bnum, &key[1], sizeof(bnum));
        return folly::Endian::big(bnum);
    }
    else if (key.size() == sizeof(int64_t) + 1)
    {
        int64_t bnum;
        memcpy(&bnum, &key[1], sizeof(bnum));
        return folly::Endian::big(bnum);
    }
    assert(false);
    return -1;
}

// Key of a multi-part upload part (in the parts bucket). Parsed by uploadIdFromStrDot
std::string partKeyStr(const int64_t uploadId, const int64_t partNumber)
{
    return uploadIdToStr(uploadId) + "." + uploadIdToStr(partNumber);
}

std::pair<int64_t, int64_t> uploadIdFromStrDot(const std::string& key)
{
    // The upload id may contain '.' itself, so find the separator from the end: The part number
    // (1..10000) takes one or two bytes after its leading 0 byte
    if (key.size() < 5)
    {
        assert(false);
        return { -1, -1 };
    }

    const size_t partsSize = key[key.size() - 3] == '.' ? 1 : 2;

    if (key[key.size() - partsSize - 1] != 0 ||
        key[key.size() - partsSize - 2] != '.')
    {
        assert(false);
        return { -1, -1 };
    }

    const auto uploadId1 = key.substr(0, key.size() - partsSize - 2);
    const auto uploadId2 = key.substr(key.size() - partsSize - 1);

    return { uploadIdFromStr(uploadId1), uploadIdFromStr(uploadId2) };
}

std::string encodeUriAws(const std::string_view str)
{
    static char hexValues[] = "0123456789ABCDEF";

    std::string ret;
    ret.reserve(str.size());
    for (const auto& ch : str)
    {
        if ((ch >= 'A' && ch <= 'Z') ||
            (ch >= 'a' && ch <= 'z') ||
            (ch >= '0' && ch <= '9') ||
            ch == '-' || ch == '.' || ch == '_' || ch == '~')
        {
            ret += ch;
        }
        else
        {
            ret += '%';
            ret += hexValues[(ch >> 4) & 0xf];
            ret += hexValues[ch & 0xf];
        }
    }
    return ret;
}

std::string getCanonicalizedAmzHeaders(const HTTPHeaders& headers)
{
    std::map<std::string, std::string> amzHeaders;
    headers.forEach([&](const std::string& header, const std::string& val)
                    {
        const auto& headerLower = asciiToLower(header);
        if (headerLower.find("x-amz-") == 0)
        {
            amzHeaders[headerLower] = val;
        } });

    std::string canonicalizedAmzHeaders;

    for (const auto& header : amzHeaders)
    {
        canonicalizedAmzHeaders += header.first + ":" + header.second + "\n";
    }

    return canonicalizedAmzHeaders;
}

std::string getCanonicalizedResource(const HTTPMessage& headers)
{
    std::string canonicalizedResource;
    canonicalizedResource += headers.getPathAsStringPiece();
    const auto& queryParams = headers.getQueryParams();

    const static std::vector<std::string> resources = { "acl", "lifecycle", "location", "logging", "notification", "partNumber", "policy",
                                                        "requestPayment", "uploadId", "uploads", "versionId", "versioning", "versions", "website" };

    bool hasResource = false;
    for (const auto& resource : resources)
    {
        auto it = queryParams.find(resource);
        if (it != queryParams.end())
        {
            if (!hasResource)
            {
                canonicalizedResource += "?";
                hasResource = true;
            }
            else
            {
                canonicalizedResource += "&";
            }
            canonicalizedResource += resource;
            if (!it->second.empty())
                canonicalizedResource += "=" + it->second;
        }
    }

    // Include  response-content-type, response-content-language, response-expires, response-cache-control, response-content-disposition, and response-content-encoding.
    const static std::vector<std::string> responseParams = { "response-content-type", "response-content-language", "response-expires", "response-cache-control", "response-content-disposition", "response-content-encoding" };
    for (const auto& responseParam : responseParams)
    {
        auto it = queryParams.find(responseParam);
        if (it != queryParams.end())
        {
            if (!hasResource)
            {
                canonicalizedResource += "?";
                hasResource = true;
            }
            else
            {
                canonicalizedResource += "&";
            }
            canonicalizedResource += responseParam + "=" + it->second;
        }
    }

    // Include delete param
    auto it = queryParams.find("delete");
    if (it != queryParams.end())
    {
        if (!hasResource)
        {
            canonicalizedResource += "?";
            hasResource = true;
        }
        else
        {
            canonicalizedResource += "&";
        }
        canonicalizedResource += "delete=" + it->second;
    }
    return canonicalizedResource;
}

std::optional<std::string> checkSigQueryStringV2(S3Handler* s3handler, HTTPMessage& headers, const std::string_view ressource,
                                                 const Action action)
{
#ifndef NDEBUG
    bool sigCheckOk = false;
    SCOPE_EXIT
    {
        if (s3handler)
        {
            if (sigCheckOk)
                s3handler->sigCheckOk();
            else
                s3handler->sigCheckFailed();
        }
    };
#endif
    const auto httpVerb = headers.getMethodString();

    const auto& queryParams = headers.getQueryParams();
    const auto itAccessKey = queryParams.find("AWSAccessKeyId");
    if (itAccessKey == queryParams.end())
        return std::nullopt;

    const auto& accessKey = itAccessKey->second;

    const auto& secretKey = getSecretKey(accessKey);

    if (secretKey.empty())
        return std::nullopt;

    if (!ressource.empty() && !isAuthorized(ressource, action, accessKey))
        return std::nullopt;

    const auto itExpires = queryParams.find("Expires");
    if (itExpires == queryParams.end())
        return std::nullopt;

    const auto expires = std::stoll(itExpires->second);

    if (expires < std::time(nullptr))
        return std::nullopt;

    const auto itSignature = queryParams.find("Signature");
    if (itSignature == queryParams.end())
        return std::nullopt;

    const auto signature = itSignature->second;

    const auto canonicalizedAmzHeaders = getCanonicalizedAmzHeaders(headers.getHeaders());

    const auto canonicalizedResource = getCanonicalizedResource(headers);

    const auto stringToSign = folly::sformat(
        "{}\n{}\n{}\n{}\n{}{}", httpVerb, headers.getHeaders().getSingleOrEmpty("Content-MD5"),
        headers.getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_CONTENT_TYPE), expires, canonicalizedAmzHeaders,
        canonicalizedResource);

    const auto urlSig = folly::base64Encode(hmacSha1Binary(secretKey, stringToSign));

    try
    {
        const auto requestSig = folly::uriUnescape<std::string>(signature);
        if (urlSig.size() != requestSig.size() ||
            CRYPTO_memcmp(urlSig.data(), requestSig.data(), urlSig.size()) != 0)
            return std::nullopt;
    }
    catch (std::invalid_argument&)
    {
        return std::nullopt;
    }

#ifndef NDEBUG
    sigCheckOk = true;
#endif

    return itAccessKey->second;
}

// Request has a presigned URL signature (SigV4 or SigV2) in its query parameters
bool hasQueryStringSignature(const HTTPMessage& headers)
{
    return headers.hasQueryParam("X-Amz-Signature") || headers.hasQueryParam("X-Amz-Credential") ||
           headers.hasQueryParam("Signature") || headers.hasQueryParam("AWSAccessKeyId");
}

std::optional<std::string> checkSigImpl(
    S3Handler* s3handler,
    HTTPMessage& headers,
    const std::string_view payload,
    const std::string_view ressource,
    const Action action,
    const bool allowPresigned,
    std::string* sha256Output,
    std::string* stringToSignHeaderOutput,
    std::string* signingKeyOutput)
{
#ifndef NDEBUG
    bool sigCheckOk = false;
    bool sigCheckSet = true;
    SCOPE_EXIT
    {
        if (s3handler && sigCheckSet)
        {
            if (sigCheckOk)
                s3handler->sigCheckOk();
            else
                s3handler->sigCheckFailed();
        }
    };
#endif

    const char alg_name[] = "AWS4-HMAC-SHA256";
    constexpr std::string_view alg = "AWS4-HMAC-SHA256 ";

    const auto& authorization = headers.getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_AUTHORIZATION);

    // Like S3, signed requests are always checked, even if they are allowed via public access
    if (authorization.empty() && !hasQueryStringSignature(headers))
    {
        if (isAuthorized(ressource, action, ""))
        {
            // public access, no signature check needed
#ifndef NDEBUG
            sigCheckOk = true;
#endif
            return "";
        }
    }

    std::map<std::string, std::string> unescapedParams;
    for (auto& param : headers.getQueryParams())
    {
        try
        {
            unescapedParams[param.first] = folly::uriUnescape<std::string>(param.second, folly::UriEscapeMode::QUERY);
        }
        catch (const std::invalid_argument& ex)
        {
            XLOGF(WARN, "Invalid escaped query param: {}", folly::exceptionStr(ex));
        }
    }

    folly::StringPiece requestSignature;
    std::vector<folly::StringPiece> credentialScopeToks;
    std::vector<folly::StringPiece> signedHeadersVec;
    folly::StringPiece signedHeaders;
    std::string requestDateTime;
    long long expires = 0;

    const bool presignedRequest = authorization.empty() && allowPresigned;
    if (presignedRequest)
    {
        const auto itAlg = unescapedParams.find("X-Amz-Algorithm");
        if (itAlg == unescapedParams.end() || itAlg->second != alg_name)
        {
            if (!FLAGS_allow_sig_v2)
                return std::nullopt;

#ifndef NDEBUG
            sigCheckSet = false;
#endif

            return checkSigQueryStringV2(s3handler, headers, ressource, action);
        }

        const auto itCredential = unescapedParams.find("X-Amz-Credential");
        if (itCredential == unescapedParams.end())
            return std::nullopt;

        folly::split('/', itCredential->second, credentialScopeToks);

        const auto itDate = unescapedParams.find("X-Amz-Date");
        if (itDate == unescapedParams.end())
            return std::nullopt;

        requestDateTime = itDate->second;

        const auto itExpires = unescapedParams.find("X-Amz-Expires");
        if (itExpires == unescapedParams.end())
            return std::nullopt;

        expires = std::stoll(itExpires->second);
        if (expires < 1 || expires > 604800)
            return std::nullopt;

        const auto itSignedHeaders = unescapedParams.find("X-Amz-SignedHeaders");
        if (itSignedHeaders == unescapedParams.end())
            return std::nullopt;

        signedHeaders = itSignedHeaders->second;
        folly::split(';', signedHeaders, signedHeadersVec);

        const auto itSignature = unescapedParams.find("X-Amz-Signature");
        if (itSignature == unescapedParams.end())
            return std::nullopt;

        requestSignature = itSignature->second;
    }
    else
    {
        if (authorization.find(alg) != 0)
            return std::nullopt;

        std::vector<folly::StringPiece> authorizationVec;
        folly::split(',', std::string_view(authorization).substr(alg.size()), authorizationVec);

        std::map<folly::StringPiece, folly::StringPiece> authorizationMap;

        for (auto ave : authorizationVec)
        {
            size_t eq = ave.find_first_of('=');
            if (eq != std::string::npos)
            {
                authorizationMap.insert(
                    std::make_pair(trimWhitespace(ave.subpiece(0, eq)), trimWhitespace(ave.subpiece(eq + 1))));
            }
        }

        const char signedHeadersKey[] = "SignedHeaders";
        auto itSignedHeaders = authorizationMap.find(signedHeadersKey);
        if (itSignedHeaders == authorizationMap.end())
            return std::nullopt;

        signedHeaders = itSignedHeaders->second;
        folly::split(';', signedHeaders, signedHeadersVec);

        const char credentialHeaderKey[] = "Credential";
        auto itCredential = authorizationMap.find(credentialHeaderKey);
        if (itCredential == authorizationMap.end())
            return std::nullopt;

        folly::split('/', itCredential->second, credentialScopeToks);

        const char signatureHeaderKey[] = "Signature";
        auto itSignature = authorizationMap.find(signatureHeaderKey);
        if (itSignature == authorizationMap.end())
            return std::nullopt;

        requestSignature = itSignature->second;
    }

    if (credentialScopeToks.size() != 5)
        return std::nullopt;

    const auto& accessKey = credentialScopeToks[0];

    // TODO: get from credentialScopeToks[0]
    const auto& secretKey = getSecretKey(accessKey);

    if (secretKey.empty())
        return std::nullopt;

    if (!ressource.empty() && !isAuthorized(ressource, action, accessKey))
        return std::nullopt;

    std::string canonicalHeaders;
    canonicalHeaders.reserve(signedHeaders.size() + signedHeadersVec.size() * 40);
    std::optional<folly::Range<const char*>> prevSignedHeader;
    bool hasHost = false;
    std::string usedHost;
    for (auto signedHeader : signedHeadersVec)
    {
        if (prevSignedHeader && *prevSignedHeader >= signedHeader)
        {
            return std::nullopt;
        }
        const auto& fullVal = headers.getHeaders().getSingleOrEmpty(signedHeader);
        auto val = folly::trimWhitespace(fullVal);
        if (signedHeader == "host" && !val.empty())
        {
            hasHost = true;
            if (!FLAGS_host_override.empty())
                val = FLAGS_host_override;
            usedHost = val;
        }
        canonicalHeaders.append(signedHeader.data(), signedHeader.size());
        canonicalHeaders += ':';
        canonicalHeaders.append(val.data(), val.size());
        canonicalHeaders += '\n';
        prevSignedHeader = signedHeader;
    }

    if (!hasHost)
        return std::nullopt;

    {
        // Like S3, all x-amz-* headers must be signed. Otherwise e.g. the holder of a
        // presigned URL (or a replayed request) could add object lock or copy source headers.
        bool hasUnsignedAmzHeader = false;
        headers.getHeaders().forEach([&](const std::string& header, const std::string&)
                                     {
            if (hasUnsignedAmzHeader || strncasecmp(header.c_str(), "x-amz-", 6) != 0)
                return;
            if (std::none_of(signedHeadersVec.begin(), signedHeadersVec.end(), [&](folly::StringPiece signedHeader)
                             { return proxygen::caseInsensitiveEqual(signedHeader, header); }))
            {
                XLOGF(INFO, "Request has unsigned header {}", header);
                hasUnsignedAmzHeader = true;
            } });

        if (hasUnsignedAmzHeader)
            return std::nullopt;
    }

    std::vector<std::string> encodedParams;
    encodedParams.reserve(unescapedParams.size());
    size_t paramsStrLen = 0;
    for (auto param : unescapedParams)
    {
        if (presignedRequest && param.first == "X-Amz-Signature")
            continue;

        try
        {
            encodedParams.emplace_back(encodeUriAws(param.first) + "=" +
                                       encodeUriAws(param.second));
            paramsStrLen += encodedParams.back().size() + 1;
        }
        catch (const std::invalid_argument& ex)
        {
            XLOGF(WARN, "Invalid escaped query param: {}", folly::exceptionStr(ex));
        }
    }

    std::sort(encodedParams.begin(), encodedParams.end());

    std::string canonicalParamStr;
    canonicalParamStr.reserve(paramsStrLen);
    for (const auto param : encodedParams)
    {
        if (!canonicalParamStr.empty())
            canonicalParamStr += "&";

        canonicalParamStr += param;
    }

    std::string emptyPayload;
    if (payload.empty())
    {
        // We expect an empty payload, but we also don't read the body, so don't care if this is wrong
        emptyPayload = headers.getHeaders().getSingleOrEmpty("x-amz-content-sha256");

        if (!emptyPayload.empty() &&
            emptyPayload != unsigned_payload &&
            emptyPayload != emptyPayloadHash)
        {
            XLOGF(WARN, "Unkown empty payload '{}' (not empty or UNSIGNED-PAYLOAD). Ignoring", emptyPayload);
        }
    }

    const std::string_view canonicalPayload = presignedRequest ? std::string_view(unsigned_payload) : (payload.empty() ? (emptyPayload.empty() ? std::string_view(unsigned_payload) : std::string_view(emptyPayload)) : payload);
    const auto canonicalRequest = fmt::format(
        "{}\n{}\n{}\n{}\n{}\n{}", std::string_view(headers.getMethodString()),
        std::string_view(headers.getPathAsStringPiece()), canonicalParamStr, canonicalHeaders,
        std::string_view(signedHeaders), canonicalPayload);

    const auto hashedCanonicalRequest = hashSha256Hex(canonicalRequest);
    if (requestDateTime.empty())
    {
        requestDateTime =
            headers.getHeaders().getSingleOrEmpty("X-Amz-Date");

        if (requestDateTime.empty())
        {
            requestDateTime = headers.getHeaders().getSingleOrEmpty(HTTP_HEADER_DATE);
        }
    }

    if (requestDateTime.empty())
        return std::nullopt;

    std::tm t = {};
    if (!parseIsoBasicDateTime(requestDateTime, t))
    {
        std::istringstream ss(requestDateTime);
        ss >> std::get_time(&t, "%Y%m%dT%H%M%SZ");
    }
    struct tm tm = t;
    const auto requestTime = timegm(&tm);
    const auto currTime = std::time(nullptr);

    if (presignedRequest)
    {
        if (expires == 0)
            return std::nullopt;

        if (requestTime + expires < currTime)
            return std::nullopt;
    }
    else
    {
        if (expires != 0)
            return std::nullopt;

        const auto timeDist = requestTime > currTime ? (requestTime - currTime) : (currTime - requestTime);

        if (timeDist > 8 * 60)
            return std::nullopt;
    }

    const auto stringToSign = fmt::format(
        "{}\n{}\n{}/{}/{}/{}\n{}", alg_name, requestDateTime,
        std::string_view(credentialScopeToks[1]), std::string_view(credentialScopeToks[2]), std::string_view(credentialScopeToks[3]),
        std::string_view(credentialScopeToks[4]), hashedCanonicalRequest);

    if (stringToSignHeaderOutput)
    {
        *stringToSignHeaderOutput = fmt::format(
            "{}\n{}/{}/{}/{}\n", requestDateTime,
            std::string_view(credentialScopeToks[1]), std::string_view(credentialScopeToks[2]), std::string_view(credentialScopeToks[3]),
            std::string_view(credentialScopeToks[4]));
    }

    const auto signingKey = getSigV4SigningKey(secretKey, getDate(t), credentialScopeToks[2], credentialScopeToks[3]);

    if (signingKeyOutput)
    {
        *signingKeyOutput = signingKey;
    }

    std::string calculatedSignature;
    if (sha256Output)
    {
        *sha256Output = hmacSha256Binary(signingKey, stringToSign);
        calculatedSignature = folly::hexlify(*sha256Output);
    }
    else
    {
        calculatedSignature = folly::hexlify(hmacSha256Binary(signingKey, stringToSign));
    }

    if (calculatedSignature.size() != requestSignature.size() ||
        CRYPTO_memcmp(calculatedSignature.data(), requestSignature.data(), calculatedSignature.size()) != 0)
    {
        XLOGF(INFO, "Signature mismatch for {}?{} method {} access key {} resource {} action {} payload hash {} expected {} got {} used host={}", headers.getPathAsStringPiece(),
              headers.getQueryStringAsStringPiece(), headers.getMethodString(), accessKey, ressource, static_cast<int>(action), payload, calculatedSignature, requestSignature, usedHost);
        return std::nullopt;
    }

#ifndef NDEBUG
    sigCheckOk = true;
#endif

    XLOGF(INFO, "Signature OK for {}?{} method {} access key {} resource {} action {} payload hash {}", headers.getPathAsStringPiece(), headers.getQueryStringAsStringPiece(),
          headers.getMethodString(), accessKey, ressource, static_cast<int>(action), payload);

    return std::string(accessKey);
}

// Returns the access key if the signature is ok (and sets it as access key of the request)
std::optional<std::string> checkSig(
    S3Handler* s3handler,
    HTTPMessage& headers,
    const std::string_view payload,
    const std::string_view ressource,
    const Action action,
    const bool allowPresigned,
    std::string* sha256Output = nullptr,
    std::string* stringToSignHeaderOutput = nullptr,
    std::string* signingKeyOutput = nullptr)
{
    auto accessKey = checkSigImpl(s3handler, headers, payload, ressource, action, allowPresigned, sha256Output, stringToSignHeaderOutput, signingKeyOutput);
    if (accessKey && s3handler != nullptr)
        s3handler->setRequestAccessKey(*accessKey);
    return accessKey;
}

KeyInfoView extractKeyInfoView(const std::string_view key)
{
    CRData rdata(key.data(), key.size());
    unsigned char version;
    if (!rdata.getUChar(&version))
    {
        assert(false);
        XLOGF(ERR, "Corrupted key {}. Version not found", key);
        return { .key = key, .version = 0, .bucketId = 0 };
    }

    int64_t bucketId;
    if (!rdata.getVarInt(&bucketId))
    {
        assert(false);
        XLOGF(ERR, "Corrupted key {}. Bucket id not found", key);
        return { .key = key, .version = 0, .bucketId = 0 };
    }

    if (version == 0)
        return { .key = std::string_view(rdata.getCurrDataPtr(), rdata.getLeft()), .version = 0, .bucketId = bucketId };

    assert(version == 1);
    if (version != 1)
    {
        XLOGF(ERR, "Corrupted key {}. Unknown version {}", key, version);
        return { .key = key, .version = 0, .bucketId = 0 };
    }

    int64_t objectVersion;
    if (!rdata.getVarInt(&objectVersion))
    {
        assert(false);
        XLOGF(ERR, "Corrupted key {}. Object version not found", key);
        return { .key = key, .version = 0, .bucketId = 0 };
    }

    return { .key = std::string_view(rdata.getCurrDataPtr(), rdata.getLeft()), .version = objectVersion, .bucketId = bucketId };
}

KeyInfo extractKeyInfo(const std::string_view key)
{
    auto tmp = extractKeyInfoView(key);
    return { .key = std::string(tmp.key), .version = tmp.version, .bucketId = tmp.bucketId };
}

int mdb_cmp_s3key(const MDB_val* a, const MDB_val* b)
{
    std::string_view keyA(reinterpret_cast<const char*>(a->mv_data), a->mv_size);
    std::string_view keyB(reinterpret_cast<const char*>(b->mv_data), b->mv_size);

    const auto keyInfoA = extractKeyInfoView(keyA);
    const auto keyInfoB = extractKeyInfoView(keyB);

    if (keyInfoA.bucketId != keyInfoB.bucketId)
        return keyInfoA.bucketId < keyInfoB.bucketId ? 1 : -1;

    int cmp = keyInfoA.key.compare(keyInfoB.key);
    if (cmp != 0)
        return cmp;

    if (keyInfoA.version < keyInfoB.version)
        return 1;
    else if (keyInfoA.version > keyInfoB.version)
        return -1;
    else
        return 0;
}

std::string make_key(const std::string_view key, const int64_t bucketId, const int64_t version)
{
    CWData wdata;
    wdata.addChar(version == 0 ? 0 : 1);
    wdata.addVarInt(bucketId);
    if (version != 0)
        wdata.addVarInt(version);
    wdata.addBuffer(key.data(), key.size());
    return wdata.releaseData();
}

std::string make_key(const KeyInfo& keyInfo)
{
    return make_key(keyInfo.key, keyInfo.bucketId, keyInfo.version);
}

std::string s3key_common_prefix(const std::string_view key)
{
    const auto keyInfo = extractKeyInfoView(key);
    return make_key(keyInfo.key, keyInfo.bucketId, 0);
}

SingleFileStorage::DecodedKey s3key_decode(const std::string_view key)
{
    const auto keyInfo = extractKeyInfoView(key);
    // ~ reverses the order (without overflow)
    return SingleFileStorage::DecodedKey{ .major = ~keyInfo.bucketId, .middle = keyInfo.key, .minor = ~keyInfo.version };
}

size_t s3key_common_prefix_hash(const std::string_view key)
{
    const auto keyInfo = extractKeyInfoView(key);
    return folly::hash::hash_combine(keyInfo.bucketId, keyInfo.key);
}

static void multiPartUploadXmlElementStart(void* userData,
                                           const XML_Char* name,
                                           const XML_Char** atts)
{
    auto multiPartData = reinterpret_cast<S3Handler::MultiPartUploadData*>(userData);

    switch (multiPartData->parseState)
    {
        case S3Handler::MultiPartUploadData::ParseState::Init:
        {
            if (strcmp(name, "CompleteMultipartUpload") == 0)
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InRoot;
            else
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::Unknown;
        }
        break;
        case S3Handler::MultiPartUploadData::ParseState::InRoot:
        {
            if (strcmp(name, "Part") == 0)
            {
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InPart;
                multiPartData->parts.push_back(S3Handler::MultiPartUploadData::PartData());
            }
            else
            {
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::Unknown;
            }
        }
        break;
        case S3Handler::MultiPartUploadData::ParseState::InPart:
        {
            if (strcmp(name, "PartNumber") == 0)
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InPartNumber;
            else if (strcmp(name, "ETag") == 0)
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InEtag;
            else
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InUnknownPartAttr;
        }
        break;
        default:
            break;
    }
}

static void multiPartUploadXmlElementEnd(void* userData,
                                         const XML_Char* name)
{
    auto multiPartData = reinterpret_cast<S3Handler::MultiPartUploadData*>(userData);

    switch (multiPartData->parseState)
    {
        case S3Handler::MultiPartUploadData::ParseState::InRoot:
        {
            if (strcmp(name, "CompleteMultipartUpload") == 0)
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::Finished;
            else
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::Unknown;
        }
        break;
        case S3Handler::MultiPartUploadData::ParseState::InPart:
        {
            if (strcmp(name, "Part") == 0)
            {
                // PartNumber missing or empty
                if (multiPartData->parts.back().partNumber == 0)
                    multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InvalidPartNumber;
                else
                    multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InRoot;
            }
            else
                multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::Unknown;
        }
        break;
        case S3Handler::MultiPartUploadData::ParseState::InPartNumber:
        {
            multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InPart;
            if (!multiPartData->partNumBuf.empty())
            {
                int partNum = 0;
                try
                {
                    partNum = std::stoi(multiPartData->partNumBuf);
                }
                catch (std::invalid_argument&)
                {
                }
                catch (std::out_of_range&)
                {
                }

                multiPartData->partNumBuf.clear();

                if (partNum < 1 || partNum > 10000)
                {
                    multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InvalidPartNumber;
                }
                else if (multiPartData->parts.size() > 1)
                {
                    auto& prevPart = multiPartData->parts[multiPartData->parts.size() - 2];
                    if (partNum <= prevPart.partNumber)
                        multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InvalidPartOrder;
                }

                multiPartData->parts.back().partNumber = partNum;
            }
        }
        break;
        case S3Handler::MultiPartUploadData::ParseState::InEtag:
        case S3Handler::MultiPartUploadData::ParseState::InUnknownPartAttr:
        {
            multiPartData->parseState = S3Handler::MultiPartUploadData::ParseState::InPart;
        }
        break;
        default:
            break;
    }
}

static void multiPartUploadXmlCharData(void* userData,
                                       const XML_Char* s, int len)
{
    auto multiPartData = reinterpret_cast<S3Handler::MultiPartUploadData*>(userData);

    if (multiPartData->parseState == S3Handler::MultiPartUploadData::ParseState::InPartNumber &&
        !multiPartData->parts.empty())
    {
        std::string data(s, len);
        if (multiPartData->partNumBuf.size() < 100)
            multiPartData->partNumBuf += data;
    }
    else if (multiPartData->parseState == S3Handler::MultiPartUploadData::ParseState::InEtag &&
             !multiPartData->parts.empty())
    {
        std::string data(s, len);
        if (multiPartData->parts.back().etag.size() < 100)
            multiPartData->parts.back().etag += data;
    }
}

static void deleteObjectsXmlElementStart(void* userData,
                                         const XML_Char* name,
                                         const XML_Char** atts)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::Init:
        {
            if (strcmp(name, "Delete") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InRoot:
        {
            if (strcmp(name, "Object") == 0)
            {
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InObject;
                deleteObjectsData->objects.push_back({});
            }
            else if (strcmp(name, "Quiet") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InQuiet;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InObject:
        {
            if (strcmp(name, "ETag") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InEtag;
            else if (strcmp(name, "Key") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InKey;
            else if (strcmp(name, "LastModifiedTime") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InLastModified;
            else if (strcmp(name, "Size") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InSize;
            else if (strcmp(name, "VersionId") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InVersionId;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InUnknownObjectAttr;
        }
        break;
        default:
            break;
    }
}

static void deleteObjectsXmlElementEnd(void* userData,
                                       const XML_Char* name)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::InRoot:
        {
            if (strcmp(name, "Delete") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Finished;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InObject:
        {
            if (strcmp(name, "Object") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InEtag:
        case S3Handler::DeleteObjectsData::ParseState::InKey:
        case S3Handler::DeleteObjectsData::ParseState::InLastModified:
        case S3Handler::DeleteObjectsData::ParseState::InSize:
        case S3Handler::DeleteObjectsData::ParseState::InVersionId:
        case S3Handler::DeleteObjectsData::ParseState::InUnknownObjectAttr:
        {
            deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InObject;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InQuiet:
        {
            const auto quietStr = folly::trimWhitespace(deleteObjectsData->buf);
            if (quietStr == "true")
            {
                deleteObjectsData->quiet = true;
            }
            else if (quietStr != "false")
            {
                XLOGF(WARN, "Invalid quiet parameter for delete: {}", deleteObjectsData->buf);
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Invalid;
            }

            deleteObjectsData->buf.clear();

            if (strcmp(name, "Quiet") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void deleteObjectsXmlCharData(void* userData,
                                     const XML_Char* s, int len)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    std::string_view data(s, len);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::InKey:
        {
            auto& obj = deleteObjectsData->objects.back();
            if (obj.key.size() < 2000)
                obj.key += std::string(data);
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InEtag:
        {
            auto& obj = deleteObjectsData->objects.back();
            if (obj.etag.size() < 100)
                obj.etag += std::string(data);
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InLastModified:
        {
            auto& obj = deleteObjectsData->objects.back();
            if (obj.lastModified.size() < 100)
                obj.lastModified += std::string(data);
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InSize:
        {
            auto& obj = deleteObjectsData->objects.back();
            if (obj.size.size() < 100)
                obj.size += std::string(data);
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InVersionId:
        {
            auto& obj = deleteObjectsData->objects.back();
            if (obj.versionId.size() < 100)
                obj.versionId += std::string(data);
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InQuiet:
        {
            if (deleteObjectsData->buf.size() < 100)
                deleteObjectsData->buf += std::string(data);
        }
        break;
        default:
            break;
    }
}

static void putBucketVersioningXmlElementStart(void* userData,
                                               const XML_Char* name,
                                               const XML_Char** atts)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::Init:
        {
            if (strcmp(name, "VersioningConfiguration") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InRoot:
        {
            if (strcmp(name, "Status") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InQuiet;
            else if (strcmp(name, "MfaDelete") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InVersionId;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putBucketVersioningXmlElementEnd(void* userData,
                                             const XML_Char* name)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::InRoot:
        {
            if (strcmp(name, "VersioningConfiguration") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Finished;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InQuiet:
        {
            if (strcmp(name, "Status") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InVersionId:
        {
            if (strcmp(name, "MfaDelete") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putBucketVersioningXmlCharData(void* userData,
                                           const XML_Char* s, int len)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    std::string_view data(s, len);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::InQuiet:
        {
            if (deleteObjectsData->buf.size() < 100)
                deleteObjectsData->buf += std::string(data);
        }
        break;
        default:
            break;
    }
}

static void putObjectLegalHoldXmlElementStart(void* userData,
                                              const XML_Char* name,
                                              const XML_Char** atts)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::Init:
        {
            if (strcmp(name, "LegalHold") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InRoot:
        {
            if (strcmp(name, "Status") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InStatus;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putObjectLegalHoldXmlElementEnd(void* userData,
                                            const XML_Char* name)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::InRoot:
        {
            if (strcmp(name, "LegalHold") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Finished;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        case S3Handler::DeleteObjectsData::ParseState::InStatus:
        {
            if (strcmp(name, "Status") == 0)
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::InRoot;
            else
                deleteObjectsData->parseState = S3Handler::DeleteObjectsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putObjectLegalHoldXmlCharData(void* userData,
                                          const XML_Char* s, int len)
{
    auto deleteObjectsData = reinterpret_cast<S3Handler::DeleteObjectsData*>(userData);

    std::string_view data(s, len);

    switch (deleteObjectsData->parseState)
    {
        case S3Handler::DeleteObjectsData::ParseState::InStatus:
        {
            if (deleteObjectsData->buf.size() < 100)
                deleteObjectsData->buf += std::string(data);
        }
        break;
        default:
            break;
    }
}

static void putObjectRetentionXmlElementStart(void* userData,
                                              const XML_Char* name,
                                              const XML_Char** atts)
{
    using ParseState = S3Handler::PutObjectRetentionData::ParseState;
    auto data = reinterpret_cast<S3Handler::PutObjectRetentionData*>(userData);

    switch (data->parseState)
    {
        case ParseState::Init:
        {
            if (strcmp(name, "Retention") == 0)
                data->parseState = ParseState::InRoot;
            else
                data->parseState = ParseState::Unknown;
        }
        break;
        case ParseState::InRoot:
        {
            if (strcmp(name, "Mode") == 0)
                data->parseState = ParseState::InMode;
            else if (strcmp(name, "RetainUntilDate") == 0)
                data->parseState = ParseState::InRetainUntilDate;
            else if (strcmp(name, "EventHold") == 0)
                data->parseState = ParseState::InEventHold;
            else if (strcmp(name, "EventHoldDuration") == 0)
            {
                data->hasEventHoldDuration = true;
                data->parseState = ParseState::InEventHoldDuration;
            }
            else
                data->parseState = ParseState::Unknown;
        }
        break;
        case ParseState::InEventHoldDuration:
        {
            if (strcmp(name, "Days") == 0)
                data->parseState = ParseState::InDays;
            else if (strcmp(name, "Years") == 0)
                data->parseState = ParseState::InYears;
            else
                data->parseState = ParseState::Unknown;
        }
        break;
        case ParseState::Unknown:
        case ParseState::Finished:
            break;
        default:
            data->parseState = ParseState::Unknown;
            break;
    }
}

static void putObjectRetentionXmlElementEnd(void* userData,
                                            const XML_Char* name)
{
    using ParseState = S3Handler::PutObjectRetentionData::ParseState;
    auto data = reinterpret_cast<S3Handler::PutObjectRetentionData*>(userData);

    const auto endElement = [&](const char* expectedName, const ParseState nextState)
    {
        if (strcmp(name, expectedName) == 0)
            data->parseState = nextState;
        else
            data->parseState = ParseState::Unknown;
    };

    switch (data->parseState)
    {
        case ParseState::InRoot:
            endElement("Retention", ParseState::Finished);
            break;
        case ParseState::InMode:
            endElement("Mode", ParseState::InRoot);
            break;
        case ParseState::InRetainUntilDate:
            endElement("RetainUntilDate", ParseState::InRoot);
            break;
        case ParseState::InEventHold:
            endElement("EventHold", ParseState::InRoot);
            break;
        case ParseState::InEventHoldDuration:
            endElement("EventHoldDuration", ParseState::InRoot);
            break;
        case ParseState::InDays:
            endElement("Days", ParseState::InEventHoldDuration);
            break;
        case ParseState::InYears:
            endElement("Years", ParseState::InEventHoldDuration);
            break;
        default:
            break;
    }
}

static void putObjectRetentionXmlCharData(void* userData,
                                          const XML_Char* s, int len)
{
    using ParseState = S3Handler::PutObjectRetentionData::ParseState;
    auto data = reinterpret_cast<S3Handler::PutObjectRetentionData*>(userData);

    std::string* buf = nullptr;
    switch (data->parseState)
    {
        case ParseState::InMode:
            buf = &data->mode;
            break;
        case ParseState::InRetainUntilDate:
            buf = &data->retainUntilDate;
            break;
        case ParseState::InEventHold:
            buf = &data->eventHold;
            break;
        case ParseState::InDays:
            buf = &data->days;
            break;
        case ParseState::InYears:
            buf = &data->years;
            break;
        default:
            break;
    }

    if (buf != nullptr && buf->size() < 100)
        *buf += std::string(s, len);
}

static void putObjectLockConfigurationXmlElementStart(void* userData,
                                                      const XML_Char* name,
                                                      const XML_Char** atts)
{
    auto data = reinterpret_cast<S3Handler::PutObjectLockConfigurationData*>(userData);

    switch (data->parseState)
    {
        case S3Handler::PutObjectLockConfigurationData::ParseState::Init:
        {
            if (strcmp(name, "ObjectLockConfiguration") == 0)
                data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::InRoot;
            else
                data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutObjectLockConfigurationData::ParseState::InRoot:
        {
            if (data->unknownDepth > 0)
            {
                ++data->unknownDepth;
            }
            else if (strcmp(name, "ObjectLockEnabled") == 0)
            {
                data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::InObjectLockEnabled;
            }
            else
            {
                if (strcmp(name, "Rule") == 0)
                    data->hasRule = true;
                ++data->unknownDepth;
            }
        }
        break;
        case S3Handler::PutObjectLockConfigurationData::ParseState::InObjectLockEnabled:
        {
            data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putObjectLockConfigurationXmlElementEnd(void* userData,
                                                    const XML_Char* name)
{
    auto data = reinterpret_cast<S3Handler::PutObjectLockConfigurationData*>(userData);

    switch (data->parseState)
    {
        case S3Handler::PutObjectLockConfigurationData::ParseState::InRoot:
        {
            if (data->unknownDepth > 0)
                --data->unknownDepth;
            else if (strcmp(name, "ObjectLockConfiguration") == 0)
                data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::Finished;
            else
                data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutObjectLockConfigurationData::ParseState::InObjectLockEnabled:
        {
            data->parseState = S3Handler::PutObjectLockConfigurationData::ParseState::InRoot;
        }
        break;
        default:
            break;
    }
}

static void putObjectLockConfigurationXmlCharData(void* userData,
                                                  const XML_Char* s, int len)
{
    auto data = reinterpret_cast<S3Handler::PutObjectLockConfigurationData*>(userData);

    if (data->parseState == S3Handler::PutObjectLockConfigurationData::ParseState::InObjectLockEnabled &&
        data->objectLockEnabled.size() < 100)
    {
        data->objectLockEnabled += std::string(s, len);
    }
}

static void putBucketCorsXmlElementStart(void* userData,
                                         const XML_Char* name,
                                         const XML_Char** atts)
{
    auto putBucketCorsData = reinterpret_cast<S3Handler::PutBucketCorsData*>(userData);

    switch (putBucketCorsData->parseState)
    {
        case S3Handler::PutBucketCorsData::ParseState::Init:
        {
            if (strcmp(name, "CORSConfiguration") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRoot;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InRoot:
        {
            if (strcmp(name, "CORSRule") == 0)
            {
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
                putBucketCorsData->rules.push_back(buckets::BucketCorsRule());
            }
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InRule:
        {
            if (strcmp(name, "AllowedHeader") == 0)
            {
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InAllowedHeader;
                putBucketCorsData->rules.back().allowedHeaders.push_back("");
            }
            else if (strcmp(name, "AllowedOrigin") == 0)
            {
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InAllowedOrigin;
                putBucketCorsData->rules.back().allowedOrigins.push_back("");
            }
            else if (strcmp(name, "AllowedMethod") == 0)
            {
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InAllowedMethod;
                putBucketCorsData->rules.back().allowedMethods.push_back("");
            }
            else if (strcmp(name, "ExposeHeader") == 0)
            {
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InExposeHeader;
                putBucketCorsData->rules.back().exposeHeaders.push_back("");
            }
            else if (strcmp(name, "MaxAgeSeconds") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InMaxAgeSeconds;
            else if (strcmp(name, "ID") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InId;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putBucketCorsXmlElementEnd(void* userData,
                                       const XML_Char* name)
{
    auto putBucketCorsData = reinterpret_cast<S3Handler::PutBucketCorsData*>(userData);

    switch (putBucketCorsData->parseState)
    {
        case S3Handler::PutBucketCorsData::ParseState::InRoot:
        {
            if (strcmp(name, "CORSConfiguration") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Finished;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InRule:
        {
            if (strcmp(name, "CORSRule") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRoot;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InAllowedHeader:
        {
            if (strcmp(name, "AllowedHeader") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InAllowedOrigin:
        {
            if (strcmp(name, "AllowedOrigin") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InAllowedMethod:
        {
            if (strcmp(name, "AllowedMethod") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InExposeHeader:
        {
            if (strcmp(name, "ExposeHeader") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InMaxAgeSeconds:
        {
            if (strcmp(name, "MaxAgeSeconds") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InId:
        {
            if (strcmp(name, "ID") == 0)
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::InRule;
            else
                putBucketCorsData->parseState = S3Handler::PutBucketCorsData::ParseState::Unknown;
        }
        break;
        default:
            break;
    }
}

static void putBucketCorsXmlCharData(void* userData,
                                     const XML_Char* s, int len)
{
    auto putBucketCorsData = reinterpret_cast<S3Handler::PutBucketCorsData*>(userData);

    std::string_view data(s, len);

    switch (putBucketCorsData->parseState)
    {
        case S3Handler::PutBucketCorsData::ParseState::InAllowedHeader:
        {
            auto& rule = putBucketCorsData->rules.back();
            if (rule.allowedHeaders.back().size() < 100)
                rule.allowedHeaders.back() += std::string(data);
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InAllowedOrigin:
        {
            auto& rule = putBucketCorsData->rules.back();
            if (rule.allowedOrigins.back().size() < 100)
                rule.allowedOrigins.back() += std::string(data);
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InAllowedMethod:
        {
            auto& rule = putBucketCorsData->rules.back();
            if (rule.allowedMethods.back().size() < 100)
                rule.allowedMethods.back() += std::string(data);
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InExposeHeader:
        {
            auto& rule = putBucketCorsData->rules.back();
            if (rule.exposeHeaders.back().size() < 100)
                rule.exposeHeaders.back() += std::string(data);
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InMaxAgeSeconds:
        {
            auto& rule = putBucketCorsData->rules.back();
            if (rule.maxAgeSeconds.size() < 50)
                rule.maxAgeSeconds += std::string(data);
        }
        break;
        case S3Handler::PutBucketCorsData::ParseState::InId:
        {
            auto& rule = putBucketCorsData->rules.back();
            if (rule.id.size() < 100)
                rule.id += std::string(data);
        }
        break;
        default:
            break;
    }
}

enum class S3ErrorCode
{
    NoSuchBucket,
    AccessDenied,
    BucketNotEmpty,
    InternalError,
    NoSuchKey,
    BucketAlreadyExists,
    InvalidPartOrder,
    InvalidArgument,
    InvalidBucketName,
    PreconditionFailed,
    ConditionalRequestConflict,
    BadDigest,
    MalformedXML,
    MethodNotAllowed,
    InvalidRequest,
    InvalidBucketState,
    NotImplemented,
    ObjectLockConfigurationNotFoundError,
    KeyTooLongError,
    NoSuchUpload,
    EntityTooLarge,
    EntityTooSmall,
    SignatureDoesNotMatch,
    InvalidPolicyDocument,
    MaxPostPreDataLengthExceeded,
    NoSuchCORSConfiguration,
    BadRequest
};

std::string_view s3errorCodeToStr(const S3ErrorCode code)
{
    switch (code)
    {
        case S3ErrorCode::NoSuchBucket:
            return "NoSuchBucket";
        case S3ErrorCode::AccessDenied:
            return "AccessDenied";
        case S3ErrorCode::BucketNotEmpty:
            return "BucketNotEmpty";
        case S3ErrorCode::InternalError:
            return "InternalError";
        case S3ErrorCode::NoSuchKey:
            return "NoSuchKey";
        case S3ErrorCode::BucketAlreadyExists:
            return "BucketAlreadyExists";
        case S3ErrorCode::InvalidPartOrder:
            return "InvalidPartOrder";
        case S3ErrorCode::InvalidArgument:
            return "InvalidArgument";
        case S3ErrorCode::InvalidBucketName:
            return "InvalidBucketName";
        case S3ErrorCode::PreconditionFailed:
            return "PreconditionFailed";
        case S3ErrorCode::ConditionalRequestConflict:
            return "ConditionalRequestConflict";
        case S3ErrorCode::BadDigest:
            return "BadDigest";
        case S3ErrorCode::MalformedXML:
            return "MalformedXML";
        case S3ErrorCode::MethodNotAllowed:
            return "MethodNotAllowed";
        case S3ErrorCode::InvalidRequest:
            return "InvalidRequest";
        case S3ErrorCode::InvalidBucketState:
            return "InvalidBucketState";
        case S3ErrorCode::NotImplemented:
            return "NotImplemented";
        case S3ErrorCode::ObjectLockConfigurationNotFoundError:
            return "ObjectLockConfigurationNotFoundError";
        case S3ErrorCode::KeyTooLongError:
            return "KeyTooLongError";
        case S3ErrorCode::EntityTooLarge:
            return "EntityTooLarge";
        case S3ErrorCode::EntityTooSmall:
            return "EntityTooSmall";
        case S3ErrorCode::SignatureDoesNotMatch:
            return "SignatureDoesNotMatch";
        case S3ErrorCode::InvalidPolicyDocument:
            return "InvalidPolicyDocument";
        case S3ErrorCode::MaxPostPreDataLengthExceeded:
            return "MaxPostPreDataLengthExceeded";
        case S3ErrorCode::NoSuchUpload:
            return "NoSuchUpload";
        case S3ErrorCode::NoSuchCORSConfiguration:
            return "NoSuchCORSConfiguration";
        case S3ErrorCode::BadRequest:
            return "BadRequest";
        default:
            return "InternalError";
    }
}

std::string_view s3errorMsg(const S3ErrorCode code)
{
    switch (code)
    {
        case S3ErrorCode::NoSuchBucket:
            return "The specified bucket does not exist";
        case S3ErrorCode::AccessDenied:
            return "Access Denied";
        case S3ErrorCode::BucketNotEmpty:
            return "The bucket you tried to delete is not empty";
        case S3ErrorCode::InternalError:
            return "We encountered an internal error. Please try again.";
        case S3ErrorCode::NoSuchKey:
            return "The specified key does not exist.";
        case S3ErrorCode::BucketAlreadyExists:
            return "The specified bucket already exists.";
        case S3ErrorCode::InvalidPartOrder:
            return "The list of parts was not in ascending order. The parts list must be specified in order by part number.";
        case S3ErrorCode::PreconditionFailed:
            return "At least one of the preconditions you specified did not hold.";
        case S3ErrorCode::ConditionalRequestConflict:
            return "The condition specified in the conditional header(s) was not met.";
        case S3ErrorCode::BadDigest:
            return "The Content-MD5 you specified did not match what we received.";
        case S3ErrorCode::MalformedXML:
            return "The XML you provided was not well-formed or did not validate against our published schema.";
        case S3ErrorCode::MethodNotAllowed:
            return "The specified method is not allowed against this resource.";
        case S3ErrorCode::InvalidRequest:
            return "Invalid Request";
        case S3ErrorCode::InvalidBucketState:
            return "The request is not valid with the current state of the bucket.";
        case S3ErrorCode::NotImplemented:
            return "A header or query you provided implies functionality that is not implemented.";
        case S3ErrorCode::ObjectLockConfigurationNotFoundError:
            return "Object Lock configuration does not exist for this bucket";
        case S3ErrorCode::KeyTooLongError:
            return "Your key is too long";
        case S3ErrorCode::EntityTooLarge:
            return "Your proposed upload exceeds the maximum allowed size";
        case S3ErrorCode::EntityTooSmall:
            return "Your proposed upload is smaller than the minimum allowed size";
        case S3ErrorCode::SignatureDoesNotMatch:
            return "The request signature we calculated does not match the signature you provided. Check your key and signing method.";
        case S3ErrorCode::InvalidPolicyDocument:
            return "The content of the form does not meet the conditions specified in the policy document.";
        case S3ErrorCode::MaxPostPreDataLengthExceeded:
            return "Your POST request fields preceding the upload file were too large.";
        case S3ErrorCode::NoSuchUpload:
            return "The specified multipart upload does not exist. The upload ID might be invalid, or the multipart upload might have been aborted or completed.";
        case S3ErrorCode::NoSuchCORSConfiguration:
            return "The CORS configuration does not exist";
        case S3ErrorCode::BadRequest:
            return "Bad Request";
        default:
            return "We encountered an internal error. Please try again.";
    }
}

std::string s3errorXml(const S3ErrorCode code, const std::string_view& msg, const std::string_view& ressource, const std::string_view& request_id)
{
    return fmt::format("<Error>\n"
                       "\t<Code>{}</Code>\n"
                       "\t<Message>{}</Message>\n"
                       "\t<Resource>{}</Resource>\n"
                       "\t<RequestId>{}</RequestId>\n"
                       "</Error>",
                       s3errorCodeToStr(code), msg.empty() ? s3errorMsg(code) : escapeXML(msg), escapeXML(ressource), escapeXML(request_id));
}

void sendWithBody(ResponseBuilder& builder, const bool isHead, std::string body)
{
    if (!isHead && !body.empty())
        builder.body(std::move(body));
    builder.sendWithEOM();
}

ParsePartRes parsePartExtsFromStr(const std::string& rdata)
{
    CRData crdata(rdata.data(), rdata.size());
    std::string nonce;
    crdata.getStr2(&nonce);
    int64_t flags = 0;
    crdata.getVarInt(&flags);
    ObjMetadata objMetadata;
    objMetadata.deserialize(crdata, flags);
    AwsHashType sdkChecksumType = AwsHashType::None;
    if (flags & metadata_flag_with_checksum)
    {
        int64_t checksumTypeInt;
        crdata.getVarInt(&checksumTypeInt);
        sdkChecksumType = static_cast<AwsHashType>(checksumTypeInt);
    }
    return ParsePartRes{ nonce, objMetadata, sdkChecksumType, parsePartExts(crdata) };
}

std::vector<MultiPartDownloadData::PartExt> parsePartExts(CRData& rdata)
{
    std::vector<MultiPartDownloadData::PartExt> ret;
    MultiPartDownloadData::PartExt part;
    int64_t start, len;
    while (rdata.getVarInt(&part.size) &&
           rdata.getVarInt(&start) &&
           rdata.getVarInt(&len))
    {
        part.start = start;
        part.len = len;
        ret.push_back(part);
    }
    return ret;
}

std::vector<MultiPartDownloadData::PartExt> addPartExt(std::vector<MultiPartDownloadData::PartExt> parts, const int64_t partSize, const int partNum)
{
    std::vector<MultiPartDownloadData::PartExt> newParts;
    bool delParts = false;
    bool extended = false;
    for (auto& part : parts)
    {
        if (!extended && part.size == partSize && part.start + part.len == partNum)
        {
            ++part.len;
            extended = true;
        }
        else if (part.start <= partNum && part.start + part.len > partNum)
        {
            // split
            const auto origEnd = part.start + part.len;
            part.len = partNum - part.start;
            delParts |= part.len == 0;
            const auto newPartLen = origEnd - partNum - 1;
            if (newPartLen > 0)
                newParts.push_back({ part.size, partNum + 1, newPartLen });
        }
    }

    parts.insert(parts.end(), newParts.begin(), newParts.end());
    if (!extended)
        parts.push_back({ partSize, partNum, 1 });

    if (delParts)
    {
        std::vector<MultiPartDownloadData::PartExt> filteredParts;
        for (auto& part : parts)
        {
            if (part.len > 0)
                filteredParts.push_back(part);
        }
        return filteredParts;
    }

    return parts;
}

std::string serializePartExts(const ParsePartRes& partRes)
{
    CWData wdata;
    wdata.addString2(partRes.nonce);
    int64_t flags = partRes.objMetadata.flags();
    if (partRes.sdkChecksumType != AwsHashType::None)
        flags |= metadata_flag_with_checksum;
    wdata.addVarInt(flags);
    partRes.objMetadata.serialize(wdata);
    if (partRes.sdkChecksumType != AwsHashType::None)
        serializePartSdkChecksum(partRes.sdkChecksumType, wdata);
    for (const auto& part : partRes.parts)
    {
        wdata.addVarInt(part.size);
        wdata.addVarInt(part.start);
        wdata.addVarInt(part.len);
    }
    return std::string(wdata.getDataPtr(), wdata.getDataSize());
}

std::mutex S3Handler::readingMultipartObjectsMutex;
std::unordered_map<std::string, S3Handler::ReadingMultipartObject> S3Handler::readingMultipartObjects;

std::optional<std::string> S3Handler::initPayloadHash(proxygen::HTTPMessage& message)
{
    const auto payload = message.getHeaders().getSingleOrEmpty("x-amz-content-sha256");

    if (payload == unsigned_payload)
        return payload;

    if (payload == streaming_unsigned_payload_trailer)
    {
        const auto trailer = message.getHeaders().getSingleOrEmpty("x-amz-trailer");

        if (trailer.starts_with("x-amz-checksum-"))
        {
            payloadHash = createPayloadHash(trailer);
            if (!payloadHash)
            {
                XLOGF(INFO, "Unsupported trailer for streaming upload: {}", trailer);
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Unsupported trailer for streaming upload")
                    .sendWithEOM();
                return std::nullopt;
            }
        }

        return payload;
    }
    else if (payload == streaming_sha256_payload)
    {
        if (!awsChunkedEncoding || !awsChunkedEncoding->isSigned)
        {
            XLOGF(INFO, "x-amz-content-sha256 set to streaming but aws chunked encoding not enabled");
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body("x-amz-content-sha256 set to streaming but aws chunked encoding not enabled")
                .sendWithEOM();
            return std::nullopt;
        }

        return payload;
    }

    if (awsChunkedEncoding && awsChunkedEncoding->isSigned)
    {
        XLOGF(INFO, "x-amz-content-sha256 set to non-streaming value {} but aws-chunked encoding enabled", payload);
        ResponseBuilder(downstream())
            .status(400, "Bad request")
            .body("x-amz-content-sha256 set to non-streaming value but aws-chunked encoding enabled")
            .sendWithEOM();
        return std::nullopt;
    }

    std::string payloadBin;
    if (!folly::unhexlify(payload, payloadBin))
    {
        XLOGF(INFO, "Invalid payload hash: {}", payload);
        ResponseBuilder(downstream())
            .status(400, "Bad request")
            .body("Invalid payload hash")
            .sendWithEOM();
        return std::nullopt;
    }

    if (!payload.empty())
    {
        payloadHash = createPayloadHash("x-amz-checksum-sha256");
        if (!payloadHash)
        {
            XLOGF(INFO, "Failed to init sha256 context");
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Failed to init sha256 context")
                .sendWithEOM();
            return std::nullopt;
        }
        payloadHash->setExpectedHash(payloadBin);
        if (!payloadHash->checkSize())
        {
            XLOGF(INFO, "Payload hash size mismatch");
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body("Payload hash size mismatch")
                .sendWithEOM();
            return std::nullopt;
        }
    }

    return payload;
}

bool S3Handler::initSdkChecksum(proxygen::HTTPMessage& message, const Action action)
{
    const auto algHeader = action == Action::CreateMultipartUpload ? "x-amz-checksum-algorithm" : "x-amz-sdk-checksum-algorithm";

    std::string sdkChecksum;

    if (action == Action::CompleteMultipartUpload)
    {
        message.getHeaders().forEach([&](const std::string& header, const std::string& val)
                                     {
            const auto& headerLower = asciiToLower(header);
            if (headerLower.find("x-amz-checksum-") == 0)
            {
                const auto checksumType = headerLower.substr(15);
                if(checksumType != "type")
                    sdkChecksum = checksumType;
            } });
    }
    else
    {
        sdkChecksum = message.getHeaders().getSingleOrEmpty(algHeader);
    }

    if (sdkChecksum.empty())
        return true;

    bool compositeChecksum = true;

    if (action == Action::CreateMultipartUpload || action == Action::CompleteMultipartUpload)
    {
        const auto checksumType = message.getHeaders().getSingleOrEmpty("x-amz-checksum-type");
        if (checksumType == "FULL_OBJECT")
        {
            compositeChecksum = false;
        }
        else if (checksumType == "COMPOSITE")
        {
            compositeChecksum = true;
        }
        else if (checksumType.empty())
        {
            compositeChecksum = true;
        }
        else
        {
            XLOGF(INFO, "Unsupported checksum type for multipart upload: {}", checksumType);
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, fmt::format("Unsupported checksum type for multipart upload: {}", checksumType), "", ""))
                .sendWithEOM();
            return false;
        }
    }

    sdkChecksumHash = createSdkChecksum(sdkChecksum, compositeChecksum);

    if (!sdkChecksumHash)
    {
        XLOGF(INFO, "Unsupported SDK checksum algorithm: {}", sdkChecksum);
        ResponseBuilder(downstream())
            .status(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Unsupported SDK checksum algorithm", "", ""))
            .sendWithEOM();
        return false;
    }

    if (action == Action::CreateMultipartUpload)
        return true;

    const auto checksumHeaderKey = fmt::format("x-amz-checksum-{}", sdkChecksum);

    const auto checksumHeaderVal = message.getHeaders().getSingleOrEmpty(checksumHeaderKey);
    if (checksumHeaderVal.empty())
    {
        const auto trailerHeaderVal = message.getHeaders().getSingleOrEmpty("x-amz-trailer");
        if (action == Action::CompleteMultipartUpload || asciiToLower(trailerHeaderVal).find(asciiToLower(checksumHeaderKey)) == std::string::npos)
        {
            XLOGF(INFO, "Missing checksum header {} for SDK checksum algorithm {}", checksumHeaderKey, sdkChecksum);
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, fmt::format("Missing checksum header {} for SDK checksum algorithm {}", checksumHeaderKey, sdkChecksum), "", ""))
                .sendWithEOM();
            return false;
        }
    }
    else
    {
        try
        {
            sdkChecksumHash->setExpectedHash(folly::base64Decode(checksumHeaderVal));
        }
        catch (const folly::base64_decode_error&)
        {
            XLOGF(WARN, "Received invalid base64 in payload hash in {}: {}", checksumHeaderKey, checksumHeaderVal);
            ResponseBuilder(self->downstream())
                .status(400, "Bad request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, fmt::format("Invalid base64 in checksum header {}: {}", checksumHeaderKey, checksumHeaderVal), "", ""))
                .sendWithEOM();
            return false;
        }

        if (!sdkChecksumHash->checkSize())
        {
            XLOGF(WARN, "SDK checksum hash size mismatch for header {}: {}", checksumHeaderKey, checksumHeaderVal);
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, fmt::format("SDK checksum hash size mismatch for header {}: {}", checksumHeaderKey, checksumHeaderVal), "", ""))
                .sendWithEOM();
            return false;
        }
    }

    return true;
}

void S3Handler::onRequest(std::unique_ptr<HTTPMessage> headers) noexcept
{
    assertInCallback();
    takeRequestOwner();

    headers->dumpMessage(static_cast<int>(folly::LogLevel::DBG0));
    if (s3ChangesAmqp.server != nullptr)
        requestSourceIp = headers->getClientIP();

    if (headers->getMethod() != HTTPMethod::PUT &&
        headers->getMethod() != HTTPMethod::GET &&
        headers->getMethod() != HTTPMethod::HEAD &&
        headers->getMethod() != HTTPMethod::DELETE &&
        headers->getMethod() != HTTPMethod::POST &&
        headers->getMethod() != HTTPMethod::OPTIONS)
    {
        ResponseBuilder(downstream())
            .status(400, "Bad method")
            .body("Only GET/PUT/HEAD/DELETE/POST/OPTIONS is supported")
            .sendWithEOM();
        return;
    }

    if (headers->getMethod() == HTTPMethod::GET || headers->getMethod() == HTTPMethod::HEAD)
    {
        std::string header_path_str;
        if (!folly::tryUriUnescape(headers->getPathAsStringPiece(), header_path_str) || header_path_str.empty())
        {
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Path is empty or cannot be unescaped")
                .sendWithEOM();
            return;
        }

        const auto header_path = std::string_view(header_path_str);

        const auto nextSlash = header_path.find('/', 1);
        if (nextSlash == std::string::npos || nextSlash == header_path.size() - 1)
        {
            const auto partial = headers->hasQueryParam("uploads");
            const auto location = headers->hasQueryParam("location");
            const auto versions = headers->hasQueryParam("versions");
            const auto versioning = headers->hasQueryParam("versioning");
            const auto cors = headers->hasQueryParam("cors");
            const auto objectLock = headers->hasQueryParam("object-lock");

            const auto bucketName = header_path.substr(1, nextSlash == std::string::npos ? std::string::npos : nextSlash - 1);

            setCorsAllowOrigin(*headers, bucketName);

            const auto action = bucketName.empty() ? Action::ListBuckets : (location ? Action::GetBucketLocation : (partial ? Action::ListMultipartUploads : (versions ? Action::ListObjectVersions : (versioning ? Action::GetBucketVersioning : (cors ? Action::GetBucketCors : (objectLock ? Action::GetBucketObjectLockConfiguration : Action::ListObjects))))));

            const auto resource = bucketName.empty() ? std::string() : fmt::format("arn:aws:s3:::{}", bucketName);
            auto accessKey = checkSig(this, *headers, "", resource, action, true);
            if (!accessKey)
            {
                XLOGF(INFO, "Unauthorized list bucket: {}", bucketName);
                if (headers->getMethod() == HTTPMethod::HEAD)
                    ResponseBuilder(downstream())
                        .status(403, "Forbidden")
                        .sendWithEOM();
                else
                    ResponseBuilder(downstream())
                        .status(403, "Forbidden")
                        .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                        .sendWithEOM();
                return;
            }

            request_action = action;

            if (action == Action::ListBuckets)
                XLOGF(INFO, "List buckets");
            else if (action == Action::GetBucketLocation)
                XLOGF(INFO, "Get bucket location {}", bucketName);
            else if (action == Action::ListMultipartUploads)
                XLOGF(INFO, "List partial uploads bucket {}", bucketName);
            else if (action == Action::ListObjectVersions)
                XLOGF(INFO, "List object versions bucket {}", bucketName);
            else if (action == Action::GetBucketVersioning)
                XLOGF(INFO, "Get bucket versioning {}", bucketName);
            else if (action == Action::GetBucketCors)
                XLOGF(INFO, "Get bucket CORS {}", bucketName);
            else if (action == Action::GetBucketObjectLockConfiguration)
                XLOGF(INFO, "Get bucket object lock configuration {}", bucketName);
            else
                XLOGF(INFO, "List bucket {}", bucketName);

            if (action == Action::ListBuckets)
                listBuckets(*headers, std::move(*accessKey));
            else if (action == Action::GetBucketLocation)
                getBucketLocation(*headers, std::string(bucketName));
            else if (action == Action::GetBucketVersioning)
                getBucketVersioning(*headers, std::string(bucketName));
            else if (action == Action::GetBucketCors)
                getBucketCors(*headers, std::string(bucketName));
            else if (action == Action::GetBucketObjectLockConfiguration)
                getBucketObjectLockConfiguration(*headers, std::string(bucketName));
            else
                listObjects(*headers, std::string(bucketName));
            return;
        }

        const auto resource = fmt::format("arn:aws:s3:::{}", header_path.substr(1));
        const auto action = headers->getMethod() == HTTPMethod::GET ? (headers->hasQueryParam("uploadId") ? Action::ListMultipartUploadParts : (headers->hasQueryParam("attributes") ? Action::GetObjectAttributes : Action::GetObject)) : Action::HeadObject;

        auto accessKey = checkSig(this, *headers, "", resource, action, true);

        if (!accessKey)
        {
            XLOGF(INFO, "Get object unauthorized: {}", header_path);
            if (headers->getMethod() == HTTPMethod::HEAD)
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .sendWithEOM();
            else
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
            return;
        }

        request_action = action;

        if (sfs().get_manual_commit() && header_path.find(c_commit_uuid) != std::string::npos)
        {
            XLOGF(INFO, "Getting commit object");
            getCommitObject(*headers);
            return;
        }

        if (!setKeyInfoFromPath(*headers, header_path, headers->getQueryParamPtr("versionId"), true))
            return;

        if (action == Action::GetObjectAttributes)
        {
            if (headers->getMethod() == HTTPMethod::HEAD)
            {
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("HEAD request not available for this action")
                    .sendWithEOM();
                return;
            }

            getObjectAttributes(*headers, *accessKey);
            return;
        }

        if (action == Action::ListMultipartUploadParts)
        {
            XLOGF(INFO, "List parts of {}", header_path);
            listParts(*headers);
            return;
        }

        parseMatchInfo(*headers, true, true);

        XLOGF(INFO, "Get object {} range {}", header_path, headers->getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_RANGE));
        getObject(*headers, *accessKey);
        return;
    }
    else if (headers->getMethod() == HTTPMethod::PUT)
    {
        auto cl = headers->getHeaders().getSingleOrEmpty(
            proxygen::HTTP_HEADER_CONTENT_LENGTH);

        bool hasAwsChunkedEncoding = false;
        const auto contentEncoding = headers->getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_CONTENT_ENCODING);
        if (!contentEncoding.empty())
        {
            std::vector<std::string_view> encodings;
            folly::split(',', contentEncoding, encodings);
            for (auto& encoding : encodings)
            {
                if (folly::trimWhitespace(encoding) == "aws-chunked")
                {
                    hasAwsChunkedEncoding = true;
                    break;
                }
            }
        }
        const auto payloadHash = headers->getHeaders().getSingleOrEmpty("x-amz-content-sha256");
        if (payloadHash == streaming_sha256_payload)
        {
            // Minio SDK does not set aws-chunked content encoding as it should
            hasAwsChunkedEncoding = true;
        }
        else if (payloadHash == streaming_unsigned_payload_trailer)
        {
            // boto3 sets aws-chunked, even though it just uses a normal chunked encoding
            hasAwsChunkedEncoding = false;
        }

        if (cl.empty() || hasAwsChunkedEncoding)
        {
            if (!hasAwsChunkedEncoding)
            {
                const auto transferEncoding = headers->getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_TRANSFER_ENCODING);
                if (transferEncoding != "chunked")
                {
                    XLOGF(INFO, "Content-Length header not set and transfer encoding is not chunked");
                    ResponseBuilder(downstream())
                        .status(400, "Bad request")
                        .body("Content-Length header not set and transfer encoding is not chunked")
                        .sendWithEOM();
                    return;
                }
            }

            awsChunkedEncoding = std::make_unique<AwsChunkedEncoding>();
            const auto decodedContentLength = headers->getHeaders().getSingleOrEmpty("x-amz-decoded-content-length");
            if (!decodedContentLength.empty())
            {
                cl = decodedContentLength;
            }

            if (hasAwsChunkedEncoding)
            {
                awsChunkedEncoding->isSigned = true;
                awsChunkedEncoding->evpMdCtx.init(evpSha256);
            }
        }

        if (cl.empty())
        {
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Content-Length header not set")
                .sendWithEOM();
            return;
        }

        const auto remaining = std::atoll(cl.c_str());
        put_remaining = remaining;

        std::string path_str;
        if (!folly::tryUriUnescape(headers->getPathAsStringPiece(), path_str))
        {
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Path cannot be unescaped")
                .sendWithEOM();
            return;
        }

        const auto path = std::string_view(path_str);

        std::string xid;
        if (!headers->getQueryStringAsStringPiece().empty())
        {
            xid = headers->getDecodedQueryParam("x-id");
        }

        bool createBucket = false;
        const auto nextSlash = path.empty() ? std::string::npos : path.find('/', 1);
        const bool onlyBucketInPath = !path.empty() && (nextSlash == std::string::npos || nextSlash == path.size() - 1);
        if (onlyBucketInPath && (xid.empty() || xid == "CreateBucket" || xid == "PutBucketVersioning" || xid == "PutBucketCors" || xid == "PutObjectLockConfiguration"))
        {
            createBucket = true;
            const auto bucketName = path.substr(1, nextSlash == std::string::npos ? std::string::npos : nextSlash - 1);
            keyInfo.key = bucketName;
        }
        else if (!setKeyInfoFromPath(*headers, path,
                                     (headers->hasQueryParam("legal-hold") || headers->hasQueryParam("retention")) ? headers->getQueryParamPtr("versionId") : nullptr, true))
            return;

        const auto copySource = headers->getHeaders().getSingleOrEmpty("x-amz-copy-source");
        const bool copyObject = !createBucket && !copySource.empty();

        const auto resource = fmt::format("arn:aws:s3:::{}", path.substr(1));
        const auto payloadOpt = initPayloadHash(*headers);
        if (!payloadOpt)
            return;
        const auto payload = *payloadOpt;

        const auto currSigPtr = hasAwsChunkedEncoding ? &awsChunkedEncoding->currSig : nullptr;
        const auto stringToSignHeaderPtr = hasAwsChunkedEncoding ? &awsChunkedEncoding->stringToSignHeader : nullptr;
        const auto signingKeyOutput = hasAwsChunkedEncoding ? &awsChunkedEncoding->signingKey : nullptr;

        if (createBucket && headers->hasQueryParam("versioning") && (xid.empty() || xid == "PutBucketVersioning"))
        {
            const auto action = Action::PutBucketVersioning;

            if (!checkSig(this, *headers, payload, resource, action, false, currSigPtr, stringToSignHeaderPtr, signingKeyOutput) || (currSigPtr != nullptr && currSigPtr->empty()))
            {
                XLOGF(INFO, "Unauthorized PutBucketVersioning: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            request_action = action;
            putBucketVersioning(*headers);
            return;
        }
        else if (!createBucket && headers->hasQueryParam("uploadId") && (xid.empty() || xid == "UploadPart" || xid == "UploadPartCopy"))
        {
            int partNumber = 0;
            const auto& queryParams = headers->getQueryParams();
            const auto partNumberIt = queryParams.find("partNumber");
            if (partNumberIt != queryParams.end())
            {
                try
                {
                    partNumber = std::stoi(partNumberIt->second);
                }
                catch (std::invalid_argument&)
                {
                    partNumber = 0;
                }
                catch (std::out_of_range&)
                {
                    partNumber = 0;
                }
            }
            const auto uploadId = decryptUploadId(headers->getQueryParam("uploadId"));

            if (uploadId.id <= 0)
            {
                XLOGF(INFO, "UploadId param not set in multi-part upload of {}", path);
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("uploadId parameter not set")
                    .sendWithEOM();
                return;
            }

            if (partNumber <= 0 || partNumber > 10000)
            {
                XLOGF(INFO, "PartNumber {} out of range in multi-part upload of {}", partNumber, path);
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("partNumber parameter out of range")
                    .sendWithEOM();
                return;
            }

            const auto actionStr = copyObject ? "UploadPartCopy" : "PutObjectPart";

            XLOGF(DBG0, "{} {} part {} uploadId {} length {}", actionStr, path, partNumber, uploadId.id, remaining);

            const auto action = copyObject ? Action::UploadPartCopy : Action::PutObjectPart;

            if (!xid.empty())
            {
                if ((action == Action::PutObjectPart && xid != "UploadPart") ||
                    (action == Action::UploadPartCopy && xid != "UploadPartCopy"))
                {
                    XLOGF(INFO, "Invalid x-id for {}: {}", action == Action::PutObjectPart ? "put object part" : "upload part copy", xid);
                    ResponseBuilder(downstream())
                        .status(400, "Bad request")
                        .body(fmt::format("Invalid x-id for {}", action == Action::PutObjectPart ? "put object part" : "upload part copy"))
                        .sendWithEOM();
                    return;
                }
            }

            const bool allowPresigned = action == Action::PutObjectPart;

            const auto accessKey = checkSig(this, *headers, payload, resource, action, allowPresigned, currSigPtr, stringToSignHeaderPtr, signingKeyOutput);
            if (!accessKey || (currSigPtr != nullptr && currSigPtr->empty()))
            {
                XLOGF(INFO, "Unauthorized putObjectPart: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            std::optional<CopySource> partCopySource;
            if (copyObject)
            {
                partCopySource = parseCopySource(*headers, *accessKey);
                if (!partCopySource)
                    return;
            }

            try
            {
                const auto contentMd5Base64 = headers->getHeaders().getSingleOrEmpty("Content-MD5");
                if (!contentMd5Base64.empty())
                    contentMd5 = folly::base64Decode(contentMd5Base64);
            }
            catch (const folly::base64_decode_error&)
            {
                XLOGF(INFO, "Invalid base64 in Content-MD5 header in putObjectPart of {}: {}", path, headers->getHeaders().getSingleOrEmpty("Content-MD5"));
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body(s3errorXml(S3ErrorCode::InvalidArgument, "Invalid base64 in Content-MD5 header", resource, ""))
                    .sendWithEOM();
                return;
            }

            if (!initSdkChecksum(*headers, action))
                return;

            request_action = action;
            putObjectPart(*headers, partNumber, uploadId.id, uploadId.nonce, std::move(partCopySource));
            return;
        }
        else if (createBucket && headers->hasQueryParam("cors") && (xid.empty() || xid == "PutBucketCors"))
        {
            const auto action = Action::PutBucketCors;

            if (!checkSig(this, *headers, payload, resource, action, false, currSigPtr, stringToSignHeaderPtr, signingKeyOutput) || (currSigPtr != nullptr && currSigPtr->empty()))
            {
                XLOGF(INFO, "Unauthorized PutBucketCors: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            request_action = action;
            putBucketCors(*headers);
            return;
        }
        else if (createBucket && headers->hasQueryParam("object-lock") && (xid.empty() || xid == "PutObjectLockConfiguration"))
        {
            const auto action = Action::PutBucketObjectLockConfiguration;

            if (!checkSig(this, *headers, payload, resource, action, false, currSigPtr, stringToSignHeaderPtr, signingKeyOutput) || (currSigPtr != nullptr && currSigPtr->empty()))
            {
                XLOGF(INFO, "Unauthorized PutObjectLockConfiguration: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            request_action = action;
            putObjectLockConfiguration(*headers);
            return;
        }
        else if (!createBucket && headers->hasQueryParam("legal-hold") && (xid.empty() || xid == "PutObjectLegalHold"))
        {
            const auto action = Action::PutObjectLegalHold;

            if (!checkSig(this, *headers, payload, resource, action, false, currSigPtr, stringToSignHeaderPtr, signingKeyOutput) || (currSigPtr != nullptr && currSigPtr->empty()))
            {
                XLOGF(INFO, "Unauthorized PutObjectLegalHold: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            request_action = action;
            putObjectLegalHold(*headers);
            return;
        }
        else if (!createBucket && headers->hasQueryParam("retention") && (xid.empty() || xid == "PutObjectRetention"))
        {
            const auto action = Action::PutObjectRetention;

            const auto accessKey = checkSig(this, *headers, payload, resource, action, false, currSigPtr, stringToSignHeaderPtr, signingKeyOutput);
            if (!accessKey || (currSigPtr != nullptr && currSigPtr->empty()))
            {
                XLOGF(INFO, "Unauthorized PutObjectRetention: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            const auto bypassGovernance = checkBypassGovernance(*headers, resource, *accessKey);
            if (!bypassGovernance)
                return;

            request_action = action;
            putObjectRetention(*headers, *bypassGovernance);
            return;
        }

        const auto action = createBucket ? Action::CreateBucket : (copyObject ? Action::CopyObject : Action::PutObject);

        const bool allowPresigned = action == Action::PutObject;

        const auto accessKey = checkSig(this, *headers, payload, resource, action, allowPresigned, currSigPtr, stringToSignHeaderPtr, signingKeyOutput);
        if (!accessKey || (currSigPtr != nullptr && currSigPtr->empty()))
        {
            XLOGF(INFO, "Unauthorized putObject: {}", path);
            ResponseBuilder(downstream())
                .status(403, "Forbidden")
                .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                .sendWithEOM();
            return;
        }

        if (createBucket)
        {
            if (!xid.empty() && xid != "CreateBucket")
            {
                XLOGF(INFO, "Invalid x-id for create bucket: {}", xid);
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Invalid x-id for create bucket")
                    .sendWithEOM();
                return;
            }

            if (folly::trimWhitespace(
                    headers->getHeaders().getSingleOrEmpty("x-amz-bucket-object-lock-enabled")) == "true")
            {
                putObjectLockConfigurationData = std::make_unique<PutObjectLockConfigurationData>();
                putObjectLockConfigurationData->objectLockEnabled = "1";
            }

            request_action = Action::CreateBucket;
            return;
        }

        if (!xid.empty())
        {
            if ((action == Action::PutObject && xid != "PutObject") ||
                (action == Action::CopyObject && xid != "CopyObject"))
            {
                XLOGF(INFO, "Invalid x-id for {}: {}", action == Action::PutObject ? "put object" : "copy object", xid);
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body(fmt::format("Invalid x-id for {}", action == Action::PutObject ? "put object" : "copy object"))
                    .sendWithEOM();
                return;
            }
        }

        std::optional<CopySource> objectCopySource;
        if (copyObject)
        {
            objectCopySource = parseCopySource(*headers, *accessKey);
            if (!objectCopySource)
                return;
        }

        try
        {
            const auto contentMd5Base64 = headers->getHeaders().getSingleOrEmpty("Content-MD5");
            if (!contentMd5Base64.empty())
                contentMd5 = folly::base64Decode(contentMd5Base64);
        }
        catch (const folly::base64_decode_error&)
        {
            XLOGF(INFO, "Invalid base64 in Content-MD5 header in PutObject of {}: {}", path, headers->getHeaders().getSingleOrEmpty("Content-MD5"));
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, "Invalid base64 in Content-MD5 header", resource, ""))
                .sendWithEOM();
            return;
        }

        if (!initSdkChecksum(*headers, action))
            return;

        if (sfs().get_manual_commit() && action == Action::PutObject &&
            path.find(c_commit_uuid) != std::string::npos)
        {
            XLOGF(DBG0, "PutObject {} COMMIT", path);

            manualCommit(*headers);
            // Don't handle EOM
            request_action = Action::HeadObject;
            return;
        }

        if (FLAGS_with_stop_command &&
            action == Action::PutObject &&
            path.find(c_stop_uuid) != std::string::npos)
        {
            XLOGF(DBG0, "PutObject {} STOP", path);
#ifndef NDEBUG
            stopChecks();
#endif
            ResponseBuilder(downstream())
                .status(200, "OK")
                .body("Server is stopping")
                .sendWithEOM();
            // Don't handle EOM
            request_action = Action::HeadObject;

            if (path.find(c_stop_uuid_fast) != std::string::npos)
            {
                _exit(0);
            }
            else
            {
                runInCpuThreadFireAndForget([]
                                            { stopServer(); });
            }
            return;
        }

        bool invalidMetadataValues = false;
        objMetadata = ObjMetadata::fromHeaders(*headers, invalidMetadataValues);
        if (invalidMetadataValues)
        {
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body("Invalid metadata values")
                .sendWithEOM();
            return;
        }

        if (!parseObjectLockHeaders(*headers, resource, *accessKey))
            return;

        parseMatchInfo(*headers, false, false);

        // Early check before upload. Decided again before queueing
        if (!keyInfo.withVersioning())
            addProtectedCheck(false);

        XLOGF(DBG0, "PutObject {} length {}", path, remaining);

        request_action = action;
        putObject(*headers, std::move(objectCopySource));
        return;
    }
    else if (headers->getMethod() == HTTPMethod::DELETE)
    {
        std::string path_str;
        if (!folly::tryUriUnescape(headers->getPathAsStringPiece(), path_str))
        {
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Path cannot be unescaped")
                .sendWithEOM();
            return;
        }

        const auto path = std::string_view(path_str);
        bool isDeleteBucket = false;
        const auto uploadId = headers->getQueryParam("uploadId");
        const auto abortMultipart = !uploadId.empty();
        const auto nextSlash = path.empty() ? std::string::npos : path.find('/', 1);
        if (!path.empty() && (nextSlash == std::string::npos || nextSlash == path.size() - 1))
        {
            isDeleteBucket = true;
            const auto bucketName = path.substr(1, nextSlash == std::string::npos ? std::string::npos : nextSlash - 1);
            keyInfo.key = bucketName;
        }

        const auto resource = fmt::format("arn:aws:s3:::{}", path.substr(1));
        const auto deleteCors = isDeleteBucket && headers->hasQueryParam("cors");
        const auto action = abortMultipart ? Action::AbortMultipartUpload
                                           : (deleteCors ? Action::PutBucketCors : (isDeleteBucket ? Action::DeleteBucket : Action::DeleteObject));

        // TODO: Double-check that pre-signed delete is possible
        const auto accessKey = checkSig(this, *headers, "", resource, action, true);
        if (!accessKey)
        {
            XLOGF(INFO, "Unauthorized delete object: {}", path);
            ResponseBuilder(downstream())
                .status(403, "Forbidden")
                .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                .sendWithEOM();
            return;
        }

        if (!isDeleteBucket && !setKeyInfoFromPath(*headers, path, abortMultipart ? nullptr : headers->getQueryParamPtr("versionId"), true))
            return;

        bool bypassGovernance = false;
        if (action == Action::DeleteObject)
        {
            const auto bypass = checkBypassGovernance(*headers, resource, *accessKey);
            if (!bypass)
                return;
            bypassGovernance = *bypass;
        }

        request_action = deleteCors ? Action::DeleteBucketCors : action;

        parseMatchInfo(*headers, true, true);

        XLOGF(INFO, "Delete {}", path);

        if (abortMultipart)
            abortMultipartUpload(*headers, uploadId);
        else if (deleteCors)
            deleteBucketCors();
        else if (isDeleteBucket)
            deleteBucket(*headers);
        else
            deleteObject(*headers, bypassGovernance);
    }
    else if (headers->getMethod() == HTTPMethod::POST)
    {
        std::string path_str;
        if (!folly::tryUriUnescape(headers->getPathAsStringPiece(), path_str))
        {
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Path cannot be unescaped")
                .sendWithEOM();
            return;
        }

        const auto path = std::string_view(path_str);

        if (headers->hasQueryParam("delete"))
        {
            std::string cl = headers->getHeaders().getSingleOrEmpty(
                proxygen::HTTP_HEADER_CONTENT_LENGTH);
            if (cl.empty())
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Content-Length header not set")
                    .sendWithEOM();
                return;
            }

            if (path.size() <= 1)
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Bucket not found in path")
                    .sendWithEOM();
                return;
            }

            const auto resource = fmt::format("arn:aws:s3:::{}", path.substr(1));
            const auto payloadOpt = initPayloadHash(*headers);
            if (!payloadOpt)
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("No payload hash present")
                    .sendWithEOM();
                return;
            }
            const auto payload = *payloadOpt;

            const auto bucketName = path[path.size() - 1] == '/' ? path.substr(1, path.size() - 2) : path.substr(1);

            const auto accessKey = checkSig(this, *headers, payload, resource, Action::DeleteObjects, true);
            if (!accessKey)
            {
                XLOGF(INFO, "Unauthorized delete object: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            const auto bucketInfo = buckets::getBucketInfo(bucketName);
            if (!bucketInfo)
            {
                XLOGF(INFO, "Bucket {} not found", bucketName);
                ResponseBuilder(downstream())
                    .status(404, "Not found")
                    .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucketName, ""))
                    .sendWithEOM();
                return;
            }

            setCorsAllowOrigin(*headers, *bucketInfo);

            keyInfo.bucketId = bucketInfo->id;
            keyInfo.versioning = bucketInfo->versioning;

            if (!evpMdCtx.init(evpMd5))
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body(s3errorXml(S3ErrorCode::InternalError, "Could not init MD5 content hash", bucketName, ""))
                    .sendWithEOM();
                return;
            }

            request_action = Action::DeleteObjects;
            put_remaining = std::atoll(cl.c_str());

            xmlBody.init();
            if (xmlBody.parser == nullptr)
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body(s3errorXml(S3ErrorCode::InternalError, "Could not init XML parser", bucketName, ""))
                    .sendWithEOM();
                return;
            }

            deleteObjectsData = std::make_unique<DeleteObjectsData>();
            deleteObjectsData->accessKey = *accessKey;
            deleteObjectsData->bypassGovernanceRequested = bypassGovernanceRequested(*headers);
            XML_SetUserData(xmlBody.parser, deleteObjectsData.get());

            XML_SetElementHandler(xmlBody.parser, deleteObjectsXmlElementStart, deleteObjectsXmlElementEnd);
            XML_SetCharacterDataHandler(xmlBody.parser, deleteObjectsXmlCharData);

            XLOGF(INFO, "Delete objects in bucket {}", bucketName);
            return;
        }

        const std::string uploadsStr = "uploads";

        if (headers->getQueryStringAsStringPiece() == uploadsStr ||
            headers->hasQueryParam("uploads"))
        {
            if (!setKeyInfoFromPath(*headers, path, nullptr, true))
                return;

            const auto resource = fmt::format("arn:aws:s3:::{}", path.substr(1));
            const auto action = Action::CreateMultipartUpload;

            const auto accessKey = checkSig(this, *headers, "", resource, action, true);
            if (!accessKey)
            {
                XLOGF(INFO, "Unauthorized create multi-part upload: {}", path);
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", resource, ""))
                    .sendWithEOM();
                return;
            }

            bool invalidMetadataValues = false;
            objMetadata = ObjMetadata::fromHeaders(*headers, invalidMetadataValues);
            if (invalidMetadataValues)
            {
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Invalid metadata values")
                    .sendWithEOM();
                return;
            }

            if (!parseObjectLockHeaders(*headers, resource, *accessKey))
                return;

            if (!initSdkChecksum(*headers, action))
                return;

            request_action = Action::CreateMultipartUpload;

            XLOGF(INFO, "Multi-part upload of {}", keyInfo.key);
            createMultipartUpload(*headers);
            return;
        }
        else if (headers->hasQueryParam("uploadId"))
        {
            if (!setKeyInfoFromPath(*headers, path, nullptr, true))
                return;

            const auto payloadOpt = initPayloadHash(*headers);
            if (!payloadOpt)
                return;
            const auto payload = *payloadOpt;

            const auto action = Action::CompleteMultipartUpload;
            if (!checkSig(this, *headers, payload, "", action, true))
            {
                XLOGF(INFO, "Unauthorized complete multi-part upload");
                ResponseBuilder(downstream())
                    .status(403, "Forbidden")
                    .body(s3errorXml(S3ErrorCode::AccessDenied, "", "", ""))
                    .sendWithEOM();
                return;
            }

            const auto uploadId = decryptUploadId(headers->getQueryParam("uploadId"));

            if (uploadId.id <= 0)
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("UploadId parameter not found")
                    .sendWithEOM();
                return;
            }

            std::string cl = headers->getHeaders().getSingleOrEmpty(
                proxygen::HTTP_HEADER_CONTENT_LENGTH);
            if (cl.empty())
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Content-Length header not set")
                    .sendWithEOM();
                return;
            }
            if (!initSdkChecksum(*headers, action))
                return;
            put_remaining = std::atoll(cl.c_str());
            request_action = action;
            xmlBody.init();
            if (xmlBody.parser == nullptr)
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Could not init XML parser")
                    .sendWithEOM();
                return;
            }
            multiPartUploadData = std::make_unique<MultiPartUploadData>();
            multiPartUploadData->uploadId = uploadId;

            XML_SetUserData(xmlBody.parser, multiPartUploadData.get());

            XML_SetElementHandler(xmlBody.parser, multiPartUploadXmlElementStart, multiPartUploadXmlElementEnd);
            XML_SetCharacterDataHandler(xmlBody.parser, multiPartUploadXmlCharData);

            parseMatchInfo(*headers, false, false);

            // Early check before upload. Decided again before queueing
            if (!keyInfo.withVersioning())
                addProtectedCheck(false);

            XLOGF(INFO, "Complete multi-part upload of {} uploadId {}", keyInfo.key, uploadId.id);
        }
        else
        {
            std::string cl = headers->getHeaders().getSingleOrEmpty(
                proxygen::HTTP_HEADER_CONTENT_LENGTH);
            if (cl.empty())
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Content-Length header not set")
                    .sendWithEOM();
                return;
            }

            try
            {
                put_remaining = std::atoll(cl.c_str());
            }
            catch (const std::exception& e)
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Invalid Content-Length header")
                    .sendWithEOM();
                return;
            }

            const auto contentTypeStr = headers->getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_CONTENT_TYPE);
            const std::string_view contentType(contentTypeStr);

            const auto paramsStart = contentType.find(';');
            if (paramsStart == std::string::npos)
            {
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Content-Type must be multipart/form-data with a boundary for POST requests (1)")
                    .sendWithEOM();
                return;
            }

            const auto contentTypeMain = contentType.substr(0, paramsStart);
            if (folly::trimWhitespace(contentTypeMain) != "multipart/form-data")
            {
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Content-Type must be multipart/form-data with a boundary for POST requests (2)")
                    .sendWithEOM();
                return;
            }

            const auto paramsStr = contentType.substr(paramsStart + 1);

            const auto eqPos = paramsStr.find('=');
            if (eqPos == std::string::npos)
            {
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Content-Type must be multipart/form-data with a boundary for POST requests (3)")
                    .sendWithEOM();
                return;
            }

            const auto paramName = folly::trimWhitespace(paramsStr.substr(0, eqPos));
            const auto paramValue = folly::trimWhitespace(paramsStr.substr(eqPos + 1));

            if (paramName != "boundary" || paramValue.empty())
            {
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body("Content-Type must be multipart/form-data with a boundary for POST requests (4)")
                    .sendWithEOM();
                return;
            }

            if (path.empty())
            {
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Path empty when getting key info")
                    .sendWithEOM();
                return;
            }

            auto bucketName = path.substr(1);
            if (bucketName.ends_with('/'))
                bucketName.remove_suffix(1);

            const auto bucketInfoOpt = buckets::getBucketInfo(bucketName);
            if (!bucketInfoOpt)
            {
                XLOGF(INFO, "Bucket of {} not found", path);
                ResponseBuilder(downstream())
                    .status(404, "Not found")
                    .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucketName, ""))
                    .sendWithEOM();
                return;
            }

            const auto& bucketInfo = bucketInfoOpt.value();

            setCorsAllowOrigin(*headers, bucketInfo);

            keyInfo.bucketId = bucketInfo.id;
            keyInfo.version = 0;
            keyInfo.versioning = bucketInfo.versioning;
            request_action = Action::PostObject;
            postObjectData = std::make_unique<PostObjectData>(std::string(paramValue));
            postObjectData->rfc1867Codec.setCallback(this);
            return;
        }
    }
    else if (headers->getMethod() == HTTPMethod::OPTIONS)
    {
        std::string path_str;
        if (!folly::tryUriUnescape(headers->getPathAsStringPiece(), path_str))
        {
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Path cannot be unescaped")
                .sendWithEOM();
            return;
        }

        const auto path = std::string_view(path_str);

        const auto nextSlash = path.empty() ? std::string::npos : path.find('/', 1);
        const bool onlyBucketInPath = !path.empty() && (nextSlash == std::string::npos || nextSlash == path.size() - 1);
        if (onlyBucketInPath)
        {
            const auto bucketName = path.substr(1, nextSlash == std::string::npos ? std::string::npos : nextSlash - 1);
            keyInfo.key = bucketName;

            const auto bucketId = buckets::getBucket(bucketName);
            if (!bucketId)
            {
                XLOGF(INFO, "Bucket {} not found", bucketName);
                ResponseBuilder(downstream())
                    .status(404, "Not found")
                    .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucketName, ""))
                    .sendWithEOM();
                return;
            }

            keyInfo.bucketId = *bucketId;
        }
        else if (!setKeyInfoFromPath(*headers, path, nullptr, false))
            return;

        XLOGF(INFO, "Options {}", path);

        optionsObject(*headers);
    }
}

bool S3Handler::setKeyInfoFromPath(proxygen::HTTPMessage& headers, const std::string_view path, const std::string* versionId, const bool setCorsHeader)
{
    const bool isHead = headers.getMethod() == HTTPMethod::HEAD;

    if (path.empty())
    {
        XLOGF(INFO, "Path empty when getting key info");
        ResponseBuilder resp(downstream());
        resp.status(500, "Internal error");
        sendWithBody(resp, isHead, s3errorXml(S3ErrorCode::InternalError, "Path is empty", "", ""));
        return false;
    }

    int64_t version = 0;
    if (versionId)
    {
        const auto decVersion = _sfs.decrypt_version(*versionId);
        if (!decVersion)
        {
            XLOGF(INFO, "Version {} cannot be decrypted when getting key info", *versionId);
            ResponseBuilder resp(downstream());
            resp.status(400, "Bad request");
            sendWithBody(resp, isHead, s3errorXml(S3ErrorCode::InvalidArgument, "Invalid version id specified", path, ""));
            return false;
        }
        version = *decVersion;
    }

    const auto bucketEnd = path.find_first_of('/', 1);

    if (bucketEnd == std::string::npos)
    {
        XLOGF(INFO, "Could not find bucket in path {}", path);
        ResponseBuilder resp(downstream());
        resp.status(500, "Internal error");
        sendWithBody(resp, isHead, s3errorXml(S3ErrorCode::InternalError, "Could not find bucket in path", "", ""));
        return false;
    }

    const auto bucketName = path.substr(1, bucketEnd - 1);
    const auto keyStr = path.substr(bucketEnd + 1);

    const auto bucketInfoOpt = buckets::getBucketInfo(bucketName);
    if (!bucketInfoOpt)
    {
        XLOGF(INFO, "Bucket of {} not found", path);
        ResponseBuilder resp(downstream());
        resp.status(404, "Not found");
        sendWithBody(resp, isHead, s3errorXml(S3ErrorCode::NoSuchBucket, "", bucketName, ""));
        return false;
    }

    const auto& bucketInfo = bucketInfoOpt.value();

    if (setCorsHeader)
    {
        setCorsAllowOrigin(headers, bucketInfo);
    }

    keyInfo.bucketId = bucketInfo.id;
    keyInfo.key = keyStr;
    keyInfo.version = version;
    keyInfo.versioning = bucketInfo.versioning;

    return true;
}

void S3Handler::listObjects(proxygen::HTTPMessage& headers, const std::string& bucket)
{
    assertRequestOwner();
    auto bucketInfoOpt = buckets::getBucketInfo(bucket);
    if (!bucketInfoOpt)
    {
        if (headers.getMethod() == HTTPMethod::HEAD)
        {
            ResponseBuilder(downstream())
                .status(404, "Not found")
                .sendWithEOM();
        }
        else
        {
            ResponseBuilder(downstream())
                .status(404, "Not found")
                .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucket, ""))
                .sendWithEOM();
        }
        return;
    }
    else if (headers.getMethod() == HTTPMethod::HEAD)
    {
        ResponseBuilder(downstream())
            .status(200, "OK")
            .sendWithEOM();
        return;
    }

    const auto bucketInfo = bucketInfoOpt.value();

    keyInfo.bucketId = bucketInfo.id;
    keyInfo.versioning = bucketInfo.versioning;

    const auto listType = headers.getQueryParam("list-type");
    if (request_action == Action::ListObjects && listType == "2")
    {
        listObjectsV2(headers, bucket, bucketInfo.id);
        return;
    }
    else if (!listType.empty())
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Unknown list type", bucket, ""))
            .sendWithEOM();
        return;
    }

    const auto listPartial = request_action == Action::ListMultipartUploads;
    const auto listVersions = request_action == Action::ListObjectVersions;

    const auto marker = (listPartial || listVersions) ? headers.getDecodedQueryParam("key-marker") : headers.getDecodedQueryParam("marker");
    const auto maxKeys = listPartial ? headers.getIntQueryParam("max-uploads", 1000) : headers.getIntQueryParam("max-keys", 1000);
    const auto prefix = headers.hasQueryParam("prefix") ? std::make_optional(headers.getDecodedQueryParam("prefix")) : std::nullopt;
    const auto delimiter = headers.getDecodedQueryParam("delimiter");
    const auto uploadIdMarkerStr = listPartial ? headers.getDecodedQueryParam("upload-id-marker") : (listVersions ? headers.getDecodedQueryParam("version-id-marker") : std::string());
    const auto encodingType = headers.getDecodedQueryParam("encoding-type");
    const bool urlEncode = encodingType == "url";

    if (encodingType != "" && encodingType != "url")
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Unknown encoding type", bucket, ""))
            .sendWithEOM();
        return;
    }

    if (delimiter.size() > 1)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Delimiter has more than one char", bucket, ""))
            .sendWithEOM();
        return;
    }

    auto evb = folly::EventBaseManager::get()->getEventBase();

    runInCpuThread(self,
                   [evb, marker, maxKeys, prefix, delimiter, bucket, bucketId = bucketInfo.id, uploadIdMarkerStr, urlEncode](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       self->listObjects(evb, self, marker, std::max(0, std::min(10000, maxKeys)), prefix, std::nullopt, delimiter, bucketId, false, bucket, uploadIdMarkerStr, urlEncode);
                   });
}

void S3Handler::listObjectsV2(proxygen::HTTPMessage& headers, const std::string& bucket, const int64_t bucketId)
{
    assertRequestOwner();
    const auto continuationToken = headers.getDecodedQueryParam("continuation-token");
    const auto maxKeys = headers.getIntQueryParam("max-keys", 1000);
    const auto prefix = headers.hasQueryParam("prefix") ? std::make_optional(headers.getDecodedQueryParam("prefix")) : std::nullopt;
    const auto delimiter = headers.getDecodedQueryParam("delimiter");
    const auto startAfter = headers.hasQueryParam("start-after") ? std::make_optional(headers.getDecodedQueryParam("start-after")) : std::nullopt;
    const auto encodingType = headers.getDecodedQueryParam("encoding-type");
    const bool urlEncode = encodingType == "url";

    if (encodingType != "" && encodingType != "url")
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Unknown encoding type", bucket, ""))
            .sendWithEOM();
        return;
    }

    if (delimiter.size() > 1)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Delimiter has more than one char", bucket, ""))
            .sendWithEOM();
        return;
    }

    std::string marker;
    if (!folly::unhexlify(continuationToken, marker))
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Cannot decode continuation token", bucket, ""))
            .sendWithEOM();
        return;
    }

    auto evb = folly::EventBaseManager::get()->getEventBase();

    runInCpuThread(self,
                   [evb, marker, maxKeys, prefix, startAfter, delimiter, bucket, bucketId, urlEncode](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       self->listObjects(evb, self, marker, std::max(0, std::min(10000, maxKeys)), prefix, startAfter, delimiter, bucketId, true, bucket, std::string(), urlEncode);
                   });
}

void S3Handler::getBucketLocation(proxygen::HTTPMessage& headers, const std::string& bucket)
{
    responseBuilderWithCors(200, "OK")
        .header(proxygen::HTTP_HEADER_CONTENT_TYPE, "application/xml")
        .body(fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
                          "<LocationConstraint xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">"
                          "{}"
                          "</LocationConstraint>",
                          FLAGS_aws_region))
        .sendWithEOM();
}

void S3Handler::getBucketVersioning(proxygen::HTTPMessage& headers, const std::string& bucket)
{
    const auto bucketInfoOpt = buckets::getBucketInfo(bucket);
    if (!bucketInfoOpt)
    {
        responseBuilderWithCors(404, "Not found")
            .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucket, ""))
            .sendWithEOM();
        return;
    }

    const auto& bucketInfo = bucketInfoOpt.value();

    responseBuilderWithCors(200, "OK")
        .header(proxygen::HTTP_HEADER_CONTENT_TYPE, "application/xml")
        .body(fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                          "<VersioningConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n"
                          "\t<Status>{}</Status>\n"
                          "</VersioningConfiguration>",
                          buckets::versioningStateToStr(bucketInfo.versioning)))
        .sendWithEOM();
}

void S3Handler::getBucketObjectLockConfiguration(proxygen::HTTPMessage& headers, const std::string& bucket)
{
    const auto bucketInfoOpt = buckets::getBucketInfo(bucket);
    if (!bucketInfoOpt)
    {
        responseBuilderWithCors(404, "Not found")
            .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucket, ""))
            .sendWithEOM();
        return;
    }

    if (!bucketInfoOpt->objectLockEnabled)
    {
        responseBuilderWithCors(404, "Not found")
            .body(s3errorXml(S3ErrorCode::ObjectLockConfigurationNotFoundError, "", bucket, ""))
            .sendWithEOM();
        return;
    }

    responseBuilderWithCors(200, "OK")
        .header(proxygen::HTTP_HEADER_CONTENT_TYPE, "application/xml")
        .body("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
              "<ObjectLockConfiguration xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n"
              "\t<ObjectLockEnabled>Enabled</ObjectLockEnabled>\n"
              "</ObjectLockConfiguration>")
        .sendWithEOM();
}

void S3Handler::getBucketCors(proxygen::HTTPMessage& headers, const std::string& bucket)
{
    const auto bucketInfoOpt = buckets::getBucketInfo(bucket);
    if (!bucketInfoOpt)
    {
        responseBuilderWithCors(404, "Not found")
            .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucket, ""))
            .sendWithEOM();
        return;
    }

    const auto& bucketInfo = bucketInfoOpt.value();

    if (bucketInfo.corsRules.empty())
    {
        responseBuilderWithCors(404, "Not found")
            .body(s3errorXml(S3ErrorCode::NoSuchCORSConfiguration, "", bucket, ""))
            .sendWithEOM();
        return;
    }

    std::string corsRulesXml;

    for (const auto& rule : bucketInfo.corsRules)
    {
        corsRulesXml += "\t<CORSRule>\n";
        for (const auto& origin : rule.allowedOrigins)
            corsRulesXml += fmt::format("\t\t<AllowedOrigin>{}</AllowedOrigin>\n", escapeXML(origin));
        for (const auto& method : rule.allowedMethods)
            corsRulesXml += fmt::format("\t\t<AllowedMethod>{}</AllowedMethod>\n", escapeXML(method));
        for (const auto& header : rule.exposeHeaders)
            corsRulesXml += fmt::format("\t\t<ExposeHeader>{}</ExposeHeader>\n", escapeXML(header));
        for (const auto& header : rule.allowedHeaders)
            corsRulesXml += fmt::format("\t\t<AllowedHeader>{}</AllowedHeader>\n", escapeXML(header));

        if (!rule.id.empty())
            corsRulesXml += fmt::format("\t\t<ID>{}</ID>\n", escapeXML(rule.id));
        if (!rule.maxAgeSeconds.empty())
            corsRulesXml += fmt::format("\t\t<MaxAgeSeconds>{}</MaxAgeSeconds>\n", escapeXML(rule.maxAgeSeconds));

        corsRulesXml += "\t</CORSRule>\n";
    }

    responseBuilderWithCors(200, "OK")
        .header(proxygen::HTTP_HEADER_CONTENT_TYPE, "application/xml")
        .body(fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                          "<CORSConfiguration>"
                          "{}"
                          "</CORSConfiguration>",
                          corsRulesXml))
        .sendWithEOM();
}

void S3Handler::listBuckets(proxygen::HTTPMessage& headers, std::string accessKey)
{
    assertRequestOwner();
    request_action = Action::ListBuckets;
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb, accessKey = std::move(accessKey)](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       self->listBuckets(evb, self, std::move(accessKey));
                   });
}

void S3Handler::listBuckets(folly::EventBase* evb, std::shared_ptr<S3Handler> self, std::string accessKey)
{
    const auto buckets = buckets::getBucketNames();

    std::string resp;
    resp.reserve(80 + buckets.objects.size() * 90 + 40);

    resp += "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            "<ListAllMyBucketsResult>\n"
            "\t<Buckets>\n";

    for (const auto& bucket : buckets.objects)
    {
        if (isAuthorized("arn:aws:s3:::" + bucket.name, Action::ListBuckets, accessKey))
        {
            const auto bucketName = escapeXML(bucket.name);
            const auto creationDate = format_last_modified(bucket.created);
            resp += fmt::format("\t\t<Bucket><Name>{}</Name>"
                                "<BucketArn>arn:aws:s3:::{}</BucketArn>"
                                "<CreationDate>{}</CreationDate>"
                                "<BucketRegion>{}</BucketRegion>"
                                "</Bucket>\n",
                                bucketName, bucketName, creationDate, FLAGS_aws_region);
        }
    }

    resp += "\t</Buckets>\n"
            "</ListAllMyBucketsResult>";

    runInHttpThreadWithOwner(evb, self, [resp = std::move(resp)](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                             {
                        self->assertActive();
                        self->responseBuilderWithCors(200, "OK")
                            .header(proxygen::HTTP_HEADER_CONTENT_TYPE, "application/xml")
                            .header(proxygen::HTTP_HEADER_CONTENT_LENGTH, std::to_string(resp.size()))
                            .body(std::move(resp))
                            .sendWithEOM(); });
}

void S3Handler::getCommitObject(proxygen::HTTPMessage& headers)
{
    const auto runtime_id = sfs().get_runtime_id();
    if (request_action == Action::HeadObject)
    {
        XLOGF(DBG0, "Head commit object, runtime id size {}", runtime_id.size());
        auto resp = std::move(responseBuilderWithCors(200, "OK").header(proxygen::HTTP_HEADER_CONTENT_LENGTH, std::to_string(runtime_id.size())));
        // Work-around for it not setting the Content-Length header properly for HEAD requests
        downstream()->sendHeaders(*const_cast<HTTPMessage*>(resp.getHeaders()));
        downstream()->sendEOM();
        return;
    }

    XLOGF(DBG0, "Get commit object, runtime id size {}", runtime_id.size());

    responseBuilderWithCors(200, "OK")
        .header(proxygen::HTTP_HEADER_CONTENT_LENGTH, std::to_string(runtime_id.size()))
        .header(proxygen::HTTP_HEADER_CONTENT_TYPE, "binary/octet-stream")
        .body(runtime_id)
        .sendWithEOM();
}

bool S3Handler::parseMultipartInfo(const std::string& md5sum, int64_t& totalLen,
                                   std::unique_ptr<MultiPartDownloadData>& multiPartDownloadData, std::unique_ptr<ObjMetadata>* objMetadata, std::unique_ptr<PayloadHashBase>* sdkChecksumHash)
{
#ifdef ALLOW_LEGACY_MD5SUM
    if (md5sum.size() == MD5_DIGEST_LENGTH || md5sum.empty())
    {
        return true;
    }
#endif

    CRData rdata(md5sum.data(), md5sum.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return false;

    const auto itypeFlags = itype;
    itype = itype & ~metadata_known_flags;

    // Without objMetadata, the metadata is still parsed if the data is stored inline (for the size)
    if (itype == metadata_object && (objMetadata || (itypeFlags & metadata_flag_with_inline_data)))
    {
        assert(!objMetadata || sdkChecksumHash);

        if (!rdata.incrementPtr(MD5_DIGEST_LENGTH))
            return false;

        std::unique_ptr<ObjMetadata> tmpObjMetadata;
        auto& outObjMetadata = objMetadata ? *objMetadata : tmpObjMetadata;
        if (itypeFlags & metadata_flag_has_obj_metadata)
        {
            outObjMetadata = std::make_unique<ObjMetadata>();
            if (!outObjMetadata->deserialize(rdata, itypeFlags))
            {
                outObjMetadata = nullptr;
                return false;
            }

            if (outObjMetadata->inlineData)
                totalLen = static_cast<int64_t>(outObjMetadata->inlineData->size());
        }

        if (objMetadata && (itypeFlags & metadata_flag_with_checksum))
        {
            if (!deserializeSdkChecksum(rdata, *sdkChecksumHash, true))
                return false;
        }

        return true;
    }
    else if (itype == metadata_object || itype == metadata_tombstone)
    {
        return true;
    }

    assert(itype == metadata_multipart_object);

    if (itype != metadata_multipart_object)
        return false;

    multiPartDownloadData = std::make_unique<MultiPartDownloadData>();
    if (rdata.getLeft() >= MD5_DIGEST_LENGTH)
    {
        multiPartDownloadData->etag.assign(rdata.getCurrDataPtr(), MD5_DIGEST_LENGTH);
        rdata.incrementPtr(MD5_DIGEST_LENGTH);
    }

    if (!rdata.getVarInt(&multiPartDownloadData->uploadId))
        return false;

    if (!rdata.getVarInt(&multiPartDownloadData->numParts))
        return false;

    if (multiPartDownloadData->numParts < 0)
        return false;

    totalLen = 0;
    int64_t numParts = 0;
    int64_t size, start, len;
    while (rdata.getVarInt(&size) &&
           rdata.getVarInt(&start) &&
           rdata.getVarInt(&len))
    {
        numParts += len;
        totalLen += len * size;
        MultiPartDownloadData::PartExt ext{ .size = size, .start = static_cast<int>(start), .len = static_cast<int>(len) };
        multiPartDownloadData->exts.emplace_back(std::move(ext));

        if (numParts == multiPartDownloadData->numParts)
            break;
    }

    if (numParts != multiPartDownloadData->numParts)
        return false;

    if (objMetadata &&
        (itypeFlags & metadata_flag_has_obj_metadata))
    {
        *objMetadata = std::make_unique<ObjMetadata>();
        if (!(*objMetadata)->deserialize(rdata, itypeFlags))
        {
            *objMetadata = nullptr;
            return false;
        }
    }

    if (sdkChecksumHash &&
        (itypeFlags & metadata_flag_with_checksum))
    {
        if (!deserializeSdkChecksum(rdata, *sdkChecksumHash, true))
            return false;
    }

    return true;
}

std::string S3Handler::getEtag(const std::string& md5sum)
{
#ifdef ALLOW_LEGACY_MD5SUM
    if (md5sum.size() == MD5_DIGEST_LENGTH || md5sum.empty())
    {
        return md5sum;
    }
#endif

    if (md5sum.empty())
        return std::string();

    CRData rdata(md5sum.data(), md5sum.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return std::string();

    itype = itype & ~metadata_known_flags;

    if (itype == metadata_tombstone)
        return std::string();

    if (itype != metadata_multipart_object && itype != metadata_object)
    {
        assert(false);
        return std::string();
    }

    std::string etag;

    if (rdata.getLeft() >= MD5_DIGEST_LENGTH)
    {
        etag.assign(rdata.getCurrDataPtr(), MD5_DIGEST_LENGTH);
        rdata.incrementPtr(MD5_DIGEST_LENGTH);
    }

    if (itype == metadata_object)
    {
        return fmt::format("\"{}\"", folly::hexlify(etag));
    }

    int64_t uploadId, numParts;

    if (!rdata.getVarInt(&uploadId))
        return fmt::format("\"{}\"", folly::hexlify(etag));

    if (!rdata.getVarInt(&numParts))
        return fmt::format("\"{}\"", folly::hexlify(etag));

    return fmt::format("\"{}-{}\"", folly::hexlify(etag), numParts);
}

bool S3Handler::computeMd5() const
{
    // MD5 is still needed to verify Content-MD5 if ETag is not the MD5
    return !FLAGS_disable_md5_etag || !contentMd5.empty();
}

std::string S3Handler::getEtagParsedMultipart(const std::string& md5sum)
{
    if (multiPartDownloadData)
        return fmt::format("\"{}-{}\"", folly::hexlify(multiPartDownloadData->etag), multiPartDownloadData->numParts);
    else
        return fmt::format("\"{}\"", folly::hexlify(md5sum));
}

void S3Handler::manualCommit(proxygen::HTTPMessage& headers)
{
    assertRequestOwner();
    if (put_remaining > 0)
    {
        XLOGF(WARN, "put_remaining > 0 for key {}: {}", keyInfo.key, put_remaining.load(std::memory_order_relaxed));
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "put_remaining > 0", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       bool b = self->sfs().commit(false, -1, FLAGS_pre_sync_commit);

                       {
                           if (!b)
                           {
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Commit error");
                           }
                           else
                           {
                               self->sendResponse(evb, self, 200, "OK");
                           }
                       }
                   });
}

std::pair<int64_t, int64_t> parseRange(const std::string_view range, int64_t fileSize)
{
    if (range.empty())
        return std::make_pair(0, fileSize);

    int64_t start = -1;
    int64_t end = -1;
    if (!range.starts_with("bytes="))
        return std::make_pair(start, end);
    if (range.find(',') != std::string::npos)
        return std::make_pair(start, end);

    const auto byteRange = range.substr(6);
    const auto dashPos = byteRange.find("-");
    if (dashPos == std::string::npos)
        return std::make_pair(start, end);

    try
    {
        auto startStr = std::string(byteRange.substr(0, dashPos));
        auto endStr = std::string(byteRange.substr(dashPos + 1));
        if (startStr.empty() && !endStr.empty())
        {
            start = fileSize - std::stoll(endStr);
            end = fileSize;
        }
        else if (!startStr.empty() && endStr.empty())
        {
            start = std::stoll(startStr);
            end = fileSize;
        }
        else
        {
            start = std::stoll(startStr);
            end = std::stoll(endStr) + 1;
        }
    }
    catch (const std::exception&)
    {
        XLOGF(INFO, "Error parsing range header {}", range);
        start = -1;
        return std::make_pair(start, end);
    }

    return std::make_pair(start, end);
}

bool S3Handler::parseResponseOverrides(proxygen::HTTPMessage& headers, const std::string& accessKey)
{
    const std::pair<const char*, std::optional<std::string> ResponseOverrides::*> params[] = {
        { "response-content-type", &ResponseOverrides::contentType },
        { "response-content-language", &ResponseOverrides::contentLanguage },
        { "response-expires", &ResponseOverrides::expires },
        { "response-cache-control", &ResponseOverrides::cacheControl },
        { "response-content-disposition", &ResponseOverrides::contentDisposition },
        { "response-content-encoding", &ResponseOverrides::contentEncoding },
    };

    for (const auto& [paramName, member] : params)
    {
        const auto escapedVal = headers.getQueryParamPtr(paramName);
        if (escapedVal == nullptr)
            continue;

        std::optional<std::string> val;
        try
        {
            val = folly::uriUnescape<std::string>(*escapedVal, folly::UriEscapeMode::QUERY);
        }
        catch (const std::invalid_argument&)
        {
        }

        if (!val || std::any_of(val->begin(), val->end(), [](const char ch)
                                { return (static_cast<unsigned char>(ch) < 0x20 && ch != '\t') || ch == 0x7f; }))
        {
            auto resp = responseBuilderWithCors(400, "Bad request");
            sendWithBody(resp, headers.getMethod() == HTTPMethod::HEAD,
                         s3errorXml(S3ErrorCode::InvalidArgument, fmt::format("Invalid value for {}", paramName), fullKeyPath(), ""));
            return false;
        }

        if (accessKey.empty())
        {
            // Like S3, response header overrides are not allowed for anonymous requests
            auto resp = responseBuilderWithCors(400, "Bad request");
            sendWithBody(resp, headers.getMethod() == HTTPMethod::HEAD,
                         s3errorXml(S3ErrorCode::InvalidRequest, "Request specific response headers cannot be used for anonymous GET requests.", fullKeyPath(), ""));
            return false;
        }

        if (!responseOverrides)
            responseOverrides = std::make_unique<ResponseOverrides>();

        (*responseOverrides).*member = *val;
    }

    return true;
}

void S3Handler::getObject(proxygen::HTTPMessage& headers, const std::string& accessKey)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    const auto partNumberStrPtr = headers.getQueryParamPtr("partNumber");
    const auto checksumModeStr = headers.getHeaders().getSingleOrEmpty("x-amz-checksum-mode");

    if (!checksumModeStr.empty() && checksumModeStr != "ENABLED")
    {
        ResponseBuilder resp(downstream());
        resp.status(400, "Bad request");
        sendWithBody(resp, headers.getMethod() == HTTPMethod::HEAD,
                     s3errorXml(S3ErrorCode::InvalidArgument, "Invalid checksum mode", fullKeyPath(), ""));
        return;
    }
    const auto checksumModeEnabled = checksumModeStr == "ENABLED";

    if (!parseResponseOverrides(headers, accessKey))
        return;

    auto prepareFunc =
        [evb, accessKey, range = headers.getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_RANGE), partNumberStr = partNumberStrPtr ? std::optional<std::string>(*partNumberStrPtr) : std::nullopt, checksumModeEnabled](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
    {
        if (FLAGS_test_delay_get_prepare_ms > 0)
            std::this_thread::sleep_for(std::chrono::milliseconds(FLAGS_test_delay_get_prepare_ms));

        unsigned int flags = 0;
        if (self->requestAction() == Action::HeadObject)
            flags |= SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading;
        else
            flags |= SingleFileStorage::ReadAddReadingCallback;

        std::string findPath;

        const auto findNewestVersion = self->keyInfo.withVersioning() && self->keyInfo.version == 0;
        if (findNewestVersion)
        {
            flags |= SingleFileStorage::ReadNewest;
            findPath = make_key(self->keyInfo.key, self->keyInfo.bucketId, std::numeric_limits<int64_t>::max());
        }
        else
        {
            findPath = make_key(self->keyInfo);
        }

        auto res = self->sfs().read_prepare(findPath, flags);

        if (res.err != 0)
        {
            XLOGF(INFO, "Object {} err {}", self->keyInfo.key, res.err);
            {
                if (res.err == ENOENT)
                {
                    const auto bucketName = buckets::getBucketName(self->keyInfo.bucketId);
                    if (isAuthorized(fmt::format("arn:aws:s3:::{}", bucketName), Action::ListObjects, accessKey))
                    {
                        self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                    }
                    else
                    {
                        self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Access is forbidden");
                    }
                }
                else if (res.err == ENOTRECOVERABLE)
                {
                    self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Storage is dead");
                }
                else
                {
                    self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error code: {}", res.err));
                }
            }
            return;
        }
        else if (findNewestVersion)
        {
            findPath = res.key;
            self->keyInfo.version = extractKeyInfoView(findPath).version;
        }

        // Cleanup read
        self->beginPendingCleanup();

        if (!self->parseMultipartInfo(res.md5sum, res.total_len, self->multiPartDownloadData, &self->objMetadata, &self->sdkChecksumHash))
        {
            self->prepareReadCleanup(findPath, res.extents);
            self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Error parsing md5sum data");
            return;
        }

        if (res.md5sum.size() == 1 && res.md5sum[0] == metadata_tombstone)
        {
            self->prepareReadCleanup(findPath, res.extents);
            const auto bucketName = buckets::getBucketName(self->keyInfo.bucketId);
            if (isAuthorized(fmt::format("arn:aws:s3:::{}", bucketName), Action::ListObjects, accessKey))
            {
                self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
            }
            else
            {
                self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Access is forbidden");
            }
            return;
        }

        const auto md5sum = S3Handler::md5sumBinFromData(res.md5sum);

        auto [rangeStart, rangeEnd] = parseRange(range, res.total_len);

        if (!range.empty() &&
            (rangeStart < 0 || rangeEnd < 0 || rangeStart >= rangeEnd || rangeEnd > res.total_len))
        {
            self->prepareReadCleanup(findPath, res.extents);
            self->sendResponse(evb, self, 416, "Range Not Satisfiable");
            return;
        }

        std::optional<std::string> partNumberEtag;
        std::optional<int64_t> partNumberSize;
        std::optional<int64_t> partsCount;
        bool setMultiPartExtents = false;
        if (partNumberStr)
        {
            if (!range.empty())
            {
                self->prepareReadCleanup(findPath, res.extents);
                self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidArgument, "Cannot specify both Range header and partNumber parameter");
                return;
            }

            std::optional<int> partNumberOpt;
            try
            {
                partNumberOpt = std::atoi(partNumberStr->c_str()) - 1;
            }
            catch (const std::exception&)
            {
            }

            if (!partNumberOpt)
            {
                self->prepareReadCleanup(findPath, res.extents);
                self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidArgument, "Invalid partNumber parameter");
                return;
            }
            const int partNumber = *partNumberOpt;

            if ((!self->multiPartDownloadData && partNumber != 0) || partNumber < 0 || partNumber >= self->multiPartDownloadData->numParts)
            {
                self->prepareReadCleanup(findPath, res.extents);
                self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidArgument, "Invalid partNumber parameter");
                return;
            }

            if (self->multiPartDownloadData)
            {
                std::string partNumberEtagOut;
                int64_t partNumberOffset;
                int64_t partNumberSizeOut;
                std::unique_ptr<PayloadHashBase> partNumberChecksumHashOut;
                const auto rc = seekMultipart(self->sfs(), partNumber, self->keyInfo.bucketId, self->requestAction() != Action::HeadObject,
                                              *self->multiPartDownloadData, self->ownedExtents(), partNumberEtagOut, partNumberOffset, partNumberSizeOut, partNumberChecksumHashOut, nullptr);
                if (rc != 0)
                {
                    XLOGF(WARN, "Error seeking to part number {} of key {}: {}",
                          partNumber + 1, self->keyInfo.key, rc);
                    self->prepareReadCleanup(findPath, res.extents);
                    self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error seeking to part: {}", rc));
                    return;
                }

                rangeStart = partNumberOffset;
                rangeEnd = partNumberOffset + partNumberSizeOut;
                partNumberSize = partNumberSizeOut;
                partNumberEtag = partNumberEtagOut;
                partsCount = self->multiPartDownloadData->numParts;
                setMultiPartExtents = true;

                if (partNumberChecksumHashOut && self->sdkChecksumHash)
                {
                    self->sdkChecksumHash->setExpectedHash(partNumberChecksumHashOut->getExpectedHash());
                }
            }
        }

        if (self->matchInfo)
        {
            SingleFileStorage::SFragInfo frag_info;
            frag_info.last_modified = res.last_modified;
            onMatchCallback(*self->matchInfo, frag_info, partNumberEtag ? *partNumberEtag : self->getEtagParsedMultipart(md5sum));
        }

        const bool fullRange = rangeStart == 0 && rangeEnd == res.total_len;

        // Not handed back, as readObject continues. So the lambda uses copies of the request state
        const auto versionId = self->keyInfo.version != 0 ? self->sfs().encrypt_id(self->keyInfo.version) : std::string();
        const auto etag = partNumberEtag ? *partNumberEtag : self->getEtagParsedMultipart(md5sum);
        const auto numParts = self->multiPartDownloadData ? std::optional<int64_t>(self->multiPartDownloadData->numParts) : std::nullopt;
        const bool matchFailed = self->matchInfo && !self->matchInfo->match;
        const bool notModified = matchFailed && self->matchInfo->notModified;
        auto objMetadata = self->objMetadata ? std::make_shared<ObjMetadata>(*self->objMetadata) : nullptr;
        std::vector<std::pair<std::string, std::string>> checksumHeaders;
        if (checksumModeEnabled && self->sdkChecksumHash && (fullRange || partNumberStr.has_value()))
        {
            const auto headerKey = std::string(self->sdkChecksumHash->getHeaderKey());
            const auto hashVal = folly::base64Encode(self->sdkChecksumHash->getExpectedHash());
            if (!numParts || self->sdkChecksumHash->isFull())
            {
                checksumHeaders.emplace_back("x-amz-checksum-type", "FULL_OBJECT");
                checksumHeaders.emplace_back(headerKey, hashVal);
            }
            else
            {
                checksumHeaders.emplace_back(headerKey, partNumberStr.has_value() ? hashVal : hashVal + "-" + std::to_string(*numParts));
                checksumHeaders.emplace_back("x-amz-checksum-type", "COMPOSITE");
            }
        }
        runInHttpThread(evb, self, [versionId, fullKeyPath = self->fullKeyPath(), key = self->keyInfo.key, etag, numParts, matchFailed, notModified, objMetadata = std::move(objMetadata), checksumHeaders = std::move(checksumHeaders), hasRange = !range.empty() || partNumberSize, rangeStart, rangeEnd, totalLen = res.total_len, partsCount, last_modified = res.last_modified](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                        {
                    self->assertActive();
                    self->done_bytes = rangeStart;
                    if(notModified)
                    {
                        self->responseBuilderWithCors(304, "Not Modified")
                            .header(proxygen::HTTP_HEADER_ETAG, etag)
                            .header("Last-Modified", format_last_modified_rfc1123(last_modified))
                            .sendWithEOM();
                        return;
                    }

                    if(matchFailed)
                    {
                        auto resp = self->responseBuilderWithCors(412, "Precondition Failed");
                        resp.header(proxygen::HTTP_HEADER_ETAG, etag)
                            .header("Last-Modified", format_last_modified_rfc1123(last_modified));
                        sendWithBody(resp, self->requestAction() == Action::HeadObject,
                                     s3errorXml(S3ErrorCode::PreconditionFailed, "", fullKeyPath, ""));
                        return;
                    }
                    
                    auto resp = std::move(self->responseBuilderWithCors(hasRange ? 206 : 200, hasRange ? "Partial Content" : "OK")
                        .header(proxygen::HTTP_HEADER_CONTENT_LENGTH, std::to_string(rangeEnd-rangeStart))
                        .header(proxygen::HTTP_HEADER_ETAG, etag)
                        .header("Last-Modified", format_last_modified_rfc1123(last_modified)));

                    if(hasRange)
                        resp.header(proxygen::HTTP_HEADER_CONTENT_RANGE, fmt::format("bytes {}-{}/{}", rangeStart, rangeEnd-1, totalLen));

                    if(partsCount)
                        resp.header("x-amz-mp-parts-count", std::to_string(*partsCount));

                    ObjMetadata::addRespHeaders(objMetadata.get(), resp, self->responseOverrides.get());

                    if(!versionId.empty())
                        resp.header("x-amz-version-id", versionId);

                    for(const auto& [name, value] : checksumHeaders)
                        resp.header(name, value);

                    if(self->request_action==Action::HeadObject)
                    {
                        XLOGF(DBG0, "Content length {} bytes for readObject HEAD of {}", rangeEnd-rangeStart, key);
                        // .send() sets the content length to the body length (which is zero) -- https://github.com/facebook/proxygen/issues/556
                        self->downstream()->sendHeaders(*const_cast<HTTPMessage*>(resp.getHeaders()));
                        self->downstream()->sendEOM();
                        return;
                    }
                    else
                    {
                        XLOGF(DBG0, "Content length {} bytes for readObject GET of {}", rangeEnd-rangeStart, key);
                        resp.send();
                    } });

        if (self->requestAction() == Action::HeadObject || (self->matchInfo && !self->matchInfo->match))
        {
            self->prepareReadCleanup(findPath, res.extents);
            self->releaseRequestOwner();
            return;
        }

        // readObject does the read cleanup
        self->endPendingCleanup();
        if (!setMultiPartExtents)
            self->ownedExtents() = std::move(res.extents);
        self->put_remaining.store(rangeEnd, std::memory_order_relaxed);
        const bool readInWorker = FLAGS_get_in_worker_threshold > 0 && rangeEnd - rangeStart < FLAGS_get_in_worker_threshold;

        if (FLAGS_get_in_worker_threshold > 0 && !readInWorker)
        {
            self->runInCpuThread(self, [evb, rangeStart](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                                 { self->readObject(evb, self, rangeStart); });
        }
        else
        {
            self->readObject(evb, self, rangeStart, readInWorker ? SingleFileStorage::ReadWithMmap : 0);
        }
    };

    if (FLAGS_get_in_worker_threshold > 0)
        runInCurrentThread(self, std::move(prepareFunc));
    else
        runInCpuThread(self, std::move(prepareFunc));
}

void S3Handler::getObjectAttributes(proxygen::HTTPMessage& headers, const std::string& accessKey)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    const auto maxPartsStr = headers.getHeaders().getSingleOrEmpty("x-amz-max-parts");
    const auto partNumberMarkerStr = headers.getHeaders().getSingleOrEmpty("x-amz-part-number-marker");

    int partNumberMarker = 0;
    try
    {
        if (!partNumberMarkerStr.empty())
            partNumberMarker = std::stoi(partNumberMarkerStr);
    }
    catch (const std::exception&)
    {
        self->responseBuilderWithCors(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Invalid part number marker", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    int maxParts = 1000;
    try
    {
        if (!maxPartsStr.empty())
            maxParts = std::stoi(maxPartsStr);
    }
    catch (const std::exception&)
    {
        responseBuilderWithCors(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Invalid max parts", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    if (maxParts < 1 || maxParts > 1000)
    {
        responseBuilderWithCors(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "max parts must be between 1 and 1000", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    bool outputEtag = false;
    bool outputChecksum = false;
    bool outputLastModified = false;
    bool outputSize = false;
    bool outputParts = false;
    bool outputStorageClass = false;

    headers.getHeaders().forEachValueOfHeader("x-amz-object-attributes", [&](std::string_view val) -> bool
                                              {
        if(val=="ETag")
            outputEtag = true;
        else if(val=="Checksum")
            outputChecksum = true;
        else if(val=="LastModified")
            outputLastModified = true;
        else if(val=="ObjectSize")
            outputSize = true;
        else if(val=="ObjectParts")
            outputParts = true;
        else if(val=="StorageClass")
            outputStorageClass = true;
        else
        {
            std::vector<std::string_view> parts;
            folly::split(',', val, parts);
            for (const auto& part : parts)
            {
                const auto trimmedPart = folly::trimWhitespace(part);
                if(trimmedPart=="ETag")
                    outputEtag = true;
                else if(trimmedPart=="Checksum")
                    outputChecksum = true;
                else if(trimmedPart=="LastModified")
                    outputLastModified = true;
                else if(trimmedPart=="ObjectSize")
                    outputSize = true;
                else if(trimmedPart=="ObjectParts")
                    outputParts = true;
                else if(trimmedPart=="StorageClass")
                    outputStorageClass = true;
            }
        }

        return false; });

    runInCpuThread(self,
                   [evb, outputEtag, outputChecksum, outputLastModified, outputSize, outputParts, outputStorageClass, accessKey, partNumberMarker, maxParts, hasPartNumberMarker = !partNumberMarkerStr.empty()](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       unsigned int flags = SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading;
                       const auto findNewestVersion = self->keyInfo.withVersioning() && self->keyInfo.version == 0;
                       std::string findPath;
                       if (findNewestVersion)
                       {
                           flags |= SingleFileStorage::ReadNewest;
                           findPath = make_key(self->keyInfo.key, self->keyInfo.bucketId, std::numeric_limits<int64_t>::max());
                       }
                       else
                       {
                           findPath = make_key(self->keyInfo);
                       }

                       auto res = self->sfs().read_prepare(findPath, flags);

                       if (res.err != 0)
                       {
                           XLOGF(INFO, "Object {} err {}", self->keyInfo.key, res.err);
                           {
                               if (res.err == ENOENT)
                               {
                                   const auto bucketName = buckets::getBucketName(self->keyInfo.bucketId);
                                   if (isAuthorized(fmt::format("arn:aws:s3:::{}", bucketName), Action::ListObjects, accessKey))
                                   {
                                       self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                                   }
                                   else
                                   {
                                       self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Access is forbidden");
                                   }
                               }
                               else if (res.err == ENOTRECOVERABLE)
                               {
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Storage is dead");
                               }
                               else
                               {
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error code: {}", res.err));
                               }
                           }
                           return;
                       }
                       else if (findNewestVersion)
                       {
                           findPath = res.key;
                           self->keyInfo.version = extractKeyInfoView(findPath).version;
                       }

                       if (!self->parseMultipartInfo(res.md5sum, res.total_len, self->multiPartDownloadData, &self->objMetadata, &self->sdkChecksumHash))
                       {
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Error parsing object metadata");
                           return;
                       }

                       std::string output = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                            "<GetObjectAttributesResponse>\n";

                       if (outputEtag)
                       {
                           const auto md5sum = S3Handler::md5sumBinFromData(res.md5sum);
                           output += fmt::format("\t<ETag>{}</ETag>\n", self->getEtagParsedMultipart(md5sum));
                       }

                       if (outputChecksum && self->sdkChecksumHash)
                       {
                           const auto checksumType = (!self->multiPartDownloadData || self->sdkChecksumHash->isFull()) ? "FULL_OBJECT" : "COMPOSITE";

                           output += fmt::format("\t<Checksum>\n\t\t<Checksum{}>{}</Checksum{}>\n\t\t<ChecksumType>{}</ChecksumType>\n\t</Checksum>\n",
                                                 self->sdkChecksumHash->getHashTypeStr(), self->sdkChecksumHash->expectedCombined(self->multiPartDownloadData ? self->multiPartDownloadData->numParts : 0),
                                                 self->sdkChecksumHash->getHashTypeStr(), checksumType);
                       }

                       if (outputParts && self->multiPartDownloadData)
                       {
                           std::string partEtag;
                           int64_t partOffset;
                           int64_t partLen;
                           int64_t partSize;
                           std::unique_ptr<PayloadHashBase> partChecksumHash;
                           const auto rc = seekMultipart(self->sfs(), partNumberMarker, self->keyInfo.bucketId, false,
                                                         *self->multiPartDownloadData, res.extents, partEtag, partOffset, partLen, partChecksumHash, &partSize);

                           if (rc)
                           {
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error seeking to part: {}", rc));
                               return;
                           }

                           output += fmt::format("\t<ObjectParts>\n\t\t<MaxParts>{}</MaxParts>\n", maxParts);

                           if (hasPartNumberMarker)
                           {
                               output += fmt::format("\t\t<PartNumberMarker>{}</PartNumberMarker>\n", partNumberMarker);
                           }

                           int outputPartNumber = 0;
                           bool isTruncated = true;

                           do
                           {

                               output += "\t\t<Part>\n";

                               if (partChecksumHash)
                               {
                                   output += fmt::format("\t\t\t<Checksum{}>{}</Checksum{}>\n", partChecksumHash->getHashTypeStr(), partChecksumHash->expectedCombined(0), partChecksumHash->getHashTypeStr());
                               }

                               output += fmt::format(
                                   "\t\t\t<PartNumber>{}</PartNumber>\n"
                                   "\t\t\t<Size>{}</Size>\n"
                                   "\t\t</Part>\n",
                                   partNumberMarker + outputPartNumber + 1, partSize);

                               ++outputPartNumber;

                               std::vector<SingleFileStorage::Ext> extents;
                               const int rc = readNextMultipartExt(self->sfs(), partOffset, self->keyInfo.bucketId, false,
                                                                   *self->multiPartDownloadData, extents, &partEtag, &partChecksumHash, &partSize);
                               if (rc && rc != ENOENT)
                               {
                                   XLOGF(WARN, "Error reading part number {} of key {}: {}",
                                         outputPartNumber + 1, self->keyInfo.key, rc);
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error reading part: {}", rc));
                                   return;
                               }
                               else if (rc == EIO)
                               {
                                   const auto keyRc = self->sfs().read_prepare(findPath, SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading);
                                   if (keyRc.err == ENOENT)
                                   {
                                       const auto bucketName = buckets::getBucketName(self->keyInfo.bucketId);
                                       if (isAuthorized(fmt::format("arn:aws:s3:::{}", bucketName), Action::ListObjects, accessKey))
                                       {
                                           self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                                       }
                                       else
                                       {
                                           self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Access is forbidden");
                                       }
                                       return;
                                   }
                                   else
                                   {
                                       XLOGF(WARN, "Error reading part number {} of key {}: {}",
                                             outputPartNumber + 1, self->keyInfo.key, rc);
                                       self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error reading part: {}", rc));
                                       return;
                                   }
                               }
                               else if (rc == ENOENT)
                               {
                                   isTruncated = false;
                                   break;
                               }
                           } while (outputPartNumber < maxParts);

                           if (isTruncated)
                           {
                               output += fmt::format("\t\t<IsTruncated>true</IsTruncated>\n"
                                                     "\t\t<NextPartNumberMarker>{}</NextPartNumberMarker>\n",
                                                     partNumberMarker + outputPartNumber);
                           }
                           else
                           {
                               output += "\t\t<IsTruncated>false</IsTruncated>\n";
                           }

                           output += fmt::format("\t\t<PartsCount>{}</PartsCount>\n"
                                                 "\t</ObjectParts>\n",
                                                 outputPartNumber);
                       }

                       if (outputStorageClass)
                       {
                           output += "\t<StorageClass>STANDARD</StorageClass>\n";
                       }

                       if (outputSize)
                       {
                           output += fmt::format("\t<ObjectSize>{}</ObjectSize>\n", res.total_len);
                       }

                       output += "</GetObjectAttributesResponse>";

                       XLOGF(INFO, "Output for GetObjectAttributes of {}: {}", self->keyInfo.key, output);

                       self->runInHttpThreadWithOwner(evb, self, [last_modified = res.last_modified, outputLastModified, output = std::move(output)](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                                                      {
                    self->assertActive();
                    
                    auto resp = std::move(self->responseBuilderWithCors(200, "OK"));

                    if(outputLastModified)                       
                        resp.header(HTTPHeaderCode::HTTP_HEADER_LAST_MODIFIED, format_last_modified_rfc1123(last_modified));

                    if(self->keyInfo.version!=0)
                        resp.header("x-amz-version-id", self->sfs().encrypt_id(self->keyInfo.version));

                    resp.body(output).sendWithEOM();
                    self->setFinished(); });
                   });
}

void S3Handler::listParts(proxygen::HTTPMessage& headers)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    const auto parseIntParam = [&headers](const std::string& name, const int defaultVal) -> std::optional<int>
    {
        const auto valPtr = headers.getQueryParamPtr(name);
        if (valPtr == nullptr || valPtr->empty())
            return defaultVal;

        const auto val = folly::tryTo<int>(*valPtr);
        if (!val.hasValue())
            return std::nullopt;

        return *val;
    };

    const auto maxPartsOpt = parseIntParam("max-parts", 1000);
    if (!maxPartsOpt || *maxPartsOpt < 0)
    {
        responseBuilderWithCors(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Invalid max-parts", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    const auto partNumberMarkerOpt = parseIntParam("part-number-marker", 0);
    if (!partNumberMarkerOpt || *partNumberMarkerOpt < 0)
    {
        responseBuilderWithCors(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Invalid part-number-marker", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    const auto maxParts = std::min(1000, *maxPartsOpt);
    const auto partNumberMarker = *partNumberMarkerOpt;
    const auto uploadIdStr = headers.getQueryParam("uploadId");

    runInCpuThread(self,
                   [evb, maxParts, partNumberMarker, uploadIdStr](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto uploadId = self->decryptUploadId(uploadIdStr);
                       if (uploadId.id <= 0)
                       {
                           XLOGF(INFO, "List parts of {}: Invalid uploadId {}", self->keyInfo.key, uploadIdStr);
                           self->sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchUpload, "");
                           return;
                       }

                       const auto readRes = self->sfs().read_prepare(
                           make_key({ .key = self->keyInfo.key, .version = uploadId.id, .bucketId = buckets::getPartialUploadsBucket(self->keyInfo.bucketId) }),
                           SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading);

                       if (readRes.err == ENOENT)
                       {
                           XLOGF(INFO, "List parts of {}: Upload {} not found", self->keyInfo.key, uploadId.id);
                           self->sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchUpload, "");
                           return;
                       }
                       else if (readRes.err != 0)
                       {
                           XLOGF(WARN, "List parts of {}: Error reading upload {} err {}", self->keyInfo.key, uploadId.id, readRes.err);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error reading upload. Errno {}", readRes.err));
                           return;
                       }

                       const auto uploadInfo = parsePartExtsFromStr(readRes.md5sum);
                       if (uploadInfo.nonce != uploadId.nonce)
                       {
                           XLOGF(WARN, "List parts of {}: Upload {} verification failed", self->keyInfo.key, uploadId.id);
                           self->sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchUpload, "");
                           return;
                       }

                       // Uploaded part numbers with their size
                       std::map<int, int64_t> parts;
                       for (const auto& ext : uploadInfo.parts)
                       {
                           for (auto partNum = ext.start; partNum < ext.start + ext.len; ++partNum)
                           {
                               if (partNum > 0)
                                   parts[partNum] = ext.size;
                           }
                       }

                       const auto partsBucketId = buckets::getPartsBucket(self->keyInfo.bucketId);

                       std::string partsOutput;
                       int numOutput = 0;
                       int lastPartNumber = 0;
                       bool truncated = false;
                       for (auto it = parts.upper_bound(partNumberMarker); it != parts.end(); ++it)
                       {
                           if (numOutput >= maxParts)
                           {
                               truncated = true;
                               break;
                           }

                           const auto partRes = self->sfs().read_prepare(
                               make_key({ .key = partKeyStr(uploadId.id, it->first), .version = 0, .bucketId = partsBucketId }),
                               SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading);

                           if (partRes.err == ENOENT)
                           {
                               XLOGF(INFO, "List parts of {}: Part {} of upload {} not found", self->keyInfo.key, it->first, uploadId.id);
                               continue;
                           }
                           else if (partRes.err != 0)
                           {
                               XLOGF(WARN, "List parts of {}: Error reading part {} of upload {} err {}", self->keyInfo.key, it->first, uploadId.id, partRes.err);
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error reading part {}. Errno {}", it->first, partRes.err));
                               return;
                           }

                           partsOutput += fmt::format("\t<Part>\n"
                                                      "\t\t<PartNumber>{}</PartNumber>\n"
                                                      "\t\t<LastModified>{}</LastModified>\n"
                                                      "\t\t<ETag>{}</ETag>\n"
                                                      "\t\t<Size>{}</Size>\n",
                                                      it->first, format_last_modified(partRes.last_modified), getEtag(partRes.md5sum), it->second);

                           int64_t partLen;
                           std::unique_ptr<MultiPartDownloadData> partMultiPartData;
                           std::unique_ptr<ObjMetadata> partObjMetadata;
                           std::unique_ptr<PayloadHashBase> partChecksumHash;
                           if (self->parseMultipartInfo(partRes.md5sum, partLen, partMultiPartData, &partObjMetadata, &partChecksumHash) && partChecksumHash)
                           {
                               partsOutput += fmt::format("\t\t<Checksum{}>{}</Checksum{}>\n", partChecksumHash->getHashTypeStr(), partChecksumHash->expectedCombined(0), partChecksumHash->getHashTypeStr());
                           }

                           partsOutput += "\t</Part>\n";

                           ++numOutput;
                           lastPartNumber = it->first;
                       }

                       std::string output = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                                        "<ListPartsResult>\n"
                                                        "\t<Bucket>{}</Bucket>\n"
                                                        "\t<Key>{}</Key>\n"
                                                        "\t<UploadId>{}</UploadId>\n"
                                                        "\t<PartNumberMarker>{}</PartNumberMarker>\n"
                                                        "\t<NextPartNumberMarker>{}</NextPartNumberMarker>\n"
                                                        "\t<MaxParts>{}</MaxParts>\n"
                                                        "\t<IsTruncated>{}</IsTruncated>\n"
                                                        "\t<StorageClass>STANDARD</StorageClass>\n",
                                                        escapeXML(buckets::getBucketName(self->keyInfo.bucketId)), escapeXML(self->keyInfo.key), escapeXML(uploadIdStr),
                                                        partNumberMarker, lastPartNumber, maxParts, truncated ? "true" : "false");

                       if (uploadInfo.sdkChecksumType != AwsHashType::None)
                       {
                           const auto checksumHash = createPayloadHash(uploadInfo.sdkChecksumType);
                           if (checksumHash)
                           {
                               output += fmt::format("\t<ChecksumAlgorithm>{}</ChecksumAlgorithm>\n"
                                                     "\t<ChecksumType>{}</ChecksumType>\n",
                                                     checksumHash->getHashTypeStr(), checksumHash->isFull() ? "FULL_OBJECT" : "COMPOSITE");
                           }
                       }

                       output += partsOutput;
                       output += "</ListPartsResult>";

                       self->sendResponse(evb, self, 200, "OK", std::move(output));
                   });
}

std::string S3Handler::md5sumBinFromData(const std::string_view md5sumData)
{
#ifdef ALLOW_LEGACY_MD5SUM
    return = md5sumData.size() == MD5_DIGEST_LENGTH ? std::string(md5sumData) : ((!md5sumData.empty() && md5sumData[0] == metadata_object) ? std::string(md5sumData.substr(1)) : "");
#else
    CRData rdata(md5sumData.data(), md5sumData.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return std::string();
    if (rdata.getLeft() < MD5_DIGEST_LENGTH)
        return std::string();
    return std::string(rdata.getCurrDataPtr(), MD5_DIGEST_LENGTH);
#endif
}

std::pair<int64_t, std::string_view> S3Handler::flagsAndMd5sumBinFromData(const std::string_view md5sumData)
{
    CRData rdata(md5sumData.data(), md5sumData.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return std::make_pair(0, std::string_view());
    if (rdata.getLeft() < MD5_DIGEST_LENGTH)
        return std::make_pair(itype, std::string_view());
    return std::make_pair(itype, std::string_view(rdata.getCurrDataPtr(), MD5_DIGEST_LENGTH));
}

int S3Handler::checkMatchInfo()
{
    std::string findPath;
    unsigned int flags = SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading;

    if (keyInfo.withVersioning())
    {
        flags |= SingleFileStorage::ReadNewest;
        findPath = make_key(keyInfo.key, keyInfo.bucketId, std::numeric_limits<int64_t>::max());
    }
    else
    {
        findPath = make_key(keyInfo);
    }

    auto res = sfs().read_prepare(findPath, flags);

    if (res.err != 0)
    {
        if (res.err == ENOENT)
        {
            matchInfo->setNotFound();
        }
        else
        {
            XLOGF(WARN, "Reading object metadata of {} failed for match check: {}", keyInfo.key, res.err);
            return res.err;
        }
    }
    else
    {
        SingleFileStorage::SFragInfo frag_info;
        frag_info.last_modified = res.last_modified;
        frag_info.md5sum = res.md5sum;
        onMatchCallback(*matchInfo, frag_info, {});
    }
    return 0;
}

void S3Handler::putObject(proxygen::HTTPMessage& headers, std::optional<CopySource> copySource)
{
    assertRequestOwner();
    std::unique_ptr<CopyObjectInfo> copyObjectInfo;
    if (request_action == Action::CopyObject)
    {
        copyObjectInfo = std::make_unique<CopyObjectInfo>();
        const auto metadataDirective = headers.getHeaders().getSingleOrEmpty("x-amz-metadata-directive");
        if (metadataDirective == "REPLACE")
            copyObjectInfo->metadataDirective = CopyObjectInfo::MetadataDirective::Replace;
        copyObjectInfo->source = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source");
        copyObjectInfo->sourceObject = std::move(*copySource);
        parseSourceMatchInfo(headers, copyObjectInfo->sourceMatchInfo);
    }

    auto evb = folly::EventBaseManager::get()->getEventBase();
    auto prepareFunc = [evb, copyObjectInfo = std::move(copyObjectInfo)](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
    {
        if (!self->evpMdCtx.init(evpMd5))
        {
            XLOGF(ERR, "Failed to initialize md5 context");
            self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Could not initialize md5");
            return;
        }

        if (self->keyInfo.withVersioning())
            self->keyInfo.version = self->sfs().get_next_version();

        if (self->keyInfo.key.size() > 1024)
        {
            XLOGF(WARN, "Key too long. Size {}", self->keyInfo.key.size());
            self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::KeyTooLongError, "Your key is too long");
            return;
        }

        if (FLAGS_check_conditional_headers_before_upload && self->matchInfo)
        {
            const auto rc = self->checkMatchInfo();
            if (rc != 0 && rc != ENOENT)
            {
                self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error preparing reading. Errno {}", rc));
                return;
            }

            if (!self->matchInfo->match)
            {
                {
                    if (self->matchInfo->isProtected)
                        self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Object is protected by object lock");
                    else if (self->matchInfo->notFound)
                        self->sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchKey, "");
                    else
                        self->sendError(evb, self, 412, "Precondition Failed", S3ErrorCode::PreconditionFailed, "");
                }
                return;
            }
        }

        const auto fpath = make_key(self->keyInfo);

        if (copyObjectInfo)
        {
            self->copyObject(evb, self, fpath, *copyObjectInfo);
            return;
        }

        if (self->put_remaining > 5ULL * 1024 * 1024 * 1024)
        {
            XLOGF(WARN, "Object too large. Size {}", self->put_remaining.load());
            self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Object too large");
            return;
        }

        std::vector<SingleFileStorage::Ext> newExtents;
        const auto size = self->put_remaining.load();
        if (size > 0 && size <= FLAGS_inline_data_max)
        {
            // Collected in bodyData by onBodyCPU
            self->bodyData.reserve(static_cast<size_t>(size));
        }
        else
        {
            auto res = self->sfs().write_prepare(fpath, size);
            if (res.err != 0)
            {
                XLOGF(WARN, "Write object prepare failed for key {} err {}", self->keyInfo.key, res.err);
                self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error preparing writing. Errno {}", res.err));
                return;
            }
            newExtents = std::move(res.extents);
        }

        bool freeExtents = false;
        {
            std::lock_guard lock(self->extents_mutex);
            if (self->extentsState != ExtentsState::Aborted)
            {
                if (!newExtents.empty())
                    self->extents = std::move(newExtents);

                self->extentsState = ExtentsState::Initialized;
                self->releaseRequestOwner();
                self->extents_cond.notify_all();
            }
            else
            {
                freeExtents = true;
                self->releaseRequestOwner();
            }
        }

        // Request finished while preparing (e.g. onError)
        if (freeExtents && !newExtents.empty())
            self->sfs().free_extents(newExtents);
    };

    // Small objects (stored inline) do not block when preparing, so prepare them without
    // switching threads
    const auto size = put_remaining.load();
    if (request_action == Action::PutObject && size > 0 && size <= FLAGS_inline_data_max && !matchInfo)
        runInCurrentThread(self, std::move(prepareFunc));
    else
        runInCpuThread(self, std::move(prepareFunc));
}

void S3Handler::sendResponse(folly::EventBase* evb, const std::shared_ptr<S3Handler>& self, const uint16_t code, const std::string& message, std::string body)
{
    runInHttpThreadWithOwner(evb, self, [code, message, body = std::move(body)](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                             {
        self->assertActive();
        auto resp = self->responseBuilderWithCors(code, message);
        sendWithBody(resp, self->requestAction() == Action::HeadObject, std::move(body));
        self->setFinished(); });
}

void S3Handler::sendError(folly::EventBase* evb, const std::shared_ptr<S3Handler>& self, const uint16_t code, const std::string& message, const S3ErrorCode errorCode, const std::string& errorMsg, std::optional<std::string> resource)
{
    runInHttpThreadWithOwner(evb, self, [code, message, errorCode, errorMsg, resource = std::move(resource)](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                             {
        self->assertActive();
        auto resp = self->responseBuilderWithCors(code, message);
        sendWithBody(resp, self->requestAction() == Action::HeadObject,
                     s3errorXml(errorCode, errorMsg, resource ? *resource : self->fullKeyPath(), ""));
        self->setFinished(); });
}

std::pair<std::string, std::string> splitUploadId(const std::string& uploadId)
{
    auto dashIdx = uploadId.find('-');
    if (dashIdx != std::string::npos)
    {
        return std::make_pair(uploadId.substr(0, dashIdx),
                              uploadId.substr(dashIdx + 1));
    }
    else
    {
        return std::make_pair(uploadId, uploadId);
    }
}

void S3Handler::putObjectPart(proxygen::HTTPMessage& headers, int partNumber, int64_t uploadId, std::string uploadVerId, std::optional<CopySource> copySource)
{
    assertRequestOwner();
    std::unique_ptr<CopyObjectInfo> copyObjectInfo;
    if (request_action == Action::UploadPartCopy)
    {
        copyObjectInfo = std::make_unique<CopyObjectInfo>();
        copyObjectInfo->source = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source");
        copyObjectInfo->sourceObject = std::move(*copySource);
        copyObjectInfo->range = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source-range");
        parseSourceMatchInfo(headers, copyObjectInfo->sourceMatchInfo);
    }

    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb, partNumber, uploadId, uploadVerId, copyObjectInfo = std::move(copyObjectInfo)](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       if (!self->evpMdCtx.init(evpMd5))
                       {
                           XLOGF(ERR, "Failed to initialize md5 context");
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Could not initialize md5");
                           return;
                       }

                       const auto partialUploadsBucketId = buckets::getPartialUploadsBucket(self->keyInfo.bucketId);
                       const auto partsBucketId = buckets::getPartsBucket(self->keyInfo.bucketId);

                       auto readRes = self->sfs().read_prepare(make_key({ .key = self->keyInfo.key, .version = uploadId, .bucketId = partialUploadsBucketId }), SingleFileStorage::ReadSkipAddReading);
                       if (readRes.err != 0)
                       {
                           XLOGF(WARN, "Could not read upload data for uploadId {} err {}", uploadId, readRes.err);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Could not find upload data.");
                           return;
                       }

                       CRData rdata(readRes.md5sum.data(), readRes.md5sum.size());

                       std::string dataPath, dataUploadVerId;

                       if (!rdata.getStr2(&dataUploadVerId) || dataUploadVerId != uploadVerId)
                       {
                           XLOGF(WARN, "Could not verify upload data for uploadId {} partNumber {}", uploadId, partNumber);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Could not verify upload data.");
                           return;
                       }

                       self->bodyData = partKeyStr(uploadId, partNumber);
                       const KeyInfo partKeyInfo = { .key = self->bodyData, .version = 0, .bucketId = partsBucketId };

                       if (copyObjectInfo)
                       {
                           self->copyObject(evb, self, make_key(partKeyInfo), *copyObjectInfo);
                           return;
                       }

                       auto res = self->sfs().write_prepare(make_key(partKeyInfo), self->put_remaining);
                       if (res.err != 0)
                       {
                           XLOGF(WARN, "Write object part prepare failed for uploadId {} partNumber {} err {}", uploadId, partNumber, res.err);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error preparing writing. Errno {}", res.err));
                           return;
                       }

                       for (const auto& ext : res.extents)
                       {
                           assert(ext.len > 0);
                       }

                       if (!res.extents.empty())
                           XLOGF(INFO, "Write object prepare done partNumber {} size {} ext offset={} len={}", partNumber, self->put_remaining.load(std::memory_order_relaxed), res.extents[0].data_file_offset, res.extents[0].len);

                       bool freeExtents = false;
                       {
                           std::lock_guard lock(self->extents_mutex);
                           if (self->extentsState != ExtentsState::Aborted)
                           {
                               self->extents = std::move(res.extents);
                               self->extentsState = ExtentsState::Initialized;
                               self->releaseRequestOwner();
                               self->extents_cond.notify_all();
                           }
                           else
                           {
                               freeExtents = true;
                               self->releaseRequestOwner();
                           }
                       }

                       // Request finished while preparing (e.g. onError). onBodyCPU already gave up, so free here
                       if (freeExtents && !res.extents.empty())
                           self->sfs().free_extents(res.extents);
                   });
}

void S3Handler::createMultipartUpload(proxygen::HTTPMessage& headers)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto uploadId = self->sfs().get_next_partid();
                       std::string uploadNonce(uploadIdNonceSize, '\0');
                       folly::Random::secureRandom(uploadNonce.data(), uploadNonce.size());
                       const auto uploadIdEnc = self->encryptUploadId(uploadId, uploadNonce);

                       CWData data;
                       data.addString2(uploadNonce);
                       int64_t flags = 0;
                       if (self->sdkChecksumHash)
                           flags |= metadata_flag_with_checksum;
                       if (self->objMetadata)
                       {
                           flags |= self->objMetadata->flags();
                           data.addVarInt(flags);
                           self->objMetadata->serialize(data);
                       }
                       else
                       {
                           data.addVarInt(flags);
                       }
                       if (self->sdkChecksumHash)
                           serializePartSdkChecksum(self->sdkChecksumHash->getHashType(), data);

                       std::string md5sum(data.getDataPtr(), data.getDataSize());
                       const auto partialUploadsBucketId = buckets::getPartialUploadsBucket(self->keyInfo.bucketId);

                       const auto tnow = std::chrono::system_clock::now();
                       const auto lastModified = std::chrono::duration_cast<std::chrono::nanoseconds>(
                                                     tnow.time_since_epoch())
                                                     .count();

                       auto rc = self->sfs().write(make_key({ .key = self->keyInfo.key, .version = uploadId, .bucketId = partialUploadsBucketId }), nullptr, 0, 0, lastModified, md5sum, false, false);

                       if (rc != 0)
                       {
                           XLOGF(WARN, "Could not write upload data for uploadId {} err {}", uploadId, rc);
                       }
                       else if (!self->commit())
                       {
                           XLOGF(WARN, "Could not commit upload data for uploadId {}", uploadId);
                           rc = EIO;
                       }

                       {
                           if (rc != 0)
                           {
                               self->sendResponse(evb, self, 500, "Internal error", "Write finalization error");
                           }
                           else
                           {
                               std::string resp = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                                              "<InitiateMultipartUploadResult>"
                                                              "\t<Bucket>{}</Bucket>"
                                                              "\t<Key>{}</Key>"
                                                              "\t<UploadId>{}</UploadId>"
                                                              "</InitiateMultipartUploadResult>",
                                                              escapeXML(buckets::getBucketName(self->keyInfo.bucketId)), escapeXML(self->keyInfo.key), uploadIdEnc);
                               self->sendResponse(evb, self, 200, "OK", resp);
                           }
                       }
                       return;
                   });
}

// Upload id is the encrypted id followed by the (unencrypted) nonce stored with the upload
std::string S3Handler::encryptUploadId(const int64_t id, const std::string& nonce)
{
    return sfs().encrypt_id(id) + folly::base64URLEncode(nonce);
}

S3Handler::UploadIdDec S3Handler::decryptUploadId(const std::string& encdata)
{
    constexpr auto noncePos = folly::base64URLEncodedSize(cryptIdSize);
    if (encdata.size() != noncePos + folly::base64URLEncodedSize(uploadIdNonceSize))
        return UploadIdDec{ -1, std::string() };

    try
    {
        return UploadIdDec{ _sfs.decrypt_id(encdata.substr(0, noncePos)),
                            folly::base64URLDecode(std::string_view(encdata).substr(noncePos)) };
    }
    catch (folly::base64_decode_error&)
    {
        return UploadIdDec{ -1, std::string() };
    }
}

void S3Handler::finalizeMultipartUpload()
{
    assertRequestOwner();
    assert(multiPartUploadData.get() != nullptr);
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       if (FLAGS_check_conditional_headers_before_upload && self->matchInfo)
                       {
                           const auto rc = self->checkMatchInfo();
                           if (rc != 0 && rc != ENOENT)
                           {
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error preparing finalize multipart upload. Errno {}", rc));
                               return;
                           }

                           if (!self->matchInfo->match)
                           {
                               {
                                   if (self->matchInfo->isProtected)
                                       self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Object is protected by object lock");
                                   else if (self->matchInfo->notFound)
                                       self->sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchKey, "");
                                   else
                                       self->sendError(evb, self, 412, "Precondition Failed", S3ErrorCode::PreconditionFailed, "");
                               }
                               return;
                           }
                       }

                       const auto partialUploadsBucketId = buckets::getPartialUploadsBucket(self->keyInfo.bucketId);
                       auto readRes = self->sfs().read_prepare(
                           make_key({ .key = self->keyInfo.key, .version = self->multiPartUploadData->uploadId.id, .bucketId = partialUploadsBucketId }), SingleFileStorage::ReadSkipAddReading);
                       CRData uploadData(readRes.md5sum.data(), readRes.md5sum.size());
                       int64_t uploadObjMetadataFlags;
                       ObjMetadata uploadObjMetadata;
                       std::unique_ptr<PayloadHashBase> uploadSdkChecksumHash;
                       std::string uploadFPath = make_key(self->keyInfo);
                       std::string uploadNonce;
                       if (readRes.err != 0 ||
                           !uploadData.getStr2(&uploadNonce) ||
                           uploadNonce != self->multiPartUploadData->uploadId.nonce ||
                           !uploadData.getVarInt(&uploadObjMetadataFlags) ||
                           !uploadObjMetadata.deserialize(uploadData, uploadObjMetadataFlags) ||
                           ((uploadObjMetadataFlags & metadata_flag_with_checksum) && !deserializePartSdkChecksum(uploadData, uploadSdkChecksumHash)))
                       {
                           XLOGF(WARN, "Could not find upload data for uploadId {} err {}", self->multiPartUploadData->uploadId.id, readRes.err);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Could not find upload. Errno {}", readRes.err));
                           return;
                       }

                       bool checkUploadSdkChecksumHash = true;

                       if (uploadSdkChecksumHash)
                       {
                           if (self->sdkChecksumHash)
                           {
                               if (uploadSdkChecksumHash->getHashType() != self->sdkChecksumHash->getHashType())
                               {
                                   XLOGF(WARN, "Upload checksum type {} does not match specified overall checksum type {} for uploadId {}",
                                         static_cast<int>(uploadSdkChecksumHash->getHashType()), static_cast<int>(self->sdkChecksumHash->getHashType()), self->multiPartUploadData->uploadId.id);
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Upload checksum type does not match specified overall checksum type");
                                   return;
                               }

                               uploadSdkChecksumHash->setExpectedHash(self->sdkChecksumHash->getExpectedHash());
                           }
                           else
                           {
                               XLOGF(INFO, "Upload has checksum but no overall checksum specified for uploadId {}", self->multiPartUploadData->uploadId.id);
                               checkUploadSdkChecksumHash = false;
                           }
                       }

                       if (self->keyInfo.withVersioning())
                       {
                           self->keyInfo.version = self->sfs().get_next_version();
                           uploadFPath = make_key(self->keyInfo);
                       }

                       MultiPartDownloadData::PartExt lastExt = { -1, 0, 0 };
                       CWData wdata;
                       int64_t itype = metadata_multipart_object;
                       itype |= uploadObjMetadataFlags;
                       wdata.addVarInt(itype);
                       const size_t md5sumOffset = wdata.getDataSize();
                       wdata.resize(wdata.getDataSize() + MD5_DIGEST_LENGTH);
                       wdata.addVarInt(self->multiPartUploadData->uploadId.id);
                       wdata.addVarInt(self->multiPartUploadData->parts.size());

                       EVP_MD_CTX* md5Ctx = EVP_MD_CTX_new();
                       SCOPE_EXIT { EVP_MD_CTX_free(md5Ctx); };
                       if (md5Ctx == nullptr ||
                           EVP_DigestInit(md5Ctx, evpMd5) != 1)
                       {
                           XLOGF(ERR, "Failed to initialize md5 context");
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Error initializing hash function");
                           return;
                       }

                       const auto partsBucketId = buckets::getPartsBucket(self->keyInfo.bucketId);
                       int64_t objectSize = 0;

                       for (const auto& part : self->multiPartUploadData->parts)
                       {
                           auto readPartRes = self->sfs().read_prepare(
                               make_key({ .key = partKeyStr(self->multiPartUploadData->uploadId.id, part.partNumber), .version = 0, .bucketId = partsBucketId }), SingleFileStorage::ReadSkipAddReading);

                           if (readPartRes.err != 0)
                           {
                               XLOGF(WARN, "Could not read part data for uploadId {} partNumber {} err {}", self->multiPartUploadData->uploadId.id, part.partNumber, readPartRes.err);
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Could not find part {}", part.partNumber));
                               return;
                           }

                           const auto [partFlags, md5sumBin] = S3Handler::flagsAndMd5sumBinFromData(readPartRes.md5sum);

                           if (!part.etag.empty())
                           {
                               const auto etag = (part.etag.size() > 1 && part.etag[0] == '"' && part.etag[part.etag.size() - 1] == '"') ? part.etag.substr(1, part.etag.size() - 2) : part.etag;
                               std::optional<std::string> etagBinOpt;
                               try
                               {
                                   etagBinOpt = folly::unhexlify(etag);
                               }
                               catch (const std::exception&)
                               {
                               }

                               if (!etagBinOpt)
                               {
                                   XLOGF(WARN, "Invalid etag format for uploadId {} partNumber {} etag {}", self->multiPartUploadData->uploadId.id, part.partNumber, part.etag);
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Invalid etag format for part {}", part.partNumber));
                                   return;
                               }
                               const auto& etagBin = *etagBinOpt;

                               if (etagBin != md5sumBin)
                               {
                                   XLOGF(WARN, "Etag does not match md5sum for uploadId {} partNumber {} etag {} md5sum {}", self->multiPartUploadData->uploadId.id, part.partNumber, part.etag, folly::hexlify(md5sumBin));
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Etag does not match md5sum for part {}", part.partNumber));
                                   return;
                               }
                           }

                           if (uploadSdkChecksumHash)
                           {
                               if (!(partFlags & metadata_flag_with_checksum))
                               {
                                   XLOGF(WARN, "Part {} of uploadId {} does not have checksum but overall checksum specified", part.partNumber, self->multiPartUploadData->uploadId.id);
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Part {} does not have checksum but overall checksum specified", part.partNumber));
                                   return;
                               }

                               std::unique_ptr<MultiPartDownloadData> multiPartDownloadData;
                               int64_t multiPartSize;
                               std::unique_ptr<ObjMetadata> partObjMetadata;
                               std::unique_ptr<PayloadHashBase> partSdkChecksumHash;
                               if (!parseMultipartInfo(readPartRes.md5sum, multiPartSize, multiPartDownloadData, &partObjMetadata, &partSdkChecksumHash))
                               {
                                   XLOGF(WARN, "Failed to parse multipart info for part {} of uploadId {}", part.partNumber, self->multiPartUploadData->uploadId.id);
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Failed to parse multipart info for part {}", part.partNumber));
                                   return;
                               }

                               if (!partSdkChecksumHash)
                               {
                                   XLOGF(WARN, "Part {} of uploadId {} does not have valid checksum info", part.partNumber, self->multiPartUploadData->uploadId.id);
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Part {} does not have valid checksum info", part.partNumber));
                                   return;
                               }

                               if (!uploadSdkChecksumHash->canCombine(*partSdkChecksumHash))
                               {
                                   XLOGF(WARN, "Part {} of uploadId {} has different checksum type {} than overall checksum {}", part.partNumber, self->multiPartUploadData->uploadId.id,
                                         static_cast<int>(partSdkChecksumHash->getHashType()), static_cast<int>(uploadSdkChecksumHash->getHashType()));
                                   self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Part {} has different checksum type than overall checksum", part.partNumber));
                                   return;
                               }

                               uploadSdkChecksumHash->combine(*partSdkChecksumHash, readPartRes.total_len);
                           }

                           EVP_DigestUpdate(md5Ctx, md5sumBin.data(), md5sumBin.size());
                           objectSize += readPartRes.total_len;

                           if (lastExt.len == 0)
                           {
                               lastExt.size = readPartRes.total_len;
                               lastExt.start = part.partNumber;
                               lastExt.len = 1;
                           }
                           else
                           {
                               if (lastExt.start + lastExt.len == part.partNumber &&
                                   lastExt.size == readPartRes.total_len)
                               {
                                   ++lastExt.len;
                               }
                               else
                               {
                                   wdata.addVarInt(lastExt.size);
                                   wdata.addVarInt(lastExt.start);
                                   wdata.addVarInt(lastExt.len);
                                   lastExt.size = readPartRes.total_len;
                                   lastExt.start = part.partNumber;
                                   lastExt.len = 1;
                               }
                           }
                       }

                       if (lastExt.len > 0)
                       {
                           wdata.addVarInt(lastExt.size);
                           wdata.addVarInt(lastExt.start);
                           wdata.addVarInt(lastExt.len);
                       }

                       uploadObjMetadata.serialize(wdata);

                       if (uploadSdkChecksumHash && checkUploadSdkChecksumHash)
                           serializeSdkChecksum(uploadSdkChecksumHash->getExpectedHash(), uploadSdkChecksumHash->getHashType(), wdata);
                       else if (uploadSdkChecksumHash)
                           serializeSdkChecksum(uploadSdkChecksumHash->final(), uploadSdkChecksumHash->getHashType(), wdata);

                       EVP_DigestFinal_ex(md5Ctx, reinterpret_cast<unsigned char*>(wdata.getDataPtr()) + md5sumOffset, nullptr);

                       if (uploadSdkChecksumHash && checkUploadSdkChecksumHash && !uploadSdkChecksumHash->isFinalCombinedExpected(self->multiPartUploadData->parts.size()))
                       {
                           XLOGF(WARN, "Overall checksum does not match combined part checksums for uploadId {}", self->multiPartUploadData->uploadId.id);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Overall checksum does not match combined part checksums");
                           return;
                       }

                       std::string etagBin(wdata.getDataPtr() + md5sumOffset, wdata.getDataPtr() + md5sumOffset + MD5_DIGEST_LENGTH);
                       std::string md5sum(wdata.getDataPtr(), wdata.getDataSize());

                       const auto tnow = std::chrono::system_clock::now();
                       const auto lastModified = std::chrono::duration_cast<std::chrono::nanoseconds>(
                                                     tnow.time_since_epoch())
                                                     .count();

                       auto fragInfoFinalize = std::make_unique<SingleFileStorage::SFragInfo>(0, 0);
                       fragInfoFinalize->action = SingleFileStorage::FragAction::Add;
                       fragInfoFinalize->fn = uploadFPath;
                       fragInfoFinalize->md5sum = md5sum;
                       fragInfoFinalize->last_modified = lastModified;

                       // Messages of the change, linked to the finalize
                       std::optional<S3ChangeMessages> changeMessages;
                       if (self->s3ChangesAmqp.server != nullptr)
                       {
                           const auto withVersion = self->keyInfo.withVersioning() && self->keyInfo.version != 0;
                           changeMessages.emplace(self->s3ChangesAmqp, S3ChangeEvent{ .eventName = "ObjectCreated:CompleteMultipartUpload",
                                                                                      .bucketId = self->keyInfo.bucketId,
                                                                                      .key = self->keyInfo.key,
                                                                                      .size = objectSize,
                                                                                      .etag = fmt::format("{}-{}", folly::hexlify(etagBin), self->multiPartUploadData->parts.size()),
                                                                                      .versionId = withVersion ? self->sfs().encrypt_id(self->keyInfo.version) : std::string(),
                                                                                      .accessKey = self->requestAccessKey,
                                                                                      .sourceIp = self->requestSourceIp,
                                                                                      .sequencer = withVersion ? std::optional(self->keyInfo.version) : std::nullopt });
                           fragInfoFinalize->linked = changeMessages->link();
                       }

                       const auto partFn = make_key({ .key = self->keyInfo.key, .version = self->multiPartUploadData->uploadId.id, .bucketId = partialUploadsBucketId });

                       if (!self->keyInfo.withVersioning())
                           self->addProtectedCheck(false);

                       if (self->matchInfo)
                       {
                           if (self->keyInfo.withVersioning() && self->keyInfo.version != 0)
                           {
                               self->matchInfo->readFn = make_key(self->keyInfo.key, self->keyInfo.bucketId, std::numeric_limits<int64_t>::max());
                               self->matchInfo->readNewest = true;
                           }
                           else
                           {
                               self->matchInfo->readFn = uploadFPath;
                           }
                       }

                       auto delRes = self->sfs().del(partFn, SingleFileStorage::DelAction::DelNoCallback, false, std::move(fragInfoFinalize), self->matchInfo.get());

                       if (delRes)
                       {
                           XLOGF(WARN, "Could not delete upload metadata for uploadId {} err {}", self->multiPartUploadData->uploadId.id, delRes);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error deleting upload metadata. Err {}", delRes));
                           return;
                       }

                       if (self->matchInfo && !self->matchInfo->match)
                       {
                           {
                               if (self->matchInfo->isProtected)
                                   self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Object is protected by object lock");
                               else if (self->matchInfo->notFound)
                                   self->sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchKey, "");
                               else
                                   self->sendError(evb, self, 409, "Conflict", S3ErrorCode::ConditionalRequestConflict, "");
                           }
                           return;
                       }

                       if (!self->commit())
                       {
                           XLOGF(ERR, "Storage commit failed");
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Commit error");
                           return;
                       }

                       // Delivered once the change is committed
                       if (changeMessages)
                           changeMessages->applied();

                       self->runInHttpThreadWithOwner(evb, self, [etagBin, numParts = self->multiPartUploadData->parts.size()](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                                                      {
                                                self->assertActive();
                                                const auto bucket = buckets::getBucketName(self->keyInfo.bucketId);
                        auto resp = self->responseBuilderWithCors(200, "OK");
                        if(self->keyInfo.withVersioning() && self->keyInfo.version != 0)
                            resp.header("x-amz-version-id", self->sfs().encrypt_id(self->keyInfo.version));
                        resp.body(fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            "<CompleteMultipartUploadResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">\n"
             "\t<Location>{}/{}/{}</Location>\n"
             "\t<Bucket>{}</Bucket>\n"
             "\t<Key>{}</Key>\n"
             "\t<ETag>\"{}-{}\"</ETag>\n"
            "</CompleteMultipartUploadResult>", escapeXML(self->serverUrl), escapeXML(bucket), escapeXML(self->keyInfo.key), escapeXML(bucket), escapeXML(self->keyInfo.key), folly::hexlify(etagBin), numParts))
                            .sendWithEOM();
                        self->setFinished(); });
                       return;
                   });
}

bool S3Handler::commitStorage(SingleFileStorage& sfs, const bool wait, const bool manualCommit, const int64_t dataSyncSeq)
{
    // On shutdown (wait), delayed commits may have been started if any modification is committed manually
    const bool isManualCommit = wait ? sfs.get_manual_commit() : (sfs.get_auto_manual_commit() || manualCommit);

    if (isManualCommit && FLAGS_commit_after_ms > 0)
    {
        static std::mutex mutex;
        static std::condition_variable commitAfterCond;
        static std::set<SingleFileStorage*> commitAfterStarted;
        // Commit tasks which have not finished yet (removed from commitAfterStarted before committing)
        static std::atomic<size_t> commitAfterRunning = 0;

        if (wait)
        {
            // Wake up delayed commits and wait for them to finish (e.g. before the storage is destroyed)
            while (true)
            {
                {
                    std::lock_guard lock(mutex);
                    if (commitAfterStarted.empty() && commitAfterRunning == 0)
                        break;
                    // Commit immediately
                    commitAfterCond.notify_all();
                }
                std::this_thread::sleep_for(std::chrono::milliseconds(20));
            }
            return true;
        }

        bool doStart = false;

        {
            std::lock_guard lock(mutex);
            const auto [it, inserted] = commitAfterStarted.insert(&sfs);
            if (inserted)
            {
                doStart = true;
                ++commitAfterRunning;
            }
        }

        if (doStart)
        {
            runInCpuThreadFireAndForget([sfs = &sfs]()
                                        {
                {
                    // Woken up by commitStorage with wait to commit immediately
                    std::unique_lock lock(mutex);
                    commitAfterCond.wait_for(lock, std::chrono::milliseconds(FLAGS_commit_after_ms));
                    commitAfterStarted.erase(sfs);
                }

                const auto startime = std::chrono::steady_clock::now();
                const auto rc = sfs->commit(false, -1, FLAGS_pre_sync_commit);
                const auto duration = std::chrono::steady_clock::now() - startime;

                if(!rc)
                {
                    XLOGF(ERR, "Commit after {} ms failed. Commit duration {}ms", FLAGS_commit_after_ms, std::chrono::duration_cast<std::chrono::milliseconds>(duration).count());
                    abort();
                }
                else
                {
                    XLOGF(INFO, "Commit after {} ms succeeded. Commit duration {}ms", FLAGS_commit_after_ms, std::chrono::duration_cast<std::chrono::milliseconds>(duration).count());
                }

                --commitAfterRunning; });
        }
    }
    else if (!isManualCommit || wait)
    {
        // Without manual commit, or committing on shutdown with manual commit without delayed commits
        const bool b = sfs.commit(false, -1, 0, FLAGS_pre_sync_commit, dataSyncSeq);

        if (!b)
        {
            XLOGF(ERR, "Storage commit failed");
            return false;
        }
    }

    return true;
}

bool S3Handler::commit()
{
    // Used after modifications not staged for the data sync (see finalizePutObject)
    return commitStorage(sfs(), false, false, 0);
}

bool S3Handler::deleteBucketCounters(SingleFileStorage& sfs, const int64_t bucketId)
{
    const auto countersBucketId = buckets::getCountersBucket(bucketId);
    const auto iterStartVal = make_key({ .key = {}, .version = std::numeric_limits<int64_t>::max(), .bucketId = countersBucketId });

    size_t numDeleted = 0;
    {
        SingleFileStorage::ListIterData iterData;
        SCOPE_EXIT { sfs.list_iter_stop(iterData); };

        if (!sfs.list_iter_start(iterStartVal, iterStartVal, [countersBucketId](const std::string& key)
                                 { return extractKeyInfoView(key).bucketId == countersBucketId; }, iterData))
        {
            XLOGF(ERR, "Error starting listing of counters of bucket {}", bucketId);
            return false;
        }

        while (true)
        {
            std::string keyBin, md5sum;
            int64_t offset, size, lastModified;
            std::vector<SingleFileStorage::SPunchItem> extraExts;
            if (!sfs.iter_curr_val(keyBin, offset, size, extraExts, lastModified, md5sum, iterData.curr))
                break;

            if (extractKeyInfoView(keyBin).bucketId != countersBucketId)
                break;

            const auto rc = sfs.del(keyBin, SingleFileStorage::DelAction::DelNoCallback, false);
            if (rc != 0)
            {
                XLOGF(ERR, "Error deleting counter of bucket {}: {}", bucketId, rc);
                return false;
            }
            ++numDeleted;

            if (!sfs.list_iter_next(iterData))
            {
                XLOGF(ERR, "Error listing counters of bucket {}", bucketId);
                return false;
            }
        }
    }

    if (numDeleted == 0)
        return true;

    XLOGF(INFO, "Deleted {} counters of bucket {}", numDeleted, bucketId);

    return commitStorage(sfs);
}

void S3Handler::finalizeCreateBucket()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       if (!buckets::isValidBucketName(self->keyInfo.key))
                       {
                           XLOGF(WARN, "Invalid bucket name {}", self->keyInfo.key);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidBucketName, "Invalid bucket name");
                           return;
                       }

                       const bool objectLockEnabled = self->putObjectLockConfigurationData &&
                                                      self->putObjectLockConfigurationData->objectLockEnabled == "1";
                       const auto bucketId = buckets::addBucket(self->keyInfo.key, true, objectLockEnabled);

                       if (bucketId < 0)
                       {
                           XLOGF(WARN, "Bucket {} already exists", self->keyInfo.key);
                           self->sendError(evb, self, 409, "OK", S3ErrorCode::BucketAlreadyExists, "");
                           return;
                       }

                       self->runInHttpThreadWithOwner(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                                                      {
                        self->assertActive();
                        ResponseBuilder(self->downstream())
                            .status(200, "OK")
                            .header(HTTPHeaderCode::HTTP_HEADER_LOCATION, fmt::format("/{}", self->keyInfo.key))
                            .sendWithEOM();
                        self->setFinished(); });
                       return;
                   });
}

void S3Handler::finalizePutBucketVersioning()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto versioningState = buckets::versioningStateFromStr(folly::trimWhitespace(self->deleteObjectsData->buf));

                       if (!versioningState)
                       {
                           XLOGF(WARN, "Invalid versioning state specified for bucket {}: {}", self->keyInfo.key, self->deleteObjectsData->buf);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidArgument, "Invalid versioning state specified");
                           return;
                       }

                       const auto setVersioningRes = buckets::setVersioning(self->keyInfo.key, versioningState.value());
                       if (setVersioningRes == buckets::SetVersioningResult::ObjectLockEnabled)
                       {
                           XLOGF(INFO, "Cannot change versioning of bucket {} with object lock enabled", self->keyInfo.key);
                           self->sendError(evb, self, 409, "Conflict", S3ErrorCode::InvalidBucketState, "An Object Lock configuration is present on this bucket, so the versioning state cannot be changed.");
                           return;
                       }
                       else if (setVersioningRes != buckets::SetVersioningResult::Ok)
                       {
                           XLOGF(ERR, "Failed to set bucket versioning for bucket {}", self->keyInfo.key);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Failed to set bucket versioning");
                           return;
                       }

                       XLOGF(INFO, "Set bucket versioning for bucket {} to {}", self->keyInfo.key, buckets::versioningStateToStr(versioningState.value()));

                       self->sendResponse(evb, self, 200, "OK");
                       return;
                   });
}

void S3Handler::finalizePutBucketCors()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       for (auto& rule : self->putBucketCorsData->rules)
                       {
                           if (!buckets::validateAndNormalizeCorsRule(rule))
                           {
                               XLOGF(WARN, "Invalid CORS rule specified for bucket {}", self->keyInfo.key);
                               self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidArgument, "Invalid CORS rule specified");
                               return;
                           }
                       }

                       const auto bucketId = buckets::getBucket(self->keyInfo.key);
                       if (!bucketId)
                       {
                           self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchBucket, "", self->keyInfo.key);
                           return;
                       }

                       if (!buckets::replaceCorsRules(*bucketId, self->putBucketCorsData->rules))
                       {
                           XLOGF(ERR, "Failed to set CORS rules for bucket {}", self->keyInfo.key);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Failed to set CORS rules", self->keyInfo.key);
                           return;
                       }

                       self->sendResponse(evb, self, 200, "OK");
                       return;
                   });
}

void S3Handler::finalizePutObjectLockConfiguration()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto& data = *self->putObjectLockConfigurationData;

                       if (data.parseState != PutObjectLockConfigurationData::ParseState::Finished ||
                           folly::trimWhitespace(data.objectLockEnabled) != "Enabled")
                       {
                           XLOGF(WARN, "Invalid object lock configuration for bucket {}", self->keyInfo.key);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "", self->keyInfo.key);
                           return;
                       }

                       if (data.hasRule)
                       {
                           XLOGF(INFO, "Object lock default retention rule for bucket {} not supported", self->keyInfo.key);
                           self->sendError(evb, self, 501, "Not Implemented", S3ErrorCode::NotImplemented, "Object lock default retention rules are not supported", self->keyInfo.key);
                           return;
                       }

                       const auto bucketId = buckets::getBucket(self->keyInfo.key);
                       if (!bucketId)
                       {
                           self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchBucket, "", self->keyInfo.key);
                           return;
                       }

                       switch (buckets::enableObjectLock(*bucketId))
                       {
                           case buckets::EnableObjectLockResult::Ok:
                               break;
                           case buckets::EnableObjectLockResult::NotFound:
                               self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchBucket, "", self->keyInfo.key);
                               return;
                           case buckets::EnableObjectLockResult::VersioningNotEnabled:
                               self->sendError(evb, self, 409, "Conflict", S3ErrorCode::InvalidBucketState, "Versioning must be 'Enabled' on the bucket to apply a Object Lock configuration", self->keyInfo.key);
                               return;
                           default:
                               XLOGF(ERR, "Failed to enable object lock for bucket {}", self->keyInfo.key);
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Failed to enable object lock", self->keyInfo.key);
                               return;
                       }

                       XLOGF(INFO, "Enabled object lock for bucket {}", self->keyInfo.key);

                       self->sendResponse(evb, self, 200, "OK");
                   });
}

void S3Handler::finalizePutObjectRetention()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto& data = *self->putObjectRetentionData;

                       if (data.parseState != PutObjectRetentionData::ParseState::Finished)
                       {
                           XLOGF(WARN, "Invalid retention XML for object {}", self->keyInfo.key);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "");
                           return;
                       }

                       const auto modeStr = folly::trimWhitespace(data.mode);
                       const auto retainUntilStr = folly::trimWhitespace(data.retainUntilDate);
                       const auto eventHoldStr = folly::trimWhitespace(data.eventHold);

                       if (!modeStr.empty() && modeStr != "GOVERNANCE" && modeStr != "COMPLIANCE")
                       {
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "Invalid retention mode");
                           return;
                       }

                       if (!eventHoldStr.empty() && eventHoldStr != "ON" && eventHoldStr != "OFF")
                       {
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "Invalid event hold status");
                           return;
                       }

                       const auto now = std::chrono::system_clock::now();

                       std::optional<ObjMetadata::LockInfo> lockInfo;
                       if (!modeStr.empty())
                       {
                           lockInfo.emplace();
                           if (modeStr == "COMPLIANCE")
                               lockInfo->flags |= lockinfo_flag_lock_mode_compliance;

                           if (!retainUntilStr.empty())
                           {
                               const auto retainUntil = parse_iso8601(retainUntilStr);
                               if (!retainUntil)
                               {
                                   self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "Invalid retain until date");
                                   return;
                               }
                               if (*retainUntil <= now)
                               {
                                   self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidArgument, "The retain until date must be in the future!");
                                   return;
                               }
                               lockInfo->flags |= lockinfo_flag_retain_until;
                               lockInfo->retainUntil = std::chrono::time_point_cast<std::chrono::seconds>(*retainUntil);
                           }

                           if (eventHoldStr == "ON")
                               lockInfo->flags |= lockinfo_flag_event_hold;

                           if (data.hasEventHoldDuration)
                           {
                               const auto daysStr = folly::trimWhitespace(data.days);
                               const auto yearsStr = folly::trimWhitespace(data.years);
                               const auto days = daysStr.empty() ? folly::Expected<int, folly::ConversionCode>(0) : folly::tryTo<int>(daysStr);
                               const auto years = yearsStr.empty() ? folly::Expected<int, folly::ConversionCode>(0) : folly::tryTo<int>(yearsStr);
                               if (!days || !years || (daysStr.empty() == yearsStr.empty()) ||
                                   (!daysStr.empty() && (*days < 1 || *days > 36500)) ||
                                   (!yearsStr.empty() && (*years < 1 || *years > 100)))
                               {
                                   self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "Event hold duration must specify either Days (1-36500) or Years (1-100)");
                                   return;
                               }
                               lockInfo->eventDurationDays = *days;
                               lockInfo->eventDurationYears = static_cast<unsigned short>(*years);
                           }

                           // EventHold OFF without retain until date releases an event hold
                           if (!lockInfo->retainUntilSet() && eventHoldStr.empty())
                           {
                               self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "Retention mode requires RetainUntilDate or EventHold");
                               return;
                           }
                       }
                       else if (!retainUntilStr.empty() || !eventHoldStr.empty() || data.hasEventHoldDuration)
                       {
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "Retention mode is required");
                           return;
                       }

                       if (!buckets::isObjectLockEnabled(self->keyInfo.bucketId))
                       {
                           XLOGF(INFO, "Object lock not enabled for bucket of object {}", self->keyInfo.key);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidRequest, "Bucket is missing Object Lock Configuration");
                           return;
                       }

                       std::string fn;
                       if (self->keyInfo.withVersioning() && self->keyInfo.version == 0)
                       {
                           const auto res = self->sfs().read_prepare(make_key(self->keyInfo.key, self->keyInfo.bucketId, std::numeric_limits<int64_t>::max()),
                                                                     SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading | SingleFileStorage::ReadNewest);

                           if (res.err == ENOENT)
                           {
                               self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                               return;
                           }
                           else if (res.err != 0)
                           {
                               XLOGF(WARN, "Reading object metadata of {} failed for PutObjectRetention: {}", self->keyInfo.key, res.err);
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error code: {}", res.err));
                               return;
                           }

                           fn = res.key;
                       }
                       else
                       {
                           fn = make_key(self->keyInfo);
                       }

                       // Current time and bypass are part of the parameter so that the result
                       // is the same if the modification is replayed from the WAL
                       CWData param;
                       param.addChar(metadata_modify_retention);
                       param.addVarInt(std::chrono::duration_cast<std::chrono::seconds>(now.time_since_epoch()).count());
                       param.addChar(data.bypassGovernance ? 1 : 0);
                       if (lockInfo)
                       {
                           param.addChar(1);
                           param.addVarInt(lockInfo->flags);
                           param.addVarInt(std::chrono::duration_cast<std::chrono::seconds>(lockInfo->retainUntil.time_since_epoch()).count());
                           param.addVarInt(lockInfo->eventDurationDays);
                           param.addVarInt(lockInfo->eventDurationYears);
                       }
                       else
                       {
                           param.addChar(0);
                       }

                       const auto rc = self->sfs().modify_metadata(fn, std::string_view(param.getDataPtr(), param.getDataSize()));

                       if (rc == ENOENT)
                       {
                           self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                           return;
                       }
                       else if (rc == EINVAL)
                       {
                           // Delete marker
                           self->sendError(evb, self, 405, "Method Not Allowed", S3ErrorCode::MethodNotAllowed, "");
                           return;
                       }
                       else if (rc == EACCES)
                       {
                           self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Object is protected by object lock. Retention cannot be shortened or removed");
                           return;
                       }
                       else if (rc == ERANGE)
                       {
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidRequest, "Object has no event hold to release. RetainUntilDate is required");
                           return;
                       }
                       else if (rc != 0)
                       {
                           XLOGF(WARN, "Setting retention of object {} failed: {}", self->keyInfo.key, rc);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error code: {}", rc));
                           return;
                       }

                       if (!self->commit())
                       {
                           XLOGF(WARN, "Commit after setting retention of object {} failed", self->keyInfo.key);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Commit error");
                           return;
                       }

                       XLOGF(INFO, "Set retention of object {} to mode {} retain until {} event hold {}", self->keyInfo.key,
                             modeStr, retainUntilStr, eventHoldStr);

                       self->sendResponse(evb, self, 200, "OK");
                   });
}

void S3Handler::finalizePutObjectLegalHold()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto statusStr = folly::trimWhitespace(self->deleteObjectsData->buf);

                       if (self->deleteObjectsData->parseState != DeleteObjectsData::ParseState::Finished ||
                           (statusStr != "ON" && statusStr != "OFF"))
                       {
                           XLOGF(WARN, "Invalid legal hold status specified for object {}: {}", self->keyInfo.key, self->deleteObjectsData->buf);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::MalformedXML, "");
                           return;
                       }

                       const bool legalHold = statusStr == "ON";

                       if (!buckets::isObjectLockEnabled(self->keyInfo.bucketId))
                       {
                           XLOGF(INFO, "Object lock not enabled for bucket of object {}", self->keyInfo.key);
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidRequest, "Bucket is missing Object Lock Configuration");
                           return;
                       }

                       std::string fn;
                       if (self->keyInfo.withVersioning() && self->keyInfo.version == 0)
                       {
                           const auto res = self->sfs().read_prepare(make_key(self->keyInfo.key, self->keyInfo.bucketId, std::numeric_limits<int64_t>::max()),
                                                                     SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading | SingleFileStorage::ReadNewest);

                           if (res.err == ENOENT)
                           {
                               self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                               return;
                           }
                           else if (res.err != 0)
                           {
                               XLOGF(WARN, "Reading object metadata of {} failed for PutObjectLegalHold: {}", self->keyInfo.key, res.err);
                               self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error code: {}", res.err));
                               return;
                           }

                           fn = res.key;
                       }
                       else
                       {
                           fn = make_key(self->keyInfo);
                       }

                       CWData param;
                       param.addChar(metadata_modify_legal_hold);
                       param.addChar(legalHold ? 1 : 0);

                       const auto rc = self->sfs().modify_metadata(fn, std::string_view(param.getDataPtr(), param.getDataSize()));

                       if (rc == ENOENT)
                       {
                           self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "");
                           return;
                       }
                       else if (rc == EINVAL)
                       {
                           // Delete marker
                           self->sendError(evb, self, 405, "Method Not Allowed", S3ErrorCode::MethodNotAllowed, "");
                           return;
                       }
                       else if (rc != 0)
                       {
                           XLOGF(WARN, "Setting legal hold of object {} failed: {}", self->keyInfo.key, rc);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error code: {}", rc));
                           return;
                       }

                       if (!self->commit())
                       {
                           XLOGF(WARN, "Commit after setting legal hold of object {} failed", self->keyInfo.key);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Commit error");
                           return;
                       }

                       XLOGF(INFO, "Set legal hold of object {} to {}", self->keyInfo.key, legalHold ? "ON" : "OFF");

                       self->sendResponse(evb, self, 200, "OK");
                   });
}

void S3Handler::deleteObjects()
{
    assertRequestOwner();
    if (deleteObjectsData->objects.size() > 1000)
    {
        XLOGF(WARN, "Too many objects to delete: {}", deleteObjectsData->objects.size());
        responseBuilderWithCors(400, "Bad Request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Too many objects specified for deletion. Maximum is 1000.", "", ""))
            .sendWithEOM();
        setFinished();
        return;
    }

    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto bucketName = buckets::getBucketName(self->keyInfo.bucketId);
                       const auto withVersioning = self->keyInfo.withVersioning();

                       size_t deletedObjects = 0;
                       // Messages of the applied changes, delivered after the commit
                       std::vector<S3ChangeMessages> appliedChangeMessages;

                       std::string resp = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                          "<DeleteResult>\n";

                       for (const auto& obj : self->deleteObjectsData->objects)
                       {
                           const auto resource = fmt::format("arn:aws:s3:::{}/{}", bucketName, obj.key);
                           const auto action = Action::DeleteObject;

                           if (!isAuthorized(resource, action, self->deleteObjectsData->accessKey))
                           {
                               resp += fmt::format("\t<Error>\n"
                                                   "\t\t<Code>AccessDenied</Code>\n"
                                                   "\t\t<Message>Access to object not authorized</Message>\n"
                                                   "\t\t<Key>{}</Key>\n"
                                                   "\t\t</Error>\n",
                                                   escapeXML(obj.key));
                               continue;
                           }

                           bool delNewest = false;

                           int64_t version = 0;

                           if (withVersioning && obj.versionId.empty())
                           {
                               version = std::numeric_limits<int64_t>::max();
                               delNewest = true;
                           }
                           else if (withVersioning && !obj.versionId.empty())
                           {
                               const auto decVersion = self->sfs().decrypt_version(obj.versionId);
                               if (!decVersion)
                               {
                                   resp += fmt::format("\t<Error>\n"
                                                       "\t\t<Code>InvalidArgument</Code>\n"
                                                       "\t\t<Message>Invalid version id specified</Message>\n"
                                                       "\t\t<Key>{}</Key>\n"
                                                       "\t</Error>\n",
                                                       escapeXML(obj.key));
                                   continue;
                               }
                               version = *decVersion;
                           }

                           const auto currPath = make_key(obj.key, self->keyInfo.bucketId, version);

                           std::optional<SingleFileStorage::MatchInfo> objMatchInfo;
                           if (self->matchInfo)
                           {
                               objMatchInfo = *self->matchInfo;
                               objMatchInfo->match = false;
                               objMatchInfo->isProtected = false;
                           }

                           if (!obj.etag.empty())
                           {
                               if (!objMatchInfo)
                                   objMatchInfo.emplace();
                               objMatchInfo->ifMatch = { obj.etag };
                           }

                           int res;
                           bool deleteMarker = false;

                           // Messages of the change, linked to the delete (marker)
                           std::optional<S3ChangeMessages> changeMessages;
                           const auto linkChangeMessages = [&self, &changeMessages, &obj, delNewest](std::string versionId, const std::optional<int64_t> sequencer) REQUIRES(self->requestOwner) -> std::unique_ptr<SingleFileStorage::SFragInfo>
                           {
                               if (self->s3ChangesAmqp.server == nullptr)
                                   return nullptr;
                               changeMessages.emplace(self->s3ChangesAmqp, S3ChangeEvent{ .eventName = delNewest ? "ObjectRemoved:DeleteMarkerCreated" : "ObjectRemoved:Delete",
                                                                                          .bucketId = self->keyInfo.bucketId,
                                                                                          .key = obj.key,
                                                                                          .versionId = std::move(versionId),
                                                                                          .accessKey = self->requestAccessKey,
                                                                                          .sourceIp = self->requestSourceIp,
                                                                                          .sequencer = sequencer });
                               return changeMessages->link();
                           };

                           if (delNewest)
                           {
                               const auto objRes = self->sfs().check_existence(currPath, SingleFileStorage::ReadNewest);

                               if (objRes.err == 0 || objRes.err == ENOENT)
                               {
                                   if (objMatchInfo)
                                   {
                                       objMatchInfo->readFn = currPath;
                                       objMatchInfo->readNewest = true;
                                   }

                                   version = self->sfs().get_next_version();
                                   const auto writePath = make_key(obj.key, self->keyInfo.bucketId, version);
                                   std::string md5sum(1, metadata_tombstone);
                                   res = self->sfs().write(writePath, nullptr, 0, 0, 0, md5sum, false, false, objMatchInfo ? &*objMatchInfo : nullptr,
                                                           linkChangeMessages(self->sfs().encrypt_id(version), version));
                                   deleteMarker = true;
                               }
                               else
                               {
                                   res = objRes.err;
                               }
                           }
                           else
                           {
                               if (buckets::isObjectLockEnabled(self->keyInfo.bucketId))
                               {
                                   if (!objMatchInfo)
                                       objMatchInfo.emplace();
                                   objMatchInfo->checkProtected = true;
                                   objMatchInfo->protectedCheckTime = std::chrono::duration_cast<std::chrono::seconds>(
                                                                          std::chrono::system_clock::now().time_since_epoch())
                                                                          .count();
                                   objMatchInfo->bypassGovernance = self->deleteObjectsData->bypassGovernanceRequested &&
                                                                    isAuthorized(resource, Action::BypassGovernanceRetention, self->deleteObjectsData->accessKey);
                               }
                               // Avoid waiting for commit thread if possible
                               if (withVersioning && !objMatchInfo)
                               {
                                   const auto verRes = self->sfs().read_prepare(currPath, SingleFileStorage::ReadMetaOnly | SingleFileStorage::ReadSkipAddReading);
                                   deleteMarker = verRes.err == 0 && verRes.md5sum.size() == 1 && verRes.md5sum[0] == metadata_tombstone;
                               }
                               // Deleting a version: new version as sequencer (without versioning taken when queued)
                               res = self->sfs().del(currPath, SingleFileStorage::DelAction::Del, false,
                                                     linkChangeMessages(obj.versionId, withVersioning && !obj.versionId.empty() ? std::optional(self->sfs().get_next_version()) : std::nullopt),
                                                     objMatchInfo ? &*objMatchInfo : nullptr);
                               if (withVersioning && objMatchInfo)
                                   deleteMarker = objMatchInfo->isDeleteMarker;
                           }

                           if (res == 0 && (!objMatchInfo || objMatchInfo->match))
                           {
                               ++deletedObjects;
                               if (changeMessages)
                                   appliedChangeMessages.push_back(std::move(*changeMessages));
                           }

                           if (res == 0 || res == ENOENT)
                           {
                               if (objMatchInfo && objMatchInfo->isProtected)
                               {
                                   resp += fmt::format("\t<Error>\n"
                                                       "\t\t<Code>AccessDenied</Code>\n"
                                                       "\t\t<Message>Object is protected by object lock</Message>\n"
                                                       "\t\t<Key>{}</Key>\n"
                                                       "\t</Error>\n",
                                                       escapeXML(obj.key));
                               }
                               else if (objMatchInfo && objMatchInfo->notFound)
                               {
                                   resp += fmt::format("\t<Error>\n"
                                                       "\t\t<Code>NoSuchKey</Code>\n"
                                                       "\t\t<Message>The specified key does not exist</Message>\n"
                                                       "\t\t<Key>{}</Key>\n"
                                                       "\t</Error>\n",
                                                       escapeXML(obj.key));
                               }
                               else if (objMatchInfo && !objMatchInfo->match)
                               {
                                   resp += fmt::format("\t<Error>\n"
                                                       "\t\t<Code>PreconditionFailed</Code>\n"
                                                       "\t\t<Message>At least one of the preconditions you specified did not hold</Message>\n"
                                                       "\t\t<Key>{}</Key>\n"
                                                       "\t</Error>\n",
                                                       escapeXML(obj.key));
                               }
                               else if (!self->deleteObjectsData->quiet)
                               {
                                   resp += fmt::format("\t<Deleted>\n"
                                                       "\t\t<Key>{}</Key>\n",
                                                       escapeXML(obj.key));
                                   if (!obj.versionId.empty())
                                       resp += fmt::format("\t\t<VersionId>{}</VersionId>\n", escapeXML(obj.versionId));
                                   if (res == 0 && deleteMarker)
                                       resp += fmt::format("\t\t<DeleteMarker>true</DeleteMarker>\n"
                                                           "\t\t<DeleteMarkerVersionId>{}</DeleteMarkerVersionId>\n",
                                                           escapeXML(self->sfs().encrypt_id(version)));
                                   resp += "\t</Deleted>\n";
                               }
                           }
                           else
                           {
                               resp += fmt::format("\t<Error>\n"
                                                   "\t\t<Code>InternalError</Code>\n"
                                                   "\t\t<Message>Internal error {}</Message>\n"
                                                   "\t\t<Key>{}</Key>\n"
                                                   "\t</Error>\n",
                                                   res, escapeXML(obj.key));
                           }
                       }

                       resp += "</DeleteResult>";

                       if (deletedObjects > 0 && !self->commit())
                       {
                           XLOGF(ERR, "Storage commit failed");
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Commit error", "");
                           return;
                       }
                       else
                       {
                           for (auto& changeMessages : appliedChangeMessages)
                               changeMessages.applied();
                           self->sendResponse(evb, self, 200, "OK", resp);
                       }
                   });
}

void S3Handler::abortMultipartUpload(proxygen::HTTPMessage& headers, const std::string& uploadIdStr)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    runInCpuThread(self,
                   [evb, uploadIdStr](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto uploadId = self->decryptUploadId(uploadIdStr);

                       if (uploadId.id <= 0)
                       {
                           XLOGF(INFO, "Invalid uploadId {}", uploadIdStr);
                           self->sendResponse(evb, self, 400, "Bad Request");
                           return;
                       }

                       XLOGF(INFO, "Aborting multipart upload for object {} uploadId {}", self->keyInfo.key, uploadIdStr);

                       const auto currPath = make_key(self->keyInfo.key, buckets::getPartialUploadsBucket(self->keyInfo.bucketId),
                                                      uploadId.id);

                       const auto readRes = self->sfs().read_prepare(currPath, SingleFileStorage::ReadSkipAddReading);

                       if (readRes.err == ENOENT)
                       {
                           XLOGF(INFO, "Aborting multipart upload for object {} uploadId {} not found", self->keyInfo.key, uploadIdStr);
                           self->runInHttpThreadWithOwner(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                                                          {
                        self->assertActive();
                        ResponseBuilder(self->downstream())
                            .sendWithEOM();
                        self->setFinished(); });
                           return;
                       }
                       else if (readRes.err != 0)
                       {
                           XLOGF(INFO, "Aborting multipart upload for object {} uploadId {} read err {}", self->keyInfo.key, uploadIdStr, readRes.err);
                           self->sendResponse(evb, self, 500, "Internal error");
                           return;
                       }

                       CRData rdata(readRes.md5sum.data(), readRes.md5sum.size());
                       std::string nonce;
                       if (!rdata.getStr2(&nonce) ||
                           nonce != uploadId.nonce)
                       {
                           XLOGF(WARN, "Aborting multipart upload for object {} uploadId {} verification failed", self->keyInfo.key, uploadIdStr);
                           self->sendResponse(evb, self, 400, "Bad Request");
                           return;
                       }

                       auto res = self->sfs().del(currPath, SingleFileStorage::DelAction::Del, false);

                       if (res == 0)
                       {
                           res = self->commit() ? 0 : 1;
                       }

                       {
                           if (res == ENOENT)
                           {
                               XLOGF(INFO, "Removing object '{}' not found", self->keyInfo.key);
                               self->sendResponse(evb, self, 204, "No Content");
                           }
                           else if (res != 0)
                           {
                               XLOGF(INFO, "Removing object '{}' err {}", self->keyInfo.key, res);
                               self->sendResponse(evb, self, 500, "Internal error");
                           }
                           else
                           {
                               self->sendResponse(evb, self, 204, "No Content");
                           }
                       }
                   });
}

void S3Handler::deleteObject(proxygen::HTTPMessage& headers, const bool bypassGovernance)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    runInCpuThread(self,
                   [evb, bypassGovernance](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       XLOGF(INFO, "Removing object {}", self->keyInfo.key);

                       bool delNewest = false;
                       // Response reports the version (delete marker created or version deleted)
                       bool hasVersionId = false;
                       bool deleteMarker = false;

                       if (self->keyInfo.withVersioning() && self->keyInfo.version == 0)
                       {
                           self->keyInfo.version = std::numeric_limits<int64_t>::max();
                           delNewest = true;
                       }

                       const auto currPath = make_key(self->keyInfo);
                       int res;

                       // Messages of the change, linked to the delete (marker)
                       std::optional<S3ChangeMessages> changeMessages;
                       const auto linkChangeMessages = [&self, &changeMessages, delNewest](const bool withVersionId) REQUIRES(self->requestOwner) -> std::unique_ptr<SingleFileStorage::SFragInfo>
                       {
                           if (self->s3ChangesAmqp.server == nullptr)
                               return nullptr;
                           // Delete marker: its version. Deleting a version: new version (without versioning taken when
                           // queued)
                           std::optional<int64_t> sequencer;
                           if (withVersionId)
                               sequencer = delNewest ? self->keyInfo.version : self->sfs().get_next_version();
                           changeMessages.emplace(self->s3ChangesAmqp, S3ChangeEvent{ .eventName = delNewest ? "ObjectRemoved:DeleteMarkerCreated" : "ObjectRemoved:Delete",
                                                                                      .bucketId = self->keyInfo.bucketId,
                                                                                      .key = self->keyInfo.key,
                                                                                      .versionId = withVersionId ? self->sfs().encrypt_id(self->keyInfo.version) : std::string(),
                                                                                      .accessKey = self->requestAccessKey,
                                                                                      .sourceIp = self->requestSourceIp,
                                                                                      .sequencer = sequencer });
                           return changeMessages->link();
                       };

                       if (delNewest)
                       {
                           const auto objRes = self->sfs().check_existence(currPath, SingleFileStorage::ReadNewest);

                           if (objRes.err == 0 || objRes.err == ENOENT)
                           {
                               if (self->matchInfo)
                               {
                                   self->matchInfo->readFn = currPath;
                                   self->matchInfo->readNewest = true;
                               }

                               self->keyInfo.version = self->sfs().get_next_version();
                               const auto writePath = make_key(self->keyInfo);
                               std::string md5sum(1, metadata_tombstone);
                               res = self->sfs().write(writePath, nullptr, 0, 0, 0, md5sum, false, false, self->matchInfo.get(), linkChangeMessages(true));
                               hasVersionId = true;
                               deleteMarker = true;
                           }
                           else
                           {
                               res = objRes.err;
                           }
                       }
                       else
                       {
                           if (FLAGS_test_delay_before_modify_ms > 0)
                               std::this_thread::sleep_for(std::chrono::milliseconds(FLAGS_test_delay_before_modify_ms));

                           self->addProtectedCheck(bypassGovernance);

                           if (FLAGS_test_delay_after_protected_check_ms > 0)
                               std::this_thread::sleep_for(std::chrono::milliseconds(FLAGS_test_delay_after_protected_check_ms));

                           // Match callback reports whether the deleted version is a delete marker
                           if (self->keyInfo.withVersioning() && !self->matchInfo)
                               self->matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();

                           res = self->sfs().del(currPath, SingleFileStorage::DelAction::Del, false, linkChangeMessages(self->keyInfo.withVersioning()), self->matchInfo.get());

                           if (self->keyInfo.withVersioning())
                           {
                               hasVersionId = true;
                               deleteMarker = self->matchInfo->isDeleteMarker;
                           }
                       }

                       if (res == 0 && self->matchInfo && !self->matchInfo->match)
                       {
                           if (self->matchInfo->isProtected)
                               self->sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Object is protected by object lock");
                           else
                               self->sendError(evb, self, 412, "Precondition Failed", S3ErrorCode::PreconditionFailed, "");
                           return;
                       }

                       if (res == 0)
                       {
                           res = self->commit() ? 0 : 1;
                       }

                       if (res == 0 && changeMessages)
                           changeMessages->applied();

                       self->runInHttpThreadWithOwner(evb, self, [res, hasVersionId, deleteMarker](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                                                      {
                    self->assertActive();
                    if(res==ENOENT)
                    {
                        // Does not happen since we use DelNoCheck, instead of Del
                        XLOGF(INFO, "Removing object '{}' not found", self->keyInfo.key);
                        self->responseBuilderWithCors(204, "No Content")
                            .sendWithEOM();
                    }
                    else if(res!=0)
                    {
                        XLOGF(INFO, "Removing object '{}' err {}", self->keyInfo.key, res);
                        self->responseBuilderWithCors(500, "Internal error")
                            .sendWithEOM();
                    }
                    else
                    {
                        auto resp = self->responseBuilderWithCors(204, "No Content");
                        if(hasVersionId)
                            resp.header("x-amz-version-id", self->sfs().encrypt_id(self->keyInfo.version));
                        if(deleteMarker)
                            resp.header("x-amz-delete-marker", "true");
                        resp.sendWithEOM();
                    }
                    self->setFinished(); });
                   });
}

void S3Handler::putBucketVersioning(proxygen::HTTPMessage& headers)
{
    xmlBody.init();
    if (xmlBody.parser == nullptr)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Could not init XML parser", keyInfo.key, ""))
            .sendWithEOM();
        return;
    }

    deleteObjectsData = std::make_unique<DeleteObjectsData>();

    XML_SetUserData(xmlBody.parser, deleteObjectsData.get());

    XML_SetElementHandler(xmlBody.parser, putBucketVersioningXmlElementStart, putBucketVersioningXmlElementEnd);
    XML_SetCharacterDataHandler(xmlBody.parser, putBucketVersioningXmlCharData);
}

void S3Handler::putBucketCors(proxygen::HTTPMessage& headers)
{
    xmlBody.init();
    if (xmlBody.parser == nullptr)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Could not init XML parser", keyInfo.key, ""))
            .sendWithEOM();
        return;
    }

    putBucketCorsData = std::make_unique<PutBucketCorsData>();

    XML_SetUserData(xmlBody.parser, putBucketCorsData.get());

    XML_SetElementHandler(xmlBody.parser, putBucketCorsXmlElementStart, putBucketCorsXmlElementEnd);
    XML_SetCharacterDataHandler(xmlBody.parser, putBucketCorsXmlCharData);
}

void S3Handler::putObjectLegalHold(proxygen::HTTPMessage& headers)
{
    xmlBody.init();
    if (xmlBody.parser == nullptr)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Could not init XML parser", keyInfo.key, ""))
            .sendWithEOM();
        return;
    }

    deleteObjectsData = std::make_unique<DeleteObjectsData>();

    XML_SetUserData(xmlBody.parser, deleteObjectsData.get());

    XML_SetElementHandler(xmlBody.parser, putObjectLegalHoldXmlElementStart, putObjectLegalHoldXmlElementEnd);
    XML_SetCharacterDataHandler(xmlBody.parser, putObjectLegalHoldXmlCharData);
}

void S3Handler::putObjectRetention(proxygen::HTTPMessage& headers, const bool bypassGovernance)
{
    xmlBody.init();
    if (xmlBody.parser == nullptr)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Could not init XML parser", keyInfo.key, ""))
            .sendWithEOM();
        return;
    }

    putObjectRetentionData = std::make_unique<PutObjectRetentionData>();
    putObjectRetentionData->bypassGovernance = bypassGovernance;

    XML_SetUserData(xmlBody.parser, putObjectRetentionData.get());

    XML_SetElementHandler(xmlBody.parser, putObjectRetentionXmlElementStart, putObjectRetentionXmlElementEnd);
    XML_SetCharacterDataHandler(xmlBody.parser, putObjectRetentionXmlCharData);
}

bool S3Handler::bypassGovernanceRequested(proxygen::HTTPMessage& headers)
{
    return asciiToLower(folly::trimWhitespace(
               headers.getHeaders().getSingleOrEmpty("x-amz-bypass-governance-retention"))) == "true";
}

std::optional<bool> S3Handler::checkBypassGovernance(proxygen::HTTPMessage& headers, const std::string_view resource, const std::string_view accessKey)
{
    if (!bypassGovernanceRequested(headers))
        return false;

    if (!isAuthorized(resource, Action::BypassGovernanceRetention, accessKey))
    {
        XLOGF(INFO, "Unauthorized BypassGovernanceRetention: {}", resource);
        ResponseBuilder(downstream())
            .status(403, "Forbidden")
            .body(s3errorXml(S3ErrorCode::AccessDenied, "Not authorized to bypass governance retention", resource, ""))
            .sendWithEOM();
        return std::nullopt;
    }

    return true;
}

bool S3Handler::parseObjectLockHeaders(proxygen::HTTPMessage& headers, const std::string_view resource, const std::string_view accessKey)
{
    const auto modeStr = folly::trimWhitespace(headers.getHeaders().getSingleOrEmpty("x-amz-object-lock-mode"));
    const auto retainUntilStr = folly::trimWhitespace(headers.getHeaders().getSingleOrEmpty("x-amz-object-lock-retain-until-date"));
    const auto legalHoldStr = folly::trimWhitespace(headers.getHeaders().getSingleOrEmpty("x-amz-object-lock-legal-hold"));

    if (modeStr.empty() && retainUntilStr.empty() && legalHoldStr.empty())
        return true;

    auto sendErr = [&](int code, const std::string_view status, const S3ErrorCode errCode, const std::string_view msg) REQUIRES(httpThread, requestActive)
    {
        ResponseBuilder(downstream())
            .status(code, std::string(status))
            .body(s3errorXml(errCode, msg, resource, ""))
            .sendWithEOM();
        return false;
    };

    if (!buckets::isObjectLockEnabled(keyInfo.bucketId))
    {
        XLOGF(INFO, "Object lock headers for {} but object lock not enabled for bucket", resource);
        return sendErr(400, "Bad Request", S3ErrorCode::InvalidRequest, "Bucket is missing Object Lock Configuration");
    }

    std::optional<ObjMetadata::LockInfo> lockInfo;

    if (modeStr.empty() != retainUntilStr.empty())
        return sendErr(400, "Bad Request", S3ErrorCode::InvalidArgument,
                       "x-amz-object-lock-retain-until-date and x-amz-object-lock-mode must both be supplied");

    if (!modeStr.empty())
    {
        if (modeStr != "GOVERNANCE" && modeStr != "COMPLIANCE")
            return sendErr(400, "Bad Request", S3ErrorCode::InvalidArgument, "Unknown wormMode directive");

        const auto retainUntil = parse_iso8601(retainUntilStr);
        if (!retainUntil)
            return sendErr(400, "Bad Request", S3ErrorCode::InvalidArgument, "Invalid retain until date");

        if (*retainUntil <= std::chrono::system_clock::now())
            return sendErr(400, "Bad Request", S3ErrorCode::InvalidArgument, "The retain until date must be in the future!");

        if (!isAuthorized(resource, Action::PutObjectRetention, accessKey))
        {
            XLOGF(INFO, "Unauthorized PutObjectRetention via headers: {}", resource);
            return sendErr(403, "Forbidden", S3ErrorCode::AccessDenied, "");
        }

        lockInfo.emplace();
        if (modeStr == "COMPLIANCE")
            lockInfo->flags |= lockinfo_flag_lock_mode_compliance;
        lockInfo->flags |= lockinfo_flag_retain_until;
        lockInfo->retainUntil = std::chrono::time_point_cast<std::chrono::seconds>(*retainUntil);
    }

    if (!legalHoldStr.empty())
    {
        if (legalHoldStr != "ON" && legalHoldStr != "OFF")
            return sendErr(400, "Bad Request", S3ErrorCode::InvalidArgument, "Legal Hold must be either of 'ON' or 'OFF'");

        if (legalHoldStr == "ON")
        {
            if (!isAuthorized(resource, Action::PutObjectLegalHold, accessKey))
            {
                XLOGF(INFO, "Unauthorized PutObjectLegalHold via headers: {}", resource);
                return sendErr(403, "Forbidden", S3ErrorCode::AccessDenied, "");
            }
        }
    }

    const bool legalHold = legalHoldStr == "ON";
    if (!lockInfo && !legalHold)
        return true;

    if (!objMetadata)
        objMetadata = std::make_unique<ObjMetadata>();

    objMetadata->lockInfo = std::move(lockInfo);
    objMetadata->legalHold = legalHold;

    return true;
}

void S3Handler::putObjectLockConfiguration(proxygen::HTTPMessage& headers)
{
    xmlBody.init();
    if (xmlBody.parser == nullptr)
    {
        ResponseBuilder(downstream())
            .status(500, "Internal error")
            .body(s3errorXml(S3ErrorCode::InternalError, "Could not init XML parser", keyInfo.key, ""))
            .sendWithEOM();
        return;
    }

    putObjectLockConfigurationData = std::make_unique<PutObjectLockConfigurationData>();

    XML_SetUserData(xmlBody.parser, putObjectLockConfigurationData.get());

    XML_SetElementHandler(xmlBody.parser, putObjectLockConfigurationXmlElementStart, putObjectLockConfigurationXmlElementEnd);
    XML_SetCharacterDataHandler(xmlBody.parser, putObjectLockConfigurationXmlCharData);
}

void S3Handler::optionsObject(proxygen::HTTPMessage& headers)
{
    const auto& origin = headers.getHeaders().getSingleOrEmpty(HTTPHeaderCode::HTTP_HEADER_ORIGIN);
    if (origin.empty())
    {
        ResponseBuilder(downstream())
            .status(400, "Bad Request")
            .body(s3errorXml(S3ErrorCode::BadRequest, "Insufficient information. Origin request header needed.", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    const auto& requestMethod = headers.getHeaders().getSingleOrEmpty(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_REQUEST_METHOD);
    if (requestMethod.empty())
    {
        ResponseBuilder(downstream())
            .status(400, "Bad Request")
            .body(s3errorXml(S3ErrorCode::BadRequest, "Invalid Access-Control-Request-Method: null", fullKeyPath(), ""))
            .sendWithEOM();
        return;
    }

    const auto bucketName = buckets::getBucketName(keyInfo.bucketId);
    const auto bucketInfoOpt = buckets::getBucketInfo(bucketName);
    if (!bucketInfoOpt)
    {
        XLOGF(INFO, "Bucket {} not found", bucketName);
        ResponseBuilder(downstream())
            .status(404, "Not found")
            .body(s3errorXml(S3ErrorCode::NoSuchBucket, "", bucketName, ""))
            .sendWithEOM();
        return;
    }
    const auto& bucketInfo = bucketInfoOpt.value();

    const auto allowHeadersStr = headers.getHeaders().getSingleOrEmpty(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_REQUEST_HEADERS);

    std::vector<std::string_view> allowHeaders;
    if (!allowHeadersStr.empty())
        folly::split(",", allowHeadersStr, allowHeaders);

    const auto headerMatch = [](const std::vector<std::string>& allowed, const std::string_view val)
    {
        return std::any_of(allowed.begin(), allowed.end(), [val](const std::string& pattern)
                           { return buckets::corsWildcardMatch(pattern, val); });
    };

    const auto ruleMatch = [](const std::vector<std::string>& allowed, const std::string_view val) -> std::optional<std::string_view>
    {
        if (val.empty())
            return std::nullopt;

        auto it = std::find(allowed.begin(), allowed.end(), "*");
        if (it != allowed.end())
            return *it;

        it = std::find_if(allowed.begin(), allowed.end(), [val](const std::string& pattern)
                          { return buckets::corsWildcardMatch(pattern, val); });
        if (it != allowed.end())
            return *it;

        return std::nullopt;
    };

    for (const auto& rule : bucketInfo.corsRules)
    {
        if (!ruleMatch(rule.allowedMethods, requestMethod))
            continue;

        auto originMatch = ruleMatch(rule.allowedOrigins, origin);
        if (!originMatch)
            continue;

        bool noAllowHeaderMatch = false;
        for (const auto& allowHeaderTok : allowHeaders)
        {
            const auto allowHeader = folly::trimWhitespace(allowHeaderTok);
            if (allowHeader.empty())
                continue;

            if (!headerMatch(rule.allowedHeaders, asciiToLower(std::string_view(allowHeader.data(), allowHeader.size()))))
            {
                noAllowHeaderMatch = true;
                break;
            }
        }

        if (noAllowHeaderMatch && !allowHeaders.empty())
            continue;

        ResponseBuilder resp(downstream());
        resp.status(200, "OK");

        if (!rule.allowedMethods.empty())
            resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_ALLOW_METHODS, folly::join(", ", rule.allowedMethods));
        if (*originMatch == "*")
        {
            resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_ALLOW_ORIGIN, "*");
        }
        else
        {
            resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_ALLOW_ORIGIN, origin);
            resp.header(HTTPHeaderCode::HTTP_HEADER_VARY, "Origin");
        }
        if (!allowHeadersStr.empty())
            resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_ALLOW_HEADERS, allowHeadersStr);
        if (!rule.exposeHeaders.empty())
            resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_EXPOSE_HEADERS, folly::join(", ", rule.exposeHeaders));
        if (!rule.maxAgeSeconds.empty())
            resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_MAX_AGE, rule.maxAgeSeconds);

        resp.sendWithEOM();
        return;
    }

    ResponseBuilder(downstream())
        .status(403, "Forbidden")
        .sendWithEOM();
}

void S3Handler::deleteBucketCors()
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       const auto bucketId = buckets::getBucket(self->keyInfo.key);
                       if (!bucketId)
                       {
                           self->sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchBucket, "", self->keyInfo.key);
                           return;
                       }

                       if (!buckets::replaceCorsRules(*bucketId, {}))
                       {
                           XLOGF(ERR, "Failed to delete CORS rules of bucket {}", self->keyInfo.key);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Failed to delete CORS rules", self->keyInfo.key);
                           return;
                       }

                       self->sendResponse(evb, self, 204, "No Content");
                   });
}

void S3Handler::deleteBucket(proxygen::HTTPMessage& headers)
{
    assertRequestOwner();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       XLOGF(INFO, "Deleting bucket {}", self->keyInfo.key);

                       const auto bucketId = buckets::getBucket(self->keyInfo.key);
                       bool hasObjects = true;
                       bool bucketNotFound = false;
                       if (bucketId)
                       {
                           const auto iterStartVal = make_key({ .key = {}, .version = std::numeric_limits<int64_t>::max(), .bucketId = *bucketId });
                           SingleFileStorage::ListIterData iter_data;

                           if (!self->sfs().list_iter_start(iterStartVal, iterStartVal, [bucketId = *bucketId](const std::string& key)
                                                            { return extractKeyInfoView(key).bucketId == bucketId; }, iter_data))
                           {
                               self->sfs().list_iter_stop(iter_data);
                               XLOGF(ERR, "Error starting listing during delete bucket");
                               self->sendResponse(evb, self, 500, "Internal error");
                               return;
                           }

                           std::string keyBin, md5sum;
                           int64_t offset, size, last_modified;
                           std::vector<SingleFileStorage::SPunchItem> extra_exts;
                           if (!self->sfs().iter_curr_val(keyBin, offset, size, extra_exts, last_modified, md5sum, iter_data.curr))
                           {
                               hasObjects = false;
                           }
                           else
                           {
                               const auto keyInfo = extractKeyInfoView(keyBin);
                               hasObjects = keyInfo.bucketId == *bucketId;
                           }

                           self->sfs().list_iter_stop(iter_data);

                           if (!hasObjects)
                           {
                               // TODO: Make sure there is no object currently being added and prevent adding new ones
                               if (!buckets::deleteBucket(*bucketId))
                                   bucketNotFound = true;
                               else if (!deleteBucketCounters(self->sfs(), *bucketId))
                                   XLOGF(WARN, "Error deleting counters of bucket {}", self->keyInfo.key);
                           }
                       }

                       {
                           if (!bucketId || bucketNotFound)
                           {
                               XLOGF(INFO, "Bucket '{}' not found", self->keyInfo.key);
                               self->sendResponse(evb, self, 404, "Not found");
                           }
                           else if (hasObjects)
                           {
                               XLOGF(INFO, "Bucket '{}' contains objects", self->keyInfo.key);
                               self->sendResponse(evb, self, 409, "BucketNotEmpty");
                           }
                           else
                           {
                               self->sendResponse(evb, self, 204, "No Content");
                           }
                       }
                   });
}

int S3Handler::seekMultipartExt(SingleFileStorage& sfs, int64_t offset, int64_t bucketId, MultiPartDownloadData& multiPartDownloadData, std::vector<SingleFileStorage::Ext>& extents)
{
    if (multiPartDownloadData.exts.empty())
    {
        XLOG(WARN, "No multi-part parts found in seek");
        return ENOENT;
    }
    else if (multiPartDownloadData.extIdx != std::string::npos)
    {
        XLOG(DBG0, "Multi-part ext already seeked");
        return 0;
    }

    XLOGF(DBG0, "Seeking multi-part to offset {}", offset);

    multiPartDownloadData.extIdx = 0;
    multiPartDownloadData.currExt = multiPartDownloadData.exts[multiPartDownloadData.extIdx];

    int64_t seekOffset = 0;

    while (seekOffset < offset)
    {
        int64_t toSeek = offset - seekOffset;
        int64_t numSeek = toSeek / multiPartDownloadData.currExt.size;

        if (numSeek > multiPartDownloadData.currExt.len)
        {
            seekOffset += multiPartDownloadData.currExt.size * multiPartDownloadData.currExt.len;
            XLOGF(DBG0, "Seeking forward to next multi-part ext seekOffset {}", seekOffset);
            ++multiPartDownloadData.extIdx;
            if (multiPartDownloadData.extIdx >= multiPartDownloadData.exts.size())
            {
                XLOGF(WARN, "Out of multi-part parts size {} in seek", multiPartDownloadData.exts.size());
                return ENOENT;
            }
            multiPartDownloadData.currExt = multiPartDownloadData.exts[multiPartDownloadData.extIdx];
        }
        else
        {
            XLOGF(DBG0, "Seeking forward {} exts in current multi-part ext", numSeek);
            multiPartDownloadData.currExt.start += numSeek;
            multiPartDownloadData.currExt.len -= numSeek;
            seekOffset += numSeek * multiPartDownloadData.currExt.size;
            break;
        }
    }

    return readMultipartExt(sfs, seekOffset, bucketId, true, multiPartDownloadData, extents, nullptr, nullptr, nullptr);
}

int S3Handler::seekMultipart(SingleFileStorage& sfs, int partNumber, int64_t bucketId, const bool addReading, MultiPartDownloadData& multiPartDownloadData,
                             std::vector<SingleFileStorage::Ext>& extents, std::string& etag, int64_t& offset, int64_t& partLen, std::unique_ptr<PayloadHashBase>& partHash, int64_t* partSize)
{

    if (multiPartDownloadData.exts.empty())
    {
        XLOG(WARN, "No multi-part parts found in seek to partNumber");
        return ENOENT;
    }

    if (partNumber < 0)
    {
        XLOG(WARN, "Invalid partNumber {} in seek", partNumber);
        return EINVAL;
    }

    XLOGF(DBG0, "Seeking multi-part to partNumber {}", partNumber);

    multiPartDownloadData.extIdx = 0;
    multiPartDownloadData.currExt = multiPartDownloadData.exts[multiPartDownloadData.extIdx];

    int currPart = 0;
    offset = 0;
    while (currPart < partNumber)
    {
        const auto toSeek = (std::min)(partNumber - currPart, multiPartDownloadData.currExt.len);

        currPart += toSeek;
        offset += toSeek * multiPartDownloadData.currExt.size;

        if (currPart == partNumber)
        {
            multiPartDownloadData.currExt.start += toSeek;
            multiPartDownloadData.currExt.len -= toSeek;
            break;
        }

        ++multiPartDownloadData.extIdx;
        if (multiPartDownloadData.extIdx >= multiPartDownloadData.exts.size())
        {
            XLOGF(WARN, "Out of multi-part parts size {} in seek", multiPartDownloadData.exts.size());
            return ENOENT;
        }
        multiPartDownloadData.currExt = multiPartDownloadData.exts[multiPartDownloadData.extIdx];
    }

    partLen = multiPartDownloadData.currExt.size;
    return readMultipartExt(sfs, offset, bucketId, addReading, multiPartDownloadData, extents, &etag, &partHash, partSize);
}

int S3Handler::readMultipartExt(SingleFileStorage& sfs, int64_t offset, int64_t bucketId, const bool addReading,
                                MultiPartDownloadData& multiPartDownloadData, std::vector<SingleFileStorage::Ext>& extents, std::string* etag, std::unique_ptr<PayloadHashBase>* partHash, int64_t* partSize)
{
    auto partNum = multiPartDownloadData.currExt.start;
    const auto partsBucketId = buckets::getPartsBucket(bucketId);
    auto res = sfs.read_prepare(
        make_key({ .key = partKeyStr(multiPartDownloadData.uploadId, partNum), .version = 0, .bucketId = partsBucketId }), addReading ? 0 : SingleFileStorage::ReadSkipAddReading);
    if (res.err != 0)
    {
        XLOGF(WARN, "Error reading next multipart object meta-information uploadid {} partnum {}", multiPartDownloadData.uploadId, partNum);
        return EIO;
    }

    multiPartDownloadData.needsFinalize = addReading;

    extents = std::move(res.extents);

    multiPartDownloadData.currOffset = offset;

    int64_t size = 0;

    for (auto& ext : extents)
    {
        ext.obj_offset += offset;
        size += ext.len;
    }

    if (partSize)
        *partSize = size;

    if (etag)
        *etag = getEtag(res.md5sum);

    if (partHash)
    {
        CRData rdata(res.md5sum.data(), res.md5sum.size());
        int64_t flags = 0;
        rdata.getVarInt(&flags);

        if (flags & metadata_flag_with_checksum)
        {
            std::unique_ptr<MultiPartDownloadData> multiPartDownloadData;
            int64_t multiPartSize;
            std::unique_ptr<ObjMetadata> partObjMetadata;
            if (!parseMultipartInfo(res.md5sum, multiPartSize, multiPartDownloadData, &partObjMetadata, partHash))
            {
                XLOGF(WARN, "Error parsing multi-part info for part hash");
            }
        }
    }

    XLOGF(DBG0, "Multi-part ext offset {} partNum {} extents {} size {} etag {} checksum {}", offset, partNum,
          extents.size(), size, etag ? *etag : "null", (partHash && *partHash) ? folly::base64Encode((*partHash)->getExpectedHash()) : "null");

    return 0;
}

int S3Handler::readNextMultipartExt(SingleFileStorage& sfs, int64_t offset, int64_t bucketId, const bool addReading, MultiPartDownloadData& multiPartDownloadData,
                                    std::vector<SingleFileStorage::Ext>& extents, std::string* etag, std::unique_ptr<PayloadHashBase>* partHash, int64_t* partSize)
{
    XLOGF(DBG0, "Reading next multi-part ext for offset {}", offset);
    int lastPartNum = -1;
    if (multiPartDownloadData.extIdx == std::string::npos)
    {
        if (multiPartDownloadData.exts.empty())
        {
            XLOG(WARN, "No multi-part parts found");
            return ENOENT;
        }

        multiPartDownloadData.extIdx = 0;
        multiPartDownloadData.currExt = multiPartDownloadData.exts[multiPartDownloadData.extIdx];
    }
    else
    {
        lastPartNum = multiPartDownloadData.currExt.start;
        ++multiPartDownloadData.currExt.start;
        --multiPartDownloadData.currExt.len;
    }

    while (multiPartDownloadData.currExt.len <= 0)
    {
        if (multiPartDownloadData.extIdx + 1 >= multiPartDownloadData.exts.size())
        {
            XLOGF(WARN, "Out of multi-part parts size {} while seeking to offset {}", multiPartDownloadData.exts.size(), offset);
            return ENOENT;
        }

        ++multiPartDownloadData.extIdx;
        multiPartDownloadData.currExt = multiPartDownloadData.exts[multiPartDownloadData.extIdx];
    }

    if (!extents.empty() && extents[0].len > 0 && multiPartDownloadData.needsFinalize)
    {
        for (auto& ext : extents)
        {
            assert(ext.obj_offset >= multiPartDownloadData.currOffset);
            ext.obj_offset -= multiPartDownloadData.currOffset;
        }
        const auto partsBucketId = buckets::getPartsBucket(bucketId);
        const auto rc = sfs.read_finalize(
            make_key({ .key = partKeyStr(multiPartDownloadData.uploadId, lastPartNum), .version = 0, .bucketId = partsBucketId }), extents, 0);
        assert(rc == 0);
        multiPartDownloadData.needsFinalize = false;
    }

    const auto rc = readMultipartExt(sfs, offset, bucketId, addReading, multiPartDownloadData, extents, etag, partHash, partSize);
    if (rc)
    {
        XLOGF(WARN, "Error reading next multipart extents code {}", rc);
        return rc;
    }

    return 0;
}

int S3Handler::finalizeMultiPart(SingleFileStorage& sfs, const std::string& fn, const int64_t bucketId, MultiPartDownloadData& multiPartDownloadData, std::vector<SingleFileStorage::Ext>& extents)
{
    removeReadingMultipartObject(fn, sfs);

    // Not started yet
    if (multiPartDownloadData.extIdx == std::string::npos)
        return 0;

    if (!multiPartDownloadData.needsFinalize)
        return 0;

    const auto partsBucketId = buckets::getPartsBucket(bucketId);
    const auto partNum = multiPartDownloadData.currExt.start;

    if (!extents.empty() && extents[0].len > 0)
    {
        for (auto& ext : extents)
        {
            assert(ext.obj_offset >= multiPartDownloadData.currOffset);
            ext.obj_offset -= multiPartDownloadData.currOffset;
        }

        const auto rc = sfs.read_finalize(make_key({ .key = partKeyStr(multiPartDownloadData.uploadId, partNum), .version = 0, .bucketId = partsBucketId }), extents, 0);
        assert(rc == 0);
    }

    multiPartDownloadData.needsFinalize = false;

    return 0;
}

void S3Handler::readObject(folly::EventBase* evb, std::shared_ptr<S3Handler> self, int64_t offset, unsigned int readFlags)
{
    // need to call readFinalize()
    beginPendingCleanup();
    auto& extents = ownedExtents();

    if (offset >= put_remaining.load(std::memory_order_relaxed))
    {
        // Empty object: nothing to read, only finish the response
        runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                        {
            self->assertActive();
            self->downstream()->sendEOM();
            self->setFinished(); });
        readFinalize();
        releaseRequestOwner();
        return;
    }

    if (objMetadata && objMetadata->inlineData)
    {
        // Small object stored inline: send the rest of the range at once
        const auto end = put_remaining.load(std::memory_order_relaxed);
        const auto& data = *objMetadata->inlineData;
        assert(offset <= end && end <= static_cast<int64_t>(data.size()));
        auto body = folly::IOBuf::copyBuffer(data.data() + offset, static_cast<size_t>(end - offset));
        runInHttpThread(evb, self, [body = std::move(body)](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread) mutable
                        {
            self->assertActive();
            self->done_bytes += body->length();
            ResponseBuilder(self->downstream()).body(std::move(body)).sendWithEOM();
            self->setFinished(); });
        readFinalize();
        releaseRequestOwner();
        return;
    }

    const size_t bufsize = FLAGS_get_buffer_size;
    folly::IOBufQueue buf;

    if (multiPartDownloadData)
    {
        const auto rc = seekMultipartExt(self->sfs(), offset, keyInfo.bucketId, *multiPartDownloadData, ownedExtents());
        if (rc)
        {
            XLOGF(WARN, "Error seeking to part rc {}", rc);
            runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                            {
                self->assertActive();
                self->downstream()->sendAbort();
                self->setFinished(); });
            readFinalize();
            releaseRequestOwner();
            return;
        }
    }

    bool did_pause = false;
    bool has_error = false;
    while (offset < put_remaining.load(std::memory_order_relaxed))
    {
        if (self->paused_)
        {
            XLOGF(DBG0, "Sending of {} paused at offset {}", keyInfo.key, offset);
            did_pause = true;
            break;
        }

        auto it = std::upper_bound(extents.begin(), extents.end(), SingleFileStorage::Ext(offset, 0, 0));
        if (!extents.empty())
            --it;
        assert(it != extents.end());
        if (it == extents.end() || it->len == 0 || it->obj_offset + it->len <= offset)
        {
            if (multiPartDownloadData)
            {
                const int rc = readNextMultipartExt(self->sfs(), offset, keyInfo.bucketId, true, *multiPartDownloadData, ownedExtents(), nullptr, nullptr, nullptr);
                if (rc)
                {
                    XLOGF(WARN, "Error reading next part code {} while reading object {}", rc, keyInfo.key);
                    runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                                    {
                        self->assertActive();
                        self->downstream()->sendAbort();
                        self->setFinished(); });
                    has_error = true;
                    break;
                }
                continue;
            }
            break;
        }

        assert(it->obj_offset <= offset && it->obj_offset + it->len > offset);

        int64_t ext_offset = offset - it->obj_offset;
        auto curr_ext = SingleFileStorage::Ext(it->obj_offset + ext_offset, it->data_file_offset + ext_offset, it->len - ext_offset);
        int64_t rlen = std::min(static_cast<int64_t>(bufsize), put_remaining.load(std::memory_order_relaxed) - offset);

        auto res = sfs().read_ext(curr_ext, readFlags, static_cast<size_t>(rlen), buf);

        if (res.err != 0)
        {
            XLOGF(WARN, "Error reading extent code {}", res.err);
            runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                            {
                self->assertActive();
                self->downstream()->sendAbort();
                self->setFinished(); });
            has_error = true;
            break;
        }

        if (multiPartDownloadData)
        {
            XLOGF(DBG0, "Sending body off {} len {} of fpath {} total_len {} part {} data {}", offset, res.buf->length(), keyInfo.key, put_remaining.load(std::memory_order_relaxed), multiPartDownloadData->currExt.start,
                  folly::crc32c(reinterpret_cast<const uint8_t*>(res.buf->data()), res.buf->length()));
        }
        else
        {
            XLOGF(DBG0, "Sending body off {} len {} of fpath {} total_len {} data {}", offset, res.buf->length(), keyInfo.key, put_remaining.load(std::memory_order_relaxed),
                  folly::crc32c(reinterpret_cast<const uint8_t*>(res.buf->data()), res.buf->length()));
        }

        offset += res.buf->length();

        runInHttpThread(evb, self, [body = std::move(res.buf), total_len = put_remaining.load(std::memory_order_relaxed)](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread) mutable
                        {
            self->assertActive();

            self->done_bytes += body->length();
            XLOGF(DBG0, "Done bytes {}", self->done_bytes);
            auto resp = std::move(ResponseBuilder(self->downstream()).body(std::move(body)));
            if(self->done_bytes == total_len)
            {
                resp.sendWithEOM();
                self->setFinished();
            }
            else
            {
                resp.send();
            } });
    }

    if (!has_error && offset < put_remaining.load(std::memory_order_relaxed))
    {
        // Read is only paused
        endPendingCleanup();
        runInHttpThreadWithOwner(evb, self, [did_pause](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread, self->requestOwner)
                                 {
                                      if (self->isFinished())
                                      {
                                          self->beginPendingCleanup();
                                          self->readFinalize();
                                          return;
                                      }

                                      self->assertActive();
                                      self->readObjectPaused = true;

                                      if (did_pause)
                                      {
                                          XLOG(DBG0) << "Resuming deferred readObject";
                                          if (!self->paused_)
                                          {
                                              XLOG(DBG0) << "Was unpaused. Resuming.";
                                              self->onEgressResumed();
                                          }
                                      } });
    }
    else
    {
        readFinalize();
        releaseRequestOwner();
    }
}

void S3Handler::prepareReadCleanup(const std::string& findPath, std::vector<SingleFileStorage::Ext>& extents)
{
    if (requestAction() != Action::HeadObject)
    {
        int rc;
        if (multiPartDownloadData)
            rc = finalizeMultiPart(sfs(), findPath, keyInfo.bucketId, *multiPartDownloadData, extents);
        else
            rc = sfs().read_finalize(findPath, extents, 0);
        assert(rc == 0);
    }
    endPendingCleanup();
}

void S3Handler::readFinalize()
{
    int rc;
    if (multiPartDownloadData)
        rc = finalizeMultiPart(sfs(), make_key(keyInfo), keyInfo.bucketId, *multiPartDownloadData, ownedExtents());
    else
        rc = sfs().read_finalize(make_key(keyInfo), ownedExtents(), 0);
    assert(rc == 0);
    endPendingCleanup();
}

void S3Handler::listObjects(folly::EventBase* evb, std::shared_ptr<S3Handler> self, const std::string& marker,
                            const int maxKeys, const std::optional<std::string>& prefix, const std::optional<std::string>& startAfter,
                            const std::string& delimiter, const int64_t bucketId,
                            const bool listV2, const std::string& bucketName, const std::string& markerVersionStr,
                            const bool urlEncode)
{
    const bool listPartial = requestAction() == Action::ListMultipartUploads;
    const bool listVersions = requestAction() == Action::ListObjectVersions;
    std::optional<int64_t> markerVersionDec;
    if (!markerVersionStr.empty() && listVersions)
    {
        markerVersionDec = sfs().decrypt_version(markerVersionStr);
        if (!markerVersionDec)
        {
            XLOGF(INFO, "Invalid version id marker {}", markerVersionStr);
            sendError(evb, self, 400, "Bad request", S3ErrorCode::InvalidArgument, "Invalid version id marker specified", bucketName);
            return;
        }
    }
    const auto markerVersion = markerVersionStr.empty() ? std::numeric_limits<int64_t>::max()
                                                        : (listVersions ? *markerVersionDec : decryptUploadId(markerVersionStr).id);
    const auto listBucketId = listPartial ? buckets::getPartialUploadsBucket(bucketId) : bucketId;
    SingleFileStorage::ListIterData iter_data;
    std::string iterStartVal;
    std::string lastOutputKeyStr;
    int64_t lastOutputVersion = std::numeric_limits<int64_t>::max();
    std::string lastOutputUploadNonce;
    bool foundPrefix = true;
    if (!marker.empty())
    {
        if (startAfter && *startAfter > marker)
        {
            iterStartVal = make_key({ .key = *startAfter, .version = markerVersion, .bucketId = listBucketId });
            lastOutputKeyStr = *startAfter;
            lastOutputVersion = markerVersion;
        }
        else
        {
            iterStartVal = make_key({ .key = marker, .version = markerVersion, .bucketId = listBucketId });
            lastOutputKeyStr = marker;
            lastOutputVersion = markerVersion;
        }

        // Marker can be any key, also one sorting before the prefix
        if (prefix && !lastOutputKeyStr.starts_with(*prefix))
            foundPrefix = false;
    }
    else
    {
        if (startAfter && !startAfter->empty())
        {
            iterStartVal = make_key({ .key = *startAfter, .version = markerVersion, .bucketId = listBucketId });
            lastOutputKeyStr = *startAfter;
            lastOutputVersion = markerVersion;
            if (prefix)
                foundPrefix = false;
        }
        else if (prefix)
            iterStartVal = make_key({ .key = *prefix, .version = markerVersion, .bucketId = listBucketId });
        else
            iterStartVal = make_key({ .key = {}, .version = markerVersion, .bucketId = listBucketId });
    }

    // Uncommitted items in the listing range are merged into the listing. The marker can sort before the
    // prefix, so the range starts at whichever of both sorts last (and with the newest version)
    const auto& rangeStartKey = prefix && lastOutputKeyStr < *prefix ? *prefix : lastOutputKeyStr;
    if (!sfs().list_iter_start(iterStartVal, make_key({ .key = rangeStartKey, .version = std::numeric_limits<int64_t>::max(), .bucketId = listBucketId }), [listBucketId, prefix](const std::string& key)
                               {
                                   const auto keyInfo = extractKeyInfoView(key);
                                   return keyInfo.bucketId == listBucketId &&
                                          (!prefix || keyInfo.key.starts_with(*prefix)); }, iter_data))
    {
        sfs().list_iter_stop(iter_data);
        XLOGF(ERR, "Error starting listing");
        sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Error starting listing", bucketName);
        return;
    }

    const auto encode = [](const bool urlEncode, const std::string_view str) -> std::string
    {
        return urlEncode ? escapeXML(uriEscapeUpper<std::string>(str, folly::UriEscapeMode::PATH)) : escapeXML(str);
    };

    const auto commonPrefix = [](const size_t prefixSize, const std::string_view delimiter, const std::string_view key) -> std::optional<std::string_view>
    {
        if (delimiter.empty())
            return {};

        const size_t delimPos = key.find_first_of(delimiter[0], prefixSize);
        if (delimPos == std::string::npos)
            return {};

        return key.substr(0, delimPos + 1);
    };

    const auto objectSize = [&](const std::string_view key, int64_t size, const std::vector<SingleFileStorage::SPunchItem>& extra_exts, const std::string& md5sum) -> int64_t
    {
        for (const auto& ext : extra_exts)
        {
            size += ext.len;
        }

        std::unique_ptr<MultiPartDownloadData> multiPartDownloadData;
        if (!self->parseMultipartInfo(md5sum, size, multiPartDownloadData, nullptr, nullptr))
        {
            XLOGF(WARN, "Error parsing multipart info for key {} with md5sum {}", key, folly::hexlify(md5sum));
        }

        return size;
    };

    std::string val_data;
    std::vector<std::string> commonPrefixes;
    const size_t prefixSize = prefix ? prefix->size() : 0;

    // Key of the previous entry in index order. Versions of a key are sorted newest first, so an entry is
    // the latest version of its key if the previous entry has a different key. When continuing after a
    // version marker, the remaining versions of the marker key are older than the already listed one
    std::optional<std::string> prevIterKey;
    if (listVersions && !marker.empty() && markerVersion != std::numeric_limits<int64_t>::max())
        prevIterKey = marker;

    int i;
    bool truncated = true;
    size_t keyCount = 0;
    int skippedKeys = 0;
    for (i = 0;; ++i)
    {
        std::string keyBin, md5sum;
        int64_t offset, size, last_modified;
        std::vector<SingleFileStorage::SPunchItem> extra_exts;
        if (!sfs().iter_curr_val(keyBin, offset, size, extra_exts, last_modified, md5sum, iter_data.curr))
        {
            XLOGF(DBG0, "Finished listing with total keys {} truncated {}", i, truncated);
            truncated = false;
            break;
        }

        const auto keyInfo = extractKeyInfoView(keyBin);

        const bool isLatest = !prevIterKey || *prevIterKey != keyInfo.key;
        prevIterKey = std::string(keyInfo.key);

        bool outputKey = true;

        if (prefix)
        {
            if (!keyInfo.key.starts_with(*prefix))
            {
                if (foundPrefix)
                {
                    XLOGF(DBG0, "Key '{}' does not match prefix '{}', stopping listing with total keys {} truncated {}", keyInfo.key, *prefix, i, truncated);
                    truncated = false;
                    break;
                }
                else
                {
                    ++skippedKeys;
                    outputKey = false;
                }
            }
            else
            {
                foundPrefix = true;
            }
        }

        if (keyInfo.bucketId != listBucketId)
        {
            XLOGF(DBG0, "Key '{}' does not match bucketId {}, stopping listing with total keys {} truncated {}", keyInfo.key, listBucketId, i, truncated);
            truncated = false;
            break;
        }

        if (keyInfo.key == lastOutputKeyStr &&
            (lastOutputVersion == std::numeric_limits<int64_t>::max() || keyInfo.version == lastOutputVersion))
        {
            ++skippedKeys;
            outputKey = false;
        }
        else if (!listVersions && md5sum.size() == 1 && md5sum[0] == metadata_tombstone)
        {
            lastOutputKeyStr = keyInfo.key;
            ++skippedKeys;
            outputKey = false;
        }

        if (outputKey)
        {
            const auto commonKey = commonPrefix(prefixSize, delimiter, keyInfo.key);
            if (commonKey)
            {
                if (*commonKey != lastOutputKeyStr)
                {
                    if (i >= maxKeys + skippedKeys)
                        break;

                    commonPrefixes.push_back(std::string(*commonKey));
                    ++keyCount;
                }
                else
                {
                    ++skippedKeys;
                }

                outputKey = false;
                lastOutputKeyStr = *commonKey;
            }
        }

        if (i >= maxKeys + skippedKeys)
            break;

        if (outputKey && !listPartial && !listVersions)
        {
            lastOutputKeyStr = keyInfo.key;

            val_data += fmt::format("\t<Contents>\n"
                                    "\t\t<Key>{}</Key>\n"
                                    "\t\t<LastModified>{}</LastModified>\n"
                                    "\t\t<ETag>{}</ETag>\n"
                                    "\t\t<Size>{}</Size>\n"
                                    "\t\t<StorageClass>STANDARD</StorageClass>\n"
                                    "\t</Contents>\n",
                                    encode(urlEncode, keyInfo.key), format_last_modified(last_modified), getEtag(md5sum), objectSize(keyInfo.key, size, extra_exts, md5sum));
            ++keyCount;
        }
        else if (outputKey && listPartial)
        {
            lastOutputKeyStr = keyInfo.key;
            lastOutputVersion = keyInfo.version;

            CRData rdata(md5sum.data(), md5sum.size());

            rdata.getStr2(&lastOutputUploadNonce);

            val_data += fmt::format("\t<Upload>\n"
                                    "\t\t<Initiated>{}</Initiated>\n"
                                    "\t\t<Key>{}</Key>\n"
                                    "\t\t<UploadId>{}</UploadId>\n"
                                    "\t</Upload>\n",
                                    format_last_modified(last_modified),
                                    encode(urlEncode, keyInfo.key), encryptUploadId(keyInfo.version, lastOutputUploadNonce));
            ++keyCount;
        }

        if (!sfs().list_iter_next(iter_data))
        {
            XLOGF(ERR, "Error iterating listing");
            sfs().list_iter_stop(iter_data);
            sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Error listing (in iteration)", bucketName);
            return;
        }

        if (outputKey && listVersions)
        {
            lastOutputKeyStr = keyInfo.key;
            lastOutputVersion = keyInfo.version;

            if (md5sum.size() == 1 && md5sum[0] == metadata_tombstone)
            {
                val_data += fmt::format("\t<DeleteMarker>\n"
                                        "\t\t<IsLatest>{}</IsLatest>\n"
                                        "\t\t<Key>{}</Key>\n"
                                        "\t\t<VersionId>{}</VersionId>\n"
                                        "\t\t<LastModified>{}</LastModified>\n"
                                        "\t</DeleteMarker>",
                                        isLatest ? "true" : "false", encode(urlEncode, keyInfo.key), sfs().encrypt_id(keyInfo.version), format_last_modified(last_modified));
                ++keyCount;
            }
            else
            {
                val_data += fmt::format("\t<Version>\n"
                                        "\t\t<Key>{}</Key>\n"
                                        "\t\t<VersionId>{}</VersionId>\n"
                                        "\t\t<IsLatest>{}</IsLatest>\n"
                                        "\t\t<LastModified>{}</LastModified>\n"
                                        "\t\t<ETag>{}</ETag>\n"
                                        "\t\t<Size>{}</Size>\n"
                                        "\t\t<StorageClass>STANDARD</StorageClass>\n"
                                        "\t</Version>",
                                        encode(urlEncode, keyInfo.key), sfs().encrypt_id(keyInfo.version), isLatest ? "true" : "false",
                                        format_last_modified(last_modified), getEtag(md5sum), objectSize(keyInfo.key, size, extra_exts, md5sum));
                ++keyCount;
            }
        }
    }

    if (maxKeys == 0)
        truncated = false;

    std::string nextMarker;
    std::string nextVersionMarker;
    if (truncated)
    {
        nextMarker = lastOutputKeyStr;

        if (listPartial)
        {
            nextVersionMarker = encryptUploadId(lastOutputVersion, lastOutputUploadNonce);
        }
        else if (listVersions)
        {
            nextVersionMarker = sfs().encrypt_id(lastOutputVersion);
        }
    }

    sfs().list_iter_stop(iter_data);

    std::string resp;

    if (listPartial)
    {
        resp += fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                            "<ListMultipartUploadsResult>\n"
                            "\t<Bucket>{}</Bucket>\n"
                            "\t<KeyMarker>{}</KeyMarker>\n"
                            "\t<UploadIdMarker>{}</UploadIdMarker>\n"
                            "\t<NextKeyMarker>{}</NextKeyMarker>\n"
                            "\t<NextUploadIdMarker>{}</NextUploadIdMarker>\n"
                            "\t<IsTruncated>{}</IsTruncated>\n"
                            "\t<MaxUploads>{}</MaxUploads>\n",
                            escapeXML(bucketName), escapeXML(marker), escapeXML(markerVersionStr),
                            escapeXML(nextMarker), nextVersionMarker, truncated ? "true" : "false", maxKeys);
    }
    else if (listVersions)
    {
        resp = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                           "<ListVersionsResult>\n"
                           "\t<Name>{}</Name>\n"
                           "\t<IsTruncated>{}</IsTruncated>\n"
                           "\t<KeyMarker>{}</KeyMarker>\n"
                           "\t<VersionIdMarker>{}</VersionIdMarker>\n"
                           "\t<MaxKeys>{}</MaxKeys>\n",
                           escapeXML(bucketName), truncated ? "true" : "false", escapeXML(marker), markerVersionStr.empty() ? "" : escapeXML(markerVersionStr), maxKeys);
    }
    else
    {
        resp = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                           "<ListBucketResult>\n"
                           "\t<Name>{}</Name>\n"
                           "\t<IsTruncated>{}</IsTruncated>\n"
                           "\t<MaxKeys>{}</MaxKeys>\n",
                           escapeXML(bucketName), truncated ? "true" : "false", maxKeys);
    }

    if (!listV2)
    {
        resp += fmt::format("\t<Marker>{}</Marker>\n", escapeXML(marker));
    }
    else if (!marker.empty())
    {
        resp += fmt::format("\t<ContinuationToken>{}</ContinuationToken>\n", folly::hexlify(marker));
    }

    if (listPartial && truncated)
    {
        resp += fmt::format("\t<NextKeyMarker>{}</NextKeyMarker>\n", escapeXML(nextMarker));
        resp += fmt::format("\t<NextUploadIdMarker>{}</NextUploadIdMarker>\n", nextVersionMarker);
    }
    else if (listVersions && truncated)
    {
        resp += fmt::format("\t<NextKeyMarker>{}</NextKeyMarker>\n", escapeXML(nextMarker));
        resp += fmt::format("\t<NextVersionIdMarker>{}</NextVersionIdMarker>\n", nextVersionMarker);
    }
    else if (listV2 && truncated)
    {
        resp += fmt::format("\t<NextContinuationToken>{}</NextContinuationToken>\n", folly::hexlify(nextMarker));
    }
    else if (!listV2 && truncated && !delimiter.empty())
    {
        resp += fmt::format("\t<NextMarker>{}</NextMarker>\n", escapeXML(nextMarker));
    }

    resp += val_data;

    if (prefix)
    {
        resp += fmt::format("\t<Prefix>{}</Prefix>\n", encode(listV2 && urlEncode, *prefix));
    }

    if (!delimiter.empty())
    {
        resp += fmt::format("\t<Delimiter>{}</Delimiter>\n", encode(listV2 && urlEncode, delimiter));
    }

    if (listV2)
    {
        resp += fmt::format("\t<KeyCount>{}</KeyCount>\n", keyCount);
    }

    if (startAfter)
    {
        resp += fmt::format("\t<StartAfter>{}</StartAfter>\n", encode(listV2 && urlEncode, *startAfter));
    }

    if (urlEncode)
    {
        resp += fmt::format("\t<EncodingType>url</EncodingType>\n");
    }

    if (!commonPrefixes.empty())
    {
        for (const auto commonPrefix : commonPrefixes)
        {
            resp += fmt::format("\t<CommonPrefixes>\n"
                                "\t\t<Prefix>{}</Prefix>\n"
                                "\t</CommonPrefixes>\n",
                                encode(urlEncode, commonPrefix));
        }
    }

    if (listPartial)
        resp += "</ListMultipartUploadsResult>";
    else if (listVersions)
        resp += "</ListVersionsResult>";
    else
        resp += "</ListBucketResult>";

    sendResponse(evb, self, 200, "OK", std::move(resp));
}

void S3Handler::onEgressPaused() noexcept
{
    assertInCallback();
    // This will terminate readFile soon
    XLOG(DBG0) << "S3Handler paused";
    paused_ = true;
}

void S3Handler::onEgressResumed() noexcept
{
    assertInCallback();
    XLOG(DBG0) << "S3Handler resumed";
    paused_ = false;
    // If readFileScheduled_, it will reschedule itself
    if (readObjectPaused && !isFinished())
    {
        // Moved back to the HTTP thread by readObject before it set readObjectPaused
        assertRequestOwner();
        readObjectPaused = false;
        XLOGF(DBG0, "Starting readObject of {} offset {}", keyInfo.key, done_bytes);
        runInCpuThread(self,
                       [evb = folly::EventBaseManager::get()->getEventBase(), offset = done_bytes](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                       { self->readObject(evb, self, offset); });
    }
    else
    {
        XLOGF(DBG0, "Deferred scheduling readFile finished={}", isFinished());
    }
}

void S3Handler::startReadBodyThread(folly::EventBase* evb)
{
    if (!hasBodyThread)
    {
        hasBodyThread = true;
        runInCpuThreadWithoutOwner(self,
                                   [evb](const std::shared_ptr<S3Handler>& self) mutable
                                   {
                                       self->readBodyThread(evb, self);
                                   });
    }
}

bool S3Handler::usesBodyThread() const
{
    return requestAction() == Action::PutObject ||
           requestAction() == Action::PutObjectPart ||
           requestAction() == Action::PostObject;
}

void S3Handler::setFinished()
{
    finished_ = true;

    if (!usesBodyThread())
        return;

    std::lock_guard lock(extents_mutex);
    extentsState = ExtentsState::Aborted;
    extents_cond.notify_all();
}

void S3Handler::readBodyThread(folly::EventBase* evb, std::shared_ptr<S3Handler> self)
{
    CondVarLock lock{ bodyMutex };
    bool unpause = false;
    size_t cnt = 0;
    while (!bodyQueue.empty())
    {
        if (cnt > 2)
        {
            lock.unlock();

            if (unpause)
            {
                runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                                {
                    self->assertNotCompleted();

                    self->downstream()->resumeIngress(); });
            }
            runInCpuThreadWithoutOwner(self,
                                       [evb](const std::shared_ptr<S3Handler>& self) mutable
                                       {
                                           self->readBodyThread(evb, self);
                                       });
            return;
        }

        BodyObj obj = std::move(bodyQueue.front());
        bodyQueue.pop();
        lock.unlock();
        onBodyCPU(evb, self, obj.offset, std::move(obj.body));
        dropRequestOwnerIfOwned();
        if (obj.unpause)
            unpause = true;
        lock.lock();

        if (bodyQueue.size() < 4 && unpause)
        {
            runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                            {
                self->assertNotCompleted();

                self->downstream()->resumeIngress(); });
            unpause = false;
        }
    }
    hasBodyThread = false;

    lock.unlock();

    if (unpause)
    {
        runInHttpThread(evb, self, [](const std::shared_ptr<S3Handler>& self) REQUIRES(self->httpThread)
                        {
            self->assertNotCompleted();

            self->downstream()->resumeIngress(); });
    }
}

void S3Handler::onBody(std::unique_ptr<folly::IOBuf> body) noexcept
{
    assertInCallback();
    if (request_action == Action::Unknown)
        return;

    if (!awsChunkedEncoding)
    {
        onBodyChunked(std::move(body));
        return;
    }

    while (body->length() > 0)
    {
        switch (awsChunkedEncoding->state)
        {
            case AwsChunkedEncoding::State::SizeCr:
            {
                const auto ch = *body->data();
                body->trimStart(1);

                if (ch == '\r')
                {
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::SizeLf;
                }
                else
                {
                    awsChunkedEncoding->header += ch;
                }
            }
            break;
            case AwsChunkedEncoding::State::SizeLf:
            {
                const auto ch = *body->data();
                body->trimStart(1);
                if (ch != '\n')
                {
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::SizeCr;
                    awsChunkedEncoding->header += ch;
                    continue;
                }

                const auto sizeDataEnd = awsChunkedEncoding->header.find(";");

                if (awsChunkedEncoding->header.empty())
                {
                    XLOGF(WARN, "Invalid chunked encoding body received");
                    ResponseBuilder(downstream())
                        .status(500, "Internal error")
                        .body("Invalid chunked encoding body received")
                        .sendWithEOM();
                    setFinished();
                    return;
                }

                std::string_view sizeData, paramsData;

                if (sizeDataEnd != std::string::npos)
                {
                    sizeData = std::string_view(awsChunkedEncoding->header.data(), sizeDataEnd);
                    paramsData = std::string_view(awsChunkedEncoding->header.data() + sizeDataEnd + 1, awsChunkedEncoding->header.size() - sizeDataEnd - 1);
                }
                else
                {
                    sizeData = std::string_view(awsChunkedEncoding->header.data(), awsChunkedEncoding->header.size());
                }

                try
                {
                    awsChunkedEncoding->chunkSize = std::stoul(std::string(sizeData), nullptr, 16);
                }
                catch (const std::exception& ex)
                {
                    XLOGF(WARN, "Invalid chunk size in chunked encoding body received: {}. Exception: {}", sizeData, ex.what());
                    ResponseBuilder(self->downstream())
                        .status(500, "Internal error")
                        .body("Invalid chunk size in chunked encoding body received")
                        .sendWithEOM();
                    setFinished();
                    return;
                }

                if (awsChunkedEncoding->isSigned)
                {
                    if (paramsData.empty())
                    {
                        XLOGF(WARN, "Chunked encoding body is signed but no chunk signature found in parameters: {}", paramsData);
                        ResponseBuilder(downstream())
                            .status(500, "Internal error")
                            .body("Chunked encoding body is signed but no chunk signature found in parameters")
                            .sendWithEOM();
                        setFinished();
                        return;
                    }

                    std::vector<std::string_view> params;
                    folly::split(';', paramsData, params);

                    bool notFound = true;

                    for (const auto& param : params)
                    {
                        const auto eqPos = param.find('=');
                        if (eqPos == std::string::npos)
                            continue;

                        const auto paramName = param.substr(0, eqPos);
                        const auto paramValue = param.substr(eqPos + 1);

                        if (paramName == "chunk-signature")
                        {
                            try
                            {
                                awsChunkedEncoding->expectedSig = folly::unhexlify(paramValue);
                            }
                            catch (const std::exception& ex)
                            {
                                XLOGF(WARN, "Chunked encoding body chunk signature is not valid hex: {}. Exception: {}", paramValue, ex.what());
                                ResponseBuilder(self->downstream())
                                    .status(500, "Internal error")
                                    .body("Chunked encoding body chunk signature is not valid hex")
                                    .sendWithEOM();
                                setFinished();
                                return;
                            }

                            notFound = false;
                        }
                    }

                    if (notFound)
                    {
                        XLOGF(WARN, "Chunked encoding body is signed but no chunk signature found in parameters: {}", paramsData);
                        ResponseBuilder(downstream())
                            .status(500, "Internal error")
                            .body("Chunked encoding body is signed but no chunk signature found in parameters")
                            .sendWithEOM();
                        setFinished();
                        return;
                    }
                }

                XLOGF(DBG0, "Chunked encoding chunk size parsed: {} bytes", awsChunkedEncoding->chunkSize);

                awsChunkedEncoding->header.clear();
                if (awsChunkedEncoding->chunkSize > 0)
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::Data;
                else
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::TrailerCr;
            }
            break;
            case AwsChunkedEncoding::State::Data:
            {
                if (body->length() < awsChunkedEncoding->chunkSize)
                {
                    awsChunkedEncoding->chunkSize -= body->length();
                    if (awsChunkedEncoding->isSigned)
                    {
                        EVP_DigestUpdate(awsChunkedEncoding->evpMdCtx.ctx, body->data(), body->length());
                    }
                    onBodyChunked(std::move(body));
                    return;
                }
                else if (body->length() == awsChunkedEncoding->chunkSize)
                {
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::DataEnd;
                    awsChunkedEncoding->chunkSize = 2;
                    if (awsChunkedEncoding->isSigned)
                    {
                        EVP_DigestUpdate(awsChunkedEncoding->evpMdCtx.ctx, body->data(), body->length());
                    }
                    onBodyChunked(std::move(body));
                    return;
                }
                else
                {
                    assert(!body->isChained());
                    auto bodyForData = body->clone();
                    bodyForData->trimEnd(body->length() - awsChunkedEncoding->chunkSize);
                    if (awsChunkedEncoding->isSigned)
                    {
                        EVP_DigestUpdate(awsChunkedEncoding->evpMdCtx.ctx, bodyForData->data(), bodyForData->length());
                    }
                    onBodyChunked(std::move(bodyForData));

                    body->trimStart(awsChunkedEncoding->chunkSize);
                    awsChunkedEncoding->chunkSize = 2;
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::DataEnd;
                    continue;
                }
            }
            break;
            case AwsChunkedEncoding::State::DataEnd:
            {
                if (body->length() < awsChunkedEncoding->chunkSize)
                {
                    awsChunkedEncoding->chunkSize -= body->length();
                    return;
                }
                else
                {
                    body->trimStart(awsChunkedEncoding->chunkSize);
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::SizeCr;

                    if (awsChunkedEncoding->isSigned)
                    {
                        std::string binHash;
                        binHash.resize(SHA256_DIGEST_LENGTH);
                        EVP_DigestFinal_ex(awsChunkedEncoding->evpMdCtx.ctx, reinterpret_cast<unsigned char*>(&binHash[0]), nullptr);

                        const auto stringToSign = fmt::format("AWS4-HMAC-SHA256-PAYLOAD\n{}{}\n{}\n{}",
                                                              awsChunkedEncoding->stringToSignHeader, folly::hexlify(awsChunkedEncoding->currSig),
                                                              emptyPayloadHash, folly::hexlify(binHash));

                        const auto expectedSig = hmacSha256Binary(awsChunkedEncoding->signingKey, stringToSign);

                        if (awsChunkedEncoding->expectedSig.size() != expectedSig.size() ||
                            CRYPTO_memcmp(awsChunkedEncoding->expectedSig.data(), expectedSig.data(), expectedSig.size()) != 0)
                        {
                            XLOGF(WARN, "Chunk signature mismatch in chunked encoding body. Expected {}, got {}", folly::hexlify(expectedSig), folly::hexlify(awsChunkedEncoding->expectedSig));
                            ResponseBuilder(downstream())
                                .status(500, "Internal error")
                                .body("Chunk signature mismatch in chunked encoding body")
                                .sendWithEOM();
                            setFinished();
                            awsChunkedEncoding->state = AwsChunkedEncoding::State::Failed;
                            return;
                        }

                        if (EVP_DigestInit(awsChunkedEncoding->evpMdCtx.ctx, evpSha256) != 1)
                        {
                            XLOGF(WARN, "Error initializing EVP digest context for chunked encoding body");
                            ResponseBuilder(downstream())
                                .status(500, "Internal error")
                                .body("Error initializing EVP digest context for chunked encoding body")
                                .sendWithEOM();
                            setFinished();
                            awsChunkedEncoding->state = AwsChunkedEncoding::State::Failed;
                            return;
                        }
                        awsChunkedEncoding->currSig = expectedSig;
                    }

                    continue;
                }
            }
            break;
            case AwsChunkedEncoding::State::TrailerCr:
            {
                const auto ch = *body->data();
                body->trimStart(1);

                if (ch == '\r')
                {
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::TrailerLf;
                }
                else
                {
                    awsChunkedEncoding->header += ch;
                }
            }
            break;
            case AwsChunkedEncoding::State::TrailerLf:
            {
                const auto ch = *body->data();
                body->trimStart(1);
                if (ch != '\n')
                {
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::TrailerCr;
                    awsChunkedEncoding->header += ch;
                    continue;
                }

                if (awsChunkedEncoding->header.empty())
                {
                    awsChunkedEncoding->state = AwsChunkedEncoding::State::Finished;
                    continue;
                }

                const auto headerNameEnd = awsChunkedEncoding->header.find(":");
                if (headerNameEnd != std::string::npos)
                {
                    const auto headerName = awsChunkedEncoding->header.substr(0, headerNameEnd);
                    const auto headerValue = awsChunkedEncoding->header.substr(headerNameEnd + 1);
                    XLOGF(DBG0, "Received trailer header in chunked encoding body: {}: {}", headerName, headerValue);

                    std::string expectedHash;
                    try
                    {
                        expectedHash = folly::base64Decode(headerValue);
                    }
                    catch (const folly::base64_decode_error&)
                    {
                        XLOGF(WARN, "Received invalid base64 in payload hash in trailer: {}", headerValue);
                        ResponseBuilder resp(downstream());
                        resp.status(400, "Bad Request");
                        sendWithBody(resp, false, s3errorXml(S3ErrorCode::InvalidRequest, "Received invalid base64 in payload hash in trailer", "", ""));
                        setFinished();
                        return;
                    }

                    if (usesBodyThread())
                    {
                        // Pass to body thread onEOM
                        awsChunkedEncoding->trailerExpectedHash = std::move(expectedHash);
                    }
                    else
                    {
                        assertRequestOwner();
                        if (const auto err = applyTrailerHash(expectedHash))
                        {
                            XLOGF(WARN, "{}", err);
                            ResponseBuilder resp(downstream());
                            resp.status(400, "Bad Request");
                            sendWithBody(resp, false, s3errorXml(S3ErrorCode::InvalidRequest, err, fullKeyPath(), ""));
                            setFinished();
                            return;
                        }
                    }
                }
                else
                {
                    XLOGF(WARN, "Invalid trailer header in chunked encoding body received: {}", awsChunkedEncoding->header);
                    ResponseBuilder resp(downstream());
                    resp.status(400, "Bad Request");
                    sendWithBody(resp, false, s3errorXml(S3ErrorCode::InvalidRequest, "Invalid trailer header in chunked encoding body received", "", ""));
                    setFinished();
                    return;
                }

                awsChunkedEncoding->state = AwsChunkedEncoding::State::TrailerCr;
                awsChunkedEncoding->header.clear();
            }
            break;
            case AwsChunkedEncoding::State::Finished:
            {
                XLOGF(WARN, "Received body after finished chunked encoding body");
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body("Invalid chunked encoding body received")
                    .sendWithEOM();
                setFinished();
                return;
            }
            break;
            case AwsChunkedEncoding::State::Failed:
            {
                setFinished();
                return;
            }
            break;
            default:
                assert(false);
                return;
        }
    }
}

void S3Handler::onBodyChunked(std::unique_ptr<folly::IOBuf> body)
{
    if (request_action == Action::Unknown)
        return;

    auto evb = folly::EventBaseManager::get()->getEventBase();

    size_t body_bytes = body->length();

    XLOGF(DBG0, "Received body of {} bytes for request type {}", body_bytes, static_cast<int>(request_action));

    if (request_action == Action::CompleteMultipartUpload ||
        request_action == Action::DeleteObjects ||
        request_action == Action::PutBucketVersioning ||
        request_action == Action::PutBucketCors ||
        request_action == Action::PutObjectLegalHold ||
        request_action == Action::PutBucketObjectLockConfiguration ||
        request_action == Action::PutObjectRetention)
    {
        assertRequestOwner();

        if (payloadHash)
            payloadHash->update(body->data(), body->length());

        done_bytes += body_bytes;
        const auto isFinal = put_remaining.fetch_sub(body->length(), std::memory_order_release) == body->length();

        if (isFinal && payloadHash && !payloadHash->isFinalExpected())
        {
            XLOGF(WARN, "Payload hash not as expected");
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Payload hash not as expected")
                .sendWithEOM();
            setFinished();
            return;
        }

        auto rc = XML_Parse(xmlBody.parser, reinterpret_cast<const char*>(body->data()), body->length(), isFinal ? 1 : 0);
        if (rc != XML_STATUS_OK)
        {
            XLOGF(WARN, "Error parsing XML body code {} exp {}", static_cast<int>(rc), static_cast<const char*>(XML_ErrorString(XML_GetErrorCode(xmlBody.parser))));
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Write ext error")
                .sendWithEOM();
            setFinished();
            return;
        }

        if (request_action == Action::DeleteObjects && deleteObjectsData && deleteObjectsData->objects.size() > 1000)
        {
            XLOGF(WARN, "Too many objects in DeleteObjects request: {}", deleteObjectsData->objects.size());
            ResponseBuilder(downstream())
                .status(400, "Bad Request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, "Too many objects in DeleteObjects request", "", ""))
                .sendWithEOM();
            setFinished();
        }

        if (request_action == Action::PutBucketCors && putBucketCorsData && putBucketCorsData->rules.size() > 100)
        {
            XLOGF(WARN, "Too many CORS rules in PutBucketCors request: {}", putBucketCorsData->rules.size());
            ResponseBuilder(downstream())
                .status(400, "Bad Request")
                .body(s3errorXml(S3ErrorCode::InvalidArgument, "Too many CORS rules in PutBucketCors request", "", ""))
                .sendWithEOM();
            setFinished();
        }

        return;
    }
    else if (request_action == Action::CreateBucket)
    {
        assertRequestOwner();

        if (payloadHash)
            payloadHash->update(body->data(), body->length());

        done_bytes += body_bytes;
        const auto isFinal = put_remaining.fetch_sub(body->length(), std::memory_order_release) == body->length();

        if (isFinal && payloadHash && !payloadHash->isFinalExpected())
        {
            XLOGF(WARN, "Payload hash not as expected");
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Payload hash not as expected")
                .sendWithEOM();
            setFinished();
            return;
        }

        if (bodyData.size() < 10 * 1024)
        {
            bodyData.append(reinterpret_cast<const char*>(body->data()), body->length());
        }
        else
        {
            XLOGF(WARN, "Body too long for CreateBucket");
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Body too long")
                .sendWithEOM();
            setFinished();
        }
        return;
    }
    else if (request_action == Action::PostObject)
    {
        if (isFinished())
            return;

        auto& currBuf = postObjectData->bodyBuf ? postObjectData->bodyBuf : body;

        if (postObjectData->bodyBuf)
            currBuf->appendChain(std::move(body));

        auto remainingBuf = postObjectData->rfc1867Codec.onIngress(std::move(currBuf));
        postObjectData->bodyBuf = remainingBuf ? std::move(remainingBuf) : nullptr;
        return;
    }
    else if (request_action != Action::PutObject && request_action != Action::PutObjectPart)
    {
        XLOGF(WARN, "Ignoring body received in request type {}", static_cast<int>(request_action));
        return;
    }

    {
        const bool inHttpThread = bodyInHttpThread();
        CondVarLock lock{ bodyMutex };
        if (inHttpThread && bodyQueue.empty() && !hasBodyThread)
        {
            // Small object (see putObject): only hashed and appended to bodyData, which does not block
            lock.unlock();
            const auto offset = done_bytes;
            done_bytes += body_bytes;
            onBodyCPU(evb, self, offset, std::move(body));
            dropRequestOwnerIfOwned();
            return;
        }
        const bool pause = bodyQueue.size() > 7;
        if (pause)
            downstream()->pauseIngress();
        bodyQueue.emplace(BodyObj{ .offset = done_bytes, .body = std::move(body), .unpause = pause });
        startReadBodyThread(evb);
    }

    done_bytes += body_bytes;
}

bool S3Handler::waitForExtents()
{
    CondVarLock lock(extents_mutex);
    while (extentsState == ExtentsState::Pending)
    {
        lock.wait(extents_cond);
    }

    if (extentsState == ExtentsState::Aborted)
    {
        sfs().free_extents(extents);
        extents.clear();
        return false;
    }

    takeRequestOwner();
    return true;
}

constexpr int64_t body_eom_offset = -1;

void S3Handler::onBodyCPU(folly::EventBase* evb, std::shared_ptr<S3Handler> self, int64_t offset, std::unique_ptr<folly::IOBuf> body)
{
    if (!waitForExtents())
        return;

    auto& extents = ownedExtents();

    if (offset == body_eom_offset)
    {
        if (requestAction() == Action::PostObject)
        {
            // Size of form data file is only known at the end. All data before was written, so
            // remove the remaining unused space at the end of the extents
            auto toremove = put_remaining.load(std::memory_order_relaxed);
            if (toremove > 0)
            {
                XLOGF(DBG0, "Finished receiving file data for PostObject but {} remaining bytes.", toremove);
                std::vector<SingleFileStorage::Ext> to_remove_extents;
                {
                    std::scoped_lock lock(extents_mutex);
                    while (toremove > 0 && !extents.empty())
                    {
                        auto& ext = extents.back();
                        if (ext.len <= toremove)
                        {
                            put_remaining.fetch_sub(ext.len, std::memory_order_relaxed);
                            toremove -= ext.len;
                            to_remove_extents.push_back(ext);
                            extents.pop_back();
                        }
                        else
                        {
                            ext.len -= toremove;
                            put_remaining.fetch_sub(toremove, std::memory_order_relaxed);
                            sfs().remove_extent_end(ext.data_file_offset + ext.len, toremove);
                            break;
                        }
                    }
                }

                if (!to_remove_extents.empty())
                {
                    sfs().free_extents(to_remove_extents);
                }
            }
        }

        if (put_remaining != 0)
        {
            XLOGF(WARN, "Key {}, remaining bytes {}. Returning error", keyInfo.key, put_remaining.load(std::memory_order_relaxed));
            sfs().free_extents(extents);
            extents.clear();

            sendResponse(evb, self, 500, "Internal error", "Expecting more data");
            return;
        }

        // Decoded aws-chunked trailer hash
        if (const auto err = body ? applyTrailerHash(body->moveToFbString().toStdString()) : nullptr)
        {
            XLOGF(WARN, "{}", err);
            sfs().free_extents(extents);
            extents.clear();

            sendError(evb, self, 400, "Bad Request", S3ErrorCode::InvalidRequest, err);
            return;
        }

        const auto tnow = std::chrono::system_clock::now();
        const auto lastModified = std::chrono::duration_cast<std::chrono::nanoseconds>(
                                      tnow.time_since_epoch())
                                      .count();
        finalizePutObject(evb, self, lastModified, 0);
        return;
    }

    if (extents.empty() && requestAction() == Action::PutObject)
    {
        // Small object (stored inline, see putObject)
        const auto bodyLen = body->computeChainDataLength();
        if (offset != static_cast<int64_t>(bodyData.size()) ||
            static_cast<int64_t>(bodyLen) > put_remaining.load(std::memory_order_relaxed))
        {
            XLOGF(WARN, "Unexpected body data for object {} at offset {} len {}", keyInfo.key, offset, bodyLen);
            sendResponse(evb, self, 500, "Internal error", "Unexpected body data");
            return;
        }

        for (const auto range : *body)
        {
            if (computeMd5())
                EVP_DigestUpdate(evpMdCtx.ctx, range.data(), range.size());
            if (payloadHash)
                payloadHash->update(range.data(), range.size());
            if (sdkChecksumHash)
                sdkChecksumHash->update(range.data(), range.size());
            bodyData.append(reinterpret_cast<const char*>(range.data()), range.size());
        }

        put_remaining.fetch_sub(static_cast<int64_t>(bodyLen), std::memory_order_release);
        return;
    }

    if (extents.empty())
    {
        XLOGF(INFO, "No extents for object {} for body size {}. Not writing", keyInfo.key, body->length());
        return;
    }

    if (extents.size() > 1)
    {
        assert(extents[0] < extents[1]);
    }

    for (const auto& ext : extents)
    {
        assert(ext.len > 0);
    }

    const auto body_len = body->computeChainDataLength();
    for (const auto range : *body)
    {
        const uint8_t* data = range.data();
        size_t data_size = range.size();

        if (computeMd5())
            EVP_DigestUpdate(evpMdCtx.ctx, data, data_size);

        if (payloadHash)
            payloadHash->update(data, data_size);

        if (sdkChecksumHash)
            sdkChecksumHash->update(data, data_size);

        while (data_size > 0)
        {
            auto it = std::upper_bound(extents.begin(), extents.end(), SingleFileStorage::Ext(offset, 0, 0));
            if (!extents.empty())
                --it;
            assert(it != extents.end());
            if (it == extents.end())
                break;

            if (!(it->obj_offset <= offset && it->obj_offset + it->len > offset))
            {
                XLOGF(DBG0, "Selected ext obj_offset={} len={} data_file_offset={} offset={} exts={}", it->obj_offset, it->len, it->data_file_offset, offset, extents.size());
                std::sort(extents.begin(), extents.end());
                auto it2 = std::upper_bound(extents.begin(), extents.end(), SingleFileStorage::Ext(offset, 0, 0));
                XLOGF(DBG0, "Selected ext obj_offset={} len={} data_file_offset={} offset={} exts={}", it2->obj_offset, it2->len, it2->data_file_offset, offset, extents.size());
                break;
            }
            assert(it->obj_offset <= offset && it->obj_offset + it->len > offset);

            int64_t ext_offset = offset - it->obj_offset;
            auto curr_ext = SingleFileStorage::Ext(it->obj_offset + ext_offset, it->data_file_offset + ext_offset, it->len - ext_offset);
            int64_t wlen = std::min(static_cast<int64_t>(data_size), curr_ext.len);
            const bool complete_obj = extents.size() == 1 && extents[0].len == wlen;

            auto rc = sfs().write_ext(curr_ext, reinterpret_cast<const char*>(data), wlen, complete_obj, &extentsDataFileWritten);
            if (rc != 0)
            {
                sfs().free_extents(extents);
                extents.clear();

                XLOGF(WARN, "Error obj {} code {}. Writing ext {} len {} failed", keyInfo.key, rc, curr_ext.obj_offset, curr_ext.len);

                sendResponse(evb, self, 500, "Internal error", "Write ext error");
                return;
            }

            data += wlen;
            data_size -= wlen;
            offset += wlen;
        }

        assert(data_size == 0);
    }

    put_remaining.fetch_sub(body_len, std::memory_order_release);
}

const char* S3Handler::applyTrailerHash(const std::string& expectedHash)
{
    if (!payloadHash && !sdkChecksumHash)
        return "Received trailer header in chunked encoding body but no payload hash expected";

    if (payloadHash)
        payloadHash->setExpectedHash(expectedHash);
    if (sdkChecksumHash)
        sdkChecksumHash->setExpectedHash(expectedHash);

    if ((payloadHash && !payloadHash->checkSize()) ||
        (sdkChecksumHash && !sdkChecksumHash->checkSize()))
        return "Received payload hash in trailer with invalid size";

    return nullptr;
}

void S3Handler::finalizePutObject(folly::EventBase* evb, std::shared_ptr<S3Handler> self, const int64_t lastModified, const int64_t copySourceVersion)
{
    // Called on the body thread (onBodyCPU) or after copyObject
    auto& extents = ownedExtents();

    if ((requestAction() == Action::PutObject || requestAction() == Action::CopyObject) && extents.empty() && !bodyData.empty())
    {
        // Small object (see putObject, copyObject)
        if (!objMetadata)
            objMetadata = std::make_unique<ObjMetadata>();
        objMetadata->inlineData = std::move(bodyData);
        bodyData.clear();
    }

    int64_t itype = metadata_object;
    if (objMetadata)
        itype |= objMetadata->flags();
    if (sdkChecksumHash)
        itype |= metadata_flag_with_checksum;
    CWData wmetadata;
    wmetadata.addVarInt(itype);
    char md5buf[MD5_DIGEST_LENGTH];
    std::string_view md5bufView(md5buf, MD5_DIGEST_LENGTH);
    if (computeMd5())
        EVP_DigestFinal_ex(evpMdCtx.ctx, reinterpret_cast<unsigned char*>(md5buf), nullptr);
    if (FLAGS_disable_md5_etag)
    {
        const auto versionEtag = sfs().get_next_version_etag();
        static_assert(cryptIdSize == MD5_DIGEST_LENGTH);
        if (versionEtag.size() != MD5_DIGEST_LENGTH)
        {
            sfs().free_extents(extents);
            extents.clear();

            XLOGF(ERR, "Generating version ETag failed. Object {}", keyInfo.key);

            sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Generating ETag failed");
            return;
        }
        // Content-MD5 check below still uses md5bufView
        wmetadata.addBuffer(versionEtag.data(), MD5_DIGEST_LENGTH);
    }
    else
    {
        wmetadata.addBuffer(md5buf, MD5_DIGEST_LENGTH);
    }
    if (objMetadata)
        objMetadata->serialize(wmetadata);
    if (sdkChecksumHash)
        serializeSdkChecksum(sdkChecksumHash->getExpectedHash(), sdkChecksumHash->getHashType(), wmetadata);

    std::string_view md5sum(wmetadata.getDataPtr(), wmetadata.getDataSize());

    if (payloadHash && !payloadHash->isFinalExpected())
    {
        sfs().free_extents(extents);
        extents.clear();

        XLOGF(WARN, "Payload hash not as expected");

        sendError(evb, self, 400, "Bad request", S3ErrorCode::InvalidArgument, "Payload hash not as expected");
        return;
    }

    if (sdkChecksumHash && !sdkChecksumHash->isFinalExpected())
    {
        sfs().free_extents(extents);
        extents.clear();

        XLOGF(WARN, "SDK checksum hash not as expected");

        sendError(evb, self, 400, "Bad request", S3ErrorCode::InvalidArgument, "SDK checksum hash not as expected");
        return;
    }

    if (!contentMd5.empty() && contentMd5 != md5bufView)
    {
        sfs().free_extents(extents);
        extents.clear();

        XLOGF(WARN, "Content-MD5 mismatch. Expected {}, got {}. Object {}", folly::hexlify(contentMd5), folly::hexlify(md5bufView), keyInfo.key);

        sendError(evb, self, 400, "Bad request", S3ErrorCode::BadDigest, "");
        return;
    }

    if (!extents.empty())
        XLOGF(INFO, "Finalize object {} ext off {} len {} extents {}", keyInfo.key, extents[0].data_file_offset, extents[0].len, extents.size());
    else if (objMetadata && objMetadata->inlineData)
        XLOGF(INFO, "Finalize inline object {} len {}", keyInfo.key, objMetadata->inlineData->size());
    else
        XLOGF(INFO, "Finalize empty object {}", keyInfo.key);

    // TODO: Check if multi-part upload is aborted here and synchronize

    std::unique_ptr<SingleFileStorage::SFragInfo> addPart;
    if (requestAction() == Action::PutObjectPart ||
        requestAction() == Action::UploadPartCopy)
    {
        int64_t partSize = 0;
        for (const auto& ext : extents)
        {
            partSize += ext.len;
        }

        const auto uploadId = uploadIdFromStrDot(bodyData);
        assert(uploadId.second >= 0);

        addPart = std::make_unique<SingleFileStorage::SFragInfo>();
        addPart->action = SingleFileStorage::FragAction::ModifyData;
        const auto parseParts = ParsePartRes{ .parts = { MultiPartDownloadData::PartExt{ .size = partSize, .start = static_cast<int>(uploadId.second), .len = 1 } } };
        addPart->md5sum = serializePartExts(parseParts);
        addPart->fn = make_key({ .key = keyInfo.key, .version = uploadId.first, .bucketId = buckets::getPartialUploadsBucket(keyInfo.bucketId) });
    }

    // TODO perf: With match info set it has to wait for the queue anyway, so we might as well link the commit if we want one.
    // Commit needs to happen after the parts update

    if (requestAction() != Action::PutObjectPart &&
        requestAction() != Action::UploadPartCopy &&
        !keyInfo.withVersioning())
    {
        if (FLAGS_test_delay_before_modify_ms > 0)
            std::this_thread::sleep_for(std::chrono::milliseconds(FLAGS_test_delay_before_modify_ms));

        addProtectedCheck(false);
    }

    if (matchInfo && keyInfo.version != 0)
    {
        matchInfo->readFn = make_key(keyInfo.key, keyInfo.bucketId, std::numeric_limits<int64_t>::max());
        matchInfo->readNewest = true;
    }

    const auto writeFn = addPart ? make_key({ .key = bodyData, .version = 0, .bucketId = buckets::getPartsBucket(keyInfo.bucketId) }) : make_key(keyInfo);

    // Messages of the change, linked to the write
    std::optional<S3ChangeMessages> changeMessages;
    if (!addPart && s3ChangesAmqp.server != nullptr)
    {
        int64_t objectSize = objMetadata && objMetadata->inlineData ? static_cast<int64_t>(objMetadata->inlineData->size()) : 0;
        for (const auto& ext : extents)
            objectSize += ext.len;
        const auto action = requestAction();
        changeMessages.emplace(s3ChangesAmqp, S3ChangeEvent{ .eventName = action == Action::PostObject   ? "ObjectCreated:Post"
                                                                          : action == Action::CopyObject ? "ObjectCreated:Copy"
                                                                                                         : "ObjectCreated:Put",
                                                             .bucketId = keyInfo.bucketId,
                                                             .key = keyInfo.key,
                                                             .size = objectSize,
                                                             .etag = folly::hexlify(md5sumBinFromData(md5sum)),
                                                             .versionId = keyInfo.version != 0 ? sfs().encrypt_id(keyInfo.version) : std::string(),
                                                             .accessKey = requestAccessKey,
                                                             .sourceIp = requestSourceIp,
                                                             .sequencer = keyInfo.version != 0 ? std::optional(keyInfo.version) : std::nullopt });
    }

    // Without manual commit (see commitStorage), don't wait for the commit (and the data sync) in this thread: the
    // commit thread continues with the response
    const bool asyncCommit = !sfs().get_auto_manual_commit() && !FLAGS_pre_sync_commit;
    int64_t dataSyncSeq = 0;
    auto rc = sfs().write_finalize(writeFn, extents, lastModified, md5sum, false, true, changeMessages ? changeMessages->link() : std::move(addPart), matchInfo.get(),
                                   extentsDataFileWritten, &dataSyncSeq);

    if (rc != 0)
    {
        extents.clear();
        XLOGF(WARN, "Error obj {} finalizing write code {}", keyInfo.key, rc);
        sendResponse(evb, self, 500, "Internal error", "Write finalization error");
        return;
    }

    if (matchInfo && !matchInfo->match)
    {
        sfs().free_extents(extents);
        extents.clear();

        XLOGF(WARN, "Object {} match condition not met (protected: {}). Returning error", keyInfo.key, static_cast<bool>(matchInfo->isProtected));
        if (matchInfo->isProtected)
            sendError(evb, self, 403, "Forbidden", S3ErrorCode::AccessDenied, "Object is protected by object lock");
        else if (matchInfo->notFound)
            sendError(evb, self, 404, "Not Found", S3ErrorCode::NoSuchKey, "");
        else
            sendError(evb, self, 409, "ConditionalRequestConflict", S3ErrorCode::ConditionalRequestConflict, "");
        return;
    }
    else
    {
        extents.clear();
    }

    // Sends the response after the commit. Requires the request owner token (and moves it on)
    auto finish = [this, evb, self, changeMessages = std::move(changeMessages), etagBin = md5sumBinFromData(md5sum), lastModified, copySourceVersion](const bool commitOk) RELEASE(this->requestOwner) NO_THREAD_SAFETY_ANALYSIS mutable
    {
        if (!commitOk)
        {
            XLOGF(WARN, "Commit obj {} failed", keyInfo.key);
            sendResponse(evb, self, 500, "Internal error", "Commit error");
            return;
        }

        XLOGF(DBG0, "Successfully wrote object {} etag {}", keyInfo.key, folly::hexlify(etagBin));

        runInHttpThreadWithOwner(evb, self, [this, changeMessages = std::move(changeMessages), etagBin = std::move(etagBin), lastModified, copySourceVersion]() REQUIRES(this->httpThread, this->requestOwner) mutable
                                 {
                if (changeMessages)
                    changeMessages->applied();
                assertActive();
                setFinished();
                ResponseBuilder resp(downstream());
                const auto etag = fmt::format("\"{}\"", folly::hexlify(etagBin));
                std::string postResponseBody;
                if (request_action == Action::PostObject)
                {
                    // Like S3: Redirect if success_action_redirect (or legacy redirect) is a URL,
                    // otherwise 204 unless success_action_status is 200 or 201
                    auto field = [this](const std::string& name) REQUIRES(httpThread) -> std::string_view
                    {
                        const auto it = postObjectData->fields.find(name);
                        return it != postObjectData->fields.end() ? std::string_view(it->second) : std::string_view();
                    };
                    auto redirect = field("success_action_redirect");
                    if (redirect.empty())
                        redirect = field("redirect");
                    const auto successStatus = field("success_action_status");
                    if (redirect.starts_with("http://") || redirect.starts_with("https://"))
                    {
                        resp.status(303, "See Other");
                        resp.header(HTTPHeaderCode::HTTP_HEADER_LOCATION,
                                    fmt::format("{}{}bucket={}&key={}&etag={}", redirect, redirect.find('?') == std::string_view::npos ? '?' : '&',
                                                uriEscapeUpper<std::string>(buckets::getBucketName(keyInfo.bucketId)), uriEscapeUpper<std::string>(keyInfo.key), uriEscapeUpper<std::string>(etag)));
                    }
                    else if (successStatus == "200")
                        resp.status(200, "OK");
                    else if (successStatus == "201")
                    {
                        resp.status(201, "Created");
                        const auto bucketName = buckets::getBucketName(keyInfo.bucketId);
                        postResponseBody = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                                       "<PostResponse>\n"
                                                       "<Location>/{}/{}</Location>\n"
                                                       "<Bucket>{}</Bucket>\n"
                                                       "<Key>{}</Key>\n"
                                                       "<ETag>{}</ETag>\n"
                                                       "</PostResponse>",
                                                       escapeXML(bucketName), escapeXML(keyInfo.key), escapeXML(bucketName), escapeXML(keyInfo.key), escapeXML(etag));
                    }
                    else
                        resp.status(204, "No Content");
                }
                else
                    resp.status(200, "OK");
                resp.header(HTTPHeaderCode::HTTP_HEADER_ETAG, etag);
                if(keyInfo.version != 0)
                    resp.header("x-amz-version-id", sfs().encrypt_id(keyInfo.version));
                if(copySourceVersion != 0)
                    resp.header("x-amz-copy-source-version-id", sfs().encrypt_id(copySourceVersion));
                addCorsHeaders(resp);
                if(request_action==Action::UploadPartCopy)
                {
                    auto bodyStr = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                    "<CopyPartResult>\n"
                                    "<ETag>{}</ETag>\n"
                                    "<LastModified>{}</LastModified>\n"
                                    "</CopyPartResult>", etag, format_last_modified(lastModified));
                    resp.body(bodyStr);
                }
                else if(request_action==Action::CopyObject)
                {
                    auto bodyStr = fmt::format("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                                    "<CopyObjectResult>\n"
                                    "<ETag>{}</ETag>\n"
                                    "<LastModified>{}</LastModified>\n"
                                    "</CopyObjectResult>", etag, format_last_modified(lastModified));
                    resp.body(bodyStr);
                }
                else if (!postResponseBody.empty())
                {
                    resp.header(HTTPHeaderCode::HTTP_HEADER_CONTENT_TYPE, "application/xml");
                    resp.body(postResponseBody);
                }
                resp.sendWithEOM(); });
    };

    if (asyncCommit)
    {
        releaseRequestOwner();
        sfs().commit_async([self, finish = std::move(finish)](const int64_t commitErrors) NO_THREAD_SAFETY_ANALYSIS mutable
                           {
                               // In the commit thread (or this thread if the storage is dead), which must not wait for
                               // anything (e.g. the storage)
                               self->takeRequestOwner();
                               finish(commitErrors == 0); }, dataSyncSeq);
        return;
    }

    finish(commitStorage(sfs(), false, false, dataSyncSeq));
}

bool S3Handler::bodyInHttpThread()
{
    if (request_action != Action::PutObject || awsChunkedEncoding)
        return false;

    std::scoped_lock lock(extents_mutex);
    return extentsState == ExtentsState::Initialized && extents.empty();
}

bool S3Handler::canFinalizeInHttpThread()
{
    // Without waiting for the commit (see finalizePutObject), the match/protected check of write_finalize, the
    // commit queue being throttled or defragmentation
    return !sfs().get_auto_manual_commit() && !FLAGS_pre_sync_commit && !matchInfo &&
           !buckets::isObjectLockEnabled(keyInfo.bucketId) &&
           sfs().write_finalize_would_not_wait(make_key(keyInfo));
}

void S3Handler::onEOM() noexcept
{
    assertInCallback();
    auto evb = folly::EventBaseManager::get()->getEventBase();

    if (request_action == Action::CompleteMultipartUpload)
    {
        if (isFinished())
            return;

        assertRequestOwner();

        if (put_remaining != 0)
        {
            XLOGF(WARN, "Key {}, remaining bytes {} while completing multipart upload. Returning error", keyInfo.key, put_remaining.load(std::memory_order_relaxed));
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body(s3errorXml(S3ErrorCode::InternalError, "Expecting more data", fullKeyPath(), ""))
                .sendWithEOM();
            setFinished();
            return;
        }

        switch (multiPartUploadData->parseState)
        {
            case MultiPartUploadData::ParseState::InvalidPartOrder:
            {
                XLOGF(WARN, "Invalid part order in CompleteMultipartUpload for obj {}", keyInfo.key);
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body(s3errorXml(S3ErrorCode::InvalidPartOrder, "", fullKeyPath(), ""))
                    .sendWithEOM();
                setFinished();
                return;
            }
            case MultiPartUploadData::ParseState::InvalidPartNumber:
            {
                XLOGF(WARN, "Invalid part number in CompleteMultipartUpload for obj {}", keyInfo.key);
                ResponseBuilder(downstream())
                    .status(400, "Bad request")
                    .body(s3errorXml(S3ErrorCode::InvalidArgument, "Part number must be an integer between 1 and 10000, inclusive", fullKeyPath(), ""))
                    .sendWithEOM();
                setFinished();
                return;
            }
            case MultiPartUploadData::ParseState::Unknown:
            {
                XLOGF(WARN, "Unknown parse error in CompleteMultipartUpload for obj {}", keyInfo.key);
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body(s3errorXml(S3ErrorCode::InternalError, "Error parsing XML", fullKeyPath(), ""))
                    .sendWithEOM();
                setFinished();
                return;
            }
            case MultiPartUploadData::ParseState::Finished:
                break;
            default:
            {
                XLOGF(WARN, "Unexpected parse state {} in CompleteMultipartUpload for obj {}", static_cast<int>(multiPartUploadData->parseState), keyInfo.key);
                ResponseBuilder(downstream())
                    .status(500, "Internal error")
                    .body(s3errorXml(S3ErrorCode::InternalError, "Error parsing XML", fullKeyPath(), ""))
                    .sendWithEOM();
                setFinished();
                return;
            }
        }

        finalizeMultipartUpload();
        return;
    }
    else if (request_action == Action::PutObject || request_action == Action::PutObjectPart || request_action == Action::PostObject)
    {
        if (isFinished())
            return;

        if (request_action == Action::PostObject && postObjectData->state != PostObjectState::Done)
        {
            XLOGF(WARN, "Received EOM for PostObject but not finished parsing form data");
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidArgument, "Received EOM for PostObject but not finished parsing form data");
            return;
        }

        XLOGF(DBG0, "Received EOM for PutObject done_bytes {} put_remaining {}", done_bytes, put_remaining.load(std::memory_order_relaxed));

        if (awsChunkedEncoding && awsChunkedEncoding->state != AwsChunkedEncoding::State::Finished)
        {
            XLOGF(WARN, "Invalid chunked encoding body state at end of body: {}", static_cast<int>(awsChunkedEncoding->state));
            ResponseBuilder(downstream())
                .status(400, "Bad request")
                .body("Invalid chunked encoding body")
                .sendWithEOM();
            setFinished();
        }

        std::unique_ptr<folly::IOBuf> trailerHash;
        if (awsChunkedEncoding && awsChunkedEncoding->trailerExpectedHash)
            trailerHash = folly::IOBuf::copyBuffer(*awsChunkedEncoding->trailerExpectedHash);

        const bool inHttpThread = bodyInHttpThread();
        CondVarLock lock{ bodyMutex };
        if (inHttpThread && bodyQueue.empty() && !hasBodyThread)
        {
            lock.unlock();
            // Prepared and no body thread (only started by this thread), so the token is free until onBodyCPU
            takeRequestOwner();
            const bool canFinalize = canFinalizeInHttpThread();
            releaseRequestOwner();
            if (canFinalize)
            {
                // finalizePutObject does not block
                onBodyCPU(evb, self, body_eom_offset, std::move(trailerHash));
                dropRequestOwnerIfOwned();
                return;
            }
            lock.lock();
        }
        bodyQueue.emplace(BodyObj{ .offset = body_eom_offset, .body = std::move(trailerHash), .unpause = false });
        startReadBodyThread(evb);
    }
    else if (request_action == Action::CreateBucket)
    {
        if (isFinished())
            return;

        finalizeCreateBucket();
        return;
    }
    else if (request_action == Action::DeleteObjects)
    {
        if (isFinished())
            return;

        assertRequestOwner();

        if (put_remaining != 0)
        {
            XLOGF(WARN, "Key {}, remaining bytes {} while deleting objects. Returning error", keyInfo.key, put_remaining.load(std::memory_order_relaxed));
            ResponseBuilder(downstream())
                .status(500, "Internal error")
                .body("Expecting more data")
                .sendWithEOM();
            setFinished();
            return;
        }

        deleteObjects();
        return;
    }
    else if (request_action == Action::PutBucketVersioning)
    {
        if (isFinished())
            return;

        finalizePutBucketVersioning();
        return;
    }
    else if (request_action == Action::PutBucketCors)
    {
        if (isFinished())
            return;

        finalizePutBucketCors();
        return;
    }
    else if (request_action == Action::PutObjectLegalHold)
    {
        if (isFinished())
            return;

        finalizePutObjectLegalHold();
        return;
    }
    else if (request_action == Action::PutBucketObjectLockConfiguration)
    {
        if (isFinished())
            return;

        finalizePutObjectLockConfiguration();
        return;
    }
    else if (request_action == Action::PutObjectRetention)
    {
        if (isFinished())
            return;

        finalizePutObjectRetention();
        return;
    }
}

void S3Handler::onUpgrade(UpgradeProtocol /*protocol*/) noexcept
{
    assertInCallback();
    // handler doesn't support upgrades
}

void S3Handler::requestComplete() noexcept
{
    assertInCallback();
    assert(!sfsWasUsed || sigChecked == SigCheckResult::Ok);
    XLOG(DBG0, "Request complete");
    setFinished();
    paused_ = true;
    self.reset();
}

void S3Handler::onError(ProxygenError err) noexcept
{
    assertInCallback();
    XLOGF(INFO, "onError {}", getErrorString(err));
    setFinished();
    paused_ = true;

    if (request_action == Action::PutObject || request_action == Action::PutObjectPart ||
        (request_action == Action::PostObject && postObjectData &&
         postObjectData->writeStarted))
    {
        XLOGF(WARN, "Error stopping put: {}", getErrorString(err));

        std::scoped_lock lock{ bodyMutex };
        std::queue<BodyObj> emptyQueue;
        bodyQueue.swap(emptyQueue);
        bodyQueue.emplace(BodyObj{ .offset = body_eom_offset, .body = {}, .unpause = false });
        startReadBodyThread(folly::EventBaseManager::get()->getEventBase());
    }

    self.reset();
}

std::vector<SingleFileStorage::SFragInfo> S3Handler::onDeleteCallback(const std::string& fn, const std::string& md5sum)
{
    const auto keyInfo = extractKeyInfoView(fn);
    // Counters and Redis key expiries. md5sum is no object metadata
    if (buckets::isCountersBucket(keyInfo.bucketId))
        return {};

    if (buckets::isPartialUploadsBucket(keyInfo.bucketId))
    {
        const auto parts = parsePartExtsFromStr(md5sum);

        int numParts = 0;
        int64_t totalLength = 0;
        for (const auto& ext : parts.parts)
        {
            numParts += ext.len;
            totalLength += ext.size * ext.len;
        }

        const auto partsBucketId = keyInfo.bucketId + 1;

        XLOGF(INFO, "Abort multi-part upload found for object {} with total length {}. Deleting {} parts", keyInfo.key, totalLength, numParts);

        std::vector<SingleFileStorage::SFragInfo> ret;
        for (const auto& ext : parts.parts)
        {
            for (auto partNum = ext.start; partNum < ext.start + ext.len; ++partNum)
            {
                SingleFileStorage::SFragInfo fragInfo;
                fragInfo.action = SingleFileStorage::FragAction::Del;
                fragInfo.fn = make_key({ .key = partKeyStr(keyInfo.version, partNum), .version = 0, .bucketId = partsBucketId });
                ret.push_back(std::move(fragInfo));
            }
        }
        return ret;
    }

    int64_t totalLen;
    std::unique_ptr<MultiPartDownloadData> multiPartDownloadData;
    if (!parseMultipartInfo(md5sum, totalLen, multiPartDownloadData, nullptr, nullptr))
    {
        XLOGF(WARN, "Error parsing multi-part upload for file {}", fn);
        return {};
    }

    std::vector<SingleFileStorage::SFragInfo> ret;

    if (multiPartDownloadData)
    {
        int parts = 0;
        for (const auto& ext : multiPartDownloadData->exts)
        {
            parts += ext.len;
        }

        const auto partsBucketId = buckets::getPartsBucket(keyInfo.bucketId);
        const auto isReading = isReadingMultipartObjectAndMarkDel(fn, multiPartDownloadData->uploadId, partsBucketId, multiPartDownloadData->exts);

        if (isReading)
            XLOGF(INFO, "Multipart object {} is currently being read. Marked for deletion after reading completed", fn);
        else
            XLOGF(INFO, "Multi-part upload found for object {} with total length {}. Deleting {} parts", keyInfo.key, totalLen, parts);

        ret.reserve(parts);

        for (const auto& ext : multiPartDownloadData->exts)
        {
            for (auto partNum = ext.start; partNum < ext.start + ext.len; ++partNum)
            {
                SingleFileStorage::SFragInfo fragInfo;
                fragInfo.action = isReading ? SingleFileStorage::FragAction::QueueDel : SingleFileStorage::FragAction::Del;
                fragInfo.fn = make_key({ .key = partKeyStr(multiPartDownloadData->uploadId, partNum), .version = 0, .bucketId = partsBucketId });
                ret.push_back(std::move(fragInfo));
            }
        }
    }

    return ret;
}

std::optional<std::string> S3Handler::onModifyCallback(const std::string& fn, std::string md5sum, std::string md5sumParam)
{
    const auto addParts = parsePartExtsFromStr(md5sumParam);
    auto existingParts = parsePartExtsFromStr(md5sum);

    for (const auto& part : addParts.parts)
    {
        assert(part.len == 1);
        existingParts.parts = addPartExt(std::move(existingParts.parts), part.size, part.start);
    }

    return serializePartExts(existingParts);
}

// Locates the serialized ObjMetadata in an object's md5sum and deserializes it.
// The metadata is at [objMetadataStart, objMetadataEnd)
static bool locateObjMetadata(const std::string_view md5sum, int64_t& itype, ObjMetadata& objMetadata,
                              unsigned int& objMetadataStart, unsigned int& objMetadataEnd)
{
    CRData rdata(md5sum.data(), md5sum.size());
    if (!rdata.getVarInt(&itype))
        return false;

    const auto baseType = itype & ~metadata_known_flags;
    if (baseType == metadata_object)
    {
        if (!rdata.incrementPtr(MD5_DIGEST_LENGTH))
            return false;
    }
    else if (baseType == metadata_multipart_object)
    {
        // Same layout as in parseMultipartInfo
        if (rdata.getLeft() >= MD5_DIGEST_LENGTH)
            rdata.incrementPtr(MD5_DIGEST_LENGTH);

        int64_t uploadId, numParts;
        if (!rdata.getVarInt(&uploadId) || !rdata.getVarInt(&numParts) || numParts < 0)
            return false;

        int64_t currNumParts = 0;
        int64_t size, start, len;
        while (currNumParts < numParts &&
               rdata.getVarInt(&size) &&
               rdata.getVarInt(&start) &&
               rdata.getVarInt(&len))
        {
            currNumParts += len;
        }

        if (currNumParts != numParts)
            return false;
    }
    else
    {
        return false;
    }

    objMetadataStart = rdata.getStreampos();

    if ((itype & metadata_flag_has_obj_metadata) &&
        !objMetadata.deserialize(rdata, itype))
        return false;

    objMetadataEnd = rdata.getStreampos();
    return true;
}

// Applies a retention modification to the current lock info. Returns 0 on success or an error code
static int applyRetention(std::optional<ObjMetadata::LockInfo>& lockInfo, CRData& rparam)
{
    int64_t nowSec;
    char bypassGovernance;
    char hasLockInfo;
    if (!rparam.getVarInt(&nowSec) || !rparam.getChar(&bypassGovernance) || !rparam.getChar(&hasLockInfo))
        return EINVAL;

    const auto now = std::chrono::system_clock::time_point(std::chrono::seconds(nowSec));

    std::optional<ObjMetadata::LockInfo> newLockInfo;
    if (hasLockInfo)
    {
        int64_t flags, retainUntilSec, days, years;
        if (!rparam.getVarInt(&flags) || !rparam.getVarInt(&retainUntilSec) ||
            !rparam.getVarInt(&days) || !rparam.getVarInt(&years))
            return EINVAL;

        newLockInfo.emplace();
        newLockInfo->flags = static_cast<unsigned int>(flags) & ~lockinfo_flag_redis_expiry;
        newLockInfo->retainUntil = std::chrono::system_clock::time_point(std::chrono::seconds(retainUntilSec));
        newLockInfo->eventDurationDays = static_cast<unsigned int>(days);
        newLockInfo->eventDurationYears = static_cast<unsigned short>(years);

        if (lockInfo && lockInfo->eventHold() && !newLockInfo->eventHold())
        {
            // Event hold released. Object stays protected for the event hold duration set while the hold was active
            const auto releaseUntil = std::chrono::time_point_cast<std::chrono::seconds>(now + lockInfo->eventHoldDuration());
            if (!newLockInfo->retainUntilSet() || newLockInfo->retainUntil < releaseUntil)
            {
                newLockInfo->flags |= lockinfo_flag_retain_until;
                newLockInfo->retainUntil = releaseUntil;
            }
        }

        if (!newLockInfo->retainUntilSet() && !newLockInfo->eventHold())
            return ERANGE;
    }

    const bool restricted = lockInfo && lockInfo->isActive(now) &&
                            (lockInfo->complianceMode() || !bypassGovernance);

    if (restricted)
    {
        // Protection can only be extended
        if (!newLockInfo)
            return EACCES;

        if (lockInfo->complianceMode() && !newLockInfo->complianceMode())
            return EACCES;

        if (lockInfo->retainUntilSet() && lockInfo->retainUntil > now &&
            (!newLockInfo->retainUntilSet() || newLockInfo->retainUntil < lockInfo->retainUntil))
            return EACCES;

        if (lockInfo->eventHold() && newLockInfo->eventHold() &&
            newLockInfo->eventHoldDuration() < lockInfo->eventHoldDuration())
            return EACCES;
    }

    // Keep the Redis key expiry
    if (lockInfo && lockInfo->redisExpiry())
    {
        if (!newLockInfo)
            newLockInfo.emplace();
        newLockInfo->flags |= lockinfo_flag_redis_expiry;
        newLockInfo->redisExpiryMs = lockInfo->redisExpiryMs;
        newLockInfo->redisExpiryIndexVersion = lockInfo->redisExpiryIndexVersion;
    }

    lockInfo = newLockInfo;
    return 0;
}

// Sets or removes the Redis key expiry in the lock info. Returns 0 on success or an error code
static int applyRedisExpiry(std::optional<ObjMetadata::LockInfo>& lockInfo, CRData& rparam)
{
    char hasExpiry;
    if (!rparam.getChar(&hasExpiry))
        return EINVAL;

    if (hasExpiry)
    {
        int64_t expiryMs, indexVersion;
        if (!rparam.getVarInt(&expiryMs) || !rparam.getVarInt(&indexVersion))
            return EINVAL;
        if (!lockInfo)
            lockInfo.emplace();
        lockInfo->flags |= lockinfo_flag_redis_expiry;
        lockInfo->redisExpiryMs = expiryMs;
        lockInfo->redisExpiryIndexVersion = indexVersion;
        return 0;
    }

    if (!lockInfo)
        return 0;
    lockInfo->flags &= ~lockinfo_flag_redis_expiry;
    lockInfo->redisExpiryMs = 0;
    lockInfo->redisExpiryIndexVersion = 0;
    if (lockInfo->flags == 0 && !lockInfo->hasObjectLock())
        lockInfo.reset();
    return 0;
}

nonstd::expected<std::string, int> S3Handler::onModifyMetadataCallback(const std::string& fn, const std::string& md5sum, const std::string& param)
{
    CRData rparam(param.data(), param.size());
    char modifyType;
    if (!rparam.getChar(&modifyType))
        return nonstd::make_unexpected(EINVAL);

    if (modifyType == metadata_modify_counter_tail)
    {
        // md5sum is a counter (varint), not object metadata
        CRData rcounter(md5sum.data(), md5sum.size());
        int64_t count;
        if (!buckets::isCountersBucket(extractKeyInfoView(fn).bucketId) || !rcounter.getVarInt(&count))
            return nonstd::make_unexpected(EINVAL);
        CWData wdata;
        wdata.addVarInt(count);
        wdata.addBuffer(rparam.getCurrDataPtr(), rparam.getLeft());
        return std::string(wdata.getDataPtr(), wdata.getDataSize());
    }

    CRData rdata(md5sum.data(), md5sum.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return nonstd::make_unexpected(EINVAL);

    const auto baseType = itype & ~metadata_known_flags;
    if (baseType != metadata_object && baseType != metadata_multipart_object)
        return nonstd::make_unexpected(EINVAL);

    switch (modifyType)
    {
        case metadata_modify_legal_hold:
        {
            // Legal hold has no serialized data, so only the flag needs to change
            char legalHold;
            if (!rparam.getChar(&legalHold))
                return nonstd::make_unexpected(EINVAL);
            if (legalHold)
                itype |= metadata_flag_with_legal_hold;
            else
                itype &= ~metadata_flag_with_legal_hold;
        }
        break;
        case metadata_modify_retention:
        case metadata_modify_redis_expiry:
        {
            ObjMetadata objMetadata;
            unsigned int objMetadataStart, objMetadataEnd;
            if (!locateObjMetadata(md5sum, itype, objMetadata, objMetadataStart, objMetadataEnd))
            {
                XLOGF(ERR, "Error parsing object metadata of {} for metadata modification", fn);
                return nonstd::make_unexpected(EIO);
            }

            const auto rc = modifyType == metadata_modify_retention ? applyRetention(objMetadata.lockInfo, rparam)
                                                                    : applyRedisExpiry(objMetadata.lockInfo, rparam);
            if (rc != 0)
                return nonstd::make_unexpected(rc);

            CRData rvarint(md5sum.data(), md5sum.size());
            int64_t dummy;
            rvarint.getVarInt(&dummy);
            const auto prefixStart = rvarint.getStreampos();

            CWData wdata;
            wdata.addVarInt((itype & ~metadata_flag_has_obj_metadata) | objMetadata.flags());
            wdata.addBuffer(md5sum.data() + prefixStart, objMetadataStart - prefixStart);
            objMetadata.serialize(wdata);
            wdata.addBuffer(md5sum.data() + objMetadataEnd, md5sum.size() - objMetadataEnd);
            return std::string(wdata.getDataPtr(), wdata.getDataSize());
        }
        default:
            XLOGF(ERR, "Unknown modify type: {}", static_cast<int>(modifyType));
            abort();
    }

    CWData wdata;
    wdata.addVarInt(itype);
    wdata.addBuffer(rdata.getCurrDataPtr(), rdata.getLeft());
    return std::string(wdata.getDataPtr(), wdata.getDataSize());
}

std::string S3Handler::fullKeyPath() const
{
    return buckets::getBucketName(keyInfo.bucketId) + "/" + keyInfo.key;
}

void S3Handler::onAddReadingCallback(const std::string_view fn, const SingleFileStorage::SFragInfo& fragInfo)
{
    CRData rdata(fragInfo.md5sum.data(), fragInfo.md5sum.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return;

    const auto itypeFlags = itype;
    itype = itype & ~metadata_known_flags;

    if (itype == metadata_multipart_object)
    {
        std::scoped_lock lock{ readingMultipartObjectsMutex };
        auto& obj = readingMultipartObjects[std::string(fn)];
        obj.refs++;
    }
}

void S3Handler::removeReadingMultipartObject(const std::string& key, SingleFileStorage& sfs)
{
    ReadingMultipartObject obj;
    {
        std::scoped_lock lock{ readingMultipartObjectsMutex };
        auto it = readingMultipartObjects.find(key);
        assert(it != readingMultipartObjects.end());
        if (it == readingMultipartObjects.end())
            return;

        assert(it->second.refs > 0);
        if (--it->second.refs != 0)
            return;

        obj = std::move(it->second);
        readingMultipartObjects.erase(it);
    }

    if (obj.delUploadId != -1)
    {
        XLOGF(INFO, "Deleting multi-part upload object {} after reading completed delUploadId={} delParts.size()={}", key, obj.delUploadId, obj.delParts.size());
        for (const auto& ext : obj.delParts)
        {
            for (auto partNum = ext.start; partNum < ext.start + ext.len; ++partNum)
            {
                const auto rc = sfs.del(make_key({ .key = partKeyStr(obj.delUploadId, partNum), .version = 0, .bucketId = obj.delBucketId }), SingleFileStorage::DelAction::DelWithQueued, false);
                assert(rc == 0);
            }
        }
    }
}

bool S3Handler::isReadingMultipartObjectAndMarkDel(const std::string& key, const int64_t delUploadId, const int64_t delBucketId, const std::vector<MultiPartDownloadData::PartExt>& delParts)
{
    std::scoped_lock lock{ readingMultipartObjectsMutex };
    auto it = readingMultipartObjects.find(key);
    if (it == readingMultipartObjects.end())
        return false;

    it->second.delUploadId = delUploadId;
    it->second.delParts = delParts;
    it->second.delBucketId = delBucketId;
    return true;
}

void S3Handler::stopChecks()
{
    {
        std::scoped_lock lock{ readingMultipartObjectsMutex };
        if (!readingMultipartObjects.empty())
        {
            XLOGF(ERR, "There are still {} multipart objects being read at shutdown", readingMultipartObjects.size());
            for (const auto& [key, obj] : readingMultipartObjects)
            {
                XLOGF(ERR, "Multipart object {} with {} refs is still being read "
                           "at shutdown delUploadId={} refs={} delParts.size()={}",
                      key, obj.refs,
                      obj.delUploadId, obj.refs, obj.delParts.size());
            }
        }
        assert(readingMultipartObjects.empty());
    }

    sfs().assert_reading_items_empty();
    sfs().del("", SingleFileStorage::DelAction::AssertQueueEmpty, false);
    sfs().empty_queue(false);
}

static std::string_view unquoteEtag(std::string_view etag)
{
    if (etag.size() >= 2 && etag.front() == '"' && etag.back() == '"')
        return etag.substr(1, etag.size() - 2);
    return etag;
}

// Compare an ETag condition with an object ETag. Accepts the condition with or without quotes.
static bool etagMatches(const std::string& etag, const std::string& cond)
{
    const auto trimmed = folly::trimWhitespace(cond);
    if (trimmed == "*")
        return true;
    const auto condView = unquoteEtag(std::string_view(trimmed.data(), trimmed.size()));
    const auto etagView = unquoteEtag(etag);
    return !etagView.empty() && etagView == condView;
}

int S3Handler::contentTypeIdFromMetadata(const std::string& md5sum)
{
    int64_t totalLen = 0;
    std::unique_ptr<MultiPartDownloadData> multiPartDownloadData;
    std::unique_ptr<ObjMetadata> objMetadata;
    std::unique_ptr<PayloadHashBase> sdkChecksumHash;
    if (!parseMultipartInfo(md5sum, totalLen, multiPartDownloadData, &objMetadata, &sdkChecksumHash) || !objMetadata)
        return 0;
    return objMetadata->contentType.contentType;
}

std::unique_ptr<ObjMetadata> S3Handler::objMetadataFromMetadata(const std::string& md5sum)
{
    int64_t totalLen = 0;
    std::unique_ptr<MultiPartDownloadData> multiPartDownloadData;
    std::unique_ptr<ObjMetadata> objMetadata;
    std::unique_ptr<PayloadHashBase> sdkChecksumHash;
    if (!parseMultipartInfo(md5sum, totalLen, multiPartDownloadData, &objMetadata, &sdkChecksumHash))
        return nullptr;
    return objMetadata;
}

void S3Handler::onMatchCallback(SingleFileStorage::MatchInfo& matchInfo, const SingleFileStorage::SFragInfo& fragInfo, const std::optional<std::string>& etagOverride)
{
    // Version of the current object (also if it is a delete marker)
    if (matchInfo.ifVersion)
    {
        assert(!fragInfo.fn.empty());
        if (fragInfo.fn.empty() || extractKeyInfoView(fragInfo.fn).version != *matchInfo.ifVersion)
        {
            matchInfo.match = false;
            matchInfo.notModified = false;
            matchInfo.notFound = false;
            matchInfo.isDeleteMarker = false;
            return;
        }
    }

    // A delete marker as current version means there is no current object
    if (fragInfo.md5sum.size() == 1 && fragInfo.md5sum[0] == metadata_tombstone)
    {
        matchInfo.setNotFound();
        matchInfo.isDeleteMarker = true;
        return;
    }

    if (matchInfo.ifContentType && contentTypeIdFromMetadata(fragInfo.md5sum) != *matchInfo.ifContentType)
    {
        matchInfo.match = false;
        matchInfo.notModified = false;
        matchInfo.notFound = false;
        matchInfo.isDeleteMarker = false;
        return;
    }

    const auto etag = etagOverride ? *etagOverride : getEtag(fragInfo.md5sum);
    // HTTP dates have second resolution (Last-Modified is sent truncated to seconds)
    const auto lastModifiedSec = std::chrono::duration_cast<std::chrono::seconds>(std::chrono::nanoseconds(fragInfo.last_modified)).count();

    // Evaluation order as in RFC 7232 section 6 (also matches AWS S3 GetObject/HeadObject docs):
    // If-Match (else If-Unmodified-Since) failing -> 412,
    // then If-None-Match (else If-Modified-Since) failing -> 304 for GET/HEAD (412 otherwise)
    matchInfo.match = true;
    matchInfo.notModified = false;
    matchInfo.notFound = false;
    matchInfo.isDeleteMarker = false;

    if (!matchInfo.ifMatch.empty())
    {
        matchInfo.match = false;
        for (const auto ifMatch : matchInfo.ifMatch)
        {
            if (etagMatches(etag, ifMatch))
            {
                matchInfo.match = true;
                break;
            }
        }
    }
    else if (matchInfo.ifUnmodifiedSince)
    {
        if (lastModifiedSec > *matchInfo.ifUnmodifiedSince)
            matchInfo.match = false;
    }

    if (matchInfo.match)
    {
        if (!matchInfo.ifNoneMatch.empty())
        {
            for (const auto ifNoneMatch : matchInfo.ifNoneMatch)
            {
                if (etagMatches(etag, ifNoneMatch))
                {
                    matchInfo.match = false;
                    matchInfo.notModified = true;
                    break;
                }
            }
        }
        else if (matchInfo.ifModifiedSince)
        {
            if (lastModifiedSec <= *matchInfo.ifModifiedSince)
            {
                matchInfo.match = false;
                matchInfo.notModified = true;
            }
        }
    }

    if (matchInfo.checkProtected)
    {
        const auto now = matchInfo.protectedCheckTime != 0 ? std::chrono::system_clock::time_point(std::chrono::seconds(matchInfo.protectedCheckTime)) : std::chrono::system_clock::now();
        matchInfo.isProtected = isProtected(fragInfo.md5sum, now, matchInfo.bypassGovernance);
        if (matchInfo.isProtected)
            matchInfo.match = false;
    }
}

bool S3Handler::isProtected(const std::string_view md5sum, const std::chrono::system_clock::time_point now, const bool bypassGovernance)
{
    CRData rdata(md5sum.data(), md5sum.size());
    int64_t itype;
    if (!rdata.getVarInt(&itype))
        return false;

    const auto baseType = itype & ~metadata_known_flags;
    if (baseType != metadata_object && baseType != metadata_multipart_object)
        return false;

    if (itype & metadata_flag_with_legal_hold)
        return true;

    if (!(itype & metadata_flag_with_lock_info))
        return false;

    ObjMetadata objMetadata;
    unsigned int objMetadataStart, objMetadataEnd;
    if (!locateObjMetadata(md5sum, itype, objMetadata, objMetadataStart, objMetadataEnd))
    {
        // Fail safe
        XLOGF(ERR, "Error parsing object metadata for protection check");
        return true;
    }

    if (!objMetadata.lockInfo)
        return false;

    return objMetadata.lockInfo->isActive(now) &&
           (objMetadata.lockInfo->complianceMode() || !bypassGovernance);
}

void S3Handler::addProtectedCheck(const bool bypassGovernance)
{
    if (!buckets::isObjectLockEnabled(keyInfo.bucketId))
        return;

    if (!matchInfo)
        matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();
    matchInfo->checkProtected = true;
    matchInfo->bypassGovernance = bypassGovernance;
    matchInfo->protectedCheckTime = std::chrono::duration_cast<std::chrono::seconds>(
                                        std::chrono::system_clock::now().time_since_epoch())
                                        .count();
}

void S3Handler::parseMatchInfo(proxygen::HTTPMessage& headers, const bool ifModifiedSince, const bool ifUnmodifiedSince)
{
    auto ifMatchStr = headers.getHeaders().getSingleOrEmpty("If-Match");
    if (!ifMatchStr.empty())
    {
        matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();

        std::vector<std::string_view> ifMatchVec;
        folly::split(",", ifMatchStr, ifMatchVec);
        for (auto& ifMatch : ifMatchVec)
        {
            ifMatch = folly::trimWhitespace(ifMatch);
            matchInfo->ifMatch.push_back(std::string(ifMatch));
        }
    }

    auto ifNoneMatchStr = headers.getHeaders().getSingleOrEmpty(HTTPHeaderCode::HTTP_HEADER_IF_NONE_MATCH);
    if (!ifNoneMatchStr.empty())
    {
        if (!matchInfo)
        {
            matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();
        }
        std::vector<std::string_view> ifNoneMatchVec;
        folly::split(",", ifNoneMatchStr, ifNoneMatchVec);
        for (auto& ifNoneMatch : ifNoneMatchVec)
        {
            ifNoneMatch = folly::trimWhitespace(ifNoneMatch);
            matchInfo->ifNoneMatch.push_back(std::string(ifNoneMatch));
        }
    }
    else if (ifModifiedSince)
    {
        auto ifModifiedSinceStr = headers.getHeaders().getSingleOrEmpty(HTTPHeaderCode::HTTP_HEADER_IF_MODIFIED_SINCE);
        if (!ifModifiedSinceStr.empty())
        {
            if (!matchInfo)
            {
                matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();
            }
            matchInfo->ifModifiedSince = proxygen::parseHTTPDateTime(ifModifiedSinceStr);
        }
    }

    if (ifUnmodifiedSince)
    {
        auto ifUnmodifiedSinceStr = headers.getHeaders().getSingleOrEmpty("If-Unmodified-Since");
        if (!ifUnmodifiedSinceStr.empty())
        {
            if (!matchInfo)
            {
                matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();
            }
            matchInfo->ifUnmodifiedSince = proxygen::parseHTTPDateTime(ifUnmodifiedSinceStr);
        }
    }
}

std::optional<S3Handler::CopySource> S3Handler::parseCopySource(proxygen::HTTPMessage& headers, const std::string_view accessKey)
{
    const auto& sourceHeader = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source");

    const auto invalidArgument = [&](const std::string_view message) REQUIRES(httpThread, requestActive)
    {
        XLOGF(INFO, "Invalid copy source '{}': {}", sourceHeader, message);
        ResponseBuilder(downstream())
            .status(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, message, sourceHeader, ""))
            .sendWithEOM();
        return std::optional<CopySource>();
    };

    // Format: [/]bucket/key[?versionId=id] with URL encoded bucket and key
    std::string_view source = sourceHeader;
    if (source.starts_with('/'))
        source.remove_prefix(1);

    std::optional<std::string_view> versionIdEnc;
    const auto queryPos = source.find('?');
    if (queryPos != std::string_view::npos)
    {
        versionIdEnc = proxygen::ParseURL::getQueryParam(source.substr(queryPos + 1), "versionId");
        if (!versionIdEnc)
            return invalidArgument("Unsupported copy source parameter");

        source = source.substr(0, queryPos);
    }

    std::string sourceDec;
    if (!folly::tryUriUnescape(source, sourceDec))
        return invalidArgument("Copy source is not URL encoded correctly");

    const auto bucketSep = sourceDec.find('/');
    if (bucketSep == std::string::npos || bucketSep == 0 || bucketSep + 1 == sourceDec.size())
        return invalidArgument("Copy source needs to contain bucket and key");

    CopySource copySource;
    copySource.bucket = sourceDec.substr(0, bucketSep);
    copySource.key = sourceDec.substr(bucketSep + 1);

    if (versionIdEnc)
    {
        std::string versionId;
        if (!folly::tryUriUnescape(*versionIdEnc, versionId))
            return invalidArgument("Invalid version id specified");

        const auto decVersion = sfs().decrypt_version(versionId);
        // 0 would mean newest version
        if (!decVersion || *decVersion == 0)
            return invalidArgument("Invalid version id specified");
        copySource.version = *decVersion;
    }

    const auto sourceResource = fmt::format("arn:aws:s3:::{}/{}", copySource.bucket, copySource.key);
    if (!isAuthorized(sourceResource, Action::GetObject, accessKey))
    {
        XLOGF(INFO, "Unauthorized read of copy source {}", sourceResource);
        ResponseBuilder(downstream())
            .status(403, "Forbidden")
            .body(s3errorXml(S3ErrorCode::AccessDenied, "", sourceHeader, ""))
            .sendWithEOM();
        return std::nullopt;
    }

    return copySource;
}

void S3Handler::parseSourceMatchInfo(proxygen::HTTPMessage& headers, SingleFileStorage::MatchInfo& matchInfo)
{
    auto ifMatchStr = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source-if-match");
    if (!ifMatchStr.empty())
    {
        std::vector<std::string_view> ifMatchVec;
        folly::split(",", ifMatchStr, ifMatchVec);
        for (auto& ifMatch : ifMatchVec)
        {
            ifMatch = folly::trimWhitespace(ifMatch);
            matchInfo.ifMatch.push_back(std::string(ifMatch));
        }
    }

    auto ifNoneMatchStr = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source-if-none-match");
    if (!ifNoneMatchStr.empty())
    {
        std::vector<std::string_view> ifNoneMatchVec;
        folly::split(",", ifNoneMatchStr, ifNoneMatchVec);
        for (auto& ifNoneMatch : ifNoneMatchVec)
        {
            ifNoneMatch = folly::trimWhitespace(ifNoneMatch);
            matchInfo.ifNoneMatch.push_back(std::string(ifNoneMatch));
        }
    }
    else
    {
        auto ifModifiedSinceStr = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source-if-modified-since");
        if (!ifModifiedSinceStr.empty())
        {
            matchInfo.ifModifiedSince = proxygen::parseHTTPDateTime(ifModifiedSinceStr);
        }
    }

    auto ifUnmodifiedSinceStr = headers.getHeaders().getSingleOrEmpty("x-amz-copy-source-if-unmodified-since");
    if (!ifUnmodifiedSinceStr.empty())
    {
        matchInfo.ifUnmodifiedSince = proxygen::parseHTTPDateTime(ifUnmodifiedSinceStr);
    }
}

void S3Handler::copyObject(folly::EventBase* evb, std::shared_ptr<S3Handler> self, const std::string& targetFn, CopyObjectInfo& copyObjectInfo)
{
    auto& extents = ownedExtents();

    std::unique_ptr<ObjectReader> sourceFile;
    std::optional<std::string> openError;
    bool openErrorDeleteMarker = false;
    bool openErrorNotFound = false;
    try
    {
        const auto& source = copyObjectInfo.sourceObject;
        sourceFile = std::make_unique<ObjectReader>(sfs(), source.bucket, source.key, source.version);
    }
    catch (const std::exception& e)
    {
        const auto readError = dynamic_cast<const ObjectReadError*>(&e);
        openError = e.what();
        openErrorDeleteMarker = readError && readError->deleteMarker();
        openErrorNotFound = readError && readError->notFound();
    }

    if (openError)
    {
        if (openErrorDeleteMarker)
        {
            XLOGF(INFO, "Source object version {} for copy is a delete marker", copyObjectInfo.source);
            sendError(evb, self, 400, "Bad request", S3ErrorCode::InvalidRequest, "The source of a copy request may not specifically refer to a delete marker by version id.", copyObjectInfo.source);
            return;
        }

        if (openErrorNotFound)
        {
            XLOGF(WARN, "Source object {} not found for copy", copyObjectInfo.source);
            sendError(evb, self, 404, "Not found", S3ErrorCode::NoSuchKey, "", copyObjectInfo.source);
            return;
        }

        XLOGF(WARN, "Error opening source object {} for copy: {}", copyObjectInfo.source, *openError);
        sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error opening source object for copy: {}", *openError), copyObjectInfo.source);
        return;
    }

    auto sourceFileSize = sourceFile->FileSize();
    int64_t readOffset = 0;
    int64_t writeStart = 0;

    if (requestAction() == Action::CopyObject && sourceFileSize > 5ULL * 1024 * 1024 * 1024)
    {
        XLOGF(WARN, "Source object {} too large for copy with size {}", copyObjectInfo.source, folly::prettyPrint(sourceFileSize, folly::PRETTY_BYTES));
        sendResponse(evb, self, 400, "Bad request", "Source object too large for copy");
        return;
    }
    if (requestAction() == Action::UploadPartCopy)
    {
        const auto [rangeStart, rangeEnd] = parseRange(copyObjectInfo.range, sourceFileSize);
        if (!copyObjectInfo.range.empty() &&
            (rangeStart < 0 || rangeEnd < 0 || rangeStart >= rangeEnd || rangeEnd > sourceFileSize))
        {
            sendResponse(evb, self, 416, "Range Not Satisfiable");
            return;
        }

        readOffset = rangeStart;
        sourceFileSize = rangeEnd;
        writeStart = rangeStart;

        if (sourceFileSize - writeStart > 5ULL * 1024 * 1024 * 1024)
        {
            XLOGF(WARN, "Source object {} range too large for copy with size {}", copyObjectInfo.source, folly::prettyPrint(sourceFileSize, folly::PRETTY_BYTES));
            sendResponse(evb, self, 400, "Bad request", "Source object range too large for copy");
            return;
        }
    }

    SingleFileStorage::SFragInfo sourceFragInfo;
    sourceFragInfo.last_modified = sourceFile->LastModifiedTimeNs();
    onMatchCallback(copyObjectInfo.sourceMatchInfo, sourceFragInfo, sourceFile->ETag());

    if (!copyObjectInfo.sourceMatchInfo.match)
    {
        XLOGF(INFO, "Source object {} match condition not met for copy. Returning 412", copyObjectInfo.source);
        sendError(evb, self, 412, "Precondition Failed", S3ErrorCode::PreconditionFailed, "", copyObjectInfo.source);
        return;
    }

    const bool storeInline = requestAction() == Action::CopyObject && sourceFileSize > 0 && sourceFileSize <= FLAGS_inline_data_max;
    if (storeInline)
    {
        // Small object: copied into bodyData (no extents)
        bodyData.reserve(static_cast<size_t>(sourceFileSize));
    }
    else
    {
        const auto res = self->sfs().write_prepare(targetFn, sourceFileSize - writeStart);
        if (res.err != 0)
        {
            XLOGF(WARN, "Write object prepare failed for key {} err {}", keyInfo.key, res.err);
            sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error preparing writing. Errno {}", res.err));
            return;
        }

        extents = res.extents;
    }
    // Free extents
    beginPendingCleanup();

    std::vector<char> buf;
    buf.resize(128 * 1024);

    while (readOffset < sourceFileSize)
    {
        const auto toRead = std::min<int64_t>(static_cast<int64_t>(buf.size()), sourceFileSize - readOffset);

        std::optional<std::string> readError;
        try
        {
            sourceFile->Read(buf.data(), toRead, readOffset);
        }
        catch (const ObjectReadError& e)
        {
            readError = e.what();
        }

        if (readError)
        {
            freeCopyExtents();
            sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error reading source object for copy: {}", *readError), copyObjectInfo.source);
            return;
        }

        if (computeMd5())
            EVP_DigestUpdate(evpMdCtx.ctx, buf.data(), toRead);

        if (storeInline)
        {
            bodyData.append(buf.data(), static_cast<size_t>(toRead));
            readOffset += toRead;
            continue;
        }

        auto writeOffset = readOffset - writeStart;
        readOffset += toRead;
        auto bufPtr = buf.data();
        auto writeRemaining = toRead;
        while (writeRemaining > 0)
        {
            auto it = std::upper_bound(extents.begin(), extents.end(), SingleFileStorage::Ext(writeOffset, 0, 0));
            if (!extents.empty())
                --it;
            assert(it != extents.end());
            if (it == extents.end())
                break;

            assert(it->obj_offset <= writeOffset && it->obj_offset + it->len > writeOffset);

            const auto ext_offset = writeOffset - it->obj_offset;
            const auto curr_ext = SingleFileStorage::Ext(it->obj_offset + ext_offset, it->data_file_offset + ext_offset, it->len - ext_offset);
            const int64_t wlen = std::min(static_cast<int64_t>(writeRemaining), curr_ext.len);
            const bool complete_obj = extents.size() == 1 && extents[0].len == wlen;

            const auto rc = sfs().write_ext(curr_ext, bufPtr, wlen, complete_obj, &extentsDataFileWritten);
            if (rc != 0)
            {
                XLOGF(WARN, "Error obj {} code {}. Writing ext {} len {} failed", keyInfo.key, rc, curr_ext.obj_offset, curr_ext.len);

                freeCopyExtents();

                sendResponse(evb, self, 500, "Internal error", "Write ext error");
                return;
            }

            writeRemaining -= wlen;
            writeOffset += wlen;
            bufPtr += wlen;
        }
    }

    if (copyObjectInfo.metadataDirective == CopyObjectInfo::MetadataDirective::Copy)
    {
        auto sourceObjMetadata = sourceFile->GetObjMetadata();
        if (sourceObjMetadata)
        {
            auto newObjMetadata = std::make_unique<ObjMetadata>(*sourceObjMetadata);
            // Object lock settings are not copied from the source object, but taken from the request headers
            newObjMetadata->lockInfo = objMetadata ? objMetadata->lockInfo : std::nullopt;
            newObjMetadata->legalHold = objMetadata ? objMetadata->legalHold : false;
            // Data of the source (finalizePutObject sets the one of the copy)
            newObjMetadata->inlineData.reset();
            objMetadata = std::move(newObjMetadata);
        }
    }

    // finalizePutObject takes over the extents
    endPendingCleanup();
    finalizePutObject(evb, self, sourceFile->LastModifiedTimeNs(), sourceFile->Version());
}

void S3Handler::freeCopyExtents()
{
    sfs().free_extents(ownedExtents());
    endPendingCleanup();
}

void S3Handler::setRequestAccessKey(std::string accessKey)
{
    assertRequestOwner();
    // Only used for S3 change notifications
    if (s3ChangesAmqp.server != nullptr)
        requestAccessKey = std::move(accessKey);
}

void S3Handler::sigCheckOk()
{
    assertOnHttpThread();
#ifndef NDEBUG
    sigChecked = SigCheckResult::Ok;
#endif
}

void S3Handler::sigCheckFailed()
{
    assertOnHttpThread();
#ifndef NDEBUG
    sigChecked = SigCheckResult::Failed;
#endif
}

namespace
{
    struct PostPolicyResult
    {
        std::optional<S3ErrorCode> error;
        uint16_t errorStatus = 403;
        std::string errorMsg;
        std::string accessKey;
        int64_t minLength = 0;
        int64_t maxLength = std::numeric_limits<int64_t>::max();
    };

    const std::string* postField(const std::map<std::string, std::string>& fields, const std::string& name)
    {
        const auto it = fields.find(name);
        return it == fields.end() ? nullptr : &it->second;
    }

    std::optional<int64_t> jsonToInt64(const nlohmann::json& val)
    {
        if (val.is_number_integer())
            return val.get<int64_t>();
        if (val.is_string())
        {
            const auto res = folly::tryTo<int64_t>(val.get_ref<const std::string&>());
            if (res.hasValue())
                return res.value();
        }
        return std::nullopt;
    }

    std::optional<std::string> jsonToStr(const nlohmann::json& val)
    {
        if (val.is_string())
            return val.get<std::string>();
        if (val.is_number() || val.is_boolean())
            return val.dump();
        return std::nullopt;
    }

    // Verifies the signature and conditions of a browser-based (form) upload policy
    // (S3 SigV4 or SigV2). Field names in 'fields' are lower case. 'key' is the object key
    // after ${filename} substitution, which conditions on the key field are checked against.
    // Returns nullopt if the form has no policy (then only public write access applies).
    std::optional<PostPolicyResult> checkPostPolicy(const std::map<std::string, std::string>& fields, const std::string_view bucketName, const std::string_view key)
    {
        PostPolicyResult res;
        auto fail = [&res](const S3ErrorCode code, std::string msg, const uint16_t status = 403)
        {
            res.error = code;
            res.errorStatus = status;
            res.errorMsg = std::move(msg);
            return res;
        };

        const auto policyB64 = postField(fields, "policy");
        if (policyB64 == nullptr)
        {
            if (postField(fields, "x-amz-signature") || postField(fields, "signature"))
                return fail(S3ErrorCode::InvalidArgument, "Bucket POST with a signature must contain a field named 'policy'", 400);
            return std::nullopt;
        }

        bool sigV2 = false;
        if (const auto alg = postField(fields, "x-amz-algorithm"))
        {
            if (*alg != "AWS4-HMAC-SHA256")
                return fail(S3ErrorCode::InvalidArgument, fmt::format("Unsupported x-amz-algorithm '{}'", *alg), 400);

            const auto credential = postField(fields, "x-amz-credential");
            const auto signature = postField(fields, "x-amz-signature");
            if (credential == nullptr || signature == nullptr)
                return fail(S3ErrorCode::InvalidArgument, "Bucket POST must contain the fields 'x-amz-credential' and 'x-amz-signature'", 400);

            std::vector<std::string> scope;
            folly::split('/', *credential, scope);
            if (scope.size() != 5 || scope[4] != "aws4_request")
                return fail(S3ErrorCode::InvalidArgument, "Invalid x-amz-credential", 400);

            res.accessKey = scope[0];
            const auto secretKey = getSecretKey(res.accessKey);
            if (secretKey.empty())
                return fail(S3ErrorCode::AccessDenied, "");

            const auto dateKey = hmacSha256Binary("AWS4" + secretKey, scope[1]);
            const auto dateRegionKey = hmacSha256Binary(dateKey, scope[2]);
            const auto dateRegionServiceKey = hmacSha256Binary(dateRegionKey, scope[3]);
            const auto signingKey = hmacSha256Binary(dateRegionServiceKey, "aws4_request");
            const auto calculated = folly::hexlify(hmacSha256Binary(signingKey, *policyB64));

            if (calculated.size() != signature->size() ||
                CRYPTO_memcmp(calculated.data(), signature->data(), calculated.size()) != 0)
            {
                XLOGF(INFO, "PostObject policy signature mismatch for access key {}", res.accessKey);
                return fail(S3ErrorCode::SignatureDoesNotMatch, "");
            }
        }
        else if (const auto v2AccessKey = postField(fields, "awsaccesskeyid"))
        {
            sigV2 = true;

            if (!FLAGS_allow_sig_v2)
                return fail(S3ErrorCode::AccessDenied, "Signature version 2 is disabled");

            const auto signature = postField(fields, "signature");
            if (signature == nullptr)
                return fail(S3ErrorCode::InvalidArgument, "Bucket POST must contain a field named 'signature'", 400);

            res.accessKey = *v2AccessKey;
            const auto secretKey = getSecretKey(res.accessKey);
            if (secretKey.empty())
                return fail(S3ErrorCode::AccessDenied, "");

            const auto calculated = folly::base64Encode(hmacSha1Binary(secretKey, *policyB64));
            if (calculated.size() != signature->size() ||
                CRYPTO_memcmp(calculated.data(), signature->data(), calculated.size()) != 0)
            {
                XLOGF(INFO, "PostObject policy signature (v2) mismatch for access key {}", res.accessKey);
                return fail(S3ErrorCode::SignatureDoesNotMatch, "");
            }
        }
        else
        {
            return fail(S3ErrorCode::InvalidArgument, "Bucket POST with a policy must contain the field 'x-amz-algorithm' or 'AWSAccessKeyId'", 400);
        }

        std::string policyStr;
        try
        {
            std::string policyB64Trimmed;
            for (const auto ch : *policyB64)
            {
                if (!std::isspace(static_cast<unsigned char>(ch)))
                    policyB64Trimmed += ch;
            }
            policyStr = folly::base64Decode(policyB64Trimmed);
        }
        catch (const std::exception&)
        {
            return fail(S3ErrorCode::InvalidPolicyDocument, "Invalid Policy: Invalid Base64 encoding", 400);
        }

        const auto policy = nlohmann::json::parse(policyStr, nullptr, false);
        if (policy.is_discarded() || !policy.is_object())
            return fail(S3ErrorCode::InvalidPolicyDocument, "Invalid Policy: Invalid JSON.", 400);

        const auto itExpiration = policy.find("expiration");
        if (itExpiration == policy.end() || !itExpiration->is_string())
            return fail(S3ErrorCode::InvalidPolicyDocument, "Invalid Policy: Policy missing expiration.", 400);

        const auto expiration = parse_iso8601(itExpiration->get<std::string>());
        if (!expiration)
            return fail(S3ErrorCode::InvalidPolicyDocument, "Invalid Policy: Invalid 'expiration' value.", 400);

        if (*expiration < std::chrono::system_clock::now())
            return fail(S3ErrorCode::AccessDenied, "Invalid according to Policy: Policy expired.");

        const auto itConditions = policy.find("conditions");
        if (itConditions == policy.end() || !itConditions->is_array())
            return fail(S3ErrorCode::InvalidPolicyDocument, "Invalid Policy: Policy missing conditions.", 400);

        auto toLower = [](std::string str)
        {
            folly::toLowerAscii(str);
            return str;
        };

        // Value of a field a condition refers to. Bucket is not a form field
        auto fieldValue = [&fields, bucketName, key](const std::string& name) -> std::string
        {
            if (name == "bucket")
                return std::string(bucketName);
            if (name == "key")
                return std::string(key);
            const auto val = postField(fields, name);
            return val ? *val : std::string();
        };

        std::set<std::string> coveredFields;
        auto conditionFailed = [&fail](const nlohmann::json& condition)
        {
            return fail(S3ErrorCode::AccessDenied, fmt::format("Invalid according to Policy: Policy Condition failed: {}", condition.dump()));
        };
        auto invalidCondition = [&fail](const nlohmann::json& condition)
        {
            return fail(S3ErrorCode::InvalidPolicyDocument, fmt::format("Invalid Policy: Invalid condition: {}", condition.dump()), 400);
        };

        for (const auto& condition : *itConditions)
        {
            if (condition.is_object())
            {
                if (condition.empty())
                    return invalidCondition(condition);

                for (const auto& [name, val] : condition.items())
                {
                    const auto expected = jsonToStr(val);
                    if (!expected)
                        return invalidCondition(condition);
                    const auto lname = toLower(name);
                    coveredFields.insert(lname);
                    if (fieldValue(lname) != *expected)
                        return conditionFailed(condition);
                }
            }
            else if (condition.is_array() && condition.size() == 3 && condition[0].is_string())
            {
                const auto op = toLower(condition[0].get<std::string>());
                if (op == "content-length-range")
                {
                    const auto minLength = jsonToInt64(condition[1]);
                    const auto maxLength = jsonToInt64(condition[2]);
                    if (!minLength || !maxLength || *minLength < 0 || *minLength > *maxLength)
                        return invalidCondition(condition);
                    res.minLength = std::max(res.minLength, *minLength);
                    res.maxLength = std::min(res.maxLength, *maxLength);
                    continue;
                }

                if (!condition[1].is_string())
                    return invalidCondition(condition);
                const auto& fieldRef = condition[1].get_ref<const std::string&>();
                if (!fieldRef.starts_with('$'))
                    return invalidCondition(condition);
                const auto lname = toLower(fieldRef.substr(1));
                const auto expected = jsonToStr(condition[2]);
                if (!expected)
                    return invalidCondition(condition);

                coveredFields.insert(lname);
                const auto actual = fieldValue(lname);
                if (op == "eq")
                {
                    if (actual != *expected)
                        return conditionFailed(condition);
                }
                else if (op == "starts-with")
                {
                    if (!actual.starts_with(*expected))
                        return conditionFailed(condition);
                }
                else
                {
                    return invalidCondition(condition);
                }
            }
            else
            {
                return invalidCondition(condition);
            }
        }

        for (const auto& [name, val] : fields)
        {
            // Fields that need not be in the policy
            if (name == "policy" || name.starts_with("x-ignore-"))
                continue;
            if (sigV2 ? (name == "awsaccesskeyid" || name == "signature") : name == "x-amz-signature")
                continue;

            if (!coveredFields.contains(name))
                return fail(S3ErrorCode::AccessDenied, fmt::format("Invalid according to Policy: Extra input fields: {}", name));
        }

        return res;
    }
} // namespace

void S3Handler::postObjectFail(const uint16_t status, const std::string& statusMsg, const S3ErrorCode code, const std::string_view msg)
{
    responseBuilderWithCors(status, statusMsg)
        .body(s3errorXml(code, msg, "", ""))
        .sendWithEOM();
    postObjectData->state = PostObjectState::Error;
    setFinished();

    if (postObjectData->writeStarted)
    {
        // Let the body thread see the aborted extents state and free the extents
        std::scoped_lock lock{ bodyMutex };
        bodyQueue.emplace(BodyObj{ .offset = body_eom_offset, .body = {}, .unpause = false });
        startReadBodyThread(folly::EventBaseManager::get()->getEventBase());
    }
}

int S3Handler::onFieldStart(const std::string& name,
                            folly::Optional<std::string> filename,
                            std::unique_ptr<proxygen::HTTPMessage> msg,
                            uint64_t postBytesProcessed)
{
    assertInCallback();
    XLOGF(DBG0, "onFieldStart name {} filename {} postBytesProcessed {}", name, filename ? *filename : "nullopt", postBytesProcessed);

    // Fields after the file field are ignored
    if (postObjectData->state == PostObjectState::Done)
        return 0;

    if (postObjectData->state != PostObjectState::Init)
    {
        XLOGF(WARN, "Multipart form data field '{}' received in invalid state {}", name, static_cast<int>(postObjectData->state));
        postObjectData->state = PostObjectState::MultipartParsingError;
        return -1;
    }

    std::string lname = name;
    folly::toLowerAscii(lname);

    if (lname != "file")
    {
        if (postObjectData->fields.contains(lname))
        {
            XLOGF(WARN, "Multipart form data field '{}' received twice", name);
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidArgument, fmt::format("Bucket POST contains the field '{}' more than once", name));
            return -1;
        }

        postObjectData->fields.emplace(lname, std::string());
        postObjectData->currentField = std::move(lname);
        postObjectData->state = PostObjectState::ParseField;
        return 0;
    }

    if (!filename)
    {
        XLOGF(WARN, "Multipart form data field 'file' is missing filename");
        postObjectData->state = PostObjectState::MultipartParsingError;
        return 0;
    }

    if (postBytesProcessed > put_remaining)
    {
        XLOGF(WARN, "Multipart form data field 'file' has already received more data than expected. postBytesProcessed {} put_remaining {}", postBytesProcessed, put_remaining.load(std::memory_order_relaxed));
        postObjectData->state = PostObjectState::MultipartParsingError;
        return 0;
    }

    // postObject has not been started yet
    assertRequestOwner();

    const auto itKey = postObjectData->fields.find("key");
    if (itKey == postObjectData->fields.end() || itKey->second.empty())
    {
        XLOGF(WARN, "Multipart form data field 'key' missing before field 'file'");
        ResponseBuilder(downstream())
            .status(400, "Bad request")
            .body(s3errorXml(S3ErrorCode::InvalidArgument, "Bucket POST must contain a field named 'key'.  If it is specified, please check the order of the fields.", fullKeyPath(), ""))
            .sendWithEOM();
        postObjectData->state = PostObjectState::Error;
        setFinished();
        return -1;
    }

    keyInfo.key = itKey->second;
    constexpr std::string_view filenameVar = "${filename}";
    for (size_t pos = keyInfo.key.find(filenameVar); pos != std::string::npos; pos = keyInfo.key.find(filenameVar, pos + filename->size()))
        keyInfo.key.replace(pos, filenameVar.size(), *filename);

    // Content type from the Content-Type form field, otherwise from the file part
    std::string contentTypeStr;
    if (const auto itContentType = postObjectData->fields.find("content-type"); itContentType != postObjectData->fields.end())
        contentTypeStr = itContentType->second;
    else if (msg)
        contentTypeStr = msg->getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_CONTENT_TYPE);

    auto metadata = std::make_unique<ObjMetadata>();
    if (!contentTypeStr.empty())
        metadata->contentType = contentTypeFromStr(contentTypeStr);

    if (!metadata->userMetadata.parseMetadataFields(postObjectData->fields))
    {
        postObjectFail(400, "Bad request", S3ErrorCode::InvalidArgument, "Your metadata headers exceed the maximum allowed metadata size.");
        return -1;
    }

    if (metadata->contentType.hasContentType() || metadata->userMetadata.hasUserMetadata())
        objMetadata = std::move(metadata);

    // Additional checksum of the file in a x-amz-checksum-<algorithm> field. Fields are sorted, so
    // iterate over the fields with that prefix
    constexpr std::string_view checksumPrefix = "x-amz-checksum-";
    std::string checksumAlg;
    std::string_view checksumVal;
    for (auto it = postObjectData->fields.lower_bound(std::string(checksumPrefix));
         it != postObjectData->fields.end() && it->first.starts_with(checksumPrefix); ++it)
    {
        if (it->first == "x-amz-checksum-algorithm")
            continue;

        if (!checksumAlg.empty())
        {
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidRequest, "Expecting a single x-amz-checksum- field");
            return -1;
        }
        checksumAlg = it->first.substr(checksumPrefix.size());
        checksumVal = it->second;
    }

    // Optional. If specified, the matching checksum field is required
    if (const auto itAlg = postObjectData->fields.find("x-amz-checksum-algorithm"); itAlg != postObjectData->fields.end())
    {
        auto alg = itAlg->second;
        folly::toLowerAscii(alg);
        if (alg != checksumAlg)
        {
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidRequest, fmt::format("x-amz-checksum-algorithm specified, but no corresponding x-amz-checksum-{} field", alg));
            return -1;
        }
    }

    if (!checksumAlg.empty())
    {
        auto checksumHash = createSdkChecksum(checksumAlg, true);
        if (!checksumHash)
        {
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidRequest, fmt::format("Unsupported checksum field x-amz-checksum-{}", checksumAlg));
            return -1;
        }

        try
        {
            checksumHash->setExpectedHash(folly::base64Decode(checksumVal));
        }
        catch (const folly::base64_decode_error&)
        {
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidRequest, fmt::format("Value for x-amz-checksum-{} is not valid base64", checksumAlg));
            return -1;
        }

        if (!checksumHash->checkSize())
        {
            postObjectFail(400, "Bad request", S3ErrorCode::InvalidRequest, fmt::format("Value for x-amz-checksum-{} has an invalid size", checksumAlg));
            return -1;
        }

        sdkChecksumHash = std::move(checksumHash);
    }

    postObjectData->state = PostObjectState::File;
    put_remaining -= postBytesProcessed;
    postObjectData->expectedLength = put_remaining;
    postObject();
    return 0;
}

int S3Handler::onFieldData(std::unique_ptr<folly::IOBuf> data,
                           uint64_t postBytesProcessed)
{
    assertInCallback();
    XLOGF(DBG0, "onFieldData postBytesProcessed {} state {}", postBytesProcessed, static_cast<int>(postObjectData->state));
    switch (postObjectData->state)
    {
        case PostObjectState::ParseField:
        {
            // Same limit as S3 for the form fields before the file
            constexpr size_t maxFieldsSize = 20 * 1024;
            const auto len = data->computeChainDataLength();
            postObjectData->fieldsSize += len;
            if (postObjectData->fieldsSize > maxFieldsSize)
            {
                XLOGF(WARN, "PostObject form fields before the file field are too large ({} bytes)", postObjectData->fieldsSize);
                postObjectFail(400, "Bad request", S3ErrorCode::MaxPostPreDataLengthExceeded, "");
                return -1;
            }
            postObjectData->fields[postObjectData->currentField] += data->moveToFbString().toStdString();
            break;
        }
        case PostObjectState::File:
        {
            auto evb = folly::EventBaseManager::get()->getEventBase();
            const auto body_bytes = data->computeChainDataLength();
            if (static_cast<int64_t>(done_bytes + body_bytes) > postObjectData->maxLength)
            {
                XLOGF(INFO, "PostObject file is larger than the policy allows ({} bytes)", postObjectData->maxLength);
                postObjectFail(400, "Bad request", S3ErrorCode::EntityTooLarge, "");
                return -1;
            }
            std::scoped_lock lock{ bodyMutex };
            const bool pause = bodyQueue.size() > 7;
            if (pause)
                downstream()->pauseIngress();
            bodyQueue.emplace(BodyObj{ .offset = done_bytes, .body = std::move(data), .unpause = pause });
            startReadBodyThread(evb);
            done_bytes += body_bytes;
            break;
        }
        default:
            break;
    }
    return 0;
}

void S3Handler::onFieldEnd(bool endedOnBoundary,
                           uint64_t postBytesProcessed)
{
    assertInCallback();
    XLOGF(DBG0, "onFieldEnd postBytesProcessed {} endedOnBoundary {} state {}", postBytesProcessed, endedOnBoundary, static_cast<int>(postObjectData->state));

    if (postObjectData->state == PostObjectState::File)
    {
        if (static_cast<int64_t>(done_bytes) < postObjectData->minLength)
        {
            XLOGF(INFO, "PostObject file is smaller than the policy allows ({} < {} bytes)", done_bytes, postObjectData->minLength);
            postObjectFail(400, "Bad request", S3ErrorCode::EntityTooSmall, "");
            return;
        }

        // Unused space at the end of extents is removed in onBodyCPU, as extents may not be
        // initialized yet and are used by the body thread
        XLOGF(DBG0, "PostObject done. Received {} of {} expected bytes", done_bytes, postObjectData->expectedLength);
        postObjectData->state = PostObjectState::Done;
    }
    else if (postObjectData->state == PostObjectState::ParseField)
        postObjectData->state = PostObjectState::Init;
}

void S3Handler::onError()
{
    assertInCallback();
    XLOGF(INFO, "Error parsing multipart form data for PostObject");
    postObjectData->state = PostObjectState::MultipartParsingError;
}

void S3Handler::postObject()
{
    assertRequestOwner();
    const auto bucketName = buckets::getBucketName(keyInfo.bucketId);
    const auto resource = fmt::format("arn:aws:s3:::{}/{}", bucketName, keyInfo.key);

    const auto policyRes = checkPostPolicy(postObjectData->fields, bucketName, keyInfo.key);
    if (policyRes && policyRes->error)
    {
        XLOGF(INFO, "PostObject policy check failed for bucket {} key {}: {}", bucketName, keyInfo.key, policyRes->errorMsg);
        sigCheckFailed();
        responseBuilderWithCors(policyRes->errorStatus, policyRes->errorStatus == 403 ? "Forbidden" : (policyRes->errorStatus == 501 ? "Not Implemented" : "Bad request"))
            .body(s3errorXml(*policyRes->error, policyRes->errorMsg, fullKeyPath(), ""))
            .sendWithEOM();
        postObjectData->state = PostObjectState::Error;
        setFinished();
        return;
    }

    if (policyRes)
    {
        if (s3ChangesAmqp.server != nullptr)
            requestAccessKey = policyRes->accessKey;
        postObjectData->minLength = policyRes->minLength;
        postObjectData->maxLength = policyRes->maxLength;
    }

    const bool authorized = policyRes ? isAuthorized(resource, Action::PostObject, policyRes->accessKey)
                                      : isAuthorized(resource, Action::PostObject, -1);
    if (!authorized)
    {
        XLOGF(WARN, "Unauthorized PostObject request for bucket {} key {} access key {}", bucketName, keyInfo.key, policyRes ? policyRes->accessKey : std::string());
        responseBuilderWithCors(403, "Forbidden")
            .body(s3errorXml(S3ErrorCode::AccessDenied, "", fullKeyPath(), ""))
            .sendWithEOM();
        postObjectData->state = PostObjectState::Error;
        setFinished();
        return;
    }

    sigCheckOk();

    postObjectData->writeStarted = true;

    auto evb = folly::EventBaseManager::get()->getEventBase();
    runInCpuThread(self,
                   [evb](const std::shared_ptr<S3Handler>& self) RELEASE(self->requestOwner)
                   {
                       if (!self->evpMdCtx.init(evpMd5))
                       {
                           XLOGF(ERR, "Failed to initialize md5 context");
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, "Could not initialize md5");
                           return;
                       }

                       if (self->keyInfo.withVersioning())
                           self->keyInfo.version = self->sfs().get_next_version();

                       if (self->keyInfo.key.size() > 1024)
                       {
                           XLOGF(WARN, "Key too long. Size {}", self->keyInfo.key.size());
                           self->sendError(evb, self, 400, "Bad Request", S3ErrorCode::KeyTooLongError, "Your key is too long");
                           return;
                       }

                       if (self->put_remaining > 5ULL * 1024 * 1024 * 1024)
                       {
                           XLOGF(WARN, "Object too large. Size {}", self->put_remaining.load(std::memory_order_relaxed));
                           self->sendResponse(evb, self, 400, "Bad request", "Object too large");
                           return;
                       }

                       const auto fpath = make_key(self->keyInfo);

                       auto res = self->sfs().write_prepare(fpath, self->put_remaining);
                       if (res.err != 0)
                       {
                           XLOGF(WARN, "Write object prepare failed for key {} err {}", self->keyInfo.key, res.err);
                           self->sendError(evb, self, 500, "Internal error", S3ErrorCode::InternalError, fmt::format("Error preparing writing. Errno {}", res.err));
                           return;
                       }

                       bool freeExtents = false;
                       {
                           std::lock_guard lock(self->extents_mutex);
                           if (self->extentsState != ExtentsState::Aborted)
                           {
                               if (!res.extents.empty())
                                   self->extents = std::move(res.extents);

                               self->extentsState = ExtentsState::Initialized;
                               self->releaseRequestOwner();
                               self->extents_cond.notify_all();
                           }
                           else
                           {
                               freeExtents = true;
                               self->releaseRequestOwner();
                           }
                       }

                       // Request finished while preparing (e.g. onError). onBodyCPU already gave up, so free here
                       if (freeExtents && !res.extents.empty())
                           self->sfs().free_extents(res.extents);
                   });
}

void S3Handler::setCorsAllowOrigin(proxygen::HTTPMessage& headers, const std::string_view bucketName)
{
    const auto bucketInfoOpt = buckets::getBucketInfo(bucketName);
    if (!bucketInfoOpt)
        return;

    setCorsAllowOrigin(headers, *bucketInfoOpt);
}

void S3Handler::setCorsAllowOrigin(proxygen::HTTPMessage& headers, const buckets::BucketInfo& bucketInfo)
{
    const auto origin = headers.getHeaders().getSingleOrEmpty(HTTPHeaderCode::HTTP_HEADER_ORIGIN);
    if (origin.empty())
        return;

    const auto ruleMatch = [](const std::vector<std::string>& allowed, const std::string_view val) -> std::optional<std::string_view>
    {
        if (val.empty())
            return std::nullopt;

        auto it = std::find(allowed.begin(), allowed.end(), "*");
        if (it != allowed.end())
            return *it;

        it = std::find_if(allowed.begin(), allowed.end(), [val](const std::string& pattern)
                          { return buckets::corsWildcardMatch(pattern, val); });
        if (it != allowed.end())
            return *it;

        return std::nullopt;
    };

    for (const auto& corsRule : bucketInfo.corsRules)
    {
        auto allowedOrigin = ruleMatch(corsRule.allowedOrigins, origin);
        if (!allowedOrigin)
            continue;

        if (!ruleMatch(corsRule.allowedMethods, headers.getMethodString()))
            continue;

        corsAllowOrigin = *allowedOrigin == "*" ? std::string("*") : origin;
        corsExposeHeaders = folly::join(", ", corsRule.exposeHeaders);
        return;
    }
}

proxygen::ResponseBuilder S3Handler::responseBuilderWithCors(uint16_t code, const std::string& message)
{
    auto builder = ResponseBuilder(downstream());
    builder.status(code, message);
    addCorsHeaders(builder);
    return builder;
}

void S3Handler::addCorsHeaders(proxygen::ResponseBuilder& resp)
{
    if (corsAllowOrigin.empty())
        return;

    resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_ALLOW_ORIGIN, corsAllowOrigin);
    if (!corsExposeHeaders.empty())
        resp.header(HTTPHeaderCode::HTTP_HEADER_ACCESS_CONTROL_EXPOSE_HEADERS, corsExposeHeaders);
    if (corsAllowOrigin != "*")
        resp.header(HTTPHeaderCode::HTTP_HEADER_VARY, "Origin");
}