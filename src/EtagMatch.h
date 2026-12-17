/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#pragma once

#include <folly/String.h>
#include <string_view>
#include <vector>

inline std::string_view unquoteEtag(std::string_view etag)
{
    if (etag.size() >= 2 && etag.front() == '"' && etag.back() == '"')
        return etag.substr(1, etag.size() - 2);
    return etag;
}

// Compare an ETag condition with an object ETag. Accepts the condition with or without quotes.
// weak: use the weak comparison function (RFC 9110 section 8.8.3.2), i.e. ignore a W/ prefix.
inline bool etagMatches(std::string_view etag, std::string_view cond, bool weak)
{
    auto trimmed = folly::trimWhitespace(folly::StringPiece(cond.data(), cond.size()));
    if (trimmed == "*")
        return true;
    if (weak && trimmed.startsWith("W/"))
        trimmed.advance(2);
    const auto condView = unquoteEtag(std::string_view(trimmed.data(), trimmed.size()));
    const auto etagView = unquoteEtag(etag);
    return !etagView.empty() && etagView == condView;
}

// Match against a comma separated list of ETags as sent in If-Match/If-None-Match
inline bool etagListMatches(std::string_view etag, std::string_view condList, bool weak)
{
    std::vector<std::string_view> conds;
    folly::split(',', condList, conds);
    for (const auto cond : conds)
    {
        if (etagMatches(etag, cond, weak))
            return true;
    }
    return false;
}
