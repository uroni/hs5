/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include "UserMetadata.h"
#include "utils.h"
#include <folly/logging/LogLevel.h>
#include <folly/logging/xlog.h>
#include <strings.h>

bool UserMetadata::deserialize(CRData& rdata)
{
    int64_t cvals = 0;
    if (!rdata.getVarInt(&cvals))
        return false;

    for (int64_t i = 0; i < cvals; ++i)
    {
        std::string key, value;
        if (!rdata.getStr2(&key) || !rdata.getStr2(&value))
            return false;
        metadata.push_back(std::make_pair(key, value));
    }
    return true;
}

void UserMetadata::serialize(CWData& wdata) const
{
    wdata.addVarInt(metadata.size());

    for (const auto& [k, v] : metadata)
    {
        wdata.addString2(k);
        wdata.addString2(v);
    }
}

bool UserMetadata::parseMetadataValues(proxygen::HTTPMessage& headers)
{
    size_t usedSize = 0;
    std::unordered_map<std::string, size_t> metaKeys;
    headers.getHeaders().forEach([&](const std::string& header, const std::string& value)
                                 {
        constexpr std::string_view metaPrefix = "x-amz-meta-";
        if(header.size() >= metaPrefix.size() && strncasecmp(header.data(), metaPrefix.data(), metaPrefix.size()) == 0)
        {
            const auto headerLower = asciiToLower(header);
            const auto metaKey = headerLower.substr(11);
            usedSize+= metaKey.size();
            std::string metaVal = rfc2047Decode(value);
            usedSize+= metaVal.size();
            auto itOffs = metaKeys.find(metaKey);
            if(itOffs != metaKeys.end())
            {
                metadata[itOffs->second].second+=", "+ metaVal;
            }
            else
            {
                metaKeys[metaKey] = metadata.size();
                metadata.push_back(std::make_pair(metaKey, metaVal));
            }
        } });
    if (usedSize > 2 * 1024)
    {
        XLOGF(INFO, "Total size of user metadata for object is {}, exceeding limit. Returning error", usedSize);
        return false;
    }
    return true;
}

bool UserMetadata::parseMetadataFields(const std::map<std::string, std::string>& fields)
{
    constexpr std::string_view metaPrefix = "x-amz-meta-";
    size_t usedSize = 0;
    for (const auto& [name, value] : fields)
    {
        if (!name.starts_with(metaPrefix) || name.size() == metaPrefix.size())
            continue;

        // Form field values are not RFC 2047 encoded like header values
        auto metaKey = name.substr(metaPrefix.size());
        usedSize += metaKey.size() + value.size();
        metadata.emplace_back(std::move(metaKey), value);
    }
    if (usedSize > 2 * 1024)
    {
        XLOGF(INFO, "Total size of user metadata form fields for object is {}, exceeding limit. Returning error", usedSize);
        return false;
    }
    return true;
}

void UserMetadata::addRespHeaders(proxygen::ResponseBuilder& resp)
{
    for (const auto& [k, v] : metadata)
    {
        resp.header("x-amz-meta-" + k, rfc2047EncodeB(v));
    }
}