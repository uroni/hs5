/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include "WalFile.h"
#include "data.h"
#include <folly/Random.h>
#include <folly/hash/Checksum.h>
#include <folly/system/MemoryMapping.h>
#include <folly/system/ThreadName.h>

const char walFileInitString[] = "WALFILE_INIT";
const char dataTypeFragInfo = 0;
const char dataTypeDataFileData = 1;
const char dataTypeInit = 2;
const char dataTypeSync = 3;
const char dataTypeAlloc = 4;

// Flags of serialized match info
const char matchInfoFlagReadNewest = 1 << 0;
const char matchInfoFlagCheckProtected = 1 << 1;
const char matchInfoFlagBypassGovernance = 1 << 2;
const char matchInfoFlagWithProtectedCheckTime = 1 << 3;
const char matchInfoFlagWithIfVersion = 1 << 4;
const char matchInfoFlagWithIfContentType = 1 << 5;

const int64_t waitBlockSize = 64 * 1024;
const int64_t dirtyBlockSize = 64 * 1024;

DEFINE_bool(wal_write_delay, false, "Delay WAL writes for testing");

namespace
{

    void setChecksumAndSize(CWData& data)
    {
        const auto dsize = static_cast<unsigned int>(data.getDataSize());
        memcpy(data.getDataPtr() + sizeof(dsize), &dsize, sizeof(dsize));
        const auto crc = folly::crc32c(reinterpret_cast<uint8_t*>(data.getDataPtr() + sizeof(dsize)), dsize - sizeof(dsize));
        static_assert(sizeof(crc) == sizeof(unsigned int));
        memcpy(data.getDataPtr(), &crc, sizeof(crc));
    }

    void writeDataHeader(CWData& data, char type, int64_t seqNo)
    {
        data.addUInt(0);    // checksum
        data.addUInt(0);    // size
        data.addChar(type); // version & type
        data.addVarInt(seqNo);
    }

    bool serializeCommitInfo(const WalFile::CommitInfo& commitInfo, CWData& data)
    {
        data.addVarInt(commitInfo.data_file_max_size);
        data.addVarInt(commitInfo.curr_write_ext_start);
        data.addVarInt(commitInfo.curr_write_ext_end);
        data.addVarInt(commitInfo.data_file_free);
        data.addVarInt(commitInfo.curr_transid);
        data.addVarInt(commitInfo.local_curr_partid);
        data.addVarInt(commitInfo.local_curr_version);
        data.addVarInt(commitInfo.reserved_extents.size());
        for (const auto& ext : commitInfo.reserved_extents)
        {
            data.addVarInt(ext.offset);
            data.addVarInt(ext.len);
        }
        return true;
    }

    bool deserializeCommitInfo(CRData& data, WalFile::CommitInfo& commitInfo)
    {
        bool b = true;
        b &= data.getVarInt(&commitInfo.data_file_max_size);
        b &= data.getVarInt(&commitInfo.curr_write_ext_start);
        b &= data.getVarInt(&commitInfo.curr_write_ext_end);
        b &= data.getVarInt(&commitInfo.data_file_free);
        b &= data.getVarInt(&commitInfo.curr_transid);
        b &= data.getVarInt(&commitInfo.local_curr_partid);
        b &= data.getVarInt(&commitInfo.local_curr_version);
        int64_t reserved_extents_size = 0;
        b &= data.getVarInt(&reserved_extents_size);
        commitInfo.reserved_extents.resize(reserved_extents_size);
        for (auto& ext : commitInfo.reserved_extents)
        {
            b &= data.getVarInt(&ext.offset);
            b &= data.getVarInt(&ext.len);
        }
        return b;
    }

