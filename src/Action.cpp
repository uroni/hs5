/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include "Action.h"
#include <string_view>

Action actionFromStr(const std::string_view action)
{
    if (action == "s3:GetObject")
        return Action::GetObject;
    if (action == "s3:HeadObject")
        return Action::HeadObject;
    if (action == "s3:PutObject")
        return Action::PutObject;
    if (action == "s3:PutObjectPart")
        return Action::PutObjectPart;
    if (action == "s3:DeleteObject")
        return Action::DeleteObject;
    if (action == "s3:ListObjects")
        return Action::ListObjects;
    if (action == "s3:CompleteMultipartUpload")
        return Action::CompleteMultipartUpload;
    if (action == "s3:CreateBucket")
        return Action::CreateBucket;
    if (action == "s3:DeleteObjects")
        return Action::DeleteObjects;
    if (action == "s3:DeleteBucket")
        return Action::DeleteBucket;
    if (action == "hs5:AddUser")
        return Action::AddUser;
    if (action == "hs5:RemoveUser")
        return Action::RemoveUser;
    if (action == "hs5:ListUsers")
        return Action::ListUsers;
    if (action == "hs5:AddAccessKey")
        return Action::AddAccessKey;
    if (action == "hs5:ListAccessKeys")
        return Action::ListAccessKeys;
    if (action == "hs5:RemoveAccessKey")
        return Action::RemoveAccessKey;
    if (action == "hs5:AddPolicy")
        return Action::AddPolicy;
    if (action == "hs5:RemovePolicy")
        return Action::RemovePolicy;
    if (action == "hs5:ListPolicies")
        return Action::ListPolicies;
    if (action == "hs5:AddRole")
        return Action::AddRole;
    if (action == "hs5:RemoveRole")
        return Action::RemoveRole;
    if (action == "hs5:ListRoles")
        return Action::ListRoles;
    if (action == "hs5:AddUserRole")
        return Action::AddUserRole;
    if (action == "hs5:RemoveUserRole")
        return Action::RemoveUserRole;
    if (action == "hs5:ListUserRoles")
        return Action::ListUserRoles;
    if (action == "hs5:AddRolePolicy")
        return Action::AddRolePolicy;
    if (action == "hs5:RemoveRolePolicy")
        return Action::RemoveRolePolicy;
    if (action == "hs5:ListRolePolicies")
        return Action::ListRolePolicies;
    if (action == "hs5:AllActions" || action == "*")
        return Action::AllActions;
    if (action == "s3:ListBuckets")
        return Action::ListBuckets;
    if (action == "s3:ListMultipartUploads")
        return Action::ListMultipartUploads;
    if (action == "s3:ListMultipartUploadParts")
        return Action::ListMultipartUploadParts;
    if (action == "s3:AbortMultipartUpload")
        return Action::AbortMultipartUpload;
    if (action == "s3:CreateMultipartUpload")
        return Action::CreateMultipartUpload;
    if (action == "hs5:ChangePolicy")
        return Action::ChangePolicy;
    if (action == "hs5:CreateUser")
        return Action::CreateUser;
    if (action == "hs5:ChangePassword")
        return Action::ChangePassword;
    if (action == "hs5:ChangeOwnPassword")
        return Action::ChangeOwnPassword;
    if (action == "s3:GetBucketLocation")
        return Action::GetBucketLocation;
    if (action == "s3:CopyObject")
        return Action::CopyObject;
    if (action == "s3:UploadPartCopy")
        return Action::UploadPartCopy;
    if (action == "hs5:ListBucketPermissions")
        return Action::ListBucketPermissions;
    if (action == "hs5:AddBucketPermission")
        return Action::AddBucketPermission;
    if (action == "hs5:RemoveBucketPermission")
        return Action::RemoveBucketPermission;
    if (action == "s3:PostObject")
        return Action::PostObject;
    if (action == "hs5:SetBucketPublic")
        return Action::SetBucketPublic;
    if (action == "s3:PutBucketVersioning")
        return Action::PutBucketVersioning;
    if (action == "s3:GetBucketVersioning")
        return Action::GetBucketVersioning;
    if (action == "s3:ListObjectVersions")
        return Action::ListObjectVersions;
    if (action == "s3:GetObjectAttributes")
        return Action::GetObjectAttributes;
    if (action == "s3:PutObjectLegalHold")
        return Action::PutObjectLegalHold;
    if (action == "s3:PutBucketObjectLockConfiguration")
        return Action::PutBucketObjectLockConfiguration;
    if (action == "s3:PutObjectRetention")
        return Action::PutObjectRetention;
    if (action == "s3:BypassGovernanceRetention")
        return Action::BypassGovernanceRetention;
    if (action == "s3:GetBucketObjectLockConfiguration")
        return Action::GetBucketObjectLockConfiguration;
    if (action == "s3:PutBucketCORS" || action == "s3:PutBucketCors")
        return Action::PutBucketCors;
    if (action == "s3:GetBucketCORS" || action == "s3:GetBucketCors")
        return Action::GetBucketCors;
    return Action::Unknown;
}

