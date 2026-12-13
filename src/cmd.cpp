/**
 * Copyright Martin Raiber. All Rights Reserved.
 * SPDX-License-Identifier: LGPL-3.0-or-later
 */
#include "config.h"
#include "main.h"
#include "os_functions.h"
#include <folly/String.h>
#include <folly/system/HardwareConcurrency.h>
#include <fstream>
#include <iostream>
#include <map>
#include <set>
#include <stdlib.h>
#include <tclap/CmdLine.h>

void showVersion()
{
    std::cout << "HS5 v" << PACKAGE_VERSION << std::endl;
    std::cout << "Copyright (C) 2025 Martin Raiber" << std::endl;
    std::cout << "This is free software; see the source for copying conditions. There is NO" << std::endl;
    std::cout << "warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE." << std::endl;
}

std::string_view unquoteValue(std::string_view val)
{
    val = folly::trimWhitespace(val);
    if (val.empty())
        return val;

    if (val[0] == '"')
    {
        size_t last_pos = val.find_last_of('"');
        if (last_pos != 0)
        {
            val = val.substr(1, last_pos - 1);
        }
    }
    else if (val[0] == '\'')
    {
        size_t last_pos = val.find_last_of('\'');
        if (last_pos != 0)
        {
            val = val.substr(1, last_pos - 1);
        }
    }
    return val;
}

std::map<std::string_view, std::string_view> readSettings(const std::string_view& data)
{
    std::map<std::string_view, std::string_view> settings;
    std::string_view::size_type pos = 0;
    while (pos != std::string_view::npos)
    {
        auto nextPos = data.find('\n', pos);
        const auto lastLine = nextPos == std::string_view::npos;
        if (lastLine)
        {
            nextPos = data.size() + 1;
        }
        const auto line = data.substr(pos, nextPos - pos);
        if (line.empty() || line[0] == '#')
        {
            pos = lastLine ? std::string_view::npos : nextPos + 1;
            continue;
        }
        const auto eqPos = line.find('=');
        if (eqPos != std::string_view::npos)
        {
            const auto key = line.substr(0, eqPos);
            const auto val = line.substr(eqPos + 1);
            settings[key] = unquoteValue(val);
        }
        pos = lastLine ? std::string_view::npos : nextPos + 1;
    }
    return settings;
}

std::string readFile(const std::string& fn)
{
    std::ifstream file(fn);
    if (!file)
    {
        throw std::runtime_error("Cannot open file " + fn);
    }
    file.exceptions(std::ifstream::badbit);
    std::string data;
    file.seekg(0, std::ios::end);
    data.resize(file.tellg());
    file.seekg(0, std::ios::beg);
    file.read(&data[0], data.size());
    return data;
}

struct ConfigResult
{
    std::vector<std::string> args;
    std::set<std::string> setArgs;
    std::map<std::string, std::string> configValues;
};

bool parseConfigBool(const std::string_view val)
{
    if (val == "true" || val == "yes" || val == "on" || val == "1")
        return true;
    return false;
}

std::string toFollyLoglevel(const std::string_view val)
{
    if (val == "debug")
        return "DBG0";
    if (val == "info")
        return "INFO";
    if (val == "warn")
        return "WARN";
    if (val == "error")
        return "ERR";
    return "INFO";
}