    bool serializeMatchInfo(const SingleFileStorage::MatchInfo& matchInfo, CWData& data)
    {
        if (matchInfo.readFn)
        {
            data.addChar(1);
            data.addString2(*matchInfo.readFn);
        }
        else
        {
            data.addChar(0);
        }
        char flags = 0;
        if (matchInfo.readNewest)
            flags |= matchInfoFlagReadNewest;
        if (matchInfo.checkProtected)
            flags |= matchInfoFlagCheckProtected;
        if (matchInfo.bypassGovernance)
            flags |= matchInfoFlagBypassGovernance;
        if (matchInfo.protectedCheckTime != 0)
            flags |= matchInfoFlagWithProtectedCheckTime;
        if (matchInfo.ifVersion)
            flags |= matchInfoFlagWithIfVersion;
        if (matchInfo.ifContentType)
            flags |= matchInfoFlagWithIfContentType;
        data.addChar(flags);
        if (matchInfo.protectedCheckTime != 0)
            data.addVarInt(matchInfo.protectedCheckTime);
        if (matchInfo.ifVersion)
            data.addVarInt(*matchInfo.ifVersion);
        if (matchInfo.ifContentType)
            data.addVarInt(*matchInfo.ifContentType);
        data.addVarInt(matchInfo.ifMatch.size());
        for (const auto& s : matchInfo.ifMatch)
            data.addString2(s);
        data.addVarInt(matchInfo.ifNoneMatch.size());
        for (const auto& s : matchInfo.ifNoneMatch)
            data.addString2(s);
        if (matchInfo.ifModifiedSince)
        {
            data.addChar(1);
            data.addVarInt(*matchInfo.ifModifiedSince);
        }
        else
        {
            data.addChar(0);
        }
        if (matchInfo.ifUnmodifiedSince)
        {
            data.addChar(1);
            data.addVarInt(*matchInfo.ifUnmodifiedSince);
        }
        else
        {
            data.addChar(0);
        }
        return true;
    }

    bool deserializeMatchInfo(CRData& data, SingleFileStorage::MatchInfo& matchInfo)
    {
        bool b = true;
        char hasReadFn;
        b &= data.getChar(&hasReadFn);
        if (hasReadFn)
        {
            std::string readFn;
            b &= data.getStr2(&readFn);
            matchInfo.readFn = readFn;
        }
        char flags;
        b &= data.getChar(&flags);
        matchInfo.readNewest = (flags & matchInfoFlagReadNewest) != 0;
        matchInfo.checkProtected = (flags & matchInfoFlagCheckProtected) != 0;
        matchInfo.bypassGovernance = (flags & matchInfoFlagBypassGovernance) != 0;
        if (flags & matchInfoFlagWithProtectedCheckTime)
            b &= data.getVarInt(&matchInfo.protectedCheckTime);
        if (flags & matchInfoFlagWithIfVersion)
        {
            int64_t ifVersion;
            b &= data.getVarInt(&ifVersion);
            matchInfo.ifVersion = ifVersion;
        }
        if (flags & matchInfoFlagWithIfContentType)
        {
            int64_t ifContentType;
            b &= data.getVarInt(&ifContentType);
            matchInfo.ifContentType = static_cast<int>(ifContentType);
        }
        int64_t ifMatchSize = 0;
        b &= data.getVarInt(&ifMatchSize);
        for (size_t i = 0; i < ifMatchSize; ++i)
        {
            std::string s;
            b &= data.getStr2(&s);
            matchInfo.ifMatch.push_back(s);
        }
        int64_t ifNoneMatchSize = 0;
        b &= data.getVarInt(&ifNoneMatchSize);
        for (size_t i = 0; i < ifNoneMatchSize; ++i)
        {
            std::string s;
            b &= data.getStr2(&s);
            matchInfo.ifNoneMatch.push_back(s);
        }
        char hasIfModifiedSince;
        b &= data.getChar(&hasIfModifiedSince);
        if (hasIfModifiedSince)
        {
            int64_t ifModifiedSince;
            b &= data.getVarInt(&ifModifiedSince);
            matchInfo.ifModifiedSince = ifModifiedSince;
        }
        char hasIfUnmodifiedSince;
        b &= data.getChar(&hasIfUnmodifiedSince);
        if (hasIfUnmodifiedSince)
        {
            int64_t ifUnmodifiedSince;
            b &= data.getVarInt(&ifUnmodifiedSince);
            matchInfo.ifUnmodifiedSince = ifUnmodifiedSince;
        }

        return b;
    }

