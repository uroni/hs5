/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include <aws/checksums/checksums.h>
#include <aws/common/allocator.h>
#include <exception>
#include <folly/Memory.h>
#include <folly/Random.h>
#include <folly/String.h>
#include <folly/executors/CPUThreadPoolExecutor.h>
#include <folly/executors/GlobalExecutor.h>
#include <folly/experimental/coro/BlockingWait.h>
#include <folly/experimental/coro/Task.h>
#include <folly/init/Init.h>
#include <folly/io/async/EventBaseManager.h>
#include <folly/logging/xlog.h>
#include <folly/memory/MallctlHelper.h>
#include <folly/portability/GFlags.h>
#include <folly/portability/Unistd.h>
#include <folly/system/HardwareConcurrency.h>
#include <folly/system/ThreadName.h>
#include <gflags/gflags.h>
#include <iostream>
#include <proxygen/httpserver/HTTPServer.h>
#include <proxygen/httpserver/RequestHandlerFactory.h>
#include <proxygen/lib/http/session/HTTPSessionBase.h>
#include <sys/resource.h>
#include <sys/time.h>
#ifdef HS5_WITH_DUCKDB
#include <duckdb.hpp>
#endif
#include "AmqpServer.h"
#include "ApiHandler.h"
#include "Auth.h"
#include "Buckets.h"
#include "DbDao.h"
#include "KeyStore.h"
#include "RedisServer.h"
#include "SingleFileStorage.h"
#include "StaticHandler.h"
#include "config.h"
#include "s3handler.h"
#include <atomic>
#include <chrono>
#include <csignal>
#include <pthread.h>
#ifdef HS5_WITH_DUCKDB
#include "DuckDbFs.h"

duckdb::DuckDB& getDuckDb()
{
    duckdb::DBConfig config;
    config.options.allow_unsigned_extensions = true;
    static duckdb::DuckDB db(nullptr, &config);
    return db;
}
#endif

using namespace std::chrono_literals;

DEFINE_int32(http_port, 11000, "Port to listen on with HTTP protocol");
DEFINE_int32(h2_port, -1, "Port to listen on with HTTP/2 protocol (-1 if disabled)");
DEFINE_string(ip, "localhost", "IP/Hostname to bind to");
DEFINE_int64(data_file_size_limit_mb, 0, "Max data file size (0 for unlimited)");
DEFINE_int64(data_file_alloc_chunk_size, 512 * 1024 * 1024, "Data file chunk allocation size");
DEFINE_double(alloc_use_free_space_percent, 10, "If this amount of free space percentage is available in the data file, use free space in data file instead of extending data file. Use >100% to disable");
DEFINE_int32(http_worker_threads,
             0,
             "Number of HTTP worker threads to use. Numbers <= 0 "
             "will use the number of cores on this machine.");
DEFINE_bool(manual_commit, false, "Manually commit by putting to a711e93e-93b4-4a9e-8a0b-688797470002");
DEFINE_string(index_path, ".", "Path where to put the index file");
DEFINE_string(data_path, ".", "Path where to put the data file");
DEFINE_bool(stop_on_error, false, "Stop on write/read errors");
DEFINE_bool(punch_holes, true, "Free up space if not enough free space is left by punching holes");
DEFINE_string(server_url, "", "URL of server");
DEFINE_string(index_wal_path, "", "Path where to put the index WAL file. Disabled if empty");
DEFINE_bool(wal_write_meta, true, "Write metadata to WAL file");
DEFINE_int32(wal_write_data, 0, "Write objects smaller than defined to WAL file in addition to metadata (-1 to write all data, 0 to disable)");
DEFINE_bool(run_duckdb, false, "Run DuckDB UI");
DEFINE_int32(duckdb_port, 4213, "Port to listen on with DuckDB UI protocol");
DEFINE_bool(enable_core_dumps, false, "Enable core dumps on crashes");
DECLARE_bool(test_db_no_sync);
DECLARE_int64(commit_after_ms);
DEFINE_int32(max_put_buffer_size, 1 * 1024 * 1024, "Max read buffer size for HTTP sessions (for PUT)");
DEFINE_int32(redis_port, -1, "Port to listen on with Redis protocol (-1 if disabled)");
DEFINE_string(redis_bucket, "redis", "Bucket storing the Redis keys (created with versioning enabled if it does not exist)");
DEFINE_bool(redis_delayed_commit, false, "Commit modifications via Redis after commit_after_ms (like manual commit) while S3 modifications are committed immediately");
DEFINE_int32(amqp_port, -1, "Port to listen on with AMQP 0-9-1 (-1 if disabled)");
DEFINE_string(post_s3_changes_to_amqp_queues, "", "Comma-separated list of AMQP queues (in vhost /, declared if they do not exist) to post S3 changes (S3 event notifications) to");
DEFINE_string(amqp_bucket, "amqp", "Bucket storing the AMQP queues and messages (created with versioning enabled if it does not exist)");