ConfigResult readConfigFile(const std::string& fn)
{
    ConfigResult res;
    const auto data = readFile(fn);
    const auto settings = readSettings(data);

    const std::map<std::string_view, std::string_view> configMapping = {
        { "HTTP_PORT", "http_port" },
        { "SERVER_URL", "server_url" },
        { "DATA_STORAGE_PATH", "data_path" },
        { "METADATA_STORAGE_PATH", "index_path" },
        { "SERVER_IP", "ip" },
        { "INIT_ROOT_ACCESS_KEY", "init_root_access_key" },
        { "INIT_ROOT_PASSWORD", "init_root_password" },
        { "INIT_CREATE_BUCKET", "init_create_bucket" },
        { "COMMIT_AFTER_MS", "commit_after_ms" },
        { "COMMIT_MAX_DEFER_MS", "commit_max_defer_ms" },
        { "WORKER_THREADS", "folly_global_cpu_executor_threads" },
        { "HTTP_WORKER_THREADS", "http_worker_threads" },
        { "GET_IN_WORKER_THRESHOLD", "get_in_worker_threshold" },
        { "TRIM_FREESPACE_SIZE", "trim_freespace_size" },
        { "DB_MAX_DIRTY_MB", "idl_dirty_max" },
        { "WAL_SIZE_MB", "max_wal_size_mb" },
        { "WAL_ITEMS", "max_wal_items" },
        { "REDIS_PORT", "redis_port" },
        { "REDIS_BUCKET", "redis_bucket" },
        { "REDIS_MAX_VALUE_SIZE", "redis_max_value_size" },
        { "REDIS_SCRIPT_TIMEOUT_MS", "redis_script_timeout_ms" },
        { "REDIS_SCRIPT_ALWAYS_GLOBAL", "redis_script_always_global" },
        { "REDIS_SCRIPT_ALLOW_UNDECLARED_KEYS", "redis_script_allow_undeclared_keys" },
        { "REDIS_COLLECTION_INLINE_MAX_ENTRIES", "redis_collection_inline_max_entries" },
        { "REDIS_COLLECTION_INLINE_MAX_BYTES", "redis_collection_inline_max_bytes" },
        { "AMQP_PORT", "amqp_port" },
        { "AMQP_BUCKET", "amqp_bucket" },
        { "AMQP_MAX_MESSAGE_SIZE", "amqp_max_message_size" },
        { "AMQP_FRAME_MAX", "amqp_frame_max" },
        { "AMQP_HEARTBEAT", "amqp_heartbeat" },
        { "AMQP_MEMORY_MESSAGE_MAX", "amqp_memory_message_max" },
        { "AMQP_INLINE_MESSAGE_MAX", "amqp_inline_message_max" },
        { "AMQP_MEMORY_MAX_MB", "amqp_memory_max_mb" },
        { "AMQP_FLOW_QUEUE_BACKLOG", "amqp_flow_queue_backlog" },
        { "AMQP_FLOW_STORAGE_QUEUE_HIGH", "amqp_flow_storage_queue_high" },
        { "AMQP_FLOW_STORAGE_QUEUE_LOW", "amqp_flow_storage_queue_low" },
        { "POST_S3_CHANGES_TO_AMQP_QUEUES", "post_s3_changes_to_amqp_queues" }
    };

    for (const auto& [key, val] : settings)
    {
        if (key == "MANUAL_COMMIT")
        {
            if (parseConfigBool(val))
            {
                res.args.push_back("--manual_commit");
                res.setArgs.insert("--manual_commit");
            }
            continue;
        }
        if (key == "REDIS_DELAYED_COMMIT")
        {
            if (parseConfigBool(val))
            {
                res.args.push_back("--redis_delayed_commit");
                res.setArgs.insert("--redis_delayed_commit");
            }
            continue;
        }
        if (key == "LOGLEVEL")
        {
            res.setArgs.insert("--logging");
            res.args.push_back("--logging");
            res.args.push_back(toFollyLoglevel(val));
            continue;
        }
        if (key == "STOP_ON_ERROR")
        {
            if (parseConfigBool(val))
            {
                res.args.push_back("--stop_on_error");
                res.setArgs.insert("--stop_on_error");
            }
            continue;
        }
        if (key == "DISABLE_MD5_ETAG")
        {
            if (parseConfigBool(val))
            {
                res.args.push_back("--disable_md5_etag");
                res.setArgs.insert("--disable_md5_etag");
            }
            continue;
        }
        if (key == "WAL_COMMIT_SYNC")
        {
            res.args.push_back(std::string("--wal_commit_sync=") + (parseConfigBool(val) ? "true" : "false"));
            res.setArgs.insert("--wal_commit_sync");
            continue;
        }
        if (key == "PREALLOCATE_DATA")
        {
            res.args.push_back(std::string("--preallocate_data=") + (parseConfigBool(val) ? "true" : "false"));
            res.setArgs.insert("--preallocate_data");
            continue;
        }

        const auto it = configMapping.find(key);
        if (it != configMapping.end())
        {
            res.args.push_back("--" + std::string(it->second));
            res.setArgs.insert("--" + std::string(it->second));
            res.args.push_back(std::string(val));
        }

        res.configValues[std::string(key)] = std::string(val);
    }
    return res;
}

