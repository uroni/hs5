#pragma once

#include "ContentType.h"
#include "UserMetadata.h"
#include "data.h"
#include <chrono>
#include <memory>
#include <optional>
#include <gflags/gflags.h>
#include <string>

DECLARE_int64(inline_data_max);

const uint32_t lockinfo_flag_lock_mode_compliance = 1 << 0;
const uint32_t lockinfo_flag_retain_until = 1 << 1;
const uint32_t lockinfo_flag_event_hold = 1 << 2;
// Expiry of a Redis key (see RedisServer). Not an object lock
const uint32_t lockinfo_flag_redis_expiry = 1 << 3;

// Response header overrides of GetObject/HeadObject (response-content-type etc. query parameters)
struct ResponseOverrides
{
    std::optional<std::string> contentType;
    std::optional<std::string> contentLanguage;
    std::optional<std::string> expires;
    std::optional<std::string> cacheControl;
    std::optional<std::string> contentDisposition;
    std::optional<std::string> contentEncoding;
};

class ObjMetadata
{
public:
    ContentType contentType;
    UserMetadata userMetadata;
    std::optional<std::string> disposition;
    std::optional<std::string> cacheControl;
    std::optional<std::string> encoding;
    std::optional<std::string> language;
    std::optional<std::string> expires;

    struct LockInfo
    {
        unsigned int flags = 0;
        std::chrono::system_clock::time_point retainUntil = std::chrono::system_clock::time_point{};
        unsigned int eventDurationDays = 0;
        unsigned short eventDurationYears = 0;
        // Redis key expiry time (ms since epoch) and version of its entry in the expiry index
        int64_t redisExpiryMs = 0;
        int64_t redisExpiryIndexVersion = 0;

        bool complianceMode() const
        {
            return flags & lockinfo_flag_lock_mode_compliance;
        }

        bool retainUntilSet() const
        {
            return flags & lockinfo_flag_retain_until;
        }

        bool eventHold() const
        {
            return flags & lockinfo_flag_event_hold;
        }

        bool redisExpiry() const
        {
            return flags & lockinfo_flag_redis_expiry;
        }

        // Has object lock information (retention or event hold), not only the Redis expiry
        bool hasObjectLock() const
        {
            return retainUntilSet() || eventHold();
        }

        // How long the object stays protected after the event hold is released
        std::chrono::seconds eventHoldDuration() const
        {
            return std::chrono::days(eventDurationDays) + std::chrono::years(eventDurationYears);
        }

        // Object is protected from deletion at time 'now'
        bool isActive(const std::chrono::system_clock::time_point now) const
        {
            return eventHold() || (retainUntilSet() && retainUntil > now);
        }
    };

    std::optional<LockInfo> lockInfo;
    bool legalHold = false;
    // Protocol specific data of the object: serialized small Redis hash/set/sorted set (stored inline instead of as
    // object data, see RedisServer) or AMQP message meta (see AmqpServer)
    std::optional<std::string> protocolData;
    // Object data, if stored inline instead of in the data file (small objects, see inline_data_max). The object then
    // has no extents. Serialized last (see AmqpServer::prepareLinkedPublish)
    std::optional<std::string> inlineData;

    static std::unique_ptr<ObjMetadata> fromHeaders(proxygen::HTTPMessage& headers, bool& invalid);

    int64_t flags() const;
    void serialize(CWData& wdata) const;
    bool deserialize(CRData& rdata, const int64_t flags);

    void addRespHeaders(proxygen::ResponseBuilder& resp, const ResponseOverrides* overrides = nullptr);

    static void addRespHeaders(ObjMetadata* objMetadata, proxygen::ResponseBuilder& resp, const ResponseOverrides* overrides = nullptr);
};