#pragma once

#include "apigen/ListResp.hpp"
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace buckets
{

    void refreshBucketCache();

    int64_t addBucket(const std::string_view bucketName, const bool failIfAlreadyExists, const bool objectLockEnabled = false);

    bool isValidBucketName(const std::string_view bucketName);
    // Why bucketName is not a valid bucket name (nullopt if it is valid)
    std::optional<std::string> bucketNameError(const std::string_view bucketName);

    std::optional<int64_t> getBucket(const std::string_view bucketName);

    enum class VersioningState
    {
        Disabled = 0,
        Enabled = 1,
        Suspended = 2
    };

    std::optional<VersioningState> versioningStateFromStr(const std::string_view str);

    std::string versioningStateToStr(VersioningState state);

    struct BucketCorsRule
    {
        std::vector<std::string> allowedOrigins;
        std::vector<std::string> allowedMethods;
        std::vector<std::string> allowedHeaders;
        std::vector<std::string> exposeHeaders;
        std::string maxAgeSeconds;
        std::string id;
    };

    struct BucketInfo
    {
        int64_t id;
        std::chrono::seconds created;
        int publicPerms = 0;
        VersioningState versioning = VersioningState::Disabled;
        std::vector<BucketCorsRule> corsRules;
        // Object lock is enabled for the bucket, so it may have locked objects (legal hold). Cannot be disabled.
        bool objectLockEnabled = false;
        // Bucket stores Redis keys. The storage engine counts the list elements of keys in the bucket
        bool redis = false;
    };

    std::optional<BucketInfo> getBucketInfo(const std::string_view bucketName);

    bool deleteBucket(int64_t bucketId);

    int64_t getPartialUploadsBucket(int64_t bucketId);

    bool isPartialUploadsBucket(int64_t bucketId);

    int64_t getPartsBucket(int64_t bucketId);

    bool isPartsBucket(int64_t bucketId);

    // Bucket storing counters of objects in the bucket (e.g. number of list elements of Redis lists)
    int64_t getCountersBucket(int64_t bucketId);

    bool isCountersBucket(int64_t bucketId);

    std::string getBucketName(int64_t bucketId);

    Api::ListResp getBucketNames();

    enum class SetVersioningResult
    {
        Ok,
        NotFound,
        ObjectLockEnabled,
        Error
    };

    SetVersioningResult setVersioning(const std::string_view bucketName, VersioningState versioningState);

    bool isObjectLockEnabled(int64_t bucketId);

    // Marks the bucket as Redis bucket (see BucketInfo::redis). Returns false if the bucket does not exist
    bool setRedis(int64_t bucketId);

    bool isRedisBucket(int64_t bucketId);

    // Whether any bucket is marked as Redis bucket
    bool hasRedisBucket();

    enum class EnableObjectLockResult
    {
        Ok,
        NotFound,
        VersioningNotEnabled,
        Error
    };

    // Enables object lock. Requires versioning to be enabled.
    EnableObjectLockResult enableObjectLock(int64_t bucketId);

    bool validateAndNormalizeCorsRule(BucketCorsRule& rule);

    // Match of a CORS rule AllowedOrigin/AllowedHeader with at most one '*' wildcard (e.g. "https://*.example.com")
    bool corsWildcardMatch(const std::string_view pattern, const std::string_view val);

    bool replaceCorsRules(int64_t bucketId, const std::vector<BucketCorsRule>& rules);

} // namespace buckets