    bool serializeFragInfo(const SingleFileStorage::SFragInfo& info, CWData& data)
    {
        data.addUChar(static_cast<unsigned char>(info.action));
        data.addString2(info.fn);
        data.addVarInt(info.offset);
        data.addVarInt(info.len);
        data.addVarInt(info.last_modified);
        data.addString2(info.md5sum);
        data.addVarInt(info.extra_exts.size());
        for (const auto& ext : info.extra_exts)
        {
            data.addVarInt(ext.offset);
            data.addVarInt(ext.len);
        }

        if (info.commit_info &&
            info.commit_info->match_info)
        {
            data.addChar(1);
            if (!serializeMatchInfo(*info.commit_info->match_info, data))
                return false;
        }
        else
        {
            data.addChar(0);
        }

        if (info.linked)
        {
            data.addChar(1);
            if (!serializeFragInfo(*info.linked, data))
                return false;
        }
        else
        {
            data.addChar(0);
        }

        return true;
    }

    bool deserializeFragInfo(CRData& data, SingleFileStorage::SFragInfo& info, std::unique_ptr<SingleFileStorage::SCommitInfo>* commitInfo, std::unique_ptr<SingleFileStorage::MatchInfo>* matchInfo)
    {
        unsigned char action;
        bool b = true;
        b &= data.getUChar(&action);
        info.action = static_cast<SingleFileStorage::FragAction>(action);
        b &= data.getStr2(&info.fn);
        b &= data.getVarInt(&info.offset);
        b &= data.getVarInt(&info.len);
        b &= data.getVarInt(&info.last_modified);
        b &= data.getStr2(&info.md5sum);

        int64_t extra_exts_size = 0;
        b &= data.getVarInt(&extra_exts_size);

        for (size_t i = 0; i < extra_exts_size; ++i)
        {
            SingleFileStorage::SPunchItem ext;
            b &= data.getVarInt(&ext.offset);
            b &= data.getVarInt(&ext.len);
            info.extra_exts.push_back(ext);
        }

        char hasMatchInfo;
        b &= data.getChar(&hasMatchInfo);
        if (hasMatchInfo)
        {
            if (!commitInfo || !matchInfo)
            {
                XLOGF(ERR, "FragInfo has match info but commitInfo or matchInfo is null (matchInfo on linked is not supported)");
                abort();
                return false;
            }

            *commitInfo = std::make_unique<SingleFileStorage::SCommitInfo>();
            info.commit_info = commitInfo->get();
            *matchInfo = std::make_unique<SingleFileStorage::MatchInfo>();
            info.commit_info->match_info = matchInfo->get();
            b &= deserializeMatchInfo(data, *info.commit_info->match_info);
        }

        char hasLinked;
        b &= data.getChar(&hasLinked);
        if (hasLinked)
        {
            info.linked = std::make_unique<SingleFileStorage::SFragInfo>();
            b &= deserializeFragInfo(data, *info.linked, nullptr, nullptr);
        }

        return b;
    }

} // namespace

template <typename F>
bool WalFile::forEachDataItem(const int64_t off, const size_t dataSize, F fn) const
{
    auto startOff = (off / waitBlockSize) * waitBlockSize;
    for (auto i = startOff; i < off + dataSize; i += waitBlockSize)
    {
        const auto block = i / waitBlockSize;
        if (fn(block))
            return true;
    }
    return false;
}

