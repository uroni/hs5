/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include "Buckets.h"
#include "DbDao.h"
#include "apigen/Object.hpp"
#include "utils.h"
#include <Database.h>
#include <algorithm>
#include <folly/logging/xlog.h>
#include <gflags/gflags.h>
#include <map>
#include <memory>
#include <mutex>
#include <shared_mutex>

namespace buckets
{

    namespace
    {
        std::map<std::string, BucketInfo> buckets;
        std::map<int64_t, std::map<std::string, BucketInfo>::iterator> bucketNames;
        int64_t currMaxId = 1;
        std::shared_mutex mutex;

        int64_t nextId()
        {
            auto ret = currMaxId;
            currMaxId += 4;
            return ret;
        }
    } // namespace

    void refreshBucketCache()
    {
        DbDao dao;

        std::scoped_lock lock{ mutex };

        bucketNames.clear();
        buckets.clear();
        const auto dbBuckets = dao.getBuckets();

        if (!dbBuckets.empty())
        {
            currMaxId = dao.getMaxBucketId();
            nextId();
        }

        XLOGF(INFO, "Init max bucket id {}", currMaxId);

        for (const auto& bucket : dbBuckets)
        {
            BucketInfo info{
                .id = bucket.id,
                .created = std::chrono::seconds(bucket.created),
                .publicPerms = bucket.publicPerms,
                .versioning = static_cast<VersioningState>(bucket.versioning),
                .objectLockEnabled = bucket.objectLockEnabled != 0,
                .redis = bucket.redis != 0
            };

            const auto corsRules = dao.getCorsRules(bucket.id);
            for (const auto& corsRule : corsRules)
            {
                buckets::BucketCorsRule rule;
                rule.maxAgeSeconds = corsRule.max_age_seconds >= 0 ? std::to_string(corsRule.max_age_seconds) : "";
                rule.id = corsRule.cors_id;

                auto allowedOrigins = dao.getCorsRuleAllowedOrigins(corsRule.id);
                for (const auto& allowedOrigin : allowedOrigins)
                {
                    rule.allowedOrigins.emplace_back(allowedOrigin.allowed_origin);
                }

                auto allowedMethods = dao.getCorsRuleAllowedMethods(corsRule.id);
                for (const auto& allowedMethod : allowedMethods)
                {
                    rule.allowedMethods.emplace_back(allowedMethod.allowed_method);
                }

                auto allowedHeaders = dao.getCorsRuleAllowedHeaders(corsRule.id);
                for (const auto& allowedHeader : allowedHeaders)
                {
                    rule.allowedHeaders.emplace_back(allowedHeader.allowed_header);
                }

                auto exposeHeaders = dao.getCorsRuleExposeHeaders(corsRule.id);
                for (const auto& exposeHeader : exposeHeaders)
                {
                    rule.exposeHeaders.emplace_back(exposeHeader.expose_header);
                }

                info.corsRules.emplace_back(std::move(rule));
            }

            auto ins = buckets.insert(std::make_pair(bucket.name, info));
            bucketNames.insert(std::make_pair(bucket.id, ins.first));
        }
    }

    int64_t addBucket(const std::string_view bucketName, const bool failIfAlreadyExists, const bool objectLockEnabled)
    {
        DbDao dao;

        std::scoped_lock lock{ mutex };

        auto it = buckets.find(std::string(bucketName));
        if (it != buckets.end())
        {
            if (failIfAlreadyExists)
                return -1;

            return it->second.id;
        }

        const auto id = nextId();

        BucketInfo info{
            .id = id,
            .created = std::chrono::duration_cast<std::chrono::seconds>(std::chrono::system_clock::now().time_since_epoch()),
            .publicPerms = 0,
            // Object lock requires versioning
            .versioning = objectLockEnabled ? VersioningState::Enabled : VersioningState::Disabled,
            .objectLockEnabled = objectLockEnabled
        };

        dao.addBucket(id, std::string(bucketName), info.created.count(),
                      static_cast<int>(info.versioning), info.objectLockEnabled ? 1 : 0);

        auto ins = buckets.insert(std::make_pair(std::string(bucketName), info));
        bucketNames.insert(std::make_pair(id, ins.first));

        return id;
    }

    bool isValidBucketName(const std::string_view bucketName)
    {
        return !bucketNameError(bucketName);
    }