namespace
{
    std::unique_ptr<proxygen::HTTPServer> server;

    class S3HandlerFactory : public proxygen::RequestHandlerFactory
    {
        SingleFileStorage& sfs;
        const S3ChangesAmqp& s3ChangesAmqp;

    public:
        S3HandlerFactory(SingleFileStorage& sfs, const S3ChangesAmqp& s3ChangesAmqp)
            : sfs(sfs), s3ChangesAmqp(s3ChangesAmqp)
        {
        }

        void onServerStart(folly::EventBase* /*evb*/) noexcept override
        {
        }

        void onServerStop() noexcept override
        {
        }

        bool isApiCall(const std::string_view path)
        {
            if (path.empty())
                return false;

            const auto bucketEnd = path.find_first_of('/', 1);
            if (bucketEnd == std::string::npos)
                return false;
            const auto bucketName = path.substr(1, bucketEnd);

            if (bucketName != "api-v1-b64be512-4b03-4028-a589-13931942e205/")
                return false;

            return true;
        }

        bool isStaticFile(const std::string_view path)
        {
            if (path.empty())
                return true;

            if (path.size() == 1 && path[0] == '/')
                return true;

            const auto bucketEnd = path.find_first_of('/', 1);
            if (bucketEnd == std::string::npos)
                return path == "/index.html";

            const auto bucketName = path.substr(1, bucketEnd);

            if (bucketName == "admin-b64be5124b034028a58913931942e205/")
                return true;
            else if (bucketName == "explorer-87652e131c4b45bd851a74de6518889e/")
                return true;
            else if (bucketName == "favicon-45ea1ea9212449f78613105e96c05997/")
                return true;

            return false;
        }

        proxygen::RequestHandler* onRequest(proxygen::RequestHandler*, proxygen::HTTPMessage* message) noexcept override
        {
            const std::string_view path(message->getPathAsStringPiece());

            if (message->getMethod() == proxygen::HTTPMethod::POST &&
                isApiCall(path))
                return new ApiHandler(sfs);
            if (message->getMethod() == proxygen::HTTPMethod::GET &&
                message->getHeaders().getSingleOrEmpty(proxygen::HTTP_HEADER_AUTHORIZATION).empty() &&
                isStaticFile(path))
                return new StaticHandler();

            return new S3Handler(sfs, FLAGS_server_url, s3ChangesAmqp);
        }

        SingleFileStorage& getSfs()
        {
            return sfs;
        }
    };
} // namespace

namespace
{
    pthread_t serverMainThread;
    std::atomic<bool> serverMainThreadSet{ false };
    std::atomic<bool> serverStopRequested{ false };
} // namespace