WalFile::WalFile(const std::string& path, const std::string_view walUuid, MultiFile& dataFile, const bool trackDirtyBlocks, const bool noSync)
    : primaryFile(path + "1", O_RDWR | O_CREAT | O_APPEND, 0644),
      altFile(path + "2", O_RDWR | O_CREAT | O_APPEND, 0644),
      dataFile(dataFile),
      walUuid(walUuid),
      trackDirtyBlocks(trackDirtyBlocks),
      noSync(noSync)
{
    seqNo = 1;

    int64_t primaryFileSeqNo = 0;
    if (primaryFile.size() > 0)
    {
        read(0, nullptr, true, false);
        primaryFileSeqNo = seqNo;
    }
    int64_t altFileSeqNo = 0;
    if (altFile.size() > 0)
    {
        read(0, nullptr, true, true);
        altFileSeqNo = seqNo;
        if (altFileSeqNo > primaryFileSeqNo)
            useAltFile = true;
    }

    XLOGF(INFO, "WalFile initialized. Using {} file. primaryFileSeqNo={}, altFileSeqNo={}",
          useAltFile ? "alt" : "primary", primaryFileSeqNo, altFileSeqNo);

    if (primaryFileSeqNo != 0 && primaryFileSeqNo == altFileSeqNo)
    {
        XLOGF(ERR, "WalFile: Both WAL files have same seqNo {}.", primaryFileSeqNo);
        abort();
    }

    if (currentFile().size() == 0)
    {
        resetLocked(false, std::nullopt);
    }
}

bool WalFile::needsWrite(const SingleFileStorage::SFragInfo& info)
{
    switch (info.action)
    {
        case SingleFileStorage::FragAction::Add:
        case SingleFileStorage::FragAction::Del:
        case SingleFileStorage::FragAction::DelNoCallback:
        case SingleFileStorage::FragAction::DelOld:
        case SingleFileStorage::FragAction::DelWithQueued:
        case SingleFileStorage::FragAction::QueueDel:
        case SingleFileStorage::FragAction::UnqueueDel:
        case SingleFileStorage::FragAction::RestoreOld:
        case SingleFileStorage::FragAction::FreeExtents:
        case SingleFileStorage::FragAction::DelFreemapWal:
        case SingleFileStorage::FragAction::AddFreemapWal:
        case SingleFileStorage::FragAction::ModifyMetadata:
            return true;
        default:
            return false;
    }
}

bool WalFile::write(const int64_t transid, const SingleFileStorage::SFragInfo& info)
{
    if (!needsWrite(info))
    {
        return true;
    }

    CWData data;
    writeDataHeader(data, dataTypeFragInfo, unlockedSeqNo());
    data.addVarInt(transid);

    if (!serializeFragInfo(info, data))
        return false;

    return writeData(data);
}

bool WalFile::writeAddFreemapExt(const int64_t transid, const int64_t off, const int64_t len)
{
    SingleFileStorage::SFragInfo info;
    info.action = SingleFileStorage::FragAction::AddFreemapWal;
    info.offset = off;
    info.len = len;
    return write(transid, info);
}

bool WalFile::writeDelFreemapExt(const int64_t transid, const int64_t off, const int64_t len)
{
    SingleFileStorage::SFragInfo info;
    info.action = SingleFileStorage::FragAction::DelFreemapWal;
    info.offset = off;
    info.len = len;
    return write(transid, info);
}