ConfigResult readConfigEnv(const std::set<std::string>& alreadySetArgs)
{
    ConfigResult res;

    const std::map<std::string_view, std::string_view> configMapping = {
        { "HS5_DB_MAX_DIRTY_MB", "idl_dirty_max" },
        { "HS5_TRIM_FREESPACE_SIZE", "trim_freespace_size" },
        { "HS5_COMMIT_MAX_DEFER_MS", "commit_max_defer_ms" },
        { "HS5_WAL_SIZE_MB", "max_wal_size_mb" },
        { "HS5_WAL_ITEMS", "max_wal_items" },
        { "HS5_REDIS_PORT", "redis_port" },
        { "HS5_REDIS_BUCKET", "redis_bucket" },
        { "HS5_REDIS_MAX_VALUE_SIZE", "redis_max_value_size" },
        { "HS5_REDIS_SCRIPT_TIMEOUT_MS", "redis_script_timeout_ms" },
        { "HS5_REDIS_SCRIPT_ALWAYS_GLOBAL", "redis_script_always_global" },
        { "HS5_REDIS_SCRIPT_ALLOW_UNDECLARED_KEYS", "redis_script_allow_undeclared_keys" },
        { "HS5_REDIS_COLLECTION_INLINE_MAX_ENTRIES", "redis_collection_inline_max_entries" },
        { "HS5_REDIS_COLLECTION_INLINE_MAX_BYTES", "redis_collection_inline_max_bytes" },
        { "HS5_AMQP_PORT", "amqp_port" },
        { "HS5_AMQP_BUCKET", "amqp_bucket" },
        { "HS5_AMQP_MAX_MESSAGE_SIZE", "amqp_max_message_size" },
        { "HS5_AMQP_FRAME_MAX", "amqp_frame_max" },
        { "HS5_AMQP_HEARTBEAT", "amqp_heartbeat" },
        { "HS5_AMQP_MEMORY_MESSAGE_MAX", "amqp_memory_message_max" },
        { "HS5_AMQP_INLINE_MESSAGE_MAX", "amqp_inline_message_max" },
        { "HS5_AMQP_MEMORY_MAX_MB", "amqp_memory_max_mb" },
        { "HS5_AMQP_FLOW_QUEUE_BACKLOG", "amqp_flow_queue_backlog" },
        { "HS5_AMQP_FLOW_STORAGE_QUEUE_HIGH", "amqp_flow_storage_queue_high" },
        { "HS5_AMQP_FLOW_STORAGE_QUEUE_LOW", "amqp_flow_storage_queue_low" },
        { "HS5_POST_S3_CHANGES_TO_AMQP_QUEUES", "post_s3_changes_to_amqp_queues" }
    };

    for (const auto& [envKey, argKey] : configMapping)
    {
        if (alreadySetArgs.contains("--" + std::string(argKey)))
            continue;

        if (auto envVal = getenv(envKey.data()); envVal)
        {
            res.args.push_back("--" + std::string(argKey));
            res.setArgs.insert("--" + std::string(argKey));
            res.args.push_back(std::string(envVal));

            res.configValues[std::string(envKey)] = std::string(envVal);
        }
    }

    return res;
}

int runRealMain(std::vector<std::string> args)
{
    char** argv = new char*[args.size()];
    for (size_t i = 0; i < args.size(); ++i)
    {
        argv[i] = const_cast<char*>(args[i].c_str());
    }

    int rc = realMain(static_cast<int>(args.size()), argv);
    delete[] argv;
    return rc;
}

typedef int (*action_fun)(std::vector<std::string> args);

