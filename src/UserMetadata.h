#pragma once
#include "data.h"
#include <map>
#include <proxygen/httpserver/ResponseBuilder.h>
#include <proxygen/lib/http/HTTPMessage.h>
#include <string>

struct UserMetadata
{
    std::vector<std::pair<std::string, std::string>> metadata;

    bool hasUserMetadata() const
    {
        return !metadata.empty();
    }

    bool deserialize(CRData& rdata);

    void serialize(CWData& wdata) const;

    bool parseMetadataValues(proxygen::HTTPMessage& headers);

    // From x-amz-meta-* form fields of a POST upload (lower case field names)
    bool parseMetadataFields(const std::map<std::string, std::string>& fields);

    void addRespHeaders(proxygen::ResponseBuilder& resp);
};