bool WalFile::writeData(CWData& data, DataItem* dataItem)
{
    setChecksumAndSize(data);

    std::scoped_lock lock(mutex);

    const auto typeOff = 2 * sizeof(unsigned int);
    const auto seqNoOff = typeOff + sizeof(char);
    CRData checkData(data.getDataPtr() + seqNoOff, data.getDataSize() - seqNoOff);
    int64_t msgSeqNo;
    if (!checkData.getVarInt(&msgSeqNo))
        abort();
    if (msgSeqNo != seqNo)
    {
        XLOGF(DBG, "WalFile: writeData: seqNo changed from {} to {} -- rewriting data", msgSeqNo, seqNo);
        const auto type = data.getDataPtr()[typeOff];
        CWData data2;
        writeDataHeader(data2, type, seqNo);
        data2.addBuffer(checkData.getCurrDataPtr(), checkData.getLeft());
        setChecksumAndSize(data2);

        if (currentFile().pwriteFull(data2.getDataPtr(), data2.getDataSize(), offset) != data2.getDataSize())
        {
            return false;
        }
        offset += data2.getDataSize();
    }
    else
    {
        if (currentFile().pwriteFull(data.getDataPtr(), data.getDataSize(), offset) != data.getDataSize())
        {
            return false;
        }
        offset += data.getDataSize();
    }

    ++_items;

    if (dataItem == nullptr)
        return true;

    auto& item = *dataItem;

    item.isAlt = useAltFile;

    const auto off = item.dataOff;
    ;
    const auto dataSize = item.data.size();

    XLOGF(DBG0, "WalFile: queueing data {} write to data file at offset {} size {}", folly::crc32c(reinterpret_cast<const uint8_t*>(item.data.data()), item.data.size()), off, dataSize);

    dataWriteQueue.push(std::move(item));
    dataWriteCond.notify_one();

    assert(dataItem->data.empty());

    incrPendingData();

    if (trackDirtyBlocks)
    {
        forEachDataItem(off, dataSize, [&](const int64_t block) REQUIRES(mutex)
                        {
            dirtyBlocks().insert(block);
            return false; });
    }

    forEachDataItem(off, dataSize, [&](const int64_t block) REQUIRES(mutex)
                    {
        auto it = dataItems.find(block);
        if(it != dataItems.end())
        {
            ++it->second.refs;
        }
        else
        {
            dataItems.insert({block, {.refs = 1}});
        }
        return false; });

    return true;
}