int actionRun(std::vector<std::string> args)
{
    TCLAP::CmdLine cmd("Run HS5", ' ', PACKAGE_VERSION);

    std::vector<std::string> loglevels;
    loglevels.push_back("debug");
    loglevels.push_back("info");
    loglevels.push_back("warn");
    loglevels.push_back("error");

    TCLAP::ValuesConstraint<std::string> loglevelsConstraint(loglevels);
    TCLAP::ValueArg<std::string> loglevelArg("v", "loglevel",
                                             "Specifies the log level (default info)",
                                             false, "info", &loglevelsConstraint, cmd);

    TCLAP::ValueArg<unsigned short> httpPortArg("p", "http-port",
                                                "Specifies the port where HS5 will listen for HTTP connections (default 80)",
                                                false, 80, "port number", cmd);

    TCLAP::ValueArg<std::string> configArg("c", "config",
                                           "Read configuration parameters from config file",
                                           false, "", "path", cmd);

    TCLAP::ValueArg<std::string> serverUrlArg("u", "server-url",
                                              "URL of the server",
                                              false, "", "URL", cmd);

    TCLAP::ValueArg<std::string> storagePathArg("s", "storage-path",
                                                "Storage path (default current dir)",
                                                false, ".", "path", cmd);

    TCLAP::ValueArg<std::string> dataStoragePathArg("d", "data-storage-path",
                                                    "Data file storage path (default current dir)",
                                                    false, ".", "path", cmd);

    TCLAP::ValueArg<std::string> metadataStoragePathArg("m", "metadata-storage-path",
                                                        "Metadata database storage path (default current dir)",
                                                        false, ".", "path", cmd);

    TCLAP::ValueArg<std::string> ipArg("i", "ip",
                                       "Server IP/hostname to bind to (default 0.0.0.0)",
                                       false, "0.0.0.0", "ip", cmd);

    TCLAP::ValueArg<std::string> initRootAccessKeyArg("", "init-root-access-key",
                                                      "Initial root account access key (instead of default \"root\")",
                                                      false, "", "string", cmd);

    TCLAP::ValueArg<std::string> initRootPasswordArg("", "init-root-password",
                                                     "Initial root account password",
                                                     false, "", "string", cmd);

    TCLAP::ValueArg<std::string> initCreateBucketArg("", "init-create-bucket",
                                                     "Create this bucket on initialization",
                                                     false, "", "string", cmd);

    TCLAP::SwitchArg manualCommitArg("", "manual-commit",
                                     "Manual commit mode (default false)", cmd);

    TCLAP::SwitchArg redisDelayedCommitArg("", "redis-delayed-commit",
                                           "Commit modifications via Redis after commit-after-ms, S3 modifications immediately (default false)", cmd);

    TCLAP::ValueArg<int64_t> commitAfterMsArg("", "commit-after-ms",
                                              "If manual commit mode is enabled, commit after this time (default 30000ms)",
                                              false, 30000, "milliseconds", cmd);

    TCLAP::SwitchArg duckDbUi("", "duckdb-ui",
                              "Run DuckDB UI", cmd);

    TCLAP::ValueArg<unsigned short> duckDbUiPort("", "duckdb-http-port",
                                                 "Specifies on which port DuckDB UI will run (default 4213)",
                                                 false, 4213, "port number", cmd);

    TCLAP::SwitchArg stopOnErrorArg("", "stop-on-error",
                                    "Stop running on error (e.g., write error)", cmd);

    TCLAP::ValueArg<std::string> walPathArg("", "wal-path",
                                            "Path to write performance WAL file to (default same as meta storage path)",
                                            false, "", "path", cmd);

    TCLAP::ValueArg<int64_t> workerThreadsArg("", "worker-threads",
                                              "Max number of worker threads to use (default number of CPU cores times two)",
                                              false, 0, "threads", cmd);

    TCLAP::ValueArg<int64_t> httpWorkerThreadsArg("", "http-worker-threads",
                                                  "Max number of worker threads to use for HTTP server (default number of CPU cores)",
                                                  false, 0, "threads", cmd);

    TCLAP::ValueArg<int64_t> getInWorkerThresholdArg("", "get-in-worker-threshold",
                                                     "Handle GET requests in the HTTP worker thread and read objects smaller than this"
                                                     " via mmap there without switching to a worker thread (default 0, disabled)",
                                                     false, 0, "bytes", cmd);

    std::vector<std::string> walModes;
    walModes.push_back("disabled");
    walModes.push_back("metadata-only");
    walModes.push_back("data-only");
    walModes.push_back("all-data-only");
    walModes.push_back("full");
    walModes.push_back("full-all-data");

    TCLAP::ValuesConstraint<std::string> walModesConstraint(walModes);
    TCLAP::ValueArg<std::string> walModeArg("", "wal-mode",
                                            "Specifies what to write to performance WAL file (default disabled)",
                                            false, "disabled", &walModesConstraint, cmd);

    TCLAP::ValueArg<int64_t> walSmallObjectLimitArg("", "wal-small-object-limit",
                                                    "Number of bytes below which to log object data to WAL file if wal-mode is full or data-only"
                                                    " (default 6000 bytes)",
                                                    false, 6000, "bytes", cmd);

    TCLAP::ValueArg<int> redisPortArg("", "redis-port",
                                      "Port to listen on for Redis protocol connections (default -1, disabled)",
                                      false, -1, "port number", cmd);

    TCLAP::ValueArg<std::string> redisBucketArg("", "redis-bucket",
                                                "Bucket storing the Redis keys. Created with versioning enabled if it does not exist (default redis)",
                                                false, "redis", "bucket", cmd);

    TCLAP::ValueArg<int> amqpPortArg("", "amqp-port",
                                     "Port to listen on for AMQP 0-9-1 connections (default -1, disabled)",
                                     false, -1, "port number", cmd);

    TCLAP::ValueArg<std::string> amqpBucketArg("", "amqp-bucket",
                                               "Bucket storing the AMQP queues and messages. Created with versioning enabled if it does not exist (default amqp)",
                                               false, "amqp", "bucket", cmd);

    TCLAP::ValueArg<std::string> postS3ChangesToAmqpQueuesArg("", "post-s3-changes-to-amqp-queues",
                                                              "Comma-separated list of AMQP queues (in vhost /, declared if they do not exist) to post S3 changes "
                                                              "(S3 event notifications) to. Requires the AMQP server (default none)",
                                                              false, "", "queues", cmd);

    std::vector<std::string> realArgs;
    realArgs.push_back(args[0]);

    cmd.parse(args);

    std::set<std::string> alreadySetArgs;
    std::map<std::string, std::string> configValues;
    if (!configArg.getValue().empty())
    {
        const auto configRes = readConfigFile(configArg.getValue());
        configValues = configRes.configValues;
        realArgs.insert(realArgs.end(), configRes.args.begin(), configRes.args.end());
        alreadySetArgs = configRes.setArgs;
    }
    const auto envRes = readConfigEnv(alreadySetArgs);
    realArgs.insert(realArgs.end(), envRes.args.begin(), envRes.args.end());
    alreadySetArgs.insert(envRes.setArgs.begin(), envRes.setArgs.end());

    if (!alreadySetArgs.contains("--http_port"))
    {
        if (httpPortArg.isSet())
        {
            realArgs.push_back("--http_port");
            realArgs.push_back(std::to_string(httpPortArg.getValue()));
        }
        else if (auto httpPortEnv = getenv("HS5_HTTP_PORT"); httpPortEnv)
        {
            realArgs.push_back("--http_port");
            realArgs.push_back(httpPortEnv);
        }
        else
        {
            realArgs.push_back("--http_port");
            realArgs.push_back(std::to_string(httpPortArg.getValue()));
        }
    }

    if (!alreadySetArgs.contains("--server_url"))
    {
        if (serverUrlArg.isSet())
        {
            realArgs.push_back("--server_url");
            realArgs.push_back(serverUrlArg.getValue());
        }
        else if (auto serverUrlEnv = getenv("HS5_SERVER_URL"); serverUrlEnv)
        {
            realArgs.push_back("--server_url");
            realArgs.push_back(serverUrlEnv);
        }
    }

    if (!alreadySetArgs.contains("--data_path"))
    {
        if (dataStoragePathArg.isSet() || storagePathArg.isSet())
        {
            const auto dataPath = dataStoragePathArg.isSet() ? dataStoragePathArg.getValue() : storagePathArg.getValue();
            realArgs.push_back("--data_path");
            realArgs.push_back(dataPath);
        }
        else if (auto dataPath = getenv("HS5_DATA_PATH"); dataPath)
        {
            realArgs.push_back("--data_path");
            realArgs.push_back(dataPath);
        }
        else if (auto dataPath = getenv("HS5_STORAGE_PATH"); dataPath)
        {
            realArgs.push_back("--data_path");
            realArgs.push_back(dataPath);
        }
    }

    auto metadataStoragePathVal = std::string(".");

    if (!alreadySetArgs.contains("--index_path"))
    {
        if (metadataStoragePathArg.isSet() || storagePathArg.isSet())
        {
            metadataStoragePathVal = metadataStoragePathArg.isSet() ? metadataStoragePathArg.getValue() : storagePathArg.getValue();
            realArgs.push_back("--index_path");
            realArgs.push_back(metadataStoragePathVal);
            realArgs.push_back("--db_path");
            realArgs.push_back(metadataStoragePathVal + os_file_sep() + "hs5.db");
        }
        else if (auto metadataPath = getenv("HS5_METADATA_PATH"); metadataPath)
        {
            realArgs.push_back("--index_path");
            realArgs.push_back(metadataPath);
            realArgs.push_back("--db_path");
            realArgs.push_back(metadataPath + os_file_sep() + "hs5.db");
            metadataStoragePathVal = metadataPath;
        }
        else if (auto metadataPath = getenv("HS5_STORAGE_PATH"); metadataPath)
        {
            realArgs.push_back("--index_path");
            realArgs.push_back(metadataPath);
            realArgs.push_back("--db_path");
            realArgs.push_back(metadataPath + os_file_sep() + "hs5.db");
            metadataStoragePathVal = metadataPath;
        }
    }

    if (!alreadySetArgs.contains("--ip"))
    {
        if (ipArg.isSet())
        {
            realArgs.push_back("--ip");
            realArgs.push_back(ipArg.getValue());
        }
        else if (auto ipEnv = getenv("HS5_SERVER_IP"); ipEnv)
        {
            realArgs.push_back("--ip");
            realArgs.push_back(ipEnv);
        }
        else
        {
            realArgs.push_back("--ip");
            realArgs.push_back(ipArg.getValue());
        }
    }

    if (!alreadySetArgs.contains("--init_root_access_key") &&
        initRootAccessKeyArg.isSet())
    {
        realArgs.push_back("--init_root_access_key");
        realArgs.push_back(initRootAccessKeyArg.getValue());
    }

    if (!alreadySetArgs.contains("--init_root_password") &&
        initRootPasswordArg.isSet())
    {
        realArgs.push_back("--init_root_password");
        realArgs.push_back(initRootPasswordArg.getValue());
    }

    if (!alreadySetArgs.contains("--init_create_bucket") &&
        initCreateBucketArg.isSet())
    {
        realArgs.push_back("--init_create_bucket");
        realArgs.push_back(initCreateBucketArg.getValue());
    }

    if (!alreadySetArgs.contains("--manual_commit"))
    {
        if (manualCommitArg.getValue())
            realArgs.push_back("--manual_commit");
        else if (auto manualCommitEnv = getenv("HS5_MANUAL_COMMIT");
                 manualCommitEnv && parseConfigBool(manualCommitEnv))
            realArgs.push_back("--manual_commit");
    }

    if (!alreadySetArgs.contains("--redis_delayed_commit"))
    {
        if (redisDelayedCommitArg.getValue())
            realArgs.push_back("--redis_delayed_commit");
        else if (auto redisDelayedCommitEnv = getenv("HS5_REDIS_DELAYED_COMMIT");
                 redisDelayedCommitEnv && parseConfigBool(redisDelayedCommitEnv))
            realArgs.push_back("--redis_delayed_commit");
    }

    if (!alreadySetArgs.contains("--commit_after_ms"))
    {
        if (commitAfterMsArg.isSet())
        {
            realArgs.push_back("--commit_after_ms");
            realArgs.push_back(std::to_string(commitAfterMsArg.getValue()));
        }
        else if (auto commitAfterMsEnv = getenv("HS5_COMMIT_AFTER_MS"); commitAfterMsEnv)
        {
            realArgs.push_back("--commit_after_ms");
            realArgs.push_back(commitAfterMsEnv);
        }
        else
        {
            realArgs.push_back("--commit_after_ms");
            realArgs.push_back(std::to_string(commitAfterMsArg.getValue()));
        }
    }

    if (!alreadySetArgs.contains("--logging"))
    {
        realArgs.push_back("--logging");
        realArgs.push_back(toFollyLoglevel(loglevelArg.getValue()));
    }

    if (!alreadySetArgs.contains("--redis_port") && redisPortArg.isSet())
    {
        realArgs.push_back("--redis_port");
        realArgs.push_back(std::to_string(redisPortArg.getValue()));
    }

    if (!alreadySetArgs.contains("--redis_bucket") && redisBucketArg.isSet())
    {
        realArgs.push_back("--redis_bucket");
        realArgs.push_back(redisBucketArg.getValue());
    }

    if (!alreadySetArgs.contains("--amqp_port") && amqpPortArg.isSet())
    {
        realArgs.push_back("--amqp_port");
        realArgs.push_back(std::to_string(amqpPortArg.getValue()));
    }

    if (!alreadySetArgs.contains("--amqp_bucket") && amqpBucketArg.isSet())
    {
        realArgs.push_back("--amqp_bucket");
        realArgs.push_back(amqpBucketArg.getValue());
    }

    if (!alreadySetArgs.contains("--post_s3_changes_to_amqp_queues") && postS3ChangesToAmqpQueuesArg.isSet())
    {
        realArgs.push_back("--post_s3_changes_to_amqp_queues");
        realArgs.push_back(postS3ChangesToAmqpQueuesArg.getValue());
    }

    if (duckDbUi.getValue())
    {
        realArgs.push_back("--run_duckdb");
        realArgs.push_back("--duckdb_port");
        realArgs.push_back(std::to_string(duckDbUiPort.getValue()));
    }

    if (!alreadySetArgs.contains("--stop_on_error"))
    {
        if (auto stopOnErrorEnv = getenv("HS5_STOP_ON_ERROR"); stopOnErrorEnv && parseConfigBool(stopOnErrorEnv))
            realArgs.push_back("--stop_on_error");
        else if (stopOnErrorArg.isSet() && stopOnErrorArg.getValue())
            realArgs.push_back("--stop_on_error");
    }

    if (!alreadySetArgs.contains("--disable_md5_etag"))
    {
        if (auto disableMd5EtagEnv = getenv("HS5_DISABLE_MD5_ETAG"); disableMd5EtagEnv && parseConfigBool(disableMd5EtagEnv))
            realArgs.push_back("--disable_md5_etag");
    }

    if (!alreadySetArgs.contains("--wal_commit_sync"))
    {
        if (auto walCommitSyncEnv = getenv("HS5_WAL_COMMIT_SYNC"); walCommitSyncEnv)
            realArgs.push_back(std::string("--wal_commit_sync=") + (parseConfigBool(walCommitSyncEnv) ? "true" : "false"));
    }

    if (!alreadySetArgs.contains("--preallocate_data"))
    {
        if (auto preallocateDataEnv = getenv("HS5_PREALLOCATE_DATA"); preallocateDataEnv)
            realArgs.push_back(std::string("--preallocate_data=") + (parseConfigBool(preallocateDataEnv) ? "true" : "false"));
    }

    std::string walMode;
    if (auto walModeIt = configValues.find("WAL_MODE"); walModeIt != configValues.end())
    {
        walMode = walModeIt->second;
    }
    else if (walModeArg.isSet())
    {
        walMode = walModeArg.getValue();
    }
    else if (auto walModeEnv = getenv("HS5_WAL_MODE"); walModeEnv)
    {
        walMode = walModeEnv;
    }

    unsigned int walSmallObjectLimit = walSmallObjectLimitArg.getValue();

    if (auto walSmallObjectLimitIt = configValues.find("WAL_SMALL_OBJECT_LIMIT");
        walSmallObjectLimitIt != configValues.end())
    {
        try
        {
            walSmallObjectLimit = std::stoul(walSmallObjectLimitIt->second);
        }
        catch (const std::exception& ex)
        {
            std::cerr << "Invalid value for WAL_SMALL_OBJECT_LIMIT in config file, using default" << std::endl;
        }
    }
    else if (!walSmallObjectLimitArg.isSet())
    {
        if (auto walSmallObjectLimitEnv = getenv("HS5_WAL_SMALL_OBJECT_LIMIT"); walSmallObjectLimitEnv)
        {
            try
            {
                walSmallObjectLimit = std::stoul(walSmallObjectLimitEnv);
            }
            catch (const std::exception& ex)
            {
                std::cerr << "Invalid value for HS5_WAL_SMALL_OBJECT_LIMIT "
                             "environment variable, using default"
                          << std::endl;
            }
        }
    }

    std::string walPath;
    if (auto walPathIt = configValues.find("WAL_PATH"); walPathIt != configValues.end())
        walPath = walPathIt->second;
    else if (walPathArg.isSet())
        walPath = walPathArg.getValue();
    else if (auto walPathEnv = getenv("HS5_WAL_PATH"); walPathEnv)
        walPath = walPathEnv;
    else
        walPath = metadataStoragePathVal;

    if (!walMode.empty() && walMode != "disabled")
    {
        walSmallObjectLimit = walSmallObjectLimit > 0 ? walSmallObjectLimit : -1;
        if (!alreadySetArgs.contains("--index_wal_path"))
        {
            // Setting index_wal_path enables WAL (metadata-only)
            realArgs.push_back("--index_wal_path");
            realArgs.push_back(walPath);
        }

        if (walMode == "full")
        {
            realArgs.push_back("--wal_write_data");
            realArgs.push_back(std::to_string(walSmallObjectLimit));
        }
        else if (walMode == "data-only")
        {
            realArgs.push_back("--nowal_write_meta");
            realArgs.push_back("--wal_write_data");
            realArgs.push_back(std::to_string(walSmallObjectLimit));
        }
        else if (walMode == "all-data-only")
        {
            realArgs.push_back("--nowal_write_meta");
            realArgs.push_back("--wal_write_data");
            realArgs.push_back("-1");
        }
        else if (walMode == "full-all-data")
        {
            realArgs.push_back("--wal_write_data");
            realArgs.push_back("-1");
        }
    }

    if (!alreadySetArgs.contains("--folly_global_cpu_executor_threads"))
    {
        if (workerThreadsArg.isSet())
        {
            realArgs.push_back("--folly_global_cpu_executor_threads");
            realArgs.push_back(std::to_string(workerThreadsArg.getValue()));
        }
        else if (auto workerThreadsEnv = getenv("HS5_WORKER_THREADS"); workerThreadsEnv)
        {
            realArgs.push_back("--folly_global_cpu_executor_threads");
            realArgs.push_back(workerThreadsEnv);
        }
        else
        {
            const auto workerThreads = folly::hardware_concurrency() * 2;
            realArgs.push_back("--folly_global_cpu_executor_threads");
            realArgs.push_back(std::to_string(workerThreads));
        }
    }

    if (!alreadySetArgs.contains("--http_worker_threads"))
    {
        if (httpWorkerThreadsArg.isSet())
        {
            realArgs.push_back("--http_worker_threads");
            realArgs.push_back(std::to_string(httpWorkerThreadsArg.getValue()));
        }
        else if (auto workerThreadsEnv = getenv("HS5_HTTP_WORKER_THREADS"); workerThreadsEnv)
        {
            realArgs.push_back("--http_worker_threads");
            realArgs.push_back(workerThreadsEnv);
        }
    }

    if (!alreadySetArgs.contains("--get_in_worker_threshold"))
    {
        if (getInWorkerThresholdArg.isSet())
        {
            realArgs.push_back("--get_in_worker_threshold");
            realArgs.push_back(std::to_string(getInWorkerThresholdArg.getValue()));
        }
        else if (auto getInWorkerThresholdEnv = getenv("HS5_GET_IN_WORKER_THRESHOLD"); getInWorkerThresholdEnv)
        {
            realArgs.push_back("--get_in_worker_threshold");
            realArgs.push_back(getInWorkerThresholdEnv);
        }
    }

    return runRealMain(realArgs);
}