std::string actionToStr(const Action action)
{
    switch (action)
    {
        case Action::GetObject:
            return "s3:GetObject";
        case Action::HeadObject:
            return "s3:HeadObject";
        case Action::PutObject:
            return "s3:PutObject";
        case Action::PutObjectPart:
            return "s3:PutObjectPart";
        case Action::DeleteObject:
            return "s3:DeleteObject";
        case Action::ListObjects:
            return "s3:ListObjects";
        case Action::CompleteMultipartUpload:
            return "s3:CompleteMultipartUpload";
        case Action::CreateBucket:
            return "s3:CreateBucket";
        case Action::DeleteObjects:
            return "s3:DeleteObjects";
        case Action::DeleteBucket:
            return "s3:DeleteBucket";
        case Action::AddUser:
            return "hs5:AddUser";
        case Action::RemoveUser:
            return "hs5:RemoveUser";
        case Action::ListUsers:
            return "hs5:ListUsers";
        case Action::AddAccessKey:
            return "hs5:AddAccessKey";
        case Action::ListAccessKeys:
            return "hs5:ListAccessKeys";
        case Action::RemoveAccessKey:
            return "hs5:RemoveAccessKey";
        case Action::AddPolicy:
            return "hs5:AddPolicy";
        case Action::RemovePolicy:
            return "hs5:RemovePolicy";
        case Action::ListPolicies:
            return "hs5:ListPolicies";
        case Action::AddRole:
            return "hs5:AddRole";
        case Action::RemoveRole:
            return "hs5:RemoveRole";
        case Action::ListRoles:
            return "hs5:ListRoles";
        case Action::AddUserRole:
            return "hs5:AddUserRole";
        case Action::RemoveUserRole:
            return "hs5:RemoveUserRole";
        case Action::ListUserRoles:
            return "hs5:ListUserRoles";
        case Action::AddRolePolicy:
            return "hs5:AddRolePolicy";
        case Action::RemoveRolePolicy:
            return "hs5:RemoveRolePolicy";
        case Action::ListRolePolicies:
            return "hs5:ListRolePolicies";
        case Action::AllActions:
            return "*";
        case Action::ListBuckets:
            return "s3:ListBuckets";
        case Action::SetBucketPublic:
            return "hs5:SetBucketPublic";
        case Action::PutBucketVersioning:
            return "s3:PutBucketVersioning";
        case Action::GetBucketVersioning:
            return "s3:GetBucketVersioning";
        case Action::ListObjectVersions:
            return "s3:ListObjectVersions";
        case Action::GetObjectAttributes:
            return "s3:GetObjectAttributes";
        case Action::PutObjectLegalHold:
            return "s3:PutObjectLegalHold";
        case Action::PutBucketObjectLockConfiguration:
            return "s3:PutBucketObjectLockConfiguration";
        case Action::PutObjectRetention:
            return "s3:PutObjectRetention";
        case Action::BypassGovernanceRetention:
            return "s3:BypassGovernanceRetention";
        case Action::GetBucketObjectLockConfiguration:
            return "s3:GetBucketObjectLockConfiguration";
        case Action::PutBucketCors:
            return "s3:PutBucketCORS";
        case Action::GetBucketCors:
            return "s3:GetBucketCORS";
        case Action::DeleteBucketCors:
            return "s3:DeleteBucketCORS";
        case Action::ListMultipartUploads:
            return "s3:ListMultipartUploads";
        case Action::ListMultipartUploadParts:
            return "s3:ListMultipartUploadParts";
        case Action::AbortMultipartUpload:
            return "s3:AbortMultipartUpload";
        case Action::CreateMultipartUpload:
            return "s3:CreateMultipartUpload";
        case Action::ChangePolicy:
            return "hs5:ChangePolicy";
        case Action::CreateUser:
            return "hs5:CreateUser";
        case Action::ChangePassword:
            return "hs5:ChangePassword";
        case Action::ChangeOwnPassword:
            return "hs5:ChangeOwnPassword";
        case Action::GetBucketLocation:
            return "s3:GetBucketLocation";
        case Action::CopyObject:
            return "s3:CopyObject";
        case Action::UploadPartCopy:
            return "s3:UploadPartCopy";
        case Action::ListBucketPermissions:
            return "hs5:ListBucketPermissions";
        case Action::AddBucketPermission:
            return "hs5:AddBucketPermission";
        case Action::RemoveBucketPermission:
            return "hs5:RemoveBucketPermission";
        case Action::PostObject:
            return "s3:PostObject";
        case Action::Unknown:
        case Action::LastDummyAction:
            break;
    }
    return "";
}