WalFile::ReadResult WalFile::read(int64_t transid, MultiFile* data_file, const bool initOnly, const bool readFromAltFile)
{
    std::scoped_lock lock(mutex);

    File& file = readFromAltFile ? currentAltFile() : currentFile();
    auto& currDirtyBlocks = readFromAltFile ? altDirtyBlocks() : dirtyBlocks();

    folly::MemoryMapping mapping(file.dupCloseOnExec());

    const auto allData = mapping.range();
    size_t off = 0;

    bool hasInit = false;

    WalFile::ReadResult ret;
    while (off + sizeof(unsigned int) * 2 < allData.size())
    {
        unsigned int dsize;
        unsigned int crc;
        memcpy(&crc, allData.data() + off, sizeof(crc));
        memcpy(&dsize, allData.data() + off + sizeof(crc), sizeof(dsize));
        if (off + dsize > allData.size())
        {
            break;
        }
        if (crc != folly::crc32c(allData.data() + off + sizeof(crc), dsize - sizeof(crc)))
        {
            break;
        }

        CRData data(reinterpret_cast<const char*>(allData.data()) + off + sizeof(crc) + sizeof(dsize), dsize - sizeof(crc) - sizeof(dsize));

        off += dsize;

        char type;
        if (!data.getChar(&type))
            throw std::runtime_error("WalFile: read: failed to read type");

        int64_t msgSeqNo;

        if (!data.getVarInt(&msgSeqNo))
            throw std::runtime_error("WalFile: read: failed to read seqNo");

        if (!hasInit && type != dataTypeInit)
        {
            throw std::runtime_error("WalFile: read: missing WAL file header. Found type " + std::to_string(static_cast<int>(type)) + " instead. readFromAltFile=" + (readFromAltFile ? "true" : "false"));
        }
        else if (type == dataTypeInit)
        {
            if (hasInit)
                throw std::runtime_error("WalFile: read: multiple WAL file headers found");

            hasInit = true;
            seqNo = msgSeqNo;

            std::string initStr;
            if (!data.getStr2(&initStr))
                throw std::runtime_error("WalFile: read: failed to read init string");

            if (initStr != walFileInitString)
                throw std::runtime_error("WalFile: read: invalid WAL file header magic string: " + initStr);

            std::string initWalUuid;
            if (!data.getStr2(&initWalUuid))
                throw std::runtime_error("WalFile: read: failed to read WAL UUID");

            if (initWalUuid != walUuid)
                throw std::runtime_error("WalFile: read: WAL UUID mismatch: " + folly::hexlify(walUuid) + " != " + folly::hexlify(initWalUuid));

            if (initOnly)
                return ret;

            continue;
        }

        if (seqNo != msgSeqNo)
        {
            XLOGF(WARN, "WalFile: read: seqNo mismatch, expected {}, got {} -- readFromAltFile={}", seqNo, msgSeqNo, readFromAltFile);
            // TODO: Remove abort. This might occurr for some file systems on power fail
            abort();
            break;
        }

        if (type == dataTypeFragInfo)
        {
            int64_t ctransid;
            bool b = true;
            b &= data.getVarInt(&ctransid);
            if (ctransid != transid)
            {
                XLOGF(INFO, "WalFile: read: skipping entry for transid {}, looking for transid {}", ctransid, transid);
                continue;
            }
            SingleFileStorage::SFragInfo info;
            std::unique_ptr<SingleFileStorage::SCommitInfo> commitInfo;
            std::unique_ptr<SingleFileStorage::MatchInfo> matchInfo;
            b &= deserializeFragInfo(data, info, &commitInfo, &matchInfo);

            if (commitInfo)
                ret.itemCommitInfos.push_back(std::move(commitInfo));
            if (matchInfo)
                ret.itemMatchInfos.push_back(std::move(matchInfo));

            if (!b)
            {
                throw std::runtime_error("WalFile: read: failed to read data");
            }

            XLOGF(INFO, "WalFile: recovery: read entry for transid {}, fn {}, action {}, offset {}, len {}", ctransid, info.fn, static_cast<int>(info.action), info.offset, info.len);

            ret.items.push_back(std::move(info));
        }
        else if (type == dataTypeDataFileData)
        {
            int64_t data_off;
            data.getVarInt(&data_off);

            const size_t data_size = data.getLeft();
            const char* data_ptr = data.getCurrDataPtr();

            if (trackDirtyBlocks)
            {
                forEachDataItem(data_off, data_size, [&](const int64_t block)
                                {
                    currDirtyBlocks.insert(block);
                    return false; });
            }

            XLOGF(INFO, "WalFile: recovery: writing data {} to data file at offset {} size {}", folly::crc32c(reinterpret_cast<const uint8_t*>(data_ptr), data_size), data_off, data_size);

            if (!data_file)
                throw std::runtime_error("WalFile: read: data file is null");

            // Without filling the rest of the page with zeros: The data can be a part of an object whose following
            // data was written directly to the data file (not to the WAL), which would be overwritten
            if (data_file->pwriteFull(data_ptr, data_size, data_off) != static_cast<ssize_t>(data_size))
            {
                throw std::runtime_error("WalFile: read: failed to write data to data file: " + folly::errnoStr(errno));
            }
            ret.max_data_end = std::max(ret.max_data_end, data_off + static_cast<int64_t>(data_size));
        }
        else if (type == dataTypeSync)
        {
            CommitInfo commitInfo;
            if (!deserializeCommitInfo(data, commitInfo))
                throw std::runtime_error("WalFile: read: failed to read commit info");
            ret.commit_info = commitInfo;
            // The marker's state covers the items, data and allocations before it
            ret.committed_items = ret.items.size();
            ret.max_data_end = 0;
            ret.alloc_states.clear();
        }
        else if (type == dataTypeAlloc)
        {
            ReadResult::AllocState state;
            if (!data.getVarInt(&state.data_file_offset) || !data.getVarInt(&state.data_file_offset_end))
                throw std::runtime_error("WalFile: read: failed to read allocation state");
            ret.alloc_states.push_back(state);
        }
        else
        {
            throw std::runtime_error("WalFile: read: unknown type " + std::to_string(static_cast<int>(type)));
        }
    }

    return ret;
}