void stopServer()
{
    if (serverStopRequested.exchange(true))
        return;

    if (!serverMainThreadSet.load())
    {
        XLOGF(ERR, "Stop requested before server main thread started");
        _exit(1);
    }

    // HTTPServer::stop() must run on the main event base thread (it destroys the signal handler registered there).
    // Raising SIGTERM lets proxygen's signal handler stop the server from that thread.
    // The signal must be directed at that thread: libevent's signalfd backend blocks SIGTERM only there,
    // so a process-directed signal could be delivered to another thread's (fatal) signal handler instead.
    const int rc = pthread_kill(serverMainThread, SIGTERM);
    if (rc != 0)
    {
        XLOGF(ERR, "Raising SIGTERM to stop server failed: {}", folly::errnoStr(rc));
        _exit(1);
    }
}

int realMain(int argc, char* argv[])
{
    auto internalArgs = [&]()
    {
        std::string ret;
        for (int i = 1; i < argc; ++i)
        {
            if (i > 1)
                ret += " ";
            ret += std::string(argv[i]);
        }
        return ret;
    };

    auto internalArgsStr = internalArgs();

    folly::Init init(&argc, &argv, true);

    XLOGF(INFO, "HS5 {} rev {}", PACKAGE_VERSION, GIT_REVISION);

#ifndef HS5_WITH_DUCKDB
    if (FLAGS_run_duckdb)
    {
        XLOGF(ERR, "DuckDB UI requested, but hs5 was built without DuckDB support");
        return 1;
    }
#endif

    try
    {
        bool background_thread = true;
        folly::mallctlWrite("background_thread", background_thread);
    }
    catch (const std::exception& e)
    {
        XLOGF(WARN, "Failed to enable jemalloc background thread: {}", e.what());
    }

    XLOGF(DBG0, "Internal command line: {}", internalArgsStr);

    if (FLAGS_enable_core_dumps)
    {
        // Enable core dumps
        struct rlimit rl = {};
        rl.rlim_cur = RLIM_INFINITY;
        rl.rlim_max = RLIM_INFINITY;
        if (setrlimit(RLIMIT_CORE, &rl) != 0)
        {
            XLOGF(ERR, "Failed to enable core dumps: {}", folly::errnoStr(errno));
        }
        else
        {
            XLOGF(INFO, "Core dumps enabled");
        }
    }

    SingleFileStorage::init_mutex();
    aws_checksums_library_init(aws_default_allocator());
    try
    {
        DbDao::init();
        if (!ApiHandler::init())
            return 1;
        refreshAuthCache();
        buckets::refreshBucketCache();
    }
    catch (const std::exception& e)
    {
        XLOGF(ERR, "Error during initialization {}: {}", typeid(e).name(), e.what());
        return 1;
    }

    std::vector<proxygen::HTTPServer::IPConfig> IPs = {
        { folly::SocketAddress(FLAGS_ip, FLAGS_http_port, true), proxygen::HTTPServer::Protocol::HTTP },
    };

    if (FLAGS_h2_port != -1)
    {
        IPs.push_back({ folly::SocketAddress(FLAGS_ip, FLAGS_h2_port, true), proxygen::HTTPServer::Protocol::HTTP2 });
    }

    if (FLAGS_server_url.empty())
        FLAGS_server_url = fmt::format("http://{}:{}", FLAGS_ip, FLAGS_http_port);

    if (FLAGS_redis_delayed_commit && FLAGS_redis_port != -1 && !FLAGS_manual_commit && FLAGS_commit_after_ms <= 0)
    {
        XLOGF(ERR, "redis_delayed_commit requires commit_after_ms > 0 (there is no manual commit for Redis)");
        return 1;
    }

    SingleFileStorage::SFSOptions sfsoptions;
    sfsoptions.data_path = FLAGS_data_path;
    sfsoptions.db_path = FLAGS_index_path;
    sfsoptions.data_file_size_limit_mb = FLAGS_data_file_size_limit_mb;
    sfsoptions.alloc_chunk_size = FLAGS_data_file_alloc_chunk_size;
    sfsoptions.alloc_use_free_space_percent = FLAGS_alloc_use_free_space_percent / 100.f;
    std::vector<unsigned char> runtime_id(32);
    folly::Random::secureRandom(runtime_id.data(), runtime_id.size());
    sfsoptions.runtime_id = folly::hexlify<std::string>(folly::ByteRange(runtime_id.data(), runtime_id.size()));
    sfsoptions.manual_commit = FLAGS_manual_commit || (FLAGS_redis_delayed_commit && FLAGS_redis_port != -1);
    sfsoptions.auto_manual_commit = FLAGS_manual_commit;
    sfsoptions.stop_on_error = FLAGS_stop_on_error;
    sfsoptions.punch_holes = FLAGS_punch_holes;
    sfsoptions.key_compare_func = mdb_cmp_s3key;
    sfsoptions.common_prefix_func = s3key_common_prefix;
    sfsoptions.common_prefix_hash_func = s3key_common_prefix_hash;
    sfsoptions.decode_key_func = s3key_decode;
    sfsoptions.wal_file_path = FLAGS_index_wal_path.empty() ? FLAGS_index_wal_path : (FLAGS_index_wal_path + os_file_sep() + "index.wal");
    sfsoptions.on_delete_callback = [](const std::string& fn, const std::string& md5sum) -> std::vector<SingleFileStorage::SFragInfo>
    {
        return S3Handler::onDeleteCallback(fn, md5sum);
    };
    sfsoptions.modify_data_callback = [](const std::string& fn, std::string md5sum, std::string md5sumParam) -> std::optional<std::string>
    {
        return S3Handler::onModifyCallback(fn, md5sum, md5sumParam);
    };
    sfsoptions.modify_metadata_callback = [](const std::string& fn, const std::string& md5sum, const std::string& param) -> nonstd::expected<std::string, int>
    {
        return S3Handler::onModifyMetadataCallback(fn, md5sum, param);
    };
    sfsoptions.match_callback = [](SingleFileStorage::MatchInfo& matchInfo, const SingleFileStorage::SFragInfo& fragInfo)
    {
        S3Handler::onMatchCallback(matchInfo, fragInfo, {});
    };
    sfsoptions.add_reading_callback = [](const std::string_view fn, const SingleFileStorage::SFragInfo& fragInfo)
    {
        S3Handler::onAddReadingCallback(fn, fragInfo);
    };
    sfsoptions.wal_write_meta = FLAGS_wal_write_meta;
    sfsoptions.wal_write_data = FLAGS_wal_write_data;
    sfsoptions.no_sync = FLAGS_test_db_no_sync;

    if (!FLAGS_wal_write_meta && FLAGS_wal_write_data == 0)
    {
        XLOGF(ERR, "Either writing metadata or data to WAL file must be enabled");
        return 1;
    }

    proxygen::HTTPSessionBase::setMaxReadBufferSize(FLAGS_max_put_buffer_size);

    if (FLAGS_redis_port != -1 && !KeyStore::initBucket(FLAGS_redis_bucket, "Redis"))
        return 1;
    if (FLAGS_amqp_port != -1 && !KeyStore::initBucket(FLAGS_amqp_bucket, "AMQP"))
        return 1;
    if (!FLAGS_post_s3_changes_to_amqp_queues.empty() && FLAGS_amqp_port == -1)
    {
        XLOGF(ERR, "Posting S3 changes to AMQP queues (--post_s3_changes_to_amqp_queues) requires the AMQP server (--amqp_port)");
        return 1;
    }

    if (buckets::hasRedisBucket())
        KeyStore::setupCounters(sfsoptions);

    SingleFileStorage sfs(sfsoptions);

    sfs.start_thread(sfs.get_transid() + 1);
    sfs.wait_for_wal_startup_finished();

    std::unique_ptr<KeyStore> redisStore;
    std::unique_ptr<RedisServer> redisServer;
    if (FLAGS_redis_port != -1)
    {
        redisStore = std::make_unique<KeyStore>(sfs, FLAGS_redis_bucket);
        redisStore->setManualCommit(FLAGS_redis_delayed_commit);
        redisStore->start();
        redisServer = std::make_unique<RedisServer>(*redisStore);
        // Same number of IO threads as the HTTP server
        const auto redisIoThreads = FLAGS_http_worker_threads > 0 ? static_cast<size_t>(FLAGS_http_worker_threads)
                                                                  : static_cast<size_t>(folly::hardware_concurrency());
        if (!redisServer->start(FLAGS_ip, FLAGS_redis_port, redisIoThreads))
            return 1;
    }

    std::unique_ptr<KeyStore> amqpStore;
    std::unique_ptr<AmqpServer> amqpServer;
    // AMQP queues the S3 handlers post S3 changes to
    S3ChangesAmqp s3ChangesAmqp;
    if (FLAGS_amqp_port != -1)
    {
        // Shares the store if it uses the same bucket as the Redis server
        KeyStore* store = redisStore && FLAGS_amqp_bucket == FLAGS_redis_bucket ? redisStore.get() : nullptr;
        if (store == nullptr)
        {
            amqpStore = std::make_unique<KeyStore>(sfs, FLAGS_amqp_bucket);
            amqpStore->start();
            store = amqpStore.get();
        }
        amqpServer = std::make_unique<AmqpServer>(*store);
        const auto amqpIoThreads = FLAGS_http_worker_threads > 0 ? static_cast<size_t>(FLAGS_http_worker_threads)
                                                                 : static_cast<size_t>(folly::hardware_concurrency());
        if (!amqpServer->start(FLAGS_ip, FLAGS_amqp_port, amqpIoThreads))
            return 1;
        if (!s3ChangesAmqp.init(*amqpServer, FLAGS_post_s3_changes_to_amqp_queues))
            return 1;
    }

    proxygen::HTTPServerOptions options;
    options.threads = static_cast<size_t>(FLAGS_http_worker_threads);
    options.idleTimeout = 60s;
    options.shutdownOn = { SIGINT, SIGTERM };
    options.enableContentCompression = false;
    options.handlerFactories =
        proxygen::RequestHandlerChain().addThen<S3HandlerFactory>(sfs, s3ChangesAmqp).build();

    server = std::make_unique<proxygen::HTTPServer>(std::move(options));
    server->bind(IPs);

    for (const auto& ip : IPs)
    {
        XLOGF(INFO, "Listening on {}", ip.address.describe());
    }

    XLOGF(INFO, "Config: Punch holes: {}, Stop on error: {}, Manual commit: {}, Redis delayed commit: {}", FLAGS_punch_holes, FLAGS_stop_on_error, FLAGS_manual_commit, FLAGS_redis_delayed_commit);

    std::thread t([&]()
                  {
      folly::setThreadName("http srv main");
      serverMainThread = pthread_self();
      serverMainThreadSet.store(true);
      server->start();
      server.reset(); });

#ifdef HS5_WITH_DUCKDB
    if (FLAGS_run_duckdb)
    {
        XLOGF(INFO, "Starting DuckDB...");

        duckdb::Connection con(getDuckDb());

        auto& fs = (getDuckDb().instance)->GetFileSystem();
        fs.RegisterSubSystem(duckdb::make_uniq<DuckDbFs>(sfs));

        auto res = con.Query("SET ui_local_port = " + std::to_string(FLAGS_duckdb_port));
        if (res->HasError())
        {
            XLOGF(ERR, "Failed setting duckdb port: {}", res->GetError());
            return 1;
        }

        res = con.Query("CALL start_ui_server()");
        if (res->HasError())
        {
            XLOGF(ERR, "Failed to start UI server: {}", res->GetError());
            return 1;
        }
        else
        {
            if (res->RowCount() == 1)
                XLOGF(INFO, "DuckDB UI server started successfully {}", res->GetValue(0, 0).ToString());
            else
                XLOGF(INFO, "DuckDB UI server started successfully {}", res->ToString());
        }
    }
#endif

    t.join();

    if (amqpServer)
        amqpServer->stop();
    if (redisServer)
        redisServer->stop();
    if (amqpStore)
        amqpStore->stop();
    if (redisStore)
        redisStore->stop();

    // Delayed commit tasks use the storage
    S3Handler::commitStorage(sfs, true);

    return 0;
}