int actionHelp(std::vector<std::string> args)
{
    std::cout << std::endl;
    std::cout << "USAGE:" << std::endl;
    std::cout << std::endl;
    std::cout << "\t" << args[0] << " [--help] [--version] <command> [<args>]" << std::endl;
    std::cout << std::endl;
    std::cout << "Get specific command help with " << args[0] << " <command> --help" << std::endl;
    std::cout << std::endl;
    std::cout << "\t" << args[0] << " run" << std::endl;
    std::cout << "\t\t"
                 "Run HS5"
              << std::endl;
    return 0;
}

int actionInternal(std::vector<std::string> args)
{
    return runRealMain(args);
}

const std::map<std::string, action_fun> cmdlineActions = {
    { "run", actionRun },
    { "help", actionHelp },
    { "internal", actionInternal }
};

int main(int argc, char* argv[])
{
    if (argc == 0)
    {
        std::cout << "Not enough arguments (zero arguments) -- no program name" << std::endl;
        return 1;
    }

    bool hasHelp = false;
    bool hasVersion = false;
    action_fun action = nullptr;
    std::string actionName;

    std::vector<std::string> args;
    args.push_back(argv[0]);

    for (int i = 1; i < argc; ++i)
    {
        const std::string arg = argv[i];

        if (arg == "--help" || arg == "-h")
        {
            hasHelp = true;
        }

        if (arg == "--version")
        {
            hasVersion = true;
        }

        if (!arg.empty() && arg[0] == '-')
        {
            args.push_back(arg);
            continue;
        }

        const auto actionIt = cmdlineActions.find(arg);
        if (actionIt != cmdlineActions.end())
        {
            if (action != nullptr)
            {
                actionHelp(args);
                exit(1);
            }
            action = actionIt->second;
            actionName = arg;
            continue;
        }
        else
        {
            args.push_back(arg);
        }
    }

    if (action == nullptr)
    {
        if (hasHelp)
        {
            actionHelp(args);
            exit(1);
        }
        if (hasVersion)
        {
            showVersion();
            exit(1);
        }
        actionHelp(args);
        exit(1);
    }

    try
    {
        args[0] += " " + actionName;
        int rc = action(args);
        return rc;
    }
    catch (TCLAP::ArgException& e)
    {
        std::cerr << "error: " << e.error() << " for arg " << e.argId() << std::endl;
        return 1;
    }
}