bool WalFile::writeAllocState(const int64_t dataFileOffset, const int64_t dataFileOffsetEnd)
{
    CWData data;
    writeDataHeader(data, dataTypeAlloc, unlockedSeqNo());
    data.addVarInt(dataFileOffset);
    data.addVarInt(dataFileOffsetEnd);
    return writeData(data);
}

bool WalFile::sync(const CommitInfo& commitInfo, const bool doFsync)
{
    CWData data;
    writeDataHeader(data, dataTypeSync, unlockedSeqNo());
    serializeCommitInfo(commitInfo, data);

    if (!writeData(data))
        return false;

    if (!doFsync)
        return true;

    return fsyncFile(unlockedCurrentFile()) == 0;
}

bool WalFile::fsync()
{
    return fsyncFile(unlockedCurrentFile()) == 0;
}

bool WalFile::switchFiles()
{
    assertCommitThread();

    std::scoped_lock lock(mutex);
    if (fsyncFile(currentFile()) != 0)
    {
        XLOGF(ERR, "WalFile: switchFiles: failed to sync WAL file: {}", folly::errnoStr(errno));
        return false;
    }

    DataItem item;
    item.dataOff = 0;
    item.isAlt = useAltFile;
    dataWriteQueue.push(std::move(item));
    dataWriteCond.notify_one();
    incrPendingData();

    useAltFile = !useAltFile;
    pendingReset = true;
    resetLocked(true, std::nullopt);

    return true;
}

void WalFile::reset(ResetPrep& prep, const bool sync, const std::optional<bool> useAltFileManual)
{
    assertCommitThread();
    assertHeld(prep.lock);
    resetLocked(sync, useAltFileManual);
    prep.unlock();
}

void WalFile::reset(const bool sync, const std::optional<bool> useAltFileManual)
{
    assertCommitThread();
    std::scoped_lock lock(mutex);
    resetLocked(sync, useAltFileManual);
}

void WalFile::resetLocked(const bool sync, const std::optional<bool> useAltFileManual)
{
    const bool writeHeader = !useAltFileManual;
    if (writeHeader)
    {
        offset = 0;
        _items = 0;
        ++seqNo;
    }

    File& file = useAltFileManual ? currentFileManual(*useAltFileManual) : currentFile();
    auto& currDirtyBlocks = useAltFileManual ? dirtyBlocksManual(*useAltFileManual) : dirtyBlocks();

    file.truncate(0);

    if (writeHeader)
    {
        CWData data;
        writeDataHeader(data, dataTypeInit, seqNo);

        data.addString2(walFileInitString);
        data.addString2(walUuid);

        setChecksumAndSize(data);

        if (file.pwriteFull(data.getDataPtr(), data.getDataSize(), 0) != data.getDataSize())
        {
            XLOGF(ERR, "WalFile: failed to write initial data after reset: {}", folly::errnoStr(errno));
            abort();
        }

        offset += data.getDataSize();
    }

    if (sync)
    {
        if (fsyncFile(file) != 0)
        {
            XLOGF(ERR, "WalFile: reset: failed to sync WAL file: {}", folly::errnoStr(errno));
            abort();
        }
    }

    currDirtyBlocks.clear();
}

bool WalFile::writeData(const int64_t off, const char* data, const size_t dataSize, const bool useThreadWrite)
{
    XLOGF(DBG0, "Log data {} to offset {} {}", dataSize, off, useThreadWrite ? "using thread write" : "direct write");

    CWData wdata;
    writeDataHeader(wdata, dataTypeDataFileData, unlockedSeqNo());
    wdata.addVarInt(off);
    wdata.addBuffer(data, dataSize);

    if (useThreadWrite)
    {
        DataItem item;
        item.dataOff = off;
        item.data.assign(data, data + dataSize);

        if (!writeData(wdata, &item))
            return false;
    }
    else
    {
        if (!writeData(wdata))
            return false;
    }

    return true;
}

void WalFile::waitForWrites()
{
    CondVarLock lock(mutex);
    while (altPendingData())
    {
        lock.wait(pendingDataCond);
    }
}