    std::optional<std::string> bucketNameError(const std::string_view bucketName)
    {
        if (bucketName.size() < 3 || bucketName.size() > 63)
            return fmt::format("it has to be between 3 and 63 characters long (it has {})", bucketName.size());

        for (const std::string_view prefix : { "xn--", "sthree-", "amzn-s3-demo-" })
        {
            if (bucketName.starts_with(prefix))
                return fmt::format("it must not start with '{}'", prefix);
        }
        for (const std::string_view suffix : { "-s3alias", "--ol-s3", ".mrap", "--x-s3", "--table-s3" })
        {
            if (bucketName.ends_with(suffix))
                return fmt::format("it must not end with '{}'", suffix);
        }

        // TODO: Check for IP address like names (e.g. 192.168.5.4)

        size_t lastPeriod = std::string_view::npos;
        for (size_t i = 0; i < bucketName.size(); ++i)
        {
            const auto c = bucketName[i];
            if (i == 0 || i == bucketName.size() - 1)
            {
                if ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9'))
                    continue;
                return "it has to begin and end with a lower case letter or a number";
            }
            else if ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '-' || c == '.')
            {
                if (c == '.')
                {
                    if (lastPeriod != std::string_view::npos && i - 1 == lastPeriod)
                        return "it must not contain two adjacent periods";
                    lastPeriod = i;
                }
                continue;
            }
            return "it may only contain lower case letters, numbers, hyphens and periods";
        }
        return std::nullopt;
    }

    std::optional<int64_t> getBucket(const std::string_view bucketName)
    {
        auto ret = getBucketInfo(bucketName);
        if (!ret)
            return {};
        return ret->id;
    }

    std::optional<BucketInfo> getBucketInfo(const std::string_view bucketName)
    {
        std::scoped_lock lock{ mutex };

        auto it = buckets.find(std::string(bucketName));
        if (it == buckets.end())
        {
            return {};
        }
        return it->second;
    }

    bool deleteBucket(int64_t bucketId)
    {
        DbDao dao;

        std::scoped_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return false;

        dao.deleteBucket(bucketId);

        buckets.erase(it->second->first);
        bucketNames.erase(it);

        return true;
    }

    int64_t getPartialUploadsBucket(int64_t bucketId)
    {
        // Create documentation
        return bucketId + 1;
    }

    bool isPartialUploadsBucket(int64_t bucketId)
    {
        return bucketId % 4 == 2;
    }

    int64_t getPartsBucket(int64_t bucketId)
    {
        return bucketId + 2;
    }

    bool isPartsBucket(int64_t bucketId)
    {
        return bucketId % 4 == 3;
    }

    int64_t getCountersBucket(int64_t bucketId)
    {
        return bucketId + 3;
    }

    bool isCountersBucket(int64_t bucketId)
    {
        return bucketId > 0 && bucketId % 4 == 0;
    }

    std::string getBucketName(int64_t bucketId)
    {
        std::scoped_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return {};

        return it->second->first;
    }

    Api::ListResp getBucketNames()
    {
        Api::ListResp resp;
        std::scoped_lock lock{ mutex };

        resp.objects.reserve(buckets.size());

        for (const auto& bucket : buckets)
        {
            Api::Object obj;
            obj.name = bucket.first;
            obj.created = std::chrono::nanoseconds(bucket.second.created).count();
            obj.type = 0;
            resp.objects.emplace_back(std::move(obj));
        }

        resp.isTruncated = false;

        return resp;
    }

    std::optional<VersioningState> versioningStateFromStr(const std::string_view str)
    {
        if (str == "Enabled")
            return VersioningState::Enabled;
        else if (str == "Suspended")
            return VersioningState::Suspended;
        else if (str.empty())
            return VersioningState::Disabled;
        return {};
    }

    std::string versioningStateToStr(VersioningState state)
    {
        switch (state)
        {
            case VersioningState::Disabled:
                return "Disabled";
            case VersioningState::Enabled:
                return "Enabled";
            case VersioningState::Suspended:
                return "Suspended";
        }
        return {};
    }

    bool isObjectLockEnabled(int64_t bucketId)
    {
        std::scoped_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return false;

        return it->second->second.objectLockEnabled;
    }

    bool setRedis(int64_t bucketId)
    {
        DbDao dao;

        std::scoped_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return false;

        auto& bucketInfo = it->second->second;
        if (bucketInfo.redis)
            return true;

        dao.setBucketRedis(1, bucketId);
        bucketInfo.redis = true;
        return true;
    }

    bool isRedisBucket(int64_t bucketId)
    {
        std::shared_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return false;

        return it->second->second.redis;
    }

    bool hasRedisBucket()
    {
        std::shared_lock lock{ mutex };

        return std::any_of(buckets.begin(), buckets.end(), [](const auto& bucket)
                           { return bucket.second.redis; });
    }

    EnableObjectLockResult enableObjectLock(int64_t bucketId)
    {
        DbDao dao;

        std::scoped_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return EnableObjectLockResult::NotFound;

        auto& bucketInfo = it->second->second;
        if (bucketInfo.objectLockEnabled)
            return EnableObjectLockResult::Ok;

        if (bucketInfo.versioning != VersioningState::Enabled)
            return EnableObjectLockResult::VersioningNotEnabled;

        dao.setBucketObjectLockEnabled(1, bucketId);

        if (dao.getDb().getLastChanges() != 1)
            return EnableObjectLockResult::Error;

        bucketInfo.objectLockEnabled = true;

        return EnableObjectLockResult::Ok;
    }

    SetVersioningResult setVersioning(const std::string_view bucketName, VersioningState versioningState)
    {
        DbDao dao;

        std::scoped_lock lock{ mutex };

        auto it = buckets.find(std::string(bucketName));
        if (it == buckets.end())
            return SetVersioningResult::NotFound;

        // Versioning cannot be suspended once object lock is enabled
        if (it->second.objectLockEnabled && versioningState != VersioningState::Enabled)
            return SetVersioningResult::ObjectLockEnabled;

        dao.setBucketVersioning(static_cast<int>(versioningState), it->second.id);

        if (dao.getDb().getLastChanges() != 1)
            return SetVersioningResult::Error;

        it->second.versioning = versioningState;

        return SetVersioningResult::Ok;
    }

    bool validateAndNormalizeCorsRule(BucketCorsRule& rule)
    {
        try
        {
            if (!rule.maxAgeSeconds.empty())
            {
                const auto maxAge = std::stoi(rule.maxAgeSeconds);
                if (maxAge < 0)
                    return false;

                rule.maxAgeSeconds = std::to_string(maxAge);
            }

            // Like S3, AllowedOrigin and AllowedHeader may contain at most one '*' wildcard
            const auto maxOneWildcard = [](const std::string& val)
            { return std::count(val.begin(), val.end(), '*') <= 1; };

            if (!std::all_of(rule.allowedOrigins.begin(), rule.allowedOrigins.end(), maxOneWildcard) ||
                !std::all_of(rule.allowedHeaders.begin(), rule.allowedHeaders.end(), maxOneWildcard))
                return false;

            for (auto& allowedHeader : rule.allowedHeaders)
                allowedHeader = asciiToLower(allowedHeader);

            for (const auto& allowedMethod : rule.allowedMethods)
            {
                if (allowedMethod != "GET" && allowedMethod != "PUT" && allowedMethod != "POST" &&
                    allowedMethod != "DELETE" && allowedMethod != "HEAD")
                    return false;
            }
        }
        catch (const std::exception& ex)
        {
            return false;
        }
        return true;
    }

    bool corsWildcardMatch(const std::string_view pattern, const std::string_view val)
    {
        const auto wildcardPos = pattern.find('*');
        if (wildcardPos == std::string_view::npos)
            return pattern == val;

        const auto prefix = pattern.substr(0, wildcardPos);
        const auto suffix = pattern.substr(wildcardPos + 1);
        return val.size() >= prefix.size() + suffix.size() && val.starts_with(prefix) && val.ends_with(suffix);
    }

    bool replaceCorsRules(int64_t bucketId, const std::vector<BucketCorsRule>& rules)
    {
        DbDao dao;

        {
            sqlgen::ScopedAutoCommitWriteTransaction trans{ &dao.getDb() };

            dao.deleteCorsRules(bucketId);

            for (const auto& rule : rules)
            {
                const auto maxAge = !rule.maxAgeSeconds.empty() ? std::stoi(rule.maxAgeSeconds) : -1;
                const auto ruleId = dao.addCorsRule(bucketId, maxAge, rule.id);
                if (!ruleId)
                    return false;

                for (const auto& origin : rule.allowedOrigins)
                    dao.addCorsAllowedOrigin(*ruleId, origin);

                for (const auto& method : rule.allowedMethods)
                    dao.addCorsAllowedMethod(*ruleId, method);

                for (const auto& header : rule.allowedHeaders)
                    dao.addCorsAllowedHeader(*ruleId, header);

                for (const auto& exposeHeader : rule.exposeHeaders)
                    dao.addCorsExposeHeader(*ruleId, exposeHeader);
            }
        }

        std::scoped_lock lock{ mutex };

        auto it = bucketNames.find(bucketId);
        if (it == bucketNames.end())
            return false;

        auto& bucketInfo = it->second->second;

        bucketInfo.corsRules = rules;

        return true;
    }

} // namespace buckets