void WalFile::dataWriteThread(std::stop_token stopToken)
{
    folly::setThreadName("Wal data writer");

    CondVarLock lock(mutex);

    while (true)
    {
        while (dataWriteQueue.empty() && !stopToken.stop_requested())
        {
            lock.wait(dataWriteCond);
        }

        if (stopToken.stop_requested())
            break;

        auto item = std::move(dataWriteQueue.front());
        dataWriteQueue.pop();

        const auto wasEmpty = dataWriteQueue.empty();

        lock.unlock();

        if (wasEmpty && FLAGS_wal_write_delay)
        {
            // Introduce artificial delay for testing
            const auto delayMs = folly::Random::rand32(50, 150);
            XLOGF(INFO, "WalFile: dataWriteThread: delaying WAL data write by {} ms for testing", delayMs);
            std::this_thread::sleep_for(std::chrono::milliseconds(delayMs));
        }

        XLOGF(DBG0, "WalFile: dataWriteThread: writing data {} to data file at offset {} size {}", folly::crc32c(reinterpret_cast<const uint8_t*>(item.data.data()), item.data.size()), item.dataOff, item.data.size());

        if (!item.data.empty() &&
            dataFile.pwriteFullFillPage(item.data.data(), item.data.size(), item.dataOff) != item.data.size())
        {
            XLOGF(ERR, "WalFile: dataWriteThread: failed to write data to data file: {}", folly::errnoStr(errno));
            abort();
        }

        lock.lock();

        if (!item.data.empty())
        {
            forEachDataItem(item.dataOff, item.data.size(), [&](const int64_t block) REQUIRES(mutex)
                            {
                auto it = dataItems.find(block);
                assert(it != dataItems.end());
                if(it!=dataItems.end() &&
                    --it->second.refs == 0)
                {
                    dataItems.erase(it);
                }
                return false; });

            writeDoneCond.notify_all();
        }

        if (lastPendingData(item.isAlt))
        {
            if (pendingReset)
            {
                assert(item.dataOff == 0 && item.data.empty());
                lock.unlock();

                XLOGF(INFO, "WalFile: dataWriteThread: syncing data file");

                if (fsyncFile(dataFile) != 0)
                {
                    XLOGF(ERR, "WalFile: dataWriteThread: failed to sync data file: {}", folly::errnoStr(errno));
                    abort();
                }

                lock.lock();

                resetLocked(true, item.isAlt);
                pendingReset = false;
            }
            else
            {
                assert(item.dataOff != 0 || !item.data.empty());
            }

            const bool wasLast = decrPendingData(item.isAlt);
            assert(wasLast);

            pendingDataCond.notify_all();
        }
        else if (item.dataOff == 0 && item.data.empty() && pendingReset)
        {
            assert(false);
            decrPendingData(item.isAlt);
        }
        else
        {
            decrPendingData(item.isAlt);
        }
    }
}

void WalFile::waitForWriteout(const int64_t off, const size_t dataSize)
{
    CondVarLock lock(mutex);
    while (true)
    {
        auto wait = forEachDataItem(off, dataSize, [&](const int64_t block) REQUIRES(mutex)
                                    {
            auto it = dataItems.find(block);
            if(it!=dataItems.end())
            {
                XLOGF(DBG0, "WalFile: waitForWriteout: waiting for {} for read offset {} size {} to be written out", block*waitBlockSize, off, dataSize);
                return true;
            }

            return false; });

        if (wait)
        {
            lock.wait(writeDoneCond);
            continue;
        }

        return;
    }
}

bool WalFile::isDirty(const int64_t off, const size_t dataSize) const
{
    bool ret = false;
    std::scoped_lock lock(mutex);
    return forEachDataItem(off, dataSize, [&](const int64_t block) REQUIRES(mutex)
                           {
        if(dirtyBlocks().contains(block) || altDirtyBlocks().contains(block))
        {
           ret=true;
           return true;
        }
        return false; });

    return ret;
}
