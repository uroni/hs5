window.BENCHMARK_DATA = {
  "lastUpdate": 1798843882369,
  "repoUrl": "https://github.com/uroni/hs5",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7129909246792f1b3a6a530f1b7f8511b04123e1",
          "message": "Improve commit performance",
          "timestamp": "2025-05-04T23:48:00+02:00",
          "tree_id": "bfa29c9df1082158282f07c964787f68d749b75c",
          "url": "https://github.com/uroni/hs5/commit/7129909246792f1b3a6a530f1b7f8511b04123e1"
        },
        "date": 1746397554912,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0730477306011396,
            "unit": "iter/sec",
            "range": "stddev: 0.10953841181884895",
            "extra": "mean: 13.689679224400152 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06548658915412799,
            "unit": "iter/sec",
            "range": "stddev: 0.2264400145604347",
            "extra": "mean: 15.270302101800098 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "364b7e833c20d14e3416a335d0f9614b805a22b2",
          "message": "Try using manual vcpkg caching",
          "timestamp": "2025-05-05T00:01:25+02:00",
          "tree_id": "7a77875fa1a94763ce161713ac2e0f72a9cd2863",
          "url": "https://github.com/uroni/hs5/commit/364b7e833c20d14e3416a335d0f9614b805a22b2"
        },
        "date": 1746398355268,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07435389517137607,
            "unit": "iter/sec",
            "range": "stddev: 0.07085191981997827",
            "extra": "mean: 13.449194526999964 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06628964366690474,
            "unit": "iter/sec",
            "range": "stddev: 0.18277268756793666",
            "extra": "mean: 15.085312647400041 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "91926cf7be8ddd78a1ac32ddd7ac2b8cb56d0de2",
          "message": "Reuse free space in data file if there is some of it",
          "timestamp": "2025-05-11T20:43:39+02:00",
          "tree_id": "b870b88ce7d10b8eef91ca8677145ccca9c34d48",
          "url": "https://github.com/uroni/hs5/commit/91926cf7be8ddd78a1ac32ddd7ac2b8cb56d0de2"
        },
        "date": 1746991331450,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0688413100598756,
            "unit": "iter/sec",
            "range": "stddev: 0.10414746992307422",
            "extra": "mean: 14.52616167719989 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06262753942069026,
            "unit": "iter/sec",
            "range": "stddev: 0.2649537991041208",
            "extra": "mean: 15.967416399400008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ae7db50109f27136a1089c6852b0a56666feafac",
          "message": "Make test more robust w.r.t. alloc chunk size changes",
          "timestamp": "2025-05-11T20:54:43+02:00",
          "tree_id": "a694e1bf33a443d10d2f815c0b29d2c62066ff83",
          "url": "https://github.com/uroni/hs5/commit/ae7db50109f27136a1089c6852b0a56666feafac"
        },
        "date": 1746991907752,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07604469313700958,
            "unit": "iter/sec",
            "range": "stddev: 0.05831420706623104",
            "extra": "mean: 13.15016155300018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0678049159002567,
            "unit": "iter/sec",
            "range": "stddev: 0.0728855986830536",
            "extra": "mean: 14.748193205799907 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ae7db50109f27136a1089c6852b0a56666feafac",
          "message": "Make test more robust w.r.t. alloc chunk size changes",
          "timestamp": "2025-05-11T20:54:43+02:00",
          "tree_id": "a694e1bf33a443d10d2f815c0b29d2c62066ff83",
          "url": "https://github.com/uroni/hs5/commit/ae7db50109f27136a1089c6852b0a56666feafac"
        },
        "date": 1747169984815,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0745903486772582,
            "unit": "iter/sec",
            "range": "stddev: 0.07446306594608727",
            "extra": "mean: 13.40656020160004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06696499572888874,
            "unit": "iter/sec",
            "range": "stddev: 0.12330704994726016",
            "extra": "mean: 14.933174998600043 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0b4f3323e45de06359d47bd60b4d0c78967806f5",
          "message": "Fix build and assertion",
          "timestamp": "2025-06-29T16:29:47+02:00",
          "tree_id": "50c35a0a0d293a16892fa1ab4a855df4be697506",
          "url": "https://github.com/uroni/hs5/commit/0b4f3323e45de06359d47bd60b4d0c78967806f5"
        },
        "date": 1751210738462,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07843688354660404,
            "unit": "iter/sec",
            "range": "stddev: 0.104648943921019",
            "extra": "mean: 12.749104181400071 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06847955081874578,
            "unit": "iter/sec",
            "range": "stddev: 0.19924604488621242",
            "extra": "mean: 14.602899523199813 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "1aeaa77facec537ef53d1c7583d9fe59fff00fa0",
          "message": "Increment version",
          "timestamp": "2025-06-29T16:31:03+02:00",
          "tree_id": "b93092420a54544b56c5030a2ef36e8bbf574cb5",
          "url": "https://github.com/uroni/hs5/commit/1aeaa77facec537ef53d1c7583d9fe59fff00fa0"
        },
        "date": 1751210758927,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07473661530921588,
            "unit": "iter/sec",
            "range": "stddev: 0.032573457999266205",
            "extra": "mean: 13.380322293999962 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06453117269327821,
            "unit": "iter/sec",
            "range": "stddev: 0.24031320320012423",
            "extra": "mean: 15.496386603000065 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "1aeaa77facec537ef53d1c7583d9fe59fff00fa0",
          "message": "Increment version",
          "timestamp": "2025-06-29T16:31:03+02:00",
          "tree_id": "b93092420a54544b56c5030a2ef36e8bbf574cb5",
          "url": "https://github.com/uroni/hs5/commit/1aeaa77facec537ef53d1c7583d9fe59fff00fa0"
        },
        "date": 1751210831490,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07689085011176804,
            "unit": "iter/sec",
            "range": "stddev: 0.08364105303181975",
            "extra": "mean: 13.005448613800036 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06813347581981596,
            "unit": "iter/sec",
            "range": "stddev: 0.1149543854315682",
            "extra": "mean: 14.677073024199945 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b0c7b988f71876631b50b4680678cda750b9e403",
          "message": "Add timeout to tests",
          "timestamp": "2025-06-29T19:32:53+02:00",
          "tree_id": "c419c95db8b571373d2bb367c5032345794b9bd6",
          "url": "https://github.com/uroni/hs5/commit/b0c7b988f71876631b50b4680678cda750b9e403"
        },
        "date": 1751222024461,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07085876813338744,
            "unit": "iter/sec",
            "range": "stddev: 0.17816048475124963",
            "extra": "mean: 14.112579520399777 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06484042689042471,
            "unit": "iter/sec",
            "range": "stddev: 0.1600908209089439",
            "extra": "mean: 15.422477117399648 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b0c7b988f71876631b50b4680678cda750b9e403",
          "message": "Add timeout to tests",
          "timestamp": "2025-06-29T19:32:53+02:00",
          "tree_id": "c419c95db8b571373d2bb367c5032345794b9bd6",
          "url": "https://github.com/uroni/hs5/commit/b0c7b988f71876631b50b4680678cda750b9e403"
        },
        "date": 1751225641676,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0716527278663092,
            "unit": "iter/sec",
            "range": "stddev: 0.16274978904993656",
            "extra": "mean: 13.956202782199943 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06459628313932096,
            "unit": "iter/sec",
            "range": "stddev: 0.30363302044365426",
            "extra": "mean: 15.480766870799744 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "93f4bf77b76326d754966825077c96e63c34940a",
          "message": "Experiment with using webdav cache",
          "timestamp": "2025-06-29T21:09:34+02:00",
          "tree_id": "171c0536ccae883c59d211829cbddd298d57c07e",
          "url": "https://github.com/uroni/hs5/commit/93f4bf77b76326d754966825077c96e63c34940a"
        },
        "date": 1751227583255,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07372496378124153,
            "unit": "iter/sec",
            "range": "stddev: 0.038855533961155875",
            "extra": "mean: 13.563926636399902 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0658643240825538,
            "unit": "iter/sec",
            "range": "stddev: 0.09705657963610681",
            "extra": "mean: 15.182726216799983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ef8ef1ef5e442354a065ef5c0ac22cd0c4cf6051",
          "message": "Experiment with using webdav cache",
          "timestamp": "2025-06-29T21:11:32+02:00",
          "tree_id": "3b73cfd9c28a75f45e8a5f03427e3198778546df",
          "url": "https://github.com/uroni/hs5/commit/ef8ef1ef5e442354a065ef5c0ac22cd0c4cf6051"
        },
        "date": 1751227626110,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07026142291946187,
            "unit": "iter/sec",
            "range": "stddev: 0.26587117129827703",
            "extra": "mean: 14.232561175800038 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06299162178542295,
            "unit": "iter/sec",
            "range": "stddev: 0.3060893261460906",
            "extra": "mean: 15.875127067000085 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c3aeb8e89803c5b4d898a2d0ac4547c43ea0f023",
          "message": "Experiment with using webdav cache",
          "timestamp": "2025-06-29T21:12:50+02:00",
          "tree_id": "46d424f02d7535464e1194827dde0035d257aa6e",
          "url": "https://github.com/uroni/hs5/commit/c3aeb8e89803c5b4d898a2d0ac4547c43ea0f023"
        },
        "date": 1751227708638,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07701349013372266,
            "unit": "iter/sec",
            "range": "stddev: 0.05043880539192337",
            "extra": "mean: 12.984738105799988 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0674237284767179,
            "unit": "iter/sec",
            "range": "stddev: 0.07341552375309043",
            "extra": "mean: 14.831573729199954 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0caf533d8d30e5b384fd35d9156eb4ac431684de",
          "message": "Experiment with using webdav cache",
          "timestamp": "2025-06-29T21:18:05+02:00",
          "tree_id": "39d1f6a2fcbbbd4de05ebe0a2d8ff6fcdf7952db",
          "url": "https://github.com/uroni/hs5/commit/0caf533d8d30e5b384fd35d9156eb4ac431684de"
        },
        "date": 1751228043001,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07398906929839265,
            "unit": "iter/sec",
            "range": "stddev: 0.06067637102553665",
            "extra": "mean: 13.515509918999943 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06461230977440943,
            "unit": "iter/sec",
            "range": "stddev: 0.1885970043115809",
            "extra": "mean: 15.47692697399998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8a57d756f2863a932293019ca881f6f88045affc",
          "message": "Write to vcpkg cache",
          "timestamp": "2025-06-29T23:22:55+02:00",
          "tree_id": "c487b66a0f7ec070928fb6786850fc5a71abc5f3",
          "url": "https://github.com/uroni/hs5/commit/8a57d756f2863a932293019ca881f6f88045affc"
        },
        "date": 1751235526007,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06896570447423035,
            "unit": "iter/sec",
            "range": "stddev: 0.055055188731160214",
            "extra": "mean: 14.49996063439994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06292044666737737,
            "unit": "iter/sec",
            "range": "stddev: 0.2790589140486993",
            "extra": "mean: 15.893084886799988 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8a57d756f2863a932293019ca881f6f88045affc",
          "message": "Write to vcpkg cache",
          "timestamp": "2025-06-29T23:22:55+02:00",
          "tree_id": "c487b66a0f7ec070928fb6786850fc5a71abc5f3",
          "url": "https://github.com/uroni/hs5/commit/8a57d756f2863a932293019ca881f6f88045affc"
        },
        "date": 1751236849341,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0727666646897163,
            "unit": "iter/sec",
            "range": "stddev: 0.796989555668452",
            "extra": "mean: 13.742556488800073 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06376499707462872,
            "unit": "iter/sec",
            "range": "stddev: 0.8272373771810126",
            "extra": "mean: 15.682585209399894 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0aadfd43a7b05b7b2b076d1f445d7574c3edf54d",
          "message": "Add clean step",
          "timestamp": "2025-06-30T01:46:15+02:00",
          "tree_id": "0201a32fde83f1a225a9c491e21829687b70c74f",
          "url": "https://github.com/uroni/hs5/commit/0aadfd43a7b05b7b2b076d1f445d7574c3edf54d"
        },
        "date": 1751241196225,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07725007343671642,
            "unit": "iter/sec",
            "range": "stddev: 0.03557362928738618",
            "extra": "mean: 12.944971512799976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06789318320172254,
            "unit": "iter/sec",
            "range": "stddev: 0.20097893634606018",
            "extra": "mean: 14.729019215799985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6bbb28bcb0de4d7e5142ce1d04ddf86dc92a96a1",
          "message": "Disable really_min_space",
          "timestamp": "2025-06-30T01:50:45+02:00",
          "tree_id": "f79f7294361c47e01a06fcabe0a4ab4e628a575d",
          "url": "https://github.com/uroni/hs5/commit/6bbb28bcb0de4d7e5142ce1d04ddf86dc92a96a1"
        },
        "date": 1751241478946,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07127030167632267,
            "unit": "iter/sec",
            "range": "stddev: 0.27233278148315915",
            "extra": "mean: 14.031089759400004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06475074479555855,
            "unit": "iter/sec",
            "range": "stddev: 0.19007461403140427",
            "extra": "mean: 15.443837799200002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6bbb28bcb0de4d7e5142ce1d04ddf86dc92a96a1",
          "message": "Disable really_min_space",
          "timestamp": "2025-06-30T01:50:45+02:00",
          "tree_id": "f79f7294361c47e01a06fcabe0a4ab4e628a575d",
          "url": "https://github.com/uroni/hs5/commit/6bbb28bcb0de4d7e5142ce1d04ddf86dc92a96a1"
        },
        "date": 1751241541377,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07226524029686869,
            "unit": "iter/sec",
            "range": "stddev: 0.0390060426521032",
            "extra": "mean: 13.837911503399937 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06370156368609942,
            "unit": "iter/sec",
            "range": "stddev: 0.13027360340636596",
            "extra": "mean: 15.698201773000028 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ab2b76af91bd708f7d6b62a09b1dccce0be80029",
          "message": "Fix multi-part object deletion",
          "timestamp": "2025-07-03T22:21:04+02:00",
          "tree_id": "d441f7565f46aebe9214b61502011a1cfc99abaa",
          "url": "https://github.com/uroni/hs5/commit/ab2b76af91bd708f7d6b62a09b1dccce0be80029"
        },
        "date": 1751574511065,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07369584668920763,
            "unit": "iter/sec",
            "range": "stddev: 0.07977279415773451",
            "extra": "mean: 13.569285718599996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06553871670304956,
            "unit": "iter/sec",
            "range": "stddev: 0.27741013688665833",
            "extra": "mean: 15.258156556999984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ab2b76af91bd708f7d6b62a09b1dccce0be80029",
          "message": "Fix multi-part object deletion",
          "timestamp": "2025-07-03T22:21:04+02:00",
          "tree_id": "d441f7565f46aebe9214b61502011a1cfc99abaa",
          "url": "https://github.com/uroni/hs5/commit/ab2b76af91bd708f7d6b62a09b1dccce0be80029"
        },
        "date": 1751574581500,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06871650554093307,
            "unit": "iter/sec",
            "range": "stddev: 0.36742393069290946",
            "extra": "mean: 14.552544430600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06512331888612105,
            "unit": "iter/sec",
            "range": "stddev: 0.19213119277505905",
            "extra": "mean: 15.355482753399997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "15b8770bf2621f38f0dc2fb2defaac2f16f6f9d9",
          "message": "Install packages for vcpkg",
          "timestamp": "2025-07-12T14:37:17+02:00",
          "tree_id": "d5fc95c24ccce76f1eb610dc5b5ef3545b0ddbe2",
          "url": "https://github.com/uroni/hs5/commit/15b8770bf2621f38f0dc2fb2defaac2f16f6f9d9"
        },
        "date": 1752326505130,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07243917179619881,
            "unit": "iter/sec",
            "range": "stddev: 0.051737415062720664",
            "extra": "mean: 13.804685713599975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0654013699922489,
            "unit": "iter/sec",
            "range": "stddev: 0.2179074784851308",
            "extra": "mean: 15.29019958020017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "15b8770bf2621f38f0dc2fb2defaac2f16f6f9d9",
          "message": "Install packages for vcpkg",
          "timestamp": "2025-07-12T14:37:17+02:00",
          "tree_id": "d5fc95c24ccce76f1eb610dc5b5ef3545b0ddbe2",
          "url": "https://github.com/uroni/hs5/commit/15b8770bf2621f38f0dc2fb2defaac2f16f6f9d9"
        },
        "date": 1752326959981,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0714590153497165,
            "unit": "iter/sec",
            "range": "stddev: 0.1977368866980432",
            "extra": "mean: 13.994035533599993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06373675839480818,
            "unit": "iter/sec",
            "range": "stddev: 0.38271789297531755",
            "extra": "mean: 15.689533405600013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3882ea3fd6e14e4b92f82dd6107ea06032b4cd80",
          "message": "Fix duckdb static linking",
          "timestamp": "2025-07-12T16:43:30+02:00",
          "tree_id": "c22dba5d088bc57c6f46a7e85afab1505f517044",
          "url": "https://github.com/uroni/hs5/commit/3882ea3fd6e14e4b92f82dd6107ea06032b4cd80"
        },
        "date": 1752333697446,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07286761689573773,
            "unit": "iter/sec",
            "range": "stddev: 0.12510741211549534",
            "extra": "mean: 13.72351728520016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06427986016843426,
            "unit": "iter/sec",
            "range": "stddev: 0.14069603062949304",
            "extra": "mean: 15.556972236399906 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9f6d9926b2a37b366735fbf1de2b6684c595be6d",
          "message": "Add empty listing test",
          "timestamp": "2025-07-12T17:44:03+02:00",
          "tree_id": "c951cdf9665e10542c609c358c817bdcf3a96606",
          "url": "https://github.com/uroni/hs5/commit/9f6d9926b2a37b366735fbf1de2b6684c595be6d"
        },
        "date": 1752335553807,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06977176481192149,
            "unit": "iter/sec",
            "range": "stddev: 0.0633444753127686",
            "extra": "mean: 14.332445261999965 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06268870759988877,
            "unit": "iter/sec",
            "range": "stddev: 0.15923721817986086",
            "extra": "mean: 15.951836276199993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9f6d9926b2a37b366735fbf1de2b6684c595be6d",
          "message": "Add empty listing test",
          "timestamp": "2025-07-12T17:44:03+02:00",
          "tree_id": "c951cdf9665e10542c609c358c817bdcf3a96606",
          "url": "https://github.com/uroni/hs5/commit/9f6d9926b2a37b366735fbf1de2b6684c595be6d"
        },
        "date": 1752335567207,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07360499798192395,
            "unit": "iter/sec",
            "range": "stddev: 0.16792960515838137",
            "extra": "mean: 13.586033929999996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0628946749052732,
            "unit": "iter/sec",
            "range": "stddev: 0.2731111973826492",
            "extra": "mean: 15.899597247400004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "76c54af71cc99d361446f7045a65c114a50cd1a4",
          "message": "Properly remove trailing slash from bucket name",
          "timestamp": "2025-07-12T17:58:56+02:00",
          "tree_id": "656d9ccfb4310d56d2f6b79eec1bd2bbe70664f1",
          "url": "https://github.com/uroni/hs5/commit/76c54af71cc99d361446f7045a65c114a50cd1a4"
        },
        "date": 1752336401425,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06965762208955156,
            "unit": "iter/sec",
            "range": "stddev: 0.06717651425249288",
            "extra": "mean: 14.3559307654 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06267000257997433,
            "unit": "iter/sec",
            "range": "stddev: 0.27158681160862813",
            "extra": "mean: 15.956597396400003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "76c54af71cc99d361446f7045a65c114a50cd1a4",
          "message": "Properly remove trailing slash from bucket name",
          "timestamp": "2025-07-12T17:58:56+02:00",
          "tree_id": "656d9ccfb4310d56d2f6b79eec1bd2bbe70664f1",
          "url": "https://github.com/uroni/hs5/commit/76c54af71cc99d361446f7045a65c114a50cd1a4"
        },
        "date": 1752336424200,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07271477077043843,
            "unit": "iter/sec",
            "range": "stddev: 0.04877009057021725",
            "extra": "mean: 13.752364057599994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06544127548839643,
            "unit": "iter/sec",
            "range": "stddev: 0.1589158371419519",
            "extra": "mean: 15.280875755199986 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0f01fbe10854c285cef73e15f88cbe10d65a731a",
          "message": "Support x-id PUT param",
          "timestamp": "2025-07-12T18:57:41+02:00",
          "tree_id": "5836e518c3b56c504069db8211c55c17f380fe55",
          "url": "https://github.com/uroni/hs5/commit/0f01fbe10854c285cef73e15f88cbe10d65a731a"
        },
        "date": 1752339919265,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0704858067559918,
            "unit": "iter/sec",
            "range": "stddev: 0.11121222202403946",
            "extra": "mean: 14.187253378000003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06425860150903051,
            "unit": "iter/sec",
            "range": "stddev: 0.24286631793979135",
            "extra": "mean: 15.562118946200007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0f01fbe10854c285cef73e15f88cbe10d65a731a",
          "message": "Support x-id PUT param",
          "timestamp": "2025-07-12T18:57:41+02:00",
          "tree_id": "5836e518c3b56c504069db8211c55c17f380fe55",
          "url": "https://github.com/uroni/hs5/commit/0f01fbe10854c285cef73e15f88cbe10d65a731a"
        },
        "date": 1752339931445,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07478323604756318,
            "unit": "iter/sec",
            "range": "stddev: 0.10861194331137514",
            "extra": "mean: 13.371980845600024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06578085014712268,
            "unit": "iter/sec",
            "range": "stddev: 0.18210868685389037",
            "extra": "mean: 15.201992643199992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "891065224aaadaf4329d72c0682dfee3a8b7316b",
          "message": "Fix returned etag",
          "timestamp": "2025-07-12T19:51:11+02:00",
          "tree_id": "32dee06144e172947ed1bee1dfb04067ab501631",
          "url": "https://github.com/uroni/hs5/commit/891065224aaadaf4329d72c0682dfee3a8b7316b"
        },
        "date": 1752343155716,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07020440327300913,
            "unit": "iter/sec",
            "range": "stddev: 0.21703207267243407",
            "extra": "mean: 14.244120786999996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06418895486975143,
            "unit": "iter/sec",
            "range": "stddev: 0.2506434705728252",
            "extra": "mean: 15.579004238800007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "891065224aaadaf4329d72c0682dfee3a8b7316b",
          "message": "Fix returned etag",
          "timestamp": "2025-07-12T19:51:11+02:00",
          "tree_id": "32dee06144e172947ed1bee1dfb04067ab501631",
          "url": "https://github.com/uroni/hs5/commit/891065224aaadaf4329d72c0682dfee3a8b7316b"
        },
        "date": 1752343173220,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07145917019216366,
            "unit": "iter/sec",
            "range": "stddev: 0.12683439869374108",
            "extra": "mean: 13.994005210400019 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06541579848230253,
            "unit": "iter/sec",
            "range": "stddev: 0.21022035064233693",
            "extra": "mean: 15.28682708460003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d30ac45b312dafbdc62faa45cb6c68e9c9af3673",
          "message": "Put correct last modified into list response",
          "timestamp": "2025-07-12T20:09:48+02:00",
          "tree_id": "88dde654912f7030ac776fdb35ce6fbc4aeda841",
          "url": "https://github.com/uroni/hs5/commit/d30ac45b312dafbdc62faa45cb6c68e9c9af3673"
        },
        "date": 1752344330208,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06966297732331528,
            "unit": "iter/sec",
            "range": "stddev: 0.08805781406813706",
            "extra": "mean: 14.354827175399999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06292488770430117,
            "unit": "iter/sec",
            "range": "stddev: 0.16006027217279112",
            "extra": "mean: 15.89196320379998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d30ac45b312dafbdc62faa45cb6c68e9c9af3673",
          "message": "Put correct last modified into list response",
          "timestamp": "2025-07-12T20:09:48+02:00",
          "tree_id": "88dde654912f7030ac776fdb35ce6fbc4aeda841",
          "url": "https://github.com/uroni/hs5/commit/d30ac45b312dafbdc62faa45cb6c68e9c9af3673"
        },
        "date": 1752344477117,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07043083478282261,
            "unit": "iter/sec",
            "range": "stddev: 0.11465120101759564",
            "extra": "mean: 14.198326671599954 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06400112879067345,
            "unit": "iter/sec",
            "range": "stddev: 0.3105396906261521",
            "extra": "mean: 15.624724421199971 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d339f54c8c3423b3a897ba6cbe3ebfa0209913d0",
          "message": "Use bool to signal extent initialization\n\nSo it also works with zero length files",
          "timestamp": "2025-07-13T23:00:24+02:00",
          "tree_id": "30f8cee9885d4c2d0efa465fac2d3024e4c86883",
          "url": "https://github.com/uroni/hs5/commit/d339f54c8c3423b3a897ba6cbe3ebfa0209913d0"
        },
        "date": 1752440877830,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07718887221120463,
            "unit": "iter/sec",
            "range": "stddev: 0.15377638124400878",
            "extra": "mean: 12.955235273599987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06832657182722918,
            "unit": "iter/sec",
            "range": "stddev: 0.22554632983625725",
            "extra": "mean: 14.63559451699997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d339f54c8c3423b3a897ba6cbe3ebfa0209913d0",
          "message": "Use bool to signal extent initialization\n\nSo it also works with zero length files",
          "timestamp": "2025-07-13T23:00:24+02:00",
          "tree_id": "30f8cee9885d4c2d0efa465fac2d3024e4c86883",
          "url": "https://github.com/uroni/hs5/commit/d339f54c8c3423b3a897ba6cbe3ebfa0209913d0"
        },
        "date": 1752440948357,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07276647796458009,
            "unit": "iter/sec",
            "range": "stddev: 0.17707305854176034",
            "extra": "mean: 13.742591753399983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06431941144037857,
            "unit": "iter/sec",
            "range": "stddev: 0.23829162980657673",
            "extra": "mean: 15.547405947999982 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f7145583a1ee6452487b715d3fdbdd5bffbcae75",
          "message": "Fix default commit after ms",
          "timestamp": "2025-07-14T21:41:18+02:00",
          "tree_id": "cf4bdeffe19bd574bafd409b8fab32be77795f99",
          "url": "https://github.com/uroni/hs5/commit/f7145583a1ee6452487b715d3fdbdd5bffbcae75"
        },
        "date": 1752522592500,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06519054889148353,
            "unit": "iter/sec",
            "range": "stddev: 0.46596452480946876",
            "extra": "mean: 15.339646881400006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05488554578781383,
            "unit": "iter/sec",
            "range": "stddev: 0.23476015789017873",
            "extra": "mean: 18.2197331856 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f7145583a1ee6452487b715d3fdbdd5bffbcae75",
          "message": "Fix default commit after ms",
          "timestamp": "2025-07-14T21:41:18+02:00",
          "tree_id": "cf4bdeffe19bd574bafd409b8fab32be77795f99",
          "url": "https://github.com/uroni/hs5/commit/f7145583a1ee6452487b715d3fdbdd5bffbcae75"
        },
        "date": 1752522611033,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07479899099189616,
            "unit": "iter/sec",
            "range": "stddev: 0.09315038001129212",
            "extra": "mean: 13.369164299399994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06647518426908115,
            "unit": "iter/sec",
            "range": "stddev: 0.173076081093226",
            "extra": "mean: 15.043207642000004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b6130769f3766fc47c4db6d86325984289886b02",
          "message": "Return correct etag when listing",
          "timestamp": "2025-07-17T01:42:15+02:00",
          "tree_id": "efb8afb0376b8fc9299e87d37abf410cec3aee45",
          "url": "https://github.com/uroni/hs5/commit/b6130769f3766fc47c4db6d86325984289886b02"
        },
        "date": 1752709796702,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07808606541297722,
            "unit": "iter/sec",
            "range": "stddev: 0.0745149910714635",
            "extra": "mean: 12.806382223399988 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0686044075277349,
            "unit": "iter/sec",
            "range": "stddev: 0.17570180934974955",
            "extra": "mean: 14.576322951199995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b6130769f3766fc47c4db6d86325984289886b02",
          "message": "Return correct etag when listing",
          "timestamp": "2025-07-17T01:42:15+02:00",
          "tree_id": "efb8afb0376b8fc9299e87d37abf410cec3aee45",
          "url": "https://github.com/uroni/hs5/commit/b6130769f3766fc47c4db6d86325984289886b02"
        },
        "date": 1752709808833,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07771691906271813,
            "unit": "iter/sec",
            "range": "stddev: 0.12310622199776693",
            "extra": "mean: 12.867211053400002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06815850445848316,
            "unit": "iter/sec",
            "range": "stddev: 0.24578945749061157",
            "extra": "mean: 14.671683423000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a4794eb71a9c11ddc653a3faeeb9c581e7581b45",
          "message": "Fix build",
          "timestamp": "2025-09-28T18:10:37+02:00",
          "tree_id": "7f76c53c5903baa3c7d8065280ed87c62a892aed",
          "url": "https://github.com/uroni/hs5/commit/a4794eb71a9c11ddc653a3faeeb9c581e7581b45"
        },
        "date": 1759076352378,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07160414279508681,
            "unit": "iter/sec",
            "range": "stddev: 0.22431199863011636",
            "extra": "mean: 13.965672389400016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05757751726231782,
            "unit": "iter/sec",
            "range": "stddev: 1.6216834961770188",
            "extra": "mean: 17.36789023819997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a4794eb71a9c11ddc653a3faeeb9c581e7581b45",
          "message": "Fix build",
          "timestamp": "2025-09-28T18:10:37+02:00",
          "tree_id": "7f76c53c5903baa3c7d8065280ed87c62a892aed",
          "url": "https://github.com/uroni/hs5/commit/a4794eb71a9c11ddc653a3faeeb9c581e7581b45"
        },
        "date": 1759076798649,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07944287671500799,
            "unit": "iter/sec",
            "range": "stddev: 0.07632842868501141",
            "extra": "mean: 12.587660988000005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06892861836293913,
            "unit": "iter/sec",
            "range": "stddev: 0.11118669630098892",
            "extra": "mean: 14.507762142199999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c88ccb84973073859876744d6ed9d4ceecc9168a",
          "message": "Handle content sha256 being set to UNSIGNED-PAYLOAD",
          "timestamp": "2025-09-28T20:00:03+02:00",
          "tree_id": "6f1019ad246db4ddc4d5ea176bc3f8d9d24eb5f7",
          "url": "https://github.com/uroni/hs5/commit/c88ccb84973073859876744d6ed9d4ceecc9168a"
        },
        "date": 1759084598528,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0747315450278305,
            "unit": "iter/sec",
            "range": "stddev: 0.0775893672781636",
            "extra": "mean: 13.381230103400025 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06647253435242528,
            "unit": "iter/sec",
            "range": "stddev: 0.13431304413772274",
            "extra": "mean: 15.043807336999999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c88ccb84973073859876744d6ed9d4ceecc9168a",
          "message": "Handle content sha256 being set to UNSIGNED-PAYLOAD",
          "timestamp": "2025-09-28T20:00:03+02:00",
          "tree_id": "6f1019ad246db4ddc4d5ea176bc3f8d9d24eb5f7",
          "url": "https://github.com/uroni/hs5/commit/c88ccb84973073859876744d6ed9d4ceecc9168a"
        },
        "date": 1759084625362,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07575531125111667,
            "unit": "iter/sec",
            "range": "stddev: 0.027819436602108907",
            "extra": "mean: 13.200394579399994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06682973590749079,
            "unit": "iter/sec",
            "range": "stddev: 0.2043253505578897",
            "extra": "mean: 14.963398948400037 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0b2ad7ca83b4821ee5d31f50bdadb3a6a90ecd21",
          "message": "Also go to multi-part upload path if uploads parameter is set",
          "timestamp": "2025-09-28T21:07:46+02:00",
          "tree_id": "500b9a4c04a438fefbbb0c7b56074266bce3fb1e",
          "url": "https://github.com/uroni/hs5/commit/0b2ad7ca83b4821ee5d31f50bdadb3a6a90ecd21"
        },
        "date": 1759086965766,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07569745277814947,
            "unit": "iter/sec",
            "range": "stddev: 0.23551784459857675",
            "extra": "mean: 13.210484148399985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06607690789971207,
            "unit": "iter/sec",
            "range": "stddev: 0.32046136426182065",
            "extra": "mean: 15.133880076799983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0b2ad7ca83b4821ee5d31f50bdadb3a6a90ecd21",
          "message": "Also go to multi-part upload path if uploads parameter is set",
          "timestamp": "2025-09-28T21:07:46+02:00",
          "tree_id": "500b9a4c04a438fefbbb0c7b56074266bce3fb1e",
          "url": "https://github.com/uroni/hs5/commit/0b2ad7ca83b4821ee5d31f50bdadb3a6a90ecd21"
        },
        "date": 1759087032008,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07419901879443995,
            "unit": "iter/sec",
            "range": "stddev: 0.08873762778873896",
            "extra": "mean: 13.477267169400012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06638389755905448,
            "unit": "iter/sec",
            "range": "stddev: 0.10495578483382517",
            "extra": "mean: 15.063894058200026 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "32f068c62fd53e2f2d3ea3458be2a672f216894d",
          "message": "Test for Last-Modified being returned",
          "timestamp": "2025-10-05T12:18:50+02:00",
          "tree_id": "a264f8a8a1c0b56445b6b4858c7d7c469ddadd66",
          "url": "https://github.com/uroni/hs5/commit/32f068c62fd53e2f2d3ea3458be2a672f216894d"
        },
        "date": 1759660063137,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07346890852382901,
            "unit": "iter/sec",
            "range": "stddev: 0.14221775312403862",
            "extra": "mean: 13.611199895200002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.062110291910448374,
            "unit": "iter/sec",
            "range": "stddev: 0.23840082939917556",
            "extra": "mean: 16.100391243399987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4c7db4b4158e50e7c4116d8eeec8da8e3e89ea29",
          "message": "Update version",
          "timestamp": "2025-10-05T12:20:22+02:00",
          "tree_id": "f685e8c429205551dd3e17836320ac222b2e6b11",
          "url": "https://github.com/uroni/hs5/commit/4c7db4b4158e50e7c4116d8eeec8da8e3e89ea29"
        },
        "date": 1759660118799,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07398865959897878,
            "unit": "iter/sec",
            "range": "stddev: 0.08224271768781649",
            "extra": "mean: 13.515584758800014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0653245243058315,
            "unit": "iter/sec",
            "range": "stddev: 0.1911196878136866",
            "extra": "mean: 15.308186483200007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4c7db4b4158e50e7c4116d8eeec8da8e3e89ea29",
          "message": "Update version",
          "timestamp": "2025-10-05T12:20:22+02:00",
          "tree_id": "f685e8c429205551dd3e17836320ac222b2e6b11",
          "url": "https://github.com/uroni/hs5/commit/4c7db4b4158e50e7c4116d8eeec8da8e3e89ea29"
        },
        "date": 1759660670311,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06994679817055581,
            "unit": "iter/sec",
            "range": "stddev: 0.16644980316547134",
            "extra": "mean: 14.296580060199972 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06305187107840468,
            "unit": "iter/sec",
            "range": "stddev: 0.22402725146125302",
            "extra": "mean: 15.85995756980003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8eeef7df1177c29885ef1f03730ceac2ee9a6a47",
          "message": "Don't use epoll_pwait2\n\nDoesn't work on Linux < 5.11",
          "timestamp": "2025-10-11T19:45:00+02:00",
          "tree_id": "a83b340ba9337a21c17a8c561b6250facb27fae2",
          "url": "https://github.com/uroni/hs5/commit/8eeef7df1177c29885ef1f03730ceac2ee9a6a47"
        },
        "date": 1760205243101,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.075890860235325,
            "unit": "iter/sec",
            "range": "stddev: 0.1603989312377246",
            "extra": "mean: 13.176817299200001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06518064869183654,
            "unit": "iter/sec",
            "range": "stddev: 0.06463537464344574",
            "extra": "mean: 15.341976799400026 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a9b445710129673056807db35ec7a8ccf33e56a3",
          "message": "Increment version",
          "timestamp": "2025-10-11T20:29:55+02:00",
          "tree_id": "ac1b1fd682d2e61d2d2799ba7cf76952a09af34c",
          "url": "https://github.com/uroni/hs5/commit/a9b445710129673056807db35ec7a8ccf33e56a3"
        },
        "date": 1760211490631,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0716136572592727,
            "unit": "iter/sec",
            "range": "stddev: 0.16109293079067197",
            "extra": "mean: 13.96381693480007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06648068357448915,
            "unit": "iter/sec",
            "range": "stddev: 0.24228274271973918",
            "extra": "mean: 15.041963262599984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a9b445710129673056807db35ec7a8ccf33e56a3",
          "message": "Increment version",
          "timestamp": "2025-10-11T20:29:55+02:00",
          "tree_id": "ac1b1fd682d2e61d2d2799ba7cf76952a09af34c",
          "url": "https://github.com/uroni/hs5/commit/a9b445710129673056807db35ec7a8ccf33e56a3"
        },
        "date": 1760211519620,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07583151486251541,
            "unit": "iter/sec",
            "range": "stddev: 0.11229062250209801",
            "extra": "mean: 13.187129412000104 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06853871572920779,
            "unit": "iter/sec",
            "range": "stddev: 0.20832105727685254",
            "extra": "mean: 14.59029381220007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b85fd17525d97833a21f4463090487d3a7c407d2",
          "message": "Improve write error handling",
          "timestamp": "2025-10-12T12:27:26+02:00",
          "tree_id": "da02d1890673f3335ce81e96940f7fe3dff300f1",
          "url": "https://github.com/uroni/hs5/commit/b85fd17525d97833a21f4463090487d3a7c407d2"
        },
        "date": 1760265379172,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07629484485382028,
            "unit": "iter/sec",
            "range": "stddev: 0.049977700901608",
            "extra": "mean: 13.107045461799999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06559028385520889,
            "unit": "iter/sec",
            "range": "stddev: 0.1361748339696308",
            "extra": "mean: 15.246160577800037 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9e5231226a6ee39e79b3eaeae4a6331423f813fb",
          "message": "Fix arm release build",
          "timestamp": "2025-10-12T12:39:23+02:00",
          "tree_id": "c0ffb0792d017e1cd637a41b5c1473ace8e628b5",
          "url": "https://github.com/uroni/hs5/commit/9e5231226a6ee39e79b3eaeae4a6331423f813fb"
        },
        "date": 1760266106256,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06790668500726343,
            "unit": "iter/sec",
            "range": "stddev: 0.2593327021049957",
            "extra": "mean: 14.726090662399997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06147510270922382,
            "unit": "iter/sec",
            "range": "stddev: 0.2385834896975967",
            "extra": "mean: 16.26674793420001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a19b81d5ebcf646ebbf9bea0fd01b42afb526ecb",
          "message": "Remove weird import",
          "timestamp": "2025-10-12T14:45:52+02:00",
          "tree_id": "5bfa59a88fdd8043f60f2f10b409339e60b1bf8a",
          "url": "https://github.com/uroni/hs5/commit/a19b81d5ebcf646ebbf9bea0fd01b42afb526ecb"
        },
        "date": 1760273703094,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07441800487333392,
            "unit": "iter/sec",
            "range": "stddev: 0.19364634329580122",
            "extra": "mean: 13.437608300599958 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06550222398288197,
            "unit": "iter/sec",
            "range": "stddev: 0.3368577073194423",
            "extra": "mean: 15.266657209400023 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a19b81d5ebcf646ebbf9bea0fd01b42afb526ecb",
          "message": "Remove weird import",
          "timestamp": "2025-10-12T14:45:52+02:00",
          "tree_id": "5bfa59a88fdd8043f60f2f10b409339e60b1bf8a",
          "url": "https://github.com/uroni/hs5/commit/a19b81d5ebcf646ebbf9bea0fd01b42afb526ecb"
        },
        "date": 1760274063716,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07601461235789406,
            "unit": "iter/sec",
            "range": "stddev: 0.12552069796726792",
            "extra": "mean: 13.155365382799994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.057083581916729714,
            "unit": "iter/sec",
            "range": "stddev: 1.2215150246581952",
            "extra": "mean: 17.518171888000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "dc25372f9e693c3948798f37bf19b8fbc5ff61d3",
          "message": "Increment version",
          "timestamp": "2025-10-23T23:44:58+02:00",
          "tree_id": "a90b2e94c9332571276d1b58bd82505717119b73",
          "url": "https://github.com/uroni/hs5/commit/dc25372f9e693c3948798f37bf19b8fbc5ff61d3"
        },
        "date": 1761256440955,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07635481811587207,
            "unit": "iter/sec",
            "range": "stddev: 0.16678124181308931",
            "extra": "mean: 13.096750469400012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06584202633008096,
            "unit": "iter/sec",
            "range": "stddev: 0.20959241402019557",
            "extra": "mean: 15.187867927800005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "dc25372f9e693c3948798f37bf19b8fbc5ff61d3",
          "message": "Increment version",
          "timestamp": "2025-10-23T23:44:58+02:00",
          "tree_id": "a90b2e94c9332571276d1b58bd82505717119b73",
          "url": "https://github.com/uroni/hs5/commit/dc25372f9e693c3948798f37bf19b8fbc5ff61d3"
        },
        "date": 1761256452678,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07620762919990935,
            "unit": "iter/sec",
            "range": "stddev: 0.13625382040298029",
            "extra": "mean: 13.12204579119999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06699162308281573,
            "unit": "iter/sec",
            "range": "stddev: 0.1763807618516994",
            "extra": "mean: 14.9272394664 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "49a9b36839d9be14e7ee9a1b70259252e7fbc098",
          "message": "Increment version",
          "timestamp": "2025-10-24T00:15:08+02:00",
          "tree_id": "9b9a3cf14b75a3084b50abe917d6ee71e12ff9a2",
          "url": "https://github.com/uroni/hs5/commit/49a9b36839d9be14e7ee9a1b70259252e7fbc098"
        },
        "date": 1761258223849,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07850215473536239,
            "unit": "iter/sec",
            "range": "stddev: 0.16697171026957106",
            "extra": "mean: 12.738503845799993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06711788206867081,
            "unit": "iter/sec",
            "range": "stddev: 0.19802760508288084",
            "extra": "mean: 14.899159049400021 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "49a9b36839d9be14e7ee9a1b70259252e7fbc098",
          "message": "Increment version",
          "timestamp": "2025-10-24T00:15:08+02:00",
          "tree_id": "9b9a3cf14b75a3084b50abe917d6ee71e12ff9a2",
          "url": "https://github.com/uroni/hs5/commit/49a9b36839d9be14e7ee9a1b70259252e7fbc098"
        },
        "date": 1761258286195,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07585883058447582,
            "unit": "iter/sec",
            "range": "stddev: 0.2380013319869431",
            "extra": "mean: 13.182380907999994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06579739524819751,
            "unit": "iter/sec",
            "range": "stddev: 0.2187528393890321",
            "extra": "mean: 15.198170022199998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5925327e877097fcca482d1c6306191db1a1cea8",
          "message": "Add section about WAL",
          "timestamp": "2025-11-09T14:24:56+01:00",
          "tree_id": "becaf662a18f2777d8890632e7d00ad412bf2b4d",
          "url": "https://github.com/uroni/hs5/commit/5925327e877097fcca482d1c6306191db1a1cea8"
        },
        "date": 1762804140078,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07171314126702802,
            "unit": "iter/sec",
            "range": "stddev: 0.6318161094721969",
            "extra": "mean: 13.944445639000003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06452801190728179,
            "unit": "iter/sec",
            "range": "stddev: 0.28347794703205825",
            "extra": "mean: 15.497145664999994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5925327e877097fcca482d1c6306191db1a1cea8",
          "message": "Add section about WAL",
          "timestamp": "2025-11-09T14:24:56+01:00",
          "tree_id": "becaf662a18f2777d8890632e7d00ad412bf2b4d",
          "url": "https://github.com/uroni/hs5/commit/5925327e877097fcca482d1c6306191db1a1cea8"
        },
        "date": 1762807077499,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07850225967452124,
            "unit": "iter/sec",
            "range": "stddev: 0.14608976968968945",
            "extra": "mean: 12.738486817399997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06959080571901115,
            "unit": "iter/sec",
            "range": "stddev: 0.14957276022653618",
            "extra": "mean: 14.369714356200006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "df2167e9d442052bcc7f6741417db44561c4c972",
          "message": "Test doing many simultaneous range downloads",
          "timestamp": "2025-11-11T20:00:12+01:00",
          "tree_id": "dadcf8a2fff1d17f656671fb55d8342e1f93342b",
          "url": "https://github.com/uroni/hs5/commit/df2167e9d442052bcc7f6741417db44561c4c972"
        },
        "date": 1762888113131,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07290417712340726,
            "unit": "iter/sec",
            "range": "stddev: 0.2805919456818799",
            "extra": "mean: 13.716635170400014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06606066609232752,
            "unit": "iter/sec",
            "range": "stddev: 0.2871446305493628",
            "extra": "mean: 15.137600922800004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "be30fa1d206e6af4c1ebd6bb17893a0c8cb742cc",
          "message": "Increment version",
          "timestamp": "2025-11-11T20:01:07+01:00",
          "tree_id": "ef3f219c5a7646302c6cb7a20436854129264902",
          "url": "https://github.com/uroni/hs5/commit/be30fa1d206e6af4c1ebd6bb17893a0c8cb742cc"
        },
        "date": 1762888234747,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06736410543404282,
            "unit": "iter/sec",
            "range": "stddev: 0.04865914497341481",
            "extra": "mean: 14.844700951000004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0611859086094261,
            "unit": "iter/sec",
            "range": "stddev: 0.11159220342520741",
            "extra": "mean: 16.343632426599992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "be30fa1d206e6af4c1ebd6bb17893a0c8cb742cc",
          "message": "Increment version",
          "timestamp": "2025-11-11T20:01:07+01:00",
          "tree_id": "ef3f219c5a7646302c6cb7a20436854129264902",
          "url": "https://github.com/uroni/hs5/commit/be30fa1d206e6af4c1ebd6bb17893a0c8cb742cc"
        },
        "date": 1762892434459,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09041384201579929,
            "unit": "iter/sec",
            "range": "stddev: 0.10814146042020302",
            "extra": "mean: 11.060253360599983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07988895203031153,
            "unit": "iter/sec",
            "range": "stddev: 0.15635048540220953",
            "extra": "mean: 12.517375364000008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "312f12ccfe5cea75d04bcba83372177533d33764",
          "message": "Fix build issue",
          "timestamp": "2025-11-11T23:09:43+01:00",
          "tree_id": "d3927b72fe8191c426d9983e6937fbf9489c812c",
          "url": "https://github.com/uroni/hs5/commit/312f12ccfe5cea75d04bcba83372177533d33764"
        },
        "date": 1762899462790,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07828333990509853,
            "unit": "iter/sec",
            "range": "stddev: 0.18221965044634583",
            "extra": "mean: 12.774110062400018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06880564678675885,
            "unit": "iter/sec",
            "range": "stddev: 0.20808006528292441",
            "extra": "mean: 14.533690862599997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "312f12ccfe5cea75d04bcba83372177533d33764",
          "message": "Fix build issue",
          "timestamp": "2025-11-11T23:09:43+01:00",
          "tree_id": "d3927b72fe8191c426d9983e6937fbf9489c812c",
          "url": "https://github.com/uroni/hs5/commit/312f12ccfe5cea75d04bcba83372177533d33764"
        },
        "date": 1762899560072,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07235333586744196,
            "unit": "iter/sec",
            "range": "stddev: 0.1814103283990351",
            "extra": "mean: 13.821062816399968 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06545433839671967,
            "unit": "iter/sec",
            "range": "stddev: 0.23105411845947296",
            "extra": "mean: 15.277826107400028 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "977af7d011fa998ac7c54796a367208f9fa5849b",
          "message": "Try using default linker",
          "timestamp": "2025-11-11T23:40:57+01:00",
          "tree_id": "c247d5121bb52632667ada09aa6a2183d6e8c284",
          "url": "https://github.com/uroni/hs5/commit/977af7d011fa998ac7c54796a367208f9fa5849b"
        },
        "date": 1762901391120,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07169212408353662,
            "unit": "iter/sec",
            "range": "stddev: 0.3019571925481245",
            "extra": "mean: 13.94853357720001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06487203892015916,
            "unit": "iter/sec",
            "range": "stddev: 0.2728818226193208",
            "extra": "mean: 15.414961771599986 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "977af7d011fa998ac7c54796a367208f9fa5849b",
          "message": "Try using default linker",
          "timestamp": "2025-11-11T23:40:57+01:00",
          "tree_id": "c247d5121bb52632667ada09aa6a2183d6e8c284",
          "url": "https://github.com/uroni/hs5/commit/977af7d011fa998ac7c54796a367208f9fa5849b"
        },
        "date": 1762901397918,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06987584865218112,
            "unit": "iter/sec",
            "range": "stddev: 0.13613281151568687",
            "extra": "mean: 14.311096312799998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06371644398204446,
            "unit": "iter/sec",
            "range": "stddev: 0.2355232111813353",
            "extra": "mean: 15.694535625399999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "977af7d011fa998ac7c54796a367208f9fa5849b",
          "message": "Try using default linker",
          "timestamp": "2025-11-11T23:40:57+01:00",
          "tree_id": "c247d5121bb52632667ada09aa6a2183d6e8c284",
          "url": "https://github.com/uroni/hs5/commit/977af7d011fa998ac7c54796a367208f9fa5849b"
        },
        "date": 1762902073354,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07966318109031002,
            "unit": "iter/sec",
            "range": "stddev: 0.38451246424270064",
            "extra": "mean: 12.552850467599978 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06881152356263985,
            "unit": "iter/sec",
            "range": "stddev: 0.38236734143133444",
            "extra": "mean: 14.532449628000018 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "78ced7f66635ffa984567cb3257c2514be057244",
          "message": "Increment version",
          "timestamp": "2025-11-11T23:51:59+01:00",
          "tree_id": "525ff74cb42edef7df3deb0073ea33d503cdd593",
          "url": "https://github.com/uroni/hs5/commit/78ced7f66635ffa984567cb3257c2514be057244"
        },
        "date": 1762902169217,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07531957886606361,
            "unit": "iter/sec",
            "range": "stddev: 0.17272822499000298",
            "extra": "mean: 13.276760372999979 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06819528550180112,
            "unit": "iter/sec",
            "range": "stddev: 0.19053422906155798",
            "extra": "mean: 14.6637702686 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "78ced7f66635ffa984567cb3257c2514be057244",
          "message": "Increment version",
          "timestamp": "2025-11-11T23:51:59+01:00",
          "tree_id": "525ff74cb42edef7df3deb0073ea33d503cdd593",
          "url": "https://github.com/uroni/hs5/commit/78ced7f66635ffa984567cb3257c2514be057244"
        },
        "date": 1762902187952,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07610499973298676,
            "unit": "iter/sec",
            "range": "stddev: 0.1294908352818151",
            "extra": "mean: 13.139741193199985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06728182003674069,
            "unit": "iter/sec",
            "range": "stddev: 0.19514138477113568",
            "extra": "mean: 14.86285596099999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3669468130fad1b8efaca161bc97145694456a2a",
          "message": "Fix setting up data-only WAL mode",
          "timestamp": "2025-11-12T00:11:59+01:00",
          "tree_id": "6ea37c84dd809bcef765788de9cbc2832299f253",
          "url": "https://github.com/uroni/hs5/commit/3669468130fad1b8efaca161bc97145694456a2a"
        },
        "date": 1762903245079,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07369174091451013,
            "unit": "iter/sec",
            "range": "stddev: 0.09761886522429555",
            "extra": "mean: 13.570041738600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06573569109872401,
            "unit": "iter/sec",
            "range": "stddev: 0.2612045871924903",
            "extra": "mean: 15.21243609500001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3669468130fad1b8efaca161bc97145694456a2a",
          "message": "Fix setting up data-only WAL mode",
          "timestamp": "2025-11-12T00:11:59+01:00",
          "tree_id": "6ea37c84dd809bcef765788de9cbc2832299f253",
          "url": "https://github.com/uroni/hs5/commit/3669468130fad1b8efaca161bc97145694456a2a"
        },
        "date": 1762903266491,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07260629215976475,
            "unit": "iter/sec",
            "range": "stddev: 0.1440222847159129",
            "extra": "mean: 13.772911000599981 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0655411273503943,
            "unit": "iter/sec",
            "range": "stddev: 0.2134706559179316",
            "extra": "mean: 15.257595351600003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9ace96b97d6e1876e398c8854664ae584153f66d",
          "message": "Increment version",
          "timestamp": "2025-11-13T20:17:11+01:00",
          "tree_id": "4831cf665f727cdbf31aa85fe4fded978ebf8819",
          "url": "https://github.com/uroni/hs5/commit/9ace96b97d6e1876e398c8854664ae584153f66d"
        },
        "date": 1763062664224,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07650284139653048,
            "unit": "iter/sec",
            "range": "stddev: 0.07266611518842248",
            "extra": "mean: 13.071409920800033 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06663472903018942,
            "unit": "iter/sec",
            "range": "stddev: 0.31582048690432224",
            "extra": "mean: 15.007189412399976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9ace96b97d6e1876e398c8854664ae584153f66d",
          "message": "Increment version",
          "timestamp": "2025-11-13T20:17:11+01:00",
          "tree_id": "4831cf665f727cdbf31aa85fe4fded978ebf8819",
          "url": "https://github.com/uroni/hs5/commit/9ace96b97d6e1876e398c8854664ae584153f66d"
        },
        "date": 1763062783003,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07242115553111814,
            "unit": "iter/sec",
            "range": "stddev: 0.1907824935916389",
            "extra": "mean: 13.808119915600036 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06431267822976708,
            "unit": "iter/sec",
            "range": "stddev: 0.25808651617347",
            "extra": "mean: 15.549033682399976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5893084caccb2d4a97f1d6c74e5022908ed4bd14",
          "message": "Set thread names",
          "timestamp": "2025-11-15T12:17:45+01:00",
          "tree_id": "61bb622f94ec64b7bd4e234a3ebdc16cf21fe1be",
          "url": "https://github.com/uroni/hs5/commit/5893084caccb2d4a97f1d6c74e5022908ed4bd14"
        },
        "date": 1763205954238,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07922001833456128,
            "unit": "iter/sec",
            "range": "stddev: 0.08223393915044828",
            "extra": "mean: 12.623072059599997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07295380615581827,
            "unit": "iter/sec",
            "range": "stddev: 0.1828972859727485",
            "extra": "mean: 13.707304014600027 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f1a7b3430f574dfdb99cb2a0c9e2c7c5329498f1",
          "message": "Revert debugging change",
          "timestamp": "2025-11-26T22:23:10+01:00",
          "tree_id": "f74661ab71d09ad2eb68f018513c68803dcade1e",
          "url": "https://github.com/uroni/hs5/commit/f1a7b3430f574dfdb99cb2a0c9e2c7c5329498f1"
        },
        "date": 1764192798076,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07721674497586987,
            "unit": "iter/sec",
            "range": "stddev: 0.1306374125157109",
            "extra": "mean: 12.950558849799984 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0671784796054103,
            "unit": "iter/sec",
            "range": "stddev: 0.12656850647013293",
            "extra": "mean: 14.885719442800006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f1a7b3430f574dfdb99cb2a0c9e2c7c5329498f1",
          "message": "Revert debugging change",
          "timestamp": "2025-11-26T22:23:10+01:00",
          "tree_id": "f74661ab71d09ad2eb68f018513c68803dcade1e",
          "url": "https://github.com/uroni/hs5/commit/f1a7b3430f574dfdb99cb2a0c9e2c7c5329498f1"
        },
        "date": 1764193826583,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07831024020331116,
            "unit": "iter/sec",
            "range": "stddev: 0.08407240079250283",
            "extra": "mean: 12.769722036400003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06934630299544772,
            "unit": "iter/sec",
            "range": "stddev: 0.15144931387424487",
            "extra": "mean: 14.420379411800013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e51928d4753751ea9ddc3b1f314f2744c1ae72cd",
          "message": "Add debug launch config",
          "timestamp": "2025-11-30T20:46:43+01:00",
          "tree_id": "25c91c718d23bca3858ae3c3ade3aa7d47154366",
          "url": "https://github.com/uroni/hs5/commit/e51928d4753751ea9ddc3b1f314f2744c1ae72cd"
        },
        "date": 1764532470719,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07701754721642266,
            "unit": "iter/sec",
            "range": "stddev: 0.05193098102760953",
            "extra": "mean: 12.984054103799963 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06735311280347357,
            "unit": "iter/sec",
            "range": "stddev: 0.11276442194018156",
            "extra": "mean: 14.84712373900004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e51928d4753751ea9ddc3b1f314f2744c1ae72cd",
          "message": "Add debug launch config",
          "timestamp": "2025-11-30T20:46:43+01:00",
          "tree_id": "25c91c718d23bca3858ae3c3ade3aa7d47154366",
          "url": "https://github.com/uroni/hs5/commit/e51928d4753751ea9ddc3b1f314f2744c1ae72cd"
        },
        "date": 1764533236586,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07161144928072741,
            "unit": "iter/sec",
            "range": "stddev: 0.3739795295710987",
            "extra": "mean: 13.964247477799995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06314621721802934,
            "unit": "iter/sec",
            "range": "stddev: 0.24455536386420598",
            "extra": "mean: 15.836261363799997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "395e2cc0bf0749b9deb09d750c7ecf06abbd844c",
          "message": "Decrement pending items when it is not the last pending item",
          "timestamp": "2025-12-01T20:37:36+01:00",
          "tree_id": "ca1a3bdaba0e253f459532446b8a95079b51bf49",
          "url": "https://github.com/uroni/hs5/commit/395e2cc0bf0749b9deb09d750c7ecf06abbd844c"
        },
        "date": 1764620285017,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07459105885172096,
            "unit": "iter/sec",
            "range": "stddev: 0.09763336099185138",
            "extra": "mean: 13.406432559000041 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06611646284620107,
            "unit": "iter/sec",
            "range": "stddev: 0.1701177513906117",
            "extra": "mean: 15.124826056199982 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "395e2cc0bf0749b9deb09d750c7ecf06abbd844c",
          "message": "Decrement pending items when it is not the last pending item",
          "timestamp": "2025-12-01T20:37:36+01:00",
          "tree_id": "ca1a3bdaba0e253f459532446b8a95079b51bf49",
          "url": "https://github.com/uroni/hs5/commit/395e2cc0bf0749b9deb09d750c7ecf06abbd844c"
        },
        "date": 1764620326794,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07249114325524461,
            "unit": "iter/sec",
            "range": "stddev: 0.15450318740714275",
            "extra": "mean: 13.79478864720004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0637539790679624,
            "unit": "iter/sec",
            "range": "stddev: 0.12444284324572491",
            "extra": "mean: 15.6852954846001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a553f24c471cd2ce29ced3d4f3bb52b6a51dd648",
          "message": "Write wal file header in correct circumstances",
          "timestamp": "2025-12-01T21:54:55+01:00",
          "tree_id": "71af3ffc6adf93bf53c31638d335c18fd96a989d",
          "url": "https://github.com/uroni/hs5/commit/a553f24c471cd2ce29ced3d4f3bb52b6a51dd648"
        },
        "date": 1764622994280,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07371894944550458,
            "unit": "iter/sec",
            "range": "stddev: 0.1488012352457825",
            "extra": "mean: 13.565033244799997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06622881752780835,
            "unit": "iter/sec",
            "range": "stddev: 0.09499801215705589",
            "extra": "mean: 15.099167361399997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a553f24c471cd2ce29ced3d4f3bb52b6a51dd648",
          "message": "Write wal file header in correct circumstances",
          "timestamp": "2025-12-01T21:54:55+01:00",
          "tree_id": "71af3ffc6adf93bf53c31638d335c18fd96a989d",
          "url": "https://github.com/uroni/hs5/commit/a553f24c471cd2ce29ced3d4f3bb52b6a51dd648"
        },
        "date": 1764623006235,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07432101509154039,
            "unit": "iter/sec",
            "range": "stddev: 0.08368942885767901",
            "extra": "mean: 13.455144534400006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06676465232826134,
            "unit": "iter/sec",
            "range": "stddev: 0.23759939250294224",
            "extra": "mean: 14.977985582600002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "19fb154fbee1baa8eb7a22d5eaa31cf7cd055fab",
          "message": "URL decode object paths if necessary",
          "timestamp": "2025-12-04T22:29:11+01:00",
          "tree_id": "b37f70c21cdb4ddfa592189669ac12f5355828b3",
          "url": "https://github.com/uroni/hs5/commit/19fb154fbee1baa8eb7a22d5eaa31cf7cd055fab"
        },
        "date": 1764884280228,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07765626953572086,
            "unit": "iter/sec",
            "range": "stddev: 0.12919731592707218",
            "extra": "mean: 12.877260341999989 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06902390165030896,
            "unit": "iter/sec",
            "range": "stddev: 0.11016571001394478",
            "extra": "mean: 14.487735061199976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "19fb154fbee1baa8eb7a22d5eaa31cf7cd055fab",
          "message": "URL decode object paths if necessary",
          "timestamp": "2025-12-04T22:29:11+01:00",
          "tree_id": "b37f70c21cdb4ddfa592189669ac12f5355828b3",
          "url": "https://github.com/uroni/hs5/commit/19fb154fbee1baa8eb7a22d5eaa31cf7cd055fab"
        },
        "date": 1764884405817,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07380014576747365,
            "unit": "iter/sec",
            "range": "stddev: 0.08626092087526889",
            "extra": "mean: 13.550108737600022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0656578525060397,
            "unit": "iter/sec",
            "range": "stddev: 0.28639555644506254",
            "extra": "mean: 15.230470717999992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4457133406edf58879138e3eb3a2421d0bb46197",
          "message": "Remove obsolete abort code\n\nReplaced by keeping track\nof parts per upload in db",
          "timestamp": "2026-01-22T14:02:13+01:00",
          "tree_id": "a27f89a449b2d766163bae4ddbf688054a1ef1b0",
          "url": "https://github.com/uroni/hs5/commit/4457133406edf58879138e3eb3a2421d0bb46197"
        },
        "date": 1769090192649,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.074685994068179,
            "unit": "iter/sec",
            "range": "stddev: 0.16887067711235926",
            "extra": "mean: 13.389391310600013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06507771602472995,
            "unit": "iter/sec",
            "range": "stddev: 0.26132071588425526",
            "extra": "mean: 15.366243025800008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4457133406edf58879138e3eb3a2421d0bb46197",
          "message": "Remove obsolete abort code\n\nReplaced by keeping track\nof parts per upload in db",
          "timestamp": "2026-01-22T14:02:13+01:00",
          "tree_id": "a27f89a449b2d766163bae4ddbf688054a1ef1b0",
          "url": "https://github.com/uroni/hs5/commit/4457133406edf58879138e3eb3a2421d0bb46197"
        },
        "date": 1769091572614,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.075838312341263,
            "unit": "iter/sec",
            "range": "stddev: 0.13023903984804713",
            "extra": "mean: 13.185947433800004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06708154137488373,
            "unit": "iter/sec",
            "range": "stddev: 0.16839264335748913",
            "extra": "mean: 14.907230506399992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e6713a8c941a705ae244e672cadca2534504091b",
          "message": "Add feature to create initial buckets via params",
          "timestamp": "2026-02-13T10:53:08+01:00",
          "tree_id": "276fd859af986b1d3405aecf97aa017767f8d329",
          "url": "https://github.com/uroni/hs5/commit/e6713a8c941a705ae244e672cadca2534504091b"
        },
        "date": 1770977067281,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06674100840273099,
            "unit": "iter/sec",
            "range": "stddev: 0.17322586664615772",
            "extra": "mean: 14.983291741200015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.060110334260532375,
            "unit": "iter/sec",
            "range": "stddev: 0.10705622033253585",
            "extra": "mean: 16.63607451700009 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e6713a8c941a705ae244e672cadca2534504091b",
          "message": "Add feature to create initial buckets via params",
          "timestamp": "2026-02-13T10:53:08+01:00",
          "tree_id": "276fd859af986b1d3405aecf97aa017767f8d329",
          "url": "https://github.com/uroni/hs5/commit/e6713a8c941a705ae244e672cadca2534504091b"
        },
        "date": 1770977595822,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07301817741480032,
            "unit": "iter/sec",
            "range": "stddev: 0.058209303539430636",
            "extra": "mean: 13.695219949399974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06429441493898894,
            "unit": "iter/sec",
            "range": "stddev: 0.036886870974626625",
            "extra": "mean: 15.553450497199993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9733ff305c011d9db89a1c37876caf234c120753",
          "message": "Fix title",
          "timestamp": "2026-02-14T21:28:40+01:00",
          "tree_id": "f9395f22f98203caeb70a2d6ee6739357b313d9c",
          "url": "https://github.com/uroni/hs5/commit/9733ff305c011d9db89a1c37876caf234c120753"
        },
        "date": 1771101491902,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07938095196694987,
            "unit": "iter/sec",
            "range": "stddev: 0.0848421139336011",
            "extra": "mean: 12.597480569599975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07215081183748812,
            "unit": "iter/sec",
            "range": "stddev: 0.13552186076149036",
            "extra": "mean: 13.859857907800006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "79f797d6a7b2b9d2e725bb9b1c7c0016f3846232",
          "message": "Add tasks for homepage",
          "timestamp": "2026-02-15T13:59:47+01:00",
          "tree_id": "30a049abb66d87c72c6e14ec587d630f0eeab04b",
          "url": "https://github.com/uroni/hs5/commit/79f797d6a7b2b9d2e725bb9b1c7c0016f3846232"
        },
        "date": 1771160943635,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08074803365353903,
            "unit": "iter/sec",
            "range": "stddev: 0.05426775055610147",
            "extra": "mean: 12.384202497000024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06906688187112507,
            "unit": "iter/sec",
            "range": "stddev: 0.4505130861419684",
            "extra": "mean: 14.47871936460001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6ae0729e3c5c8feb677bf7b7306e58d39f3ee0d0",
          "message": "Use working-directory instead of cwd",
          "timestamp": "2026-02-15T14:12:07+01:00",
          "tree_id": "922c9f959a5b324fd79895b8015a869de5281a07",
          "url": "https://github.com/uroni/hs5/commit/6ae0729e3c5c8feb677bf7b7306e58d39f3ee0d0"
        },
        "date": 1771161732637,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06310217211161594,
            "unit": "iter/sec",
            "range": "stddev: 0.16369391400423647",
            "extra": "mean: 15.847315021600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05727647627114675,
            "unit": "iter/sec",
            "range": "stddev: 0.24977862820776148",
            "extra": "mean: 17.459174605399983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad94f808ba52a01c9669a3e702a2848869fb706e",
          "message": "Enhance GitHub Actions workflow for Jekyll site\n\nUpdated workflow name for clarity and added Jekyll dependency installation step.",
          "timestamp": "2026-02-15T14:14:59+01:00",
          "tree_id": "20b4b3303c23a320df1e20b78d7262c29b7f4e02",
          "url": "https://github.com/uroni/hs5/commit/ad94f808ba52a01c9669a3e702a2848869fb706e"
        },
        "date": 1771161836586,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07147832490915193,
            "unit": "iter/sec",
            "range": "stddev: 0.1800340075009541",
            "extra": "mean: 13.990255105600022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06364009354417773,
            "unit": "iter/sec",
            "range": "stddev: 0.07490604686050625",
            "extra": "mean: 15.713364709400048 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76cb0624353f8ebf0a4b52c77c6e7012daf94c50",
          "message": "Change site URL in _config.yml\n\nUpdated the site URL in the configuration file.",
          "timestamp": "2026-02-15T14:17:00+01:00",
          "tree_id": "a1fe8527e680e31904f2f952dd4498d296e5a9e2",
          "url": "https://github.com/uroni/hs5/commit/76cb0624353f8ebf0a4b52c77c6e7012daf94c50"
        },
        "date": 1771161956267,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06944776530154388,
            "unit": "iter/sec",
            "range": "stddev: 0.3663090280099812",
            "extra": "mean: 14.399311419999993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05776303646587591,
            "unit": "iter/sec",
            "range": "stddev: 0.29262767665043155",
            "extra": "mean: 17.312109286200005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a0e1710a3e9852e5c64377ed939fe933ad92fb3",
          "message": "Disable site testing in pages-deploy.yml\n\nComment out the Test site step in the deployment workflow.",
          "timestamp": "2026-02-15T14:19:03+01:00",
          "tree_id": "ae7cfd2c8c12283559302df77c2ac3449738ddcd",
          "url": "https://github.com/uroni/hs5/commit/5a0e1710a3e9852e5c64377ed939fe933ad92fb3"
        },
        "date": 1771162084162,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07208349921801478,
            "unit": "iter/sec",
            "range": "stddev: 0.22902766847008782",
            "extra": "mean: 13.872800444600012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06443241917818374,
            "unit": "iter/sec",
            "range": "stddev: 0.16548919595067993",
            "extra": "mean: 15.520137420799983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5c3c8bf87d575415bbdc62b0bc26ac7d4df8d08",
          "message": "Update artifact path for GitHub Pages deployment",
          "timestamp": "2026-02-15T14:22:16+01:00",
          "tree_id": "b05962132becd6980f4fbd05b57264b85a9e4b1d",
          "url": "https://github.com/uroni/hs5/commit/f5c3c8bf87d575415bbdc62b0bc26ac7d4df8d08"
        },
        "date": 1771162300368,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06982123228460416,
            "unit": "iter/sec",
            "range": "stddev: 0.061914495008349724",
            "extra": "mean: 14.322290903199995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06219008340217266,
            "unit": "iter/sec",
            "range": "stddev: 0.11913986413485801",
            "extra": "mean: 16.07973402340001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3000ce09109b7095030cf70f2b96e66dccf01020",
          "message": "Modify Jekyll build command and artifact upload path\n\nUpdated Jekyll build command to use new baseurl and changed artifact path.",
          "timestamp": "2026-02-15T14:27:33+01:00",
          "tree_id": "84459e91b0486746bfa926ee05b93fe976d553ac",
          "url": "https://github.com/uroni/hs5/commit/3000ce09109b7095030cf70f2b96e66dccf01020"
        },
        "date": 1771162596873,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07104492571187006,
            "unit": "iter/sec",
            "range": "stddev: 0.38054190134320265",
            "extra": "mean: 14.075600614399992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06377811803438325,
            "unit": "iter/sec",
            "range": "stddev: 0.24308939921075481",
            "extra": "mean: 15.679358858800015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "610c1cde3d621289bbfd868399c23cdd0477c7ec",
          "message": "Change site URL in configuration\n\nUpdate the site URL to include the '/hs5' path.",
          "timestamp": "2026-02-15T14:31:02+01:00",
          "tree_id": "7329419aced596199e63312b6bb213a9d3f1ad97",
          "url": "https://github.com/uroni/hs5/commit/610c1cde3d621289bbfd868399c23cdd0477c7ec"
        },
        "date": 1771162762727,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07027095145263963,
            "unit": "iter/sec",
            "range": "stddev: 0.8410365630197427",
            "extra": "mean: 14.230631282600006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06428914372579697,
            "unit": "iter/sec",
            "range": "stddev: 0.04265543136345702",
            "extra": "mean: 15.554725760000053 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c08fffab7c3a9175663293fbf409a74cc53feb4d",
          "message": "Delete zone identifier files",
          "timestamp": "2026-02-15T14:36:04+01:00",
          "tree_id": "f253e4e00cf46da5678689d372d97ce51bae9ce1",
          "url": "https://github.com/uroni/hs5/commit/c08fffab7c3a9175663293fbf409a74cc53feb4d"
        },
        "date": 1771163153546,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07206454122935003,
            "unit": "iter/sec",
            "range": "stddev: 0.10798723565107922",
            "extra": "mean: 13.876449956399995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06078598924367984,
            "unit": "iter/sec",
            "range": "stddev: 0.22861139007545173",
            "extra": "mean: 16.45115942740002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5a26e1cd90528eeebcb0b2195e69d3ed324aed34",
          "message": "Change domain",
          "timestamp": "2026-02-15T15:05:47+01:00",
          "tree_id": "fb774e0511dce8a35d3d49537e7515b6a5edc20d",
          "url": "https://github.com/uroni/hs5/commit/5a26e1cd90528eeebcb0b2195e69d3ed324aed34"
        },
        "date": 1771164855697,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07445634213075893,
            "unit": "iter/sec",
            "range": "stddev: 0.04325010434755363",
            "extra": "mean: 13.430689332600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0654762113259207,
            "unit": "iter/sec",
            "range": "stddev: 0.08204585068392606",
            "extra": "mean: 15.272722409400012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5a26e1cd90528eeebcb0b2195e69d3ed324aed34",
          "message": "Change domain",
          "timestamp": "2026-02-15T15:05:47+01:00",
          "tree_id": "fb774e0511dce8a35d3d49537e7515b6a5edc20d",
          "url": "https://github.com/uroni/hs5/commit/5a26e1cd90528eeebcb0b2195e69d3ed324aed34"
        },
        "date": 1771165321320,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07179021848677043,
            "unit": "iter/sec",
            "range": "stddev: 0.03581187367368866",
            "extra": "mean: 13.92947425260004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0646576606484828,
            "unit": "iter/sec",
            "range": "stddev: 0.05515088966607256",
            "extra": "mean: 15.46607145959997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8eaae190823638ef52bcd45150ac3c9e7d43ab84",
          "message": "Fix build issue",
          "timestamp": "2026-02-15T15:17:06+01:00",
          "tree_id": "776798b586761f07eba9604f32e5a3a45f495240",
          "url": "https://github.com/uroni/hs5/commit/8eaae190823638ef52bcd45150ac3c9e7d43ab84"
        },
        "date": 1771165603677,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07043053555368631,
            "unit": "iter/sec",
            "range": "stddev: 0.19114282370374946",
            "extra": "mean: 14.198386994199996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06243560670689455,
            "unit": "iter/sec",
            "range": "stddev: 0.29332917982839457",
            "extra": "mean: 16.01650168460001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8eaae190823638ef52bcd45150ac3c9e7d43ab84",
          "message": "Fix build issue",
          "timestamp": "2026-02-15T15:17:06+01:00",
          "tree_id": "776798b586761f07eba9604f32e5a3a45f495240",
          "url": "https://github.com/uroni/hs5/commit/8eaae190823638ef52bcd45150ac3c9e7d43ab84"
        },
        "date": 1771165609101,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07360998197208074,
            "unit": "iter/sec",
            "range": "stddev: 0.02595421282046595",
            "extra": "mean: 13.585114045800015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06619349141177941,
            "unit": "iter/sec",
            "range": "stddev: 0.09833529359572296",
            "extra": "mean: 15.107225478999975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7502de1f78eb98ec37b9c546ea89875f690d9c51",
          "message": "Add user management api tests",
          "timestamp": "2026-02-15T20:34:04+01:00",
          "tree_id": "52d39cf78187dedd0817273b0066b1ca6623f682",
          "url": "https://github.com/uroni/hs5/commit/7502de1f78eb98ec37b9c546ea89875f690d9c51"
        },
        "date": 1771184559853,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08681567952532837,
            "unit": "iter/sec",
            "range": "stddev: 0.09635243357212268",
            "extra": "mean: 11.518656600600025 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0750080838034611,
            "unit": "iter/sec",
            "range": "stddev: 0.13604644562306906",
            "extra": "mean: 13.331896367600006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7502de1f78eb98ec37b9c546ea89875f690d9c51",
          "message": "Add user management api tests",
          "timestamp": "2026-02-15T20:34:04+01:00",
          "tree_id": "52d39cf78187dedd0817273b0066b1ca6623f682",
          "url": "https://github.com/uroni/hs5/commit/7502de1f78eb98ec37b9c546ea89875f690d9c51"
        },
        "date": 1771185215414,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06808663808224036,
            "unit": "iter/sec",
            "range": "stddev: 0.04932876483877014",
            "extra": "mean: 14.68716958519999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06232259226890553,
            "unit": "iter/sec",
            "range": "stddev: 0.09968102468107914",
            "extra": "mean: 16.045545661599952 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a2f92402be8911587a14cefb05606b5e35ebc4ee",
          "message": "Explain default port",
          "timestamp": "2026-02-15T20:46:42+01:00",
          "tree_id": "4cd18ad7a87c4b2752992d6d993cb894fc6ce8c3",
          "url": "https://github.com/uroni/hs5/commit/a2f92402be8911587a14cefb05606b5e35ebc4ee"
        },
        "date": 1771185386679,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07057569004507916,
            "unit": "iter/sec",
            "range": "stddev: 0.10923819350048093",
            "extra": "mean: 14.169184876000008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06241720755016089,
            "unit": "iter/sec",
            "range": "stddev: 0.24985050947303367",
            "extra": "mean: 16.021222980799983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a054a22426c30f4863736f116fbf2f99414fddb0",
          "message": "Fix init-root-access-key cmd param documentation",
          "timestamp": "2026-02-15T20:53:44+01:00",
          "tree_id": "50df356c271093fed66d2a9275221d901f95322c",
          "url": "https://github.com/uroni/hs5/commit/a054a22426c30f4863736f116fbf2f99414fddb0"
        },
        "date": 1771189860973,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0706919556818601,
            "unit": "iter/sec",
            "range": "stddev: 0.1421209183770296",
            "extra": "mean: 14.1458811028 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06058156968627712,
            "unit": "iter/sec",
            "range": "stddev: 0.4785112400456046",
            "extra": "mean: 16.506670348400018 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "43e0323b194fd13d30bb682e8d7900bfed7cf251",
          "message": "Adjust for minio no longer being maintained",
          "timestamp": "2026-02-15T22:24:38+01:00",
          "tree_id": "5eed32a55a90087cddb885801b041b782a720205",
          "url": "https://github.com/uroni/hs5/commit/43e0323b194fd13d30bb682e8d7900bfed7cf251"
        },
        "date": 1771191278094,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07021122466053573,
            "unit": "iter/sec",
            "range": "stddev: 0.31801777713394525",
            "extra": "mean: 14.242736896200006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06387507653062954,
            "unit": "iter/sec",
            "range": "stddev: 0.2156357097473447",
            "extra": "mean: 15.655558541999984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ee8fbf1f4056c6225c7bfd4b18906e576f912323",
          "message": "Skip manual commit if it is disabled",
          "timestamp": "2026-02-15T23:11:32+01:00",
          "tree_id": "f222c5741687412501cdd6d2f393dbf7a8007aa7",
          "url": "https://github.com/uroni/hs5/commit/ee8fbf1f4056c6225c7bfd4b18906e576f912323"
        },
        "date": 1771194035252,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07032570156772984,
            "unit": "iter/sec",
            "range": "stddev: 0.3786210109403663",
            "extra": "mean: 14.219552421199978 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06282304890273355,
            "unit": "iter/sec",
            "range": "stddev: 0.16212634840199147",
            "extra": "mean: 15.917724743800012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e8d9fd86e9d9596754d9961d17a76312a65bc379",
          "message": "Link to python context manager",
          "timestamp": "2026-02-15T23:13:23+01:00",
          "tree_id": "a4257ae62a0a2fc57294d21ac975ed4db5be00ee",
          "url": "https://github.com/uroni/hs5/commit/e8d9fd86e9d9596754d9961d17a76312a65bc379"
        },
        "date": 1771194160648,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07409171342307352,
            "unit": "iter/sec",
            "range": "stddev: 0.021836412031224724",
            "extra": "mean: 13.496785993999993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06575192595864571,
            "unit": "iter/sec",
            "range": "stddev: 0.08971628943939955",
            "extra": "mean: 15.20867998040003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8048c3e435b53a55e688767b60fbb82c2ba46452",
          "message": "Increment version",
          "timestamp": "2026-02-15T23:15:39+01:00",
          "tree_id": "36ca85d60116500a89d30f4f095e09e1b9907ffc",
          "url": "https://github.com/uroni/hs5/commit/8048c3e435b53a55e688767b60fbb82c2ba46452"
        },
        "date": 1771194250142,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07247995975134022,
            "unit": "iter/sec",
            "range": "stddev: 0.0911347293486721",
            "extra": "mean: 13.796917153800006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06452841801485584,
            "unit": "iter/sec",
            "range": "stddev: 0.05937893834437183",
            "extra": "mean: 15.497048134200009 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8048c3e435b53a55e688767b60fbb82c2ba46452",
          "message": "Increment version",
          "timestamp": "2026-02-15T23:15:39+01:00",
          "tree_id": "36ca85d60116500a89d30f4f095e09e1b9907ffc",
          "url": "https://github.com/uroni/hs5/commit/8048c3e435b53a55e688767b60fbb82c2ba46452"
        },
        "date": 1771194289787,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0703179373507667,
            "unit": "iter/sec",
            "range": "stddev: 0.05027655370212098",
            "extra": "mean: 14.221122485599995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06429779720363621,
            "unit": "iter/sec",
            "range": "stddev: 0.08771808696125138",
            "extra": "mean: 15.552632337199999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4e689e5d5553fbf2e12cc141e26d8f19a9e3e462",
          "message": "Increment version",
          "timestamp": "2026-02-15T23:46:00+01:00",
          "tree_id": "3129bb49ed0053384ebc647b84339f1678b81134",
          "url": "https://github.com/uroni/hs5/commit/4e689e5d5553fbf2e12cc141e26d8f19a9e3e462"
        },
        "date": 1771196150083,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06519561788840923,
            "unit": "iter/sec",
            "range": "stddev: 0.1694325497194504",
            "extra": "mean: 15.338454215000002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06034796598686023,
            "unit": "iter/sec",
            "range": "stddev: 0.11892459320823887",
            "extra": "mean: 16.570566772999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "2e5909a6644440bab11110b3990ec3c51b5e1777",
          "message": "Fix test",
          "timestamp": "2026-02-16T00:32:21+01:00",
          "tree_id": "8fd8ddc42b91ccb1b631b2f7055ea6a82b82ea8d",
          "url": "https://github.com/uroni/hs5/commit/2e5909a6644440bab11110b3990ec3c51b5e1777"
        },
        "date": 1771198863922,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08400390682755676,
            "unit": "iter/sec",
            "range": "stddev: 0.17020530403056874",
            "extra": "mean: 11.904208241799996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07305084221197498,
            "unit": "iter/sec",
            "range": "stddev: 0.12820974057835394",
            "extra": "mean: 13.689096110599985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "2e5909a6644440bab11110b3990ec3c51b5e1777",
          "message": "Fix test",
          "timestamp": "2026-02-16T00:32:21+01:00",
          "tree_id": "8fd8ddc42b91ccb1b631b2f7055ea6a82b82ea8d",
          "url": "https://github.com/uroni/hs5/commit/2e5909a6644440bab11110b3990ec3c51b5e1777"
        },
        "date": 1771199485675,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07397971146702371,
            "unit": "iter/sec",
            "range": "stddev: 0.03917153102738107",
            "extra": "mean: 13.517219520999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06579031180949982,
            "unit": "iter/sec",
            "range": "stddev: 0.06456201670843117",
            "extra": "mean: 15.199806362000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "938629faa3c3b8fdd624d402de307c9013fdc1a8",
          "message": "Upgrade duckdb ui extension",
          "timestamp": "2026-02-16T10:25:47+01:00",
          "tree_id": "38a011d87deebe785508b2d9a50cbbba70dad5bf",
          "url": "https://github.com/uroni/hs5/commit/938629faa3c3b8fdd624d402de307c9013fdc1a8"
        },
        "date": 1771236284313,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07916598538887042,
            "unit": "iter/sec",
            "range": "stddev: 0.03937482269453104",
            "extra": "mean: 12.631687650799904 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0698725984923517,
            "unit": "iter/sec",
            "range": "stddev: 0.14669523709733953",
            "extra": "mean: 14.311762000800082 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "938629faa3c3b8fdd624d402de307c9013fdc1a8",
          "message": "Upgrade duckdb ui extension",
          "timestamp": "2026-02-16T10:25:47+01:00",
          "tree_id": "38a011d87deebe785508b2d9a50cbbba70dad5bf",
          "url": "https://github.com/uroni/hs5/commit/938629faa3c3b8fdd624d402de307c9013fdc1a8"
        },
        "date": 1771236984609,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06966775871677308,
            "unit": "iter/sec",
            "range": "stddev: 0.22475536791401196",
            "extra": "mean: 14.353841984000008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06321908640231615,
            "unit": "iter/sec",
            "range": "stddev: 0.11301260702247005",
            "extra": "mean: 15.818007771199984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "98fb311f108defee4d3102fdc2583640b7fe4192",
          "message": "Increment version",
          "timestamp": "2026-02-16T11:57:38+01:00",
          "tree_id": "cf13e98406f6aaa1162761ac2c64a02b62a8d00f",
          "url": "https://github.com/uroni/hs5/commit/98fb311f108defee4d3102fdc2583640b7fe4192"
        },
        "date": 1771240084243,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06663408073099261,
            "unit": "iter/sec",
            "range": "stddev: 0.09788223996087002",
            "extra": "mean: 15.007335421000016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05903590401576741,
            "unit": "iter/sec",
            "range": "stddev: 0.2882093752170469",
            "extra": "mean: 16.938844533199973 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "98fb311f108defee4d3102fdc2583640b7fe4192",
          "message": "Increment version",
          "timestamp": "2026-02-16T11:57:38+01:00",
          "tree_id": "cf13e98406f6aaa1162761ac2c64a02b62a8d00f",
          "url": "https://github.com/uroni/hs5/commit/98fb311f108defee4d3102fdc2583640b7fe4192"
        },
        "date": 1771240107117,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06827988853513206,
            "unit": "iter/sec",
            "range": "stddev: 0.8829981634294791",
            "extra": "mean: 14.645600944199987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06488460037675486,
            "unit": "iter/sec",
            "range": "stddev: 0.06751942237105894",
            "extra": "mean: 15.41197748300001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "1a10a01d21cc846ce8a60bac8aea011020ab01e8",
          "message": "Add partNumber parameter support",
          "timestamp": "2026-02-18T11:57:54+01:00",
          "tree_id": "53e1230fc91d40c79836bf1c49aefeec6f330f9b",
          "url": "https://github.com/uroni/hs5/commit/1a10a01d21cc846ce8a60bac8aea011020ab01e8"
        },
        "date": 1771412952642,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06521450011163633,
            "unit": "iter/sec",
            "range": "stddev: 0.7137818924941287",
            "extra": "mean: 15.334013114999994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06242132894003831,
            "unit": "iter/sec",
            "range": "stddev: 0.40897595838052786",
            "extra": "mean: 16.020165174 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "cc3e47a015b3a303a23e75664b29f30fef24e112",
          "message": "Increment version",
          "timestamp": "2026-02-18T12:08:41+01:00",
          "tree_id": "41fe35da9fc90f24a11445879c3026898967e83c",
          "url": "https://github.com/uroni/hs5/commit/cc3e47a015b3a303a23e75664b29f30fef24e112"
        },
        "date": 1771413523601,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07067471780343618,
            "unit": "iter/sec",
            "range": "stddev: 0.1633364072001098",
            "extra": "mean: 14.149331346200018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06494139189149645,
            "unit": "iter/sec",
            "range": "stddev: 0.031100819836928178",
            "extra": "mean: 15.398499645199967 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "cc3e47a015b3a303a23e75664b29f30fef24e112",
          "message": "Increment version",
          "timestamp": "2026-02-18T12:08:41+01:00",
          "tree_id": "41fe35da9fc90f24a11445879c3026898967e83c",
          "url": "https://github.com/uroni/hs5/commit/cc3e47a015b3a303a23e75664b29f30fef24e112"
        },
        "date": 1771413715973,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07275276485903356,
            "unit": "iter/sec",
            "range": "stddev: 0.19951258277895184",
            "extra": "mean: 13.745182082600014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0639745271972007,
            "unit": "iter/sec",
            "range": "stddev: 0.20366513210106416",
            "extra": "mean: 15.631221422199996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "658a1b4f74fa3be0eb8358086fe71d23b6fdcadc",
          "message": "Use 403 forbidden instead of 401",
          "timestamp": "2026-02-18T16:11:19+01:00",
          "tree_id": "603b919726203ebe0ca4568f752fadd9987f4bd8",
          "url": "https://github.com/uroni/hs5/commit/658a1b4f74fa3be0eb8358086fe71d23b6fdcadc"
        },
        "date": 1771428045095,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08580451050200297,
            "unit": "iter/sec",
            "range": "stddev: 0.08174771832507016",
            "extra": "mean: 11.654398983800002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07484079298922758,
            "unit": "iter/sec",
            "range": "stddev: 0.13284183381174075",
            "extra": "mean: 13.361697011199999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0972b9e2c371fb19629f72072f21fc7bc3e2827b",
          "message": "Fix delete bucket test",
          "timestamp": "2026-02-18T16:23:43+01:00",
          "tree_id": "89dfd327d629b242cc478bc13779297320ecaa46",
          "url": "https://github.com/uroni/hs5/commit/0972b9e2c371fb19629f72072f21fc7bc3e2827b"
        },
        "date": 1771428839684,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07229878191002985,
            "unit": "iter/sec",
            "range": "stddev: 0.36388382578489875",
            "extra": "mean: 13.831491673599999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05978562835882675,
            "unit": "iter/sec",
            "range": "stddev: 0.7802301722272029",
            "extra": "mean: 16.7264278632 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0972b9e2c371fb19629f72072f21fc7bc3e2827b",
          "message": "Fix delete bucket test",
          "timestamp": "2026-02-18T16:23:43+01:00",
          "tree_id": "89dfd327d629b242cc478bc13779297320ecaa46",
          "url": "https://github.com/uroni/hs5/commit/0972b9e2c371fb19629f72072f21fc7bc3e2827b"
        },
        "date": 1771432672057,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07095067435646475,
            "unit": "iter/sec",
            "range": "stddev: 0.07909071864606187",
            "extra": "mean: 14.094298737400004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06426354143390192,
            "unit": "iter/sec",
            "range": "stddev: 0.04648233838216142",
            "extra": "mean: 15.560922689399979 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "afcd47f55310cb228efe9531bcfbdc4352fbabc2",
          "message": "Improve bucket name parsing on creation",
          "timestamp": "2026-02-18T17:59:27+01:00",
          "tree_id": "d8679cb2b0aba280a731c11c472c1b797b3d8753",
          "url": "https://github.com/uroni/hs5/commit/afcd47f55310cb228efe9531bcfbdc4352fbabc2"
        },
        "date": 1771435102528,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07309514492860485,
            "unit": "iter/sec",
            "range": "stddev: 0.08499017709030443",
            "extra": "mean: 13.680799196400017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06576094877637448,
            "unit": "iter/sec",
            "range": "stddev: 0.14680308030670863",
            "extra": "mean: 15.206593253400012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "afcd47f55310cb228efe9531bcfbdc4352fbabc2",
          "message": "Improve bucket name parsing on creation",
          "timestamp": "2026-02-18T17:59:27+01:00",
          "tree_id": "d8679cb2b0aba280a731c11c472c1b797b3d8753",
          "url": "https://github.com/uroni/hs5/commit/afcd47f55310cb228efe9531bcfbdc4352fbabc2"
        },
        "date": 1771435197365,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07134086898277323,
            "unit": "iter/sec",
            "range": "stddev: 0.1381490795938607",
            "extra": "mean: 14.017210811400002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06309658324387499,
            "unit": "iter/sec",
            "range": "stddev: 0.2671828008700801",
            "extra": "mean: 15.848718719599981 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4520330a947076e538e1b44cd304cd56c13a5253",
          "message": "Make bucket deletion parsing more robust",
          "timestamp": "2026-02-18T18:24:50+01:00",
          "tree_id": "03d3673c7ad9898baadba957c2f841a708e08531",
          "url": "https://github.com/uroni/hs5/commit/4520330a947076e538e1b44cd304cd56c13a5253"
        },
        "date": 1771436102942,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07184634255697675,
            "unit": "iter/sec",
            "range": "stddev: 0.22057913210947733",
            "extra": "mean: 13.918592991800017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0644901297216267,
            "unit": "iter/sec",
            "range": "stddev: 0.12235556886702818",
            "extra": "mean: 15.506248852600015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4520330a947076e538e1b44cd304cd56c13a5253",
          "message": "Make bucket deletion parsing more robust",
          "timestamp": "2026-02-18T18:24:50+01:00",
          "tree_id": "03d3673c7ad9898baadba957c2f841a708e08531",
          "url": "https://github.com/uroni/hs5/commit/4520330a947076e538e1b44cd304cd56c13a5253"
        },
        "date": 1771436104074,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06634631869317736,
            "unit": "iter/sec",
            "range": "stddev: 0.16484919532657621",
            "extra": "mean: 15.072426318399994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05834343215426818,
            "unit": "iter/sec",
            "range": "stddev: 0.1578115670037977",
            "extra": "mean: 17.13988983979997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ef15e8999e955d6ae0286b5afabb4f2f370f435b",
          "message": "Parse bucket name correctly on deletion",
          "timestamp": "2026-02-18T19:09:38+01:00",
          "tree_id": "24e2a214186b5aa2bb21239f3b53c912383666d1",
          "url": "https://github.com/uroni/hs5/commit/ef15e8999e955d6ae0286b5afabb4f2f370f435b"
        },
        "date": 1771438771305,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07208690725417057,
            "unit": "iter/sec",
            "range": "stddev: 0.14495208778805632",
            "extra": "mean: 13.872144583399995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06447465944709904,
            "unit": "iter/sec",
            "range": "stddev: 0.11224943564785544",
            "extra": "mean: 15.50996947599998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ef15e8999e955d6ae0286b5afabb4f2f370f435b",
          "message": "Parse bucket name correctly on deletion",
          "timestamp": "2026-02-18T19:09:38+01:00",
          "tree_id": "24e2a214186b5aa2bb21239f3b53c912383666d1",
          "url": "https://github.com/uroni/hs5/commit/ef15e8999e955d6ae0286b5afabb4f2f370f435b"
        },
        "date": 1771438804347,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06954331812544076,
            "unit": "iter/sec",
            "range": "stddev: 0.18986433385043627",
            "extra": "mean: 14.37952670300001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06303946278583174,
            "unit": "iter/sec",
            "range": "stddev: 0.297388185502188",
            "extra": "mean: 15.863079344400001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c73613c4031472915f4b31c9cab3179d0f2fbb8e",
          "message": "Increment version",
          "timestamp": "2026-02-18T19:34:27+01:00",
          "tree_id": "ae527d94153acd47afbf28e957279c81a42ad405",
          "url": "https://github.com/uroni/hs5/commit/c73613c4031472915f4b31c9cab3179d0f2fbb8e"
        },
        "date": 1771440275937,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06894779873744421,
            "unit": "iter/sec",
            "range": "stddev: 0.2649749624635475",
            "extra": "mean: 14.503726272800055 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06324203269311243,
            "unit": "iter/sec",
            "range": "stddev: 0.14294794656274584",
            "extra": "mean: 15.812268477399972 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c73613c4031472915f4b31c9cab3179d0f2fbb8e",
          "message": "Increment version",
          "timestamp": "2026-02-18T19:34:27+01:00",
          "tree_id": "ae527d94153acd47afbf28e957279c81a42ad405",
          "url": "https://github.com/uroni/hs5/commit/c73613c4031472915f4b31c9cab3179d0f2fbb8e"
        },
        "date": 1771440302456,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07188479116084627,
            "unit": "iter/sec",
            "range": "stddev: 0.09149550447155946",
            "extra": "mean: 13.911148434199992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06446505155690634,
            "unit": "iter/sec",
            "range": "stddev: 0.12052380578690994",
            "extra": "mean: 15.512281086400014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a27a922a79477a7a088242b9dcd347cb2fcffb1d",
          "message": "Add performance comparison with rustfs",
          "timestamp": "2026-02-18T20:42:30+01:00",
          "tree_id": "f6856cadcddb0d07f76ed1fed2ed0d33d86baa10",
          "url": "https://github.com/uroni/hs5/commit/a27a922a79477a7a088242b9dcd347cb2fcffb1d"
        },
        "date": 1771444323801,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07401894253085327,
            "unit": "iter/sec",
            "range": "stddev: 0.16167451381295556",
            "extra": "mean: 13.51005520760001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06621503760368695,
            "unit": "iter/sec",
            "range": "stddev: 0.08151625456846076",
            "extra": "mean: 15.102309629199976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "db71da47c15de30aa1f6b6eda5f03490442c27fa",
          "message": "Pre-allocate data file for performance",
          "timestamp": "2026-02-19T14:01:53+01:00",
          "tree_id": "ed3c8be25739cd19885da11a81f6aecb770ef3e3",
          "url": "https://github.com/uroni/hs5/commit/db71da47c15de30aa1f6b6eda5f03490442c27fa"
        },
        "date": 1771506695322,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07104607691407122,
            "unit": "iter/sec",
            "range": "stddev: 0.1490111823174303",
            "extra": "mean: 14.075372539 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06390911309516975,
            "unit": "iter/sec",
            "range": "stddev: 0.14863866806782988",
            "extra": "mean: 15.647220741599995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ab6ca0e5fb4c4ce3104d3e50ac30db20561bfe37",
          "message": "Increase http read buffer size and make it configurable",
          "timestamp": "2026-02-19T23:02:00+01:00",
          "tree_id": "afcc11b3065dca32c89280dcbc52dd5ff7824130",
          "url": "https://github.com/uroni/hs5/commit/ab6ca0e5fb4c4ce3104d3e50ac30db20561bfe37"
        },
        "date": 1771539170115,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07326900474960511,
            "unit": "iter/sec",
            "range": "stddev: 0.1375521934190582",
            "extra": "mean: 13.648336065400008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06583156071568827,
            "unit": "iter/sec",
            "range": "stddev: 0.06313918168895712",
            "extra": "mean: 15.190282428800003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "90b909bcdcee9f54c8897bffb8bbc1ae228d6c07",
          "message": "Add WAL mode that logs only small object data",
          "timestamp": "2026-02-20T09:45:54+01:00",
          "tree_id": "5b844a0dba9f5034d9070d80d09d1ccf3fc06813",
          "url": "https://github.com/uroni/hs5/commit/90b909bcdcee9f54c8897bffb8bbc1ae228d6c07"
        },
        "date": 1771577704343,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0831042307644599,
            "unit": "iter/sec",
            "range": "stddev: 0.030801341333378952",
            "extra": "mean: 12.033081719199993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06748462726624609,
            "unit": "iter/sec",
            "range": "stddev: 0.08817915515863382",
            "extra": "mean: 14.818189571599987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "495c3815bc5b9d24f1308552edb04183ae59d8e9",
          "message": "Update performance comparison table",
          "timestamp": "2026-02-20T10:41:40+01:00",
          "tree_id": "6bda9512e97546b09cd44caff89a940b9873a3d8",
          "url": "https://github.com/uroni/hs5/commit/495c3815bc5b9d24f1308552edb04183ae59d8e9"
        },
        "date": 1771581054054,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09555194388623824,
            "unit": "iter/sec",
            "range": "stddev: 0.021147683812529613",
            "extra": "mean: 10.465511839199996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07760895154377451,
            "unit": "iter/sec",
            "range": "stddev: 0.11342635996904962",
            "extra": "mean: 12.88511157680001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5bd6da6ca0dc2e5b2573027fa1145af4fe5c2a74",
          "message": "Rename param to wal-small-object-limit",
          "timestamp": "2026-02-20T10:56:23+01:00",
          "tree_id": "6da17891c36640663f55cb10dc6d6cf3ccaa3f31",
          "url": "https://github.com/uroni/hs5/commit/5bd6da6ca0dc2e5b2573027fa1145af4fe5c2a74"
        },
        "date": 1771581939137,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07724931413724453,
            "unit": "iter/sec",
            "range": "stddev: 0.1513610617804615",
            "extra": "mean: 12.945098751599994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06102999564013725,
            "unit": "iter/sec",
            "range": "stddev: 0.6983774291048",
            "extra": "mean: 16.38538540779996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5bd6da6ca0dc2e5b2573027fa1145af4fe5c2a74",
          "message": "Rename param to wal-small-object-limit",
          "timestamp": "2026-02-20T10:56:23+01:00",
          "tree_id": "6da17891c36640663f55cb10dc6d6cf3ccaa3f31",
          "url": "https://github.com/uroni/hs5/commit/5bd6da6ca0dc2e5b2573027fa1145af4fe5c2a74"
        },
        "date": 1771587536570,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08389307884189154,
            "unit": "iter/sec",
            "range": "stddev: 0.048872838550285055",
            "extra": "mean: 11.919934442800013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06693289693345833,
            "unit": "iter/sec",
            "range": "stddev: 0.1208409125839603",
            "extra": "mean: 14.940336453600015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f494051e936495557cfd2750c6d5f7170a376d0c",
          "message": "Add benchmarks",
          "timestamp": "2026-02-20T12:38:08+01:00",
          "tree_id": "54edb81dc24eb10d691361132d1ca1f6455dfe86",
          "url": "https://github.com/uroni/hs5/commit/f494051e936495557cfd2750c6d5f7170a376d0c"
        },
        "date": 1771588028469,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08704194691139656,
            "unit": "iter/sec",
            "range": "stddev: 0.11740980731125585",
            "extra": "mean: 11.488713608599994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07112262351333419,
            "unit": "iter/sec",
            "range": "stddev: 0.3238543639907737",
            "extra": "mean: 14.060223746000009 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5d08b3000acce0fbf8c455b58eb5c3db19a7ff4e",
          "message": "Increment version",
          "timestamp": "2026-02-20T12:55:35+01:00",
          "tree_id": "106fbddbd3d53b083b14e121fba1801c510e6a5f",
          "url": "https://github.com/uroni/hs5/commit/5d08b3000acce0fbf8c455b58eb5c3db19a7ff4e"
        },
        "date": 1771589084822,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07839436258888696,
            "unit": "iter/sec",
            "range": "stddev: 0.13922007109751605",
            "extra": "mean: 12.756019272000026 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0600478528054758,
            "unit": "iter/sec",
            "range": "stddev: 0.569359246864979",
            "extra": "mean: 16.65338481360002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5d08b3000acce0fbf8c455b58eb5c3db19a7ff4e",
          "message": "Increment version",
          "timestamp": "2026-02-20T12:55:35+01:00",
          "tree_id": "106fbddbd3d53b083b14e121fba1801c510e6a5f",
          "url": "https://github.com/uroni/hs5/commit/5d08b3000acce0fbf8c455b58eb5c3db19a7ff4e"
        },
        "date": 1771589141288,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08238219950596741,
            "unit": "iter/sec",
            "range": "stddev: 0.07847075350044772",
            "extra": "mean: 12.138544564199993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06630827895939745,
            "unit": "iter/sec",
            "range": "stddev: 0.13140417061724718",
            "extra": "mean: 15.081073068 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "80bb2af78be08ce6fbb08bf634ecfe5171347407",
          "message": "Increment version",
          "timestamp": "2026-02-20T13:56:20+01:00",
          "tree_id": "f3e6350ed6902b34fe4218f2f2a5b642d9d598c7",
          "url": "https://github.com/uroni/hs5/commit/80bb2af78be08ce6fbb08bf634ecfe5171347407"
        },
        "date": 1771592715415,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08585184395941413,
            "unit": "iter/sec",
            "range": "stddev: 0.08838702670529903",
            "extra": "mean: 11.647973460800017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06885563750242835,
            "unit": "iter/sec",
            "range": "stddev: 0.03151791694191645",
            "extra": "mean: 14.523139081600004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "80bb2af78be08ce6fbb08bf634ecfe5171347407",
          "message": "Increment version",
          "timestamp": "2026-02-20T13:56:20+01:00",
          "tree_id": "f3e6350ed6902b34fe4218f2f2a5b642d9d598c7",
          "url": "https://github.com/uroni/hs5/commit/80bb2af78be08ce6fbb08bf634ecfe5171347407"
        },
        "date": 1771592733834,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07825971275518646,
            "unit": "iter/sec",
            "range": "stddev: 0.15709897375569662",
            "extra": "mean: 12.777966654800014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0617419477676099,
            "unit": "iter/sec",
            "range": "stddev: 0.17976600664012227",
            "extra": "mean: 16.196444008600007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "94b737b448c16ecf3d572c3bd0c90ff5b4dd4ff4",
          "message": "Increment version",
          "timestamp": "2026-02-20T14:55:32+01:00",
          "tree_id": "a981bbf2b40809438bf6c24afa4a1f1662d49f25",
          "url": "https://github.com/uroni/hs5/commit/94b737b448c16ecf3d572c3bd0c90ff5b4dd4ff4"
        },
        "date": 1771596274759,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08231951788794356,
            "unit": "iter/sec",
            "range": "stddev: 0.08149026267169054",
            "extra": "mean: 12.1477873736 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06644855786417517,
            "unit": "iter/sec",
            "range": "stddev: 0.052905170671463594",
            "extra": "mean: 15.049235561199987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "94b737b448c16ecf3d572c3bd0c90ff5b4dd4ff4",
          "message": "Increment version",
          "timestamp": "2026-02-20T14:55:32+01:00",
          "tree_id": "a981bbf2b40809438bf6c24afa4a1f1662d49f25",
          "url": "https://github.com/uroni/hs5/commit/94b737b448c16ecf3d572c3bd0c90ff5b4dd4ff4"
        },
        "date": 1771596320381,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0794404037799615,
            "unit": "iter/sec",
            "range": "stddev: 0.19845027401709425",
            "extra": "mean: 12.588052834799987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0634515624660982,
            "unit": "iter/sec",
            "range": "stddev: 0.10968672265051205",
            "extra": "mean: 15.76005319860002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "73a30d4a41ba80ea988dfeaf8b893832f5ebc1a3",
          "message": "Implement chunked upload support",
          "timestamp": "2026-02-21T16:32:40+01:00",
          "tree_id": "b00251842f564a0c89e0b8a12afa3b8ee882c37e",
          "url": "https://github.com/uroni/hs5/commit/73a30d4a41ba80ea988dfeaf8b893832f5ebc1a3"
        },
        "date": 1771688517205,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08373112004177204,
            "unit": "iter/sec",
            "range": "stddev: 0.09174615500262193",
            "extra": "mean: 11.942990843799976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0648114618102809,
            "unit": "iter/sec",
            "range": "stddev: 0.9110699737120295",
            "extra": "mean: 15.429369621800015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "73a30d4a41ba80ea988dfeaf8b893832f5ebc1a3",
          "message": "Implement chunked upload support",
          "timestamp": "2026-02-21T16:32:40+01:00",
          "tree_id": "b00251842f564a0c89e0b8a12afa3b8ee882c37e",
          "url": "https://github.com/uroni/hs5/commit/73a30d4a41ba80ea988dfeaf8b893832f5ebc1a3"
        },
        "date": 1771689726492,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08621629613624816,
            "unit": "iter/sec",
            "range": "stddev: 0.10607913141567651",
            "extra": "mean: 11.59873532979999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06939366377758598,
            "unit": "iter/sec",
            "range": "stddev: 0.29780995363057394",
            "extra": "mean: 14.410537584600025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "102906d12650a23d77a1599a8108e8f45291225e",
          "message": "Increment version",
          "timestamp": "2026-02-21T17:58:53+01:00",
          "tree_id": "a3bddca309a5ea11e188f3c29e3b88d55e9fb2cb",
          "url": "https://github.com/uroni/hs5/commit/102906d12650a23d77a1599a8108e8f45291225e"
        },
        "date": 1771693630743,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0957280778675408,
            "unit": "iter/sec",
            "range": "stddev: 0.13732644659644644",
            "extra": "mean: 10.446255918600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0660967247772328,
            "unit": "iter/sec",
            "range": "stddev: 0.12518550290371872",
            "extra": "mean: 15.129342692399984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "949edf558577fb7042cf1a7738e0bb604cf00ff9",
          "message": "Don't return manual commit object if it is disabled",
          "timestamp": "2026-02-21T19:45:57+01:00",
          "tree_id": "a11802141b3a1126fac1543d13d7418302867e30",
          "url": "https://github.com/uroni/hs5/commit/949edf558577fb7042cf1a7738e0bb604cf00ff9"
        },
        "date": 1771700374851,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08175404849460165,
            "unit": "iter/sec",
            "range": "stddev: 0.04177523556336877",
            "extra": "mean: 12.23181014779998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06604559702431397,
            "unit": "iter/sec",
            "range": "stddev: 0.11222712182982855",
            "extra": "mean: 15.141054741799985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0e1c38cbcf821c8f15ce8f9f820dfc3a4dc14920",
          "message": "Fix manual commit object test",
          "timestamp": "2026-02-21T20:14:30+01:00",
          "tree_id": "c5e085c4e92dce224657faca2cf8406bacd5e601",
          "url": "https://github.com/uroni/hs5/commit/0e1c38cbcf821c8f15ce8f9f820dfc3a4dc14920"
        },
        "date": 1771701806288,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08265796427038727,
            "unit": "iter/sec",
            "range": "stddev: 0.1311111151109171",
            "extra": "mean: 12.098047766200022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05867666870494543,
            "unit": "iter/sec",
            "range": "stddev: 0.39075402185285807",
            "extra": "mean: 17.042548973400006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0e1c38cbcf821c8f15ce8f9f820dfc3a4dc14920",
          "message": "Fix manual commit object test",
          "timestamp": "2026-02-21T20:14:30+01:00",
          "tree_id": "c5e085c4e92dce224657faca2cf8406bacd5e601",
          "url": "https://github.com/uroni/hs5/commit/0e1c38cbcf821c8f15ce8f9f820dfc3a4dc14920"
        },
        "date": 1771702394446,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08329846016920513,
            "unit": "iter/sec",
            "range": "stddev: 0.02901270045420445",
            "extra": "mean: 12.005023837999989 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06593452905558966,
            "unit": "iter/sec",
            "range": "stddev: 0.0696274371613007",
            "extra": "mean: 15.166560136599992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ea66ba9649eee7fb55ceee2a762fcf375b483407",
          "message": "Increment version",
          "timestamp": "2026-02-22T13:24:21+01:00",
          "tree_id": "b67b75b4305821e45dd7a028b54c1d4a771fb60a",
          "url": "https://github.com/uroni/hs5/commit/ea66ba9649eee7fb55ceee2a762fcf375b483407"
        },
        "date": 1771763586717,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0877353337002801,
            "unit": "iter/sec",
            "range": "stddev: 0.16886761730345445",
            "extra": "mean: 11.397916413199983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07058552220554219,
            "unit": "iter/sec",
            "range": "stddev: 0.0495795326353191",
            "extra": "mean: 14.167211189400007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ea66ba9649eee7fb55ceee2a762fcf375b483407",
          "message": "Increment version",
          "timestamp": "2026-02-22T13:24:21+01:00",
          "tree_id": "b67b75b4305821e45dd7a028b54c1d4a771fb60a",
          "url": "https://github.com/uroni/hs5/commit/ea66ba9649eee7fb55ceee2a762fcf375b483407"
        },
        "date": 1771765238476,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07894591854934213,
            "unit": "iter/sec",
            "range": "stddev: 0.15386317866781743",
            "extra": "mean: 12.666899294799999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06366331841764844,
            "unit": "iter/sec",
            "range": "stddev: 0.1446983240672513",
            "extra": "mean: 15.70763235180001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "87da196135081607c7068955192bc0d2b310f6ad",
          "message": "Fix for older Python version",
          "timestamp": "2026-02-22T22:02:50+01:00",
          "tree_id": "74d1a9696abcde708613238d8d9367eaf8886f98",
          "url": "https://github.com/uroni/hs5/commit/87da196135081607c7068955192bc0d2b310f6ad"
        },
        "date": 1771794702978,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08414064388679392,
            "unit": "iter/sec",
            "range": "stddev: 0.06168297919096419",
            "extra": "mean: 11.884862699000006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06695184223348918,
            "unit": "iter/sec",
            "range": "stddev: 0.029510883753506967",
            "extra": "mean: 14.936108800599992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "87da196135081607c7068955192bc0d2b310f6ad",
          "message": "Fix for older Python version",
          "timestamp": "2026-02-22T22:02:50+01:00",
          "tree_id": "74d1a9696abcde708613238d8d9367eaf8886f98",
          "url": "https://github.com/uroni/hs5/commit/87da196135081607c7068955192bc0d2b310f6ad"
        },
        "date": 1771795387706,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08010086536014123,
            "unit": "iter/sec",
            "range": "stddev: 0.15511527382529539",
            "extra": "mean: 12.484259633200008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06394903643075972,
            "unit": "iter/sec",
            "range": "stddev: 0.165203496763408",
            "extra": "mean: 15.637452193399998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f9b3e04a6edd7024680f08e5616b269261bfc10e",
          "message": "Add comparison with garage",
          "timestamp": "2026-02-24T18:20:20+01:00",
          "tree_id": "4871c39b6770ef7e32c560c30fa6d91cac1ce8fc",
          "url": "https://github.com/uroni/hs5/commit/f9b3e04a6edd7024680f08e5616b269261bfc10e"
        },
        "date": 1771954261247,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08283429780386872,
            "unit": "iter/sec",
            "range": "stddev: 0.06220421922988491",
            "extra": "mean: 12.072294043800003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06553858635227076,
            "unit": "iter/sec",
            "range": "stddev: 0.10540159498061076",
            "extra": "mean: 15.258186904200022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06091378963761256,
            "unit": "iter/sec",
            "range": "stddev: 0.2127428915770518",
            "extra": "mean: 16.416644013599967 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "49f4b639ec381d0c7867d7859ef2c9e41fc4a34b",
          "message": "Add additional note about Garage in performance section",
          "timestamp": "2026-02-24T20:29:21+01:00",
          "tree_id": "996067d3f39e08909c0642c2fda04295f23d23ab",
          "url": "https://github.com/uroni/hs5/commit/49f4b639ec381d0c7867d7859ef2c9e41fc4a34b"
        },
        "date": 1771962006720,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0789666524582853,
            "unit": "iter/sec",
            "range": "stddev: 0.29180768760190146",
            "extra": "mean: 12.663573405600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.062495459489258706,
            "unit": "iter/sec",
            "range": "stddev: 0.18967103648632638",
            "extra": "mean: 16.001162455200017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05768032621559236,
            "unit": "iter/sec",
            "range": "stddev: 0.4713168881151758",
            "extra": "mean: 17.336933849199976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "57d7fd6d6fe1b677f6962e84e08dbf44406e85a6",
          "message": "Implement conditional headers\n\nIf-match etc. on PUT, GET and DELETE",
          "timestamp": "2026-02-25T13:09:06+01:00",
          "tree_id": "583382840f695ead58284073d209cb504ce8287e",
          "url": "https://github.com/uroni/hs5/commit/57d7fd6d6fe1b677f6962e84e08dbf44406e85a6"
        },
        "date": 1772021971877,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08299610704532291,
            "unit": "iter/sec",
            "range": "stddev: 0.08667640033572124",
            "extra": "mean: 12.048757894799996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06712804305805227,
            "unit": "iter/sec",
            "range": "stddev: 0.0407572831151672",
            "extra": "mean: 14.896903804199997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06215106214771713,
            "unit": "iter/sec",
            "range": "stddev: 0.14444236066775032",
            "extra": "mean: 16.08982960940002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7eb057bc6e06509c1153573a1034a7f29cedddfe",
          "message": "Implement conditional multi-part upload completion",
          "timestamp": "2026-02-25T14:18:34+01:00",
          "tree_id": "e5d175035b206666f80c4b7cd9b350b515223f38",
          "url": "https://github.com/uroni/hs5/commit/7eb057bc6e06509c1153573a1034a7f29cedddfe"
        },
        "date": 1772026113834,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08430034246906556,
            "unit": "iter/sec",
            "range": "stddev: 0.13403722068621085",
            "extra": "mean: 11.862348013200005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06747012545269501,
            "unit": "iter/sec",
            "range": "stddev: 0.04051718673109891",
            "extra": "mean: 14.821374545999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0624472838108556,
            "unit": "iter/sec",
            "range": "stddev: 0.12322276067902574",
            "extra": "mean: 16.013506736800036 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7eb057bc6e06509c1153573a1034a7f29cedddfe",
          "message": "Implement conditional multi-part upload completion",
          "timestamp": "2026-02-25T14:18:34+01:00",
          "tree_id": "e5d175035b206666f80c4b7cd9b350b515223f38",
          "url": "https://github.com/uroni/hs5/commit/7eb057bc6e06509c1153573a1034a7f29cedddfe"
        },
        "date": 1772027276056,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08372677534999869,
            "unit": "iter/sec",
            "range": "stddev: 0.12889386458790397",
            "extra": "mean: 11.943610581200005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06731610142084184,
            "unit": "iter/sec",
            "range": "stddev: 0.11573659749076418",
            "extra": "mean: 14.855286906000003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06180733565255119,
            "unit": "iter/sec",
            "range": "stddev: 0.1916260642521571",
            "extra": "mean: 16.1793092914 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b07bd43dc0a2032f948f0e7bd52934af9ec90534",
          "message": "Return Bucket creation date and region",
          "timestamp": "2026-02-26T11:52:39+01:00",
          "tree_id": "f9813cd8a225b87f073a592dec707af6e765ce74",
          "url": "https://github.com/uroni/hs5/commit/b07bd43dc0a2032f948f0e7bd52934af9ec90534"
        },
        "date": 1772103847292,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07755833257597562,
            "unit": "iter/sec",
            "range": "stddev: 0.30860080260106626",
            "extra": "mean: 12.893521131599972 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06243348159715635,
            "unit": "iter/sec",
            "range": "stddev: 0.07530987490024449",
            "extra": "mean: 16.017046854 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053818434392924254,
            "unit": "iter/sec",
            "range": "stddev: 0.24972367012931496",
            "extra": "mean: 18.580993878400044 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b07bd43dc0a2032f948f0e7bd52934af9ec90534",
          "message": "Return Bucket creation date and region",
          "timestamp": "2026-02-26T11:52:39+01:00",
          "tree_id": "f9813cd8a225b87f073a592dec707af6e765ce74",
          "url": "https://github.com/uroni/hs5/commit/b07bd43dc0a2032f948f0e7bd52934af9ec90534"
        },
        "date": 1772104596364,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07847843493512958,
            "unit": "iter/sec",
            "range": "stddev: 0.09887633207313826",
            "extra": "mean: 12.742354008800021 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06297470695974658,
            "unit": "iter/sec",
            "range": "stddev: 0.15322431001741887",
            "extra": "mean: 15.879391080600021 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055658123809301685,
            "unit": "iter/sec",
            "range": "stddev: 0.10589814209133994",
            "extra": "mean: 17.96682912679996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "168f56cbe323dc2bfe6379ec4761b845f1cb9a09",
          "message": "Implement CopyObject and UploadPartCopy",
          "timestamp": "2026-02-26T18:41:33+01:00",
          "tree_id": "4fab83b72466d50b1320e7b34024cb107bf28be6",
          "url": "https://github.com/uroni/hs5/commit/168f56cbe323dc2bfe6379ec4761b845f1cb9a09"
        },
        "date": 1772128272826,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09810230118087372,
            "unit": "iter/sec",
            "range": "stddev: 0.05806839465820517",
            "extra": "mean: 10.193440805800003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07908971166771325,
            "unit": "iter/sec",
            "range": "stddev: 0.09462757914242532",
            "extra": "mean: 12.643869587000017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07058982637385561,
            "unit": "iter/sec",
            "range": "stddev: 0.2067232661505105",
            "extra": "mean: 14.166347353000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "168f56cbe323dc2bfe6379ec4761b845f1cb9a09",
          "message": "Implement CopyObject and UploadPartCopy",
          "timestamp": "2026-02-26T18:41:33+01:00",
          "tree_id": "4fab83b72466d50b1320e7b34024cb107bf28be6",
          "url": "https://github.com/uroni/hs5/commit/168f56cbe323dc2bfe6379ec4761b845f1cb9a09"
        },
        "date": 1772129127937,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08204323585118195,
            "unit": "iter/sec",
            "range": "stddev: 0.06005753658238689",
            "extra": "mean: 12.188695260800023 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06593037042349033,
            "unit": "iter/sec",
            "range": "stddev: 0.06561939211455305",
            "extra": "mean: 15.167516784400016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.057166427441048585,
            "unit": "iter/sec",
            "range": "stddev: 0.14313230470335372",
            "extra": "mean: 17.492784572400023 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "cf59564f34c5a8b288d2cf003faca97e2af2964e",
          "message": "Trim large continuous used space from data file\n\nIf there are large extents (default > 1MiB) in the data file that are free, trim them via hole punching, to make the space available to other applications.",
          "timestamp": "2026-02-26T21:45:03+01:00",
          "tree_id": "533c1358bfd1f8140b9a3e9b59034bd12d3e9c2d",
          "url": "https://github.com/uroni/hs5/commit/cf59564f34c5a8b288d2cf003faca97e2af2964e"
        },
        "date": 1772139429035,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07178719578440419,
            "unit": "iter/sec",
            "range": "stddev: 0.7949733781244371",
            "extra": "mean: 13.930060773000003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06119924231977445,
            "unit": "iter/sec",
            "range": "stddev: 0.14378056694257577",
            "extra": "mean: 16.340071577599975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05021786491497498,
            "unit": "iter/sec",
            "range": "stddev: 0.17848487559240575",
            "extra": "mean: 19.913232107600017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "cf59564f34c5a8b288d2cf003faca97e2af2964e",
          "message": "Trim large continuous used space from data file\n\nIf there are large extents (default > 1MiB) in the data file that are free, trim them via hole punching, to make the space available to other applications.",
          "timestamp": "2026-02-26T21:45:03+01:00",
          "tree_id": "533c1358bfd1f8140b9a3e9b59034bd12d3e9c2d",
          "url": "https://github.com/uroni/hs5/commit/cf59564f34c5a8b288d2cf003faca97e2af2964e"
        },
        "date": 1772140308696,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08672233703430478,
            "unit": "iter/sec",
            "range": "stddev: 0.03188685307974031",
            "extra": "mean: 11.531054561000008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06937362878361672,
            "unit": "iter/sec",
            "range": "stddev: 0.1081015285118494",
            "extra": "mean: 14.414699324999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06006459939905024,
            "unit": "iter/sec",
            "range": "stddev: 0.1200931259657992",
            "extra": "mean: 16.648741688199994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "17594dd24c13ccadf483563d8601003996046f36",
          "message": "Fix x-id check",
          "timestamp": "2026-02-26T23:26:41+01:00",
          "tree_id": "f1ad59d437dc2cedb23d927f6cfa43596273457c",
          "url": "https://github.com/uroni/hs5/commit/17594dd24c13ccadf483563d8601003996046f36"
        },
        "date": 1772145408936,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08126332327066373,
            "unit": "iter/sec",
            "range": "stddev: 0.053780366111460934",
            "extra": "mean: 12.305674438999995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0650872619326482,
            "unit": "iter/sec",
            "range": "stddev: 0.14221188416891756",
            "extra": "mean: 15.363989362999973 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056064212815144655,
            "unit": "iter/sec",
            "range": "stddev: 0.15148120539345214",
            "extra": "mean: 17.83669028400002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c6966938aef8379b3cbd949b3faeb88b28e14d2e",
          "message": "Increment version",
          "timestamp": "2026-02-26T23:27:18+01:00",
          "tree_id": "75f708fe939b1c14c855230d1f2f826b8e64557a",
          "url": "https://github.com/uroni/hs5/commit/c6966938aef8379b3cbd949b3faeb88b28e14d2e"
        },
        "date": 1772145414178,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09085289073644585,
            "unit": "iter/sec",
            "range": "stddev: 0.3696746231099431",
            "extra": "mean: 11.006804427399993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07430681493837499,
            "unit": "iter/sec",
            "range": "stddev: 0.09115195734952931",
            "extra": "mean: 13.457715834400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06642613096221238,
            "unit": "iter/sec",
            "range": "stddev: 0.08103308207333458",
            "extra": "mean: 15.054316509399996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c6966938aef8379b3cbd949b3faeb88b28e14d2e",
          "message": "Increment version",
          "timestamp": "2026-02-26T23:27:18+01:00",
          "tree_id": "75f708fe939b1c14c855230d1f2f826b8e64557a",
          "url": "https://github.com/uroni/hs5/commit/c6966938aef8379b3cbd949b3faeb88b28e14d2e"
        },
        "date": 1772145465536,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09491716059524079,
            "unit": "iter/sec",
            "range": "stddev: 0.04129878813761406",
            "extra": "mean: 10.535502681799993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07559596745774054,
            "unit": "iter/sec",
            "range": "stddev: 0.22906657323804347",
            "extra": "mean: 13.228218827399985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06632878450075534,
            "unit": "iter/sec",
            "range": "stddev: 0.1200742033187455",
            "extra": "mean: 15.076410754800008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "689f5eecb076726b194d7b4e50d6d012e09ead63",
          "message": "Verify etags in CompleteMultipartUpload",
          "timestamp": "2026-02-27T00:03:22+01:00",
          "tree_id": "0e2efc64c0b46a4d8002f68a07e290d61157e416",
          "url": "https://github.com/uroni/hs5/commit/689f5eecb076726b194d7b4e50d6d012e09ead63"
        },
        "date": 1772147696474,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07694460667983068,
            "unit": "iter/sec",
            "range": "stddev: 0.10217851221318132",
            "extra": "mean: 12.99636248920001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06194631609890505,
            "unit": "iter/sec",
            "range": "stddev: 0.1038433978113781",
            "extra": "mean: 16.143009996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05446160724010002,
            "unit": "iter/sec",
            "range": "stddev: 0.24164751413205685",
            "extra": "mean: 18.361558732400045 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "689f5eecb076726b194d7b4e50d6d012e09ead63",
          "message": "Verify etags in CompleteMultipartUpload",
          "timestamp": "2026-02-27T00:03:22+01:00",
          "tree_id": "0e2efc64c0b46a4d8002f68a07e290d61157e416",
          "url": "https://github.com/uroni/hs5/commit/689f5eecb076726b194d7b4e50d6d012e09ead63"
        },
        "date": 1772148869274,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08092768583937363,
            "unit": "iter/sec",
            "range": "stddev: 0.04969645975131448",
            "extra": "mean: 12.356710680999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06516701913826446,
            "unit": "iter/sec",
            "range": "stddev: 0.10467078196120469",
            "extra": "mean: 15.345185543599996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05558838600630119,
            "unit": "iter/sec",
            "range": "stddev: 0.10631761957172794",
            "extra": "mean: 17.989369216200043 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "85a9b7cf7be2691bb7a48d719a31242ce89b260f",
          "message": "Fix continuation token in combination with delimiter",
          "timestamp": "2026-02-27T11:12:29+01:00",
          "tree_id": "7b16904e5d6a3c799fbacaa63ea131616683f1bf",
          "url": "https://github.com/uroni/hs5/commit/85a9b7cf7be2691bb7a48d719a31242ce89b260f"
        },
        "date": 1772187947085,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06785745607979267,
            "unit": "iter/sec",
            "range": "stddev: 0.3037224712184232",
            "extra": "mean: 14.736774081600014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.052959076847844566,
            "unit": "iter/sec",
            "range": "stddev: 0.5866864675269235",
            "extra": "mean: 18.882504369800017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04590864192283587,
            "unit": "iter/sec",
            "range": "stddev: 0.44257594366297653",
            "extra": "mean: 21.782391247399982 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "85a9b7cf7be2691bb7a48d719a31242ce89b260f",
          "message": "Fix continuation token in combination with delimiter",
          "timestamp": "2026-02-27T11:12:29+01:00",
          "tree_id": "7b16904e5d6a3c799fbacaa63ea131616683f1bf",
          "url": "https://github.com/uroni/hs5/commit/85a9b7cf7be2691bb7a48d719a31242ce89b260f"
        },
        "date": 1772188675399,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07501409853937778,
            "unit": "iter/sec",
            "range": "stddev: 0.11323708383558288",
            "extra": "mean: 13.330827397399991 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059598360873613886,
            "unit": "iter/sec",
            "range": "stddev: 0.22604692380137842",
            "extra": "mean: 16.778984947599998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05162082044705092,
            "unit": "iter/sec",
            "range": "stddev: 0.7161033311384295",
            "extra": "mean: 19.372028405200012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e4c995235f7abde8c98a7ed82089b795d409e0f0",
          "message": "Increment version",
          "timestamp": "2026-02-27T14:20:50+01:00",
          "tree_id": "185705d37e7d131fbd86d3dafb22d65a6c1bd1e9",
          "url": "https://github.com/uroni/hs5/commit/e4c995235f7abde8c98a7ed82089b795d409e0f0"
        },
        "date": 1772199108046,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07773437442256706,
            "unit": "iter/sec",
            "range": "stddev: 0.2547002836149805",
            "extra": "mean: 12.864321703600023 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06310110497356804,
            "unit": "iter/sec",
            "range": "stddev: 0.261351189716806",
            "extra": "mean: 15.847583024400013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053500784890974165,
            "unit": "iter/sec",
            "range": "stddev: 0.3694756382842023",
            "extra": "mean: 18.691314567400013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e4c995235f7abde8c98a7ed82089b795d409e0f0",
          "message": "Increment version",
          "timestamp": "2026-02-27T14:20:50+01:00",
          "tree_id": "185705d37e7d131fbd86d3dafb22d65a6c1bd1e9",
          "url": "https://github.com/uroni/hs5/commit/e4c995235f7abde8c98a7ed82089b795d409e0f0"
        },
        "date": 1772199109919,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08315876799984513,
            "unit": "iter/sec",
            "range": "stddev: 0.11500822847051989",
            "extra": "mean: 12.02519017599999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0662636110342349,
            "unit": "iter/sec",
            "range": "stddev: 0.24781703198912589",
            "extra": "mean: 15.091239134 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05687129755497624,
            "unit": "iter/sec",
            "range": "stddev: 0.06140328178743948",
            "extra": "mean: 17.583562236000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ab2075e6ade0fbe70ff692a7664b2949f1d44c05",
          "message": "Set default wal path correctly\n\nIf empty, wal won't be enabled",
          "timestamp": "2026-02-27T16:12:17+01:00",
          "tree_id": "05eae38905efb7f4f7c691060f0bbe26b26d96dc",
          "url": "https://github.com/uroni/hs5/commit/ab2075e6ade0fbe70ff692a7664b2949f1d44c05"
        },
        "date": 1772207481709,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07565773711987486,
            "unit": "iter/sec",
            "range": "stddev: 0.28220211176165433",
            "extra": "mean: 13.217418839999983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06108806966063482,
            "unit": "iter/sec",
            "range": "stddev: 0.4444000951546995",
            "extra": "mean: 16.369808467600024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05445793577471927,
            "unit": "iter/sec",
            "range": "stddev: 0.3894150853509989",
            "extra": "mean: 18.362796638799978 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a80bee5d5a94fe4727fa2089e867ed7f23a9f6a6",
          "message": "Update AWS explorer",
          "timestamp": "2026-03-04T12:17:31+01:00",
          "tree_id": "80c8956846af87eaaa47bf92144186e6d07fa12d",
          "url": "https://github.com/uroni/hs5/commit/a80bee5d5a94fe4727fa2089e867ed7f23a9f6a6"
        },
        "date": 1772623735499,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07927990041212939,
            "unit": "iter/sec",
            "range": "stddev: 0.07043315773881659",
            "extra": "mean: 12.613537539800006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06375724641875125,
            "unit": "iter/sec",
            "range": "stddev: 0.05888607431566988",
            "extra": "mean: 15.68449166439999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05465362666501894,
            "unit": "iter/sec",
            "range": "stddev: 0.11131557131753207",
            "extra": "mean: 18.2970474426 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a80bee5d5a94fe4727fa2089e867ed7f23a9f6a6",
          "message": "Update AWS explorer",
          "timestamp": "2026-03-04T12:17:31+01:00",
          "tree_id": "80c8956846af87eaaa47bf92144186e6d07fa12d",
          "url": "https://github.com/uroni/hs5/commit/a80bee5d5a94fe4727fa2089e867ed7f23a9f6a6"
        },
        "date": 1772624122669,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08020481757457122,
            "unit": "iter/sec",
            "range": "stddev: 0.07897270110962405",
            "extra": "mean: 12.468078978799998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06395339173651035,
            "unit": "iter/sec",
            "range": "stddev: 0.1790774870441468",
            "extra": "mean: 15.636387263399978 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05238825687246485,
            "unit": "iter/sec",
            "range": "stddev: 0.2115159525346295",
            "extra": "mean: 19.088247246599984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ef69676581db6c2ba7b31561f204c3bc8a28088b",
          "message": "Increment version",
          "timestamp": "2026-03-04T13:18:47+01:00",
          "tree_id": "4717045cf3529b7fed8d818ce419631cc31ca3b7",
          "url": "https://github.com/uroni/hs5/commit/ef69676581db6c2ba7b31561f204c3bc8a28088b"
        },
        "date": 1772627435471,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07841831034894517,
            "unit": "iter/sec",
            "range": "stddev: 0.06319510039025814",
            "extra": "mean: 12.752123777600001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06221686416571905,
            "unit": "iter/sec",
            "range": "stddev: 0.24167168918452042",
            "extra": "mean: 16.072812627400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.054847401181426995,
            "unit": "iter/sec",
            "range": "stddev: 0.28716789216133426",
            "extra": "mean: 18.232404425000006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b1570e8d660032fc67fc1e1a198d83da4b6e08ad",
          "message": "Correctly handle the quiet param",
          "timestamp": "2026-03-04T13:24:42+01:00",
          "tree_id": "d9d5607ac5bb57f7aa72d4877b4fec0642922781",
          "url": "https://github.com/uroni/hs5/commit/b1570e8d660032fc67fc1e1a198d83da4b6e08ad"
        },
        "date": 1772628069418,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07602483905308972,
            "unit": "iter/sec",
            "range": "stddev: 0.05483632692945803",
            "extra": "mean: 13.153595751800003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059491052640434285,
            "unit": "iter/sec",
            "range": "stddev: 0.13945435927750566",
            "extra": "mean: 16.8092503934 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.051495491213194675,
            "unit": "iter/sec",
            "range": "stddev: 0.4374875770830825",
            "extra": "mean: 19.419175862599992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b1570e8d660032fc67fc1e1a198d83da4b6e08ad",
          "message": "Correctly handle the quiet param",
          "timestamp": "2026-03-04T13:24:42+01:00",
          "tree_id": "d9d5607ac5bb57f7aa72d4877b4fec0642922781",
          "url": "https://github.com/uroni/hs5/commit/b1570e8d660032fc67fc1e1a198d83da4b6e08ad"
        },
        "date": 1772628476752,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0883903058493938,
            "unit": "iter/sec",
            "range": "stddev: 0.12138365222946801",
            "extra": "mean: 11.313457854800015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07071191499394472,
            "unit": "iter/sec",
            "range": "stddev: 0.27315471355993076",
            "extra": "mean: 14.14188825299998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06429902780606697,
            "unit": "iter/sec",
            "range": "stddev: 0.167303068236843",
            "extra": "mean: 15.552334679399996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "dee85f1bd71f830659bd1b229d1334a24ccd9c0d",
          "message": "Fix commit item leaks",
          "timestamp": "2026-03-04T15:34:16+01:00",
          "tree_id": "44d873d4d1c83e6ac03631e948982da3e1604c38",
          "url": "https://github.com/uroni/hs5/commit/dee85f1bd71f830659bd1b229d1334a24ccd9c0d"
        },
        "date": 1772635509552,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07827633316251471,
            "unit": "iter/sec",
            "range": "stddev: 0.146172463323783",
            "extra": "mean: 12.775253510199992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06379892024460637,
            "unit": "iter/sec",
            "range": "stddev: 0.1743925538577861",
            "extra": "mean: 15.674246463199996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05369488501220053,
            "unit": "iter/sec",
            "range": "stddev: 0.22121782678250645",
            "extra": "mean: 18.623747862999995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ebff623a6324fe93e2a7d4e09334e965a7c1530e",
          "message": "Serialize linked items and match info to WAL",
          "timestamp": "2026-03-04T17:48:52+01:00",
          "tree_id": "03103726ebf9e7df1ea3a6254bf427ee2dea89e7",
          "url": "https://github.com/uroni/hs5/commit/ebff623a6324fe93e2a7d4e09334e965a7c1530e"
        },
        "date": 1772643653564,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07811862243350323,
            "unit": "iter/sec",
            "range": "stddev: 0.13590531845119289",
            "extra": "mean: 12.8010449858 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06263551111717224,
            "unit": "iter/sec",
            "range": "stddev: 0.15163112676992682",
            "extra": "mean: 15.965384207199975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05351590425752365,
            "unit": "iter/sec",
            "range": "stddev: 0.6509447503032565",
            "extra": "mean: 18.686033878599982 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ebff623a6324fe93e2a7d4e09334e965a7c1530e",
          "message": "Serialize linked items and match info to WAL",
          "timestamp": "2026-03-04T17:48:52+01:00",
          "tree_id": "03103726ebf9e7df1ea3a6254bf427ee2dea89e7",
          "url": "https://github.com/uroni/hs5/commit/ebff623a6324fe93e2a7d4e09334e965a7c1530e"
        },
        "date": 1772644469931,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07924297774483598,
            "unit": "iter/sec",
            "range": "stddev: 0.06377418505990125",
            "extra": "mean: 12.619414722400018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06296642917151202,
            "unit": "iter/sec",
            "range": "stddev: 0.4162256611356094",
            "extra": "mean: 15.881478641199987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05520383534714075,
            "unit": "iter/sec",
            "range": "stddev: 0.25889962995243004",
            "extra": "mean: 18.114683404000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ebff623a6324fe93e2a7d4e09334e965a7c1530e",
          "message": "Serialize linked items and match info to WAL",
          "timestamp": "2026-03-04T17:48:52+01:00",
          "tree_id": "03103726ebf9e7df1ea3a6254bf427ee2dea89e7",
          "url": "https://github.com/uroni/hs5/commit/ebff623a6324fe93e2a7d4e09334e965a7c1530e"
        },
        "date": 1772644472387,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.075125016262641,
            "unit": "iter/sec",
            "range": "stddev: 0.14097212907688098",
            "extra": "mean: 13.311145204999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05884897298955517,
            "unit": "iter/sec",
            "range": "stddev: 0.21773669214005728",
            "extra": "mean: 16.9926499852 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05119027921594928,
            "unit": "iter/sec",
            "range": "stddev: 0.15545225478305258",
            "extra": "mean: 19.534958888999995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "746a7d69df4e97c5458671649e9464f6d443d09f",
          "message": "Increment version",
          "timestamp": "2026-03-06T18:47:25+01:00",
          "tree_id": "e4a8cadb75c07c4fbd207269f7ec6e8ceb4b7fb5",
          "url": "https://github.com/uroni/hs5/commit/746a7d69df4e97c5458671649e9464f6d443d09f"
        },
        "date": 1772819898884,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07547055991691626,
            "unit": "iter/sec",
            "range": "stddev: 0.12839512359348118",
            "extra": "mean: 13.25019982760001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059907352536929706,
            "unit": "iter/sec",
            "range": "stddev: 0.07634379609296801",
            "extra": "mean: 16.692441873200003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05260595998329331,
            "unit": "iter/sec",
            "range": "stddev: 0.23417674686454182",
            "extra": "mean: 19.009252949999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "746a7d69df4e97c5458671649e9464f6d443d09f",
          "message": "Increment version",
          "timestamp": "2026-03-06T18:47:25+01:00",
          "tree_id": "e4a8cadb75c07c4fbd207269f7ec6e8ceb4b7fb5",
          "url": "https://github.com/uroni/hs5/commit/746a7d69df4e97c5458671649e9464f6d443d09f"
        },
        "date": 1772819940849,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07637358433604453,
            "unit": "iter/sec",
            "range": "stddev: 0.1350712331882339",
            "extra": "mean: 13.093532386799996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06119802952545909,
            "unit": "iter/sec",
            "range": "stddev: 0.0786930563954964",
            "extra": "mean: 16.34039539759999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055149375218130466,
            "unit": "iter/sec",
            "range": "stddev: 0.19272531351451114",
            "extra": "mean: 18.13257169360004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5d301ab7e8e6617ea8d15611031ec0f7a878bcb7",
          "message": "Fix free space mismatch with WAL after startup",
          "timestamp": "2026-03-07T18:48:21+01:00",
          "tree_id": "a0533a24d2a9a602ecb0572bca9d3ae1f8f7d885",
          "url": "https://github.com/uroni/hs5/commit/5d301ab7e8e6617ea8d15611031ec0f7a878bcb7"
        },
        "date": 1772908390150,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0798247021914144,
            "unit": "iter/sec",
            "range": "stddev: 0.07151995885895754",
            "extra": "mean: 12.527450432599995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06154790568469643,
            "unit": "iter/sec",
            "range": "stddev: 0.1022447322256569",
            "extra": "mean: 16.24750653779995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05411670431558003,
            "unit": "iter/sec",
            "range": "stddev: 0.3282954477977119",
            "extra": "mean: 18.478582771199967 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5d301ab7e8e6617ea8d15611031ec0f7a878bcb7",
          "message": "Fix free space mismatch with WAL after startup",
          "timestamp": "2026-03-07T18:48:21+01:00",
          "tree_id": "a0533a24d2a9a602ecb0572bca9d3ae1f8f7d885",
          "url": "https://github.com/uroni/hs5/commit/5d301ab7e8e6617ea8d15611031ec0f7a878bcb7"
        },
        "date": 1772909060190,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0819153072184747,
            "unit": "iter/sec",
            "range": "stddev: 0.05707532934198304",
            "extra": "mean: 12.207730569 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06606787941452638,
            "unit": "iter/sec",
            "range": "stddev: 0.08264921170162182",
            "extra": "mean: 15.135948192399974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05641439659448873,
            "unit": "iter/sec",
            "range": "stddev: 0.2755910674100024",
            "extra": "mean: 17.725971744200002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3dab1ef21afbd86a7b4c876bcdf5d6a0c8de17d4",
          "message": "Fix sigv2 pre-signed upload",
          "timestamp": "2026-03-07T20:04:41+01:00",
          "tree_id": "aa3d7122f3dd72260bff3d76c333b337691e8be0",
          "url": "https://github.com/uroni/hs5/commit/3dab1ef21afbd86a7b4c876bcdf5d6a0c8de17d4"
        },
        "date": 1772910903776,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09346411063134925,
            "unit": "iter/sec",
            "range": "stddev: 0.012016238006966311",
            "extra": "mean: 10.699294020400009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0750130055456152,
            "unit": "iter/sec",
            "range": "stddev: 0.07555460339785972",
            "extra": "mean: 13.331021637200001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06682490803285043,
            "unit": "iter/sec",
            "range": "stddev: 0.17733161010268855",
            "extra": "mean: 14.964480003600011 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a5be89a721991b1ffeb454fff5a9bb2f747b7e0e",
          "message": "Add requirements from API client",
          "timestamp": "2026-03-08T13:02:18+01:00",
          "tree_id": "03131743bf08c9361dd40110c282621fd060a954",
          "url": "https://github.com/uroni/hs5/commit/a5be89a721991b1ffeb454fff5a9bb2f747b7e0e"
        },
        "date": 1772971985597,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07724490296838957,
            "unit": "iter/sec",
            "range": "stddev: 0.06619431767668794",
            "extra": "mean: 12.945837997999991 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.061592015482088314,
            "unit": "iter/sec",
            "range": "stddev: 0.16105734749818382",
            "extra": "mean: 16.23587070779997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05589052834280713,
            "unit": "iter/sec",
            "range": "stddev: 0.13206850692936448",
            "extra": "mean: 17.892119284799993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a5be89a721991b1ffeb454fff5a9bb2f747b7e0e",
          "message": "Add requirements from API client",
          "timestamp": "2026-03-08T13:02:18+01:00",
          "tree_id": "03131743bf08c9361dd40110c282621fd060a954",
          "url": "https://github.com/uroni/hs5/commit/a5be89a721991b1ffeb454fff5a9bb2f747b7e0e"
        },
        "date": 1772978925156,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.077404683841781,
            "unit": "iter/sec",
            "range": "stddev: 0.09351980299954046",
            "extra": "mean: 12.919114843800013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.061872000405481915,
            "unit": "iter/sec",
            "range": "stddev: 0.191519583707537",
            "extra": "mean: 16.162399687200015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055381486306237133,
            "unit": "iter/sec",
            "range": "stddev: 0.25865351551883287",
            "extra": "mean: 18.056575702400004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d46597965d30060c259a2350c5e58a008e491c18",
          "message": "Apply the simple bucket permissions",
          "timestamp": "2026-03-08T18:32:18+01:00",
          "tree_id": "01176ef77f2171988415257c0717fe9fdde5b0e9",
          "url": "https://github.com/uroni/hs5/commit/d46597965d30060c259a2350c5e58a008e491c18"
        },
        "date": 1772991871703,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07230735615457574,
            "unit": "iter/sec",
            "range": "stddev: 0.09697909617042409",
            "extra": "mean: 13.829851528000006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06168305402285348,
            "unit": "iter/sec",
            "range": "stddev: 0.12071829237924038",
            "extra": "mean: 16.211908048999998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05479479560100534,
            "unit": "iter/sec",
            "range": "stddev: 0.1193311463166362",
            "extra": "mean: 18.249908390600012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b6e03a561aa81e7d6810ddb064a62b0e7f4b28ef",
          "message": "Increment version",
          "timestamp": "2026-03-08T20:47:39+01:00",
          "tree_id": "0e4f7d2faa25415717cb3d0b9f8b6a9a68ec1a93",
          "url": "https://github.com/uroni/hs5/commit/b6e03a561aa81e7d6810ddb064a62b0e7f4b28ef"
        },
        "date": 1772999908817,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07523518317797288,
            "unit": "iter/sec",
            "range": "stddev: 0.7029433529225299",
            "extra": "mean: 13.291653688600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.062147118142456916,
            "unit": "iter/sec",
            "range": "stddev: 0.1597409866883159",
            "extra": "mean: 16.090850708599987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.054333871070595015,
            "unit": "iter/sec",
            "range": "stddev: 0.1482244481871958",
            "extra": "mean: 18.404725823800003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b6e03a561aa81e7d6810ddb064a62b0e7f4b28ef",
          "message": "Increment version",
          "timestamp": "2026-03-08T20:47:39+01:00",
          "tree_id": "0e4f7d2faa25415717cb3d0b9f8b6a9a68ec1a93",
          "url": "https://github.com/uroni/hs5/commit/b6e03a561aa81e7d6810ddb064a62b0e7f4b28ef"
        },
        "date": 1773000287057,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07808859151388194,
            "unit": "iter/sec",
            "range": "stddev: 0.1629858777104581",
            "extra": "mean: 12.805967947599981 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06411784407366272,
            "unit": "iter/sec",
            "range": "stddev: 0.04043682299550464",
            "extra": "mean: 15.596282352399987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05572057378506522,
            "unit": "iter/sec",
            "range": "stddev: 0.14944767244218454",
            "extra": "mean: 17.94669243459998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "627a6e2b15547dac510bd25bd37985c27e71baf2",
          "message": "Check signature when completing multi-part upload\n\nCompleting the multi-part upload needs the upload-id (including the nonce),\nbut the signature should still be checked.\n\nAlso add runtime checks to make sure that the signature is always checked\nwhen the data store is accessed.",
          "timestamp": "2026-03-08T22:07:50+01:00",
          "tree_id": "3562dcd3302c677e459ec42b45a1f08fe8455393",
          "url": "https://github.com/uroni/hs5/commit/627a6e2b15547dac510bd25bd37985c27e71baf2"
        },
        "date": 1773004796229,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07624399534496225,
            "unit": "iter/sec",
            "range": "stddev: 0.07626275788885581",
            "extra": "mean: 13.115786960999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06097419012897751,
            "unit": "iter/sec",
            "range": "stddev: 0.1865582441346589",
            "extra": "mean: 16.400381831799972 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053279599351918464,
            "unit": "iter/sec",
            "range": "stddev: 0.21159141157918093",
            "extra": "mean: 18.768909904800033 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ee3f319e483b14ea6b6bfbbb31697f11b92279e1",
          "message": "Remove CreateBucket from per-bucket write permissions",
          "timestamp": "2026-03-08T22:11:19+01:00",
          "tree_id": "4ef2a9a1b8bf6a52ab403a9bed4ab37de4355a58",
          "url": "https://github.com/uroni/hs5/commit/ee3f319e483b14ea6b6bfbbb31697f11b92279e1"
        },
        "date": 1773004964759,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07651595249695288,
            "unit": "iter/sec",
            "range": "stddev: 0.05181423403571704",
            "extra": "mean: 13.069170119 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06256401859370551,
            "unit": "iter/sec",
            "range": "stddev: 0.18480565447902275",
            "extra": "mean: 15.98362800980001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05534845111055013,
            "unit": "iter/sec",
            "range": "stddev: 0.12009530110557153",
            "extra": "mean: 18.067352923800012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ee3f319e483b14ea6b6bfbbb31697f11b92279e1",
          "message": "Remove CreateBucket from per-bucket write permissions",
          "timestamp": "2026-03-08T22:11:19+01:00",
          "tree_id": "4ef2a9a1b8bf6a52ab403a9bed4ab37de4355a58",
          "url": "https://github.com/uroni/hs5/commit/ee3f319e483b14ea6b6bfbbb31697f11b92279e1"
        },
        "date": 1773005947019,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07053248347971336,
            "unit": "iter/sec",
            "range": "stddev: 0.18503181755995227",
            "extra": "mean: 14.177864590399986 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.056483865713297124,
            "unit": "iter/sec",
            "range": "stddev: 0.0576557044869263",
            "extra": "mean: 17.704170693200012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05022597047087875,
            "unit": "iter/sec",
            "range": "stddev: 0.31356976361683736",
            "extra": "mean: 19.910018474999994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "1bca0e56d4e39feaa305ae1e2e4c25c92e4a698f",
          "message": "Refactor api function routing",
          "timestamp": "2026-03-10T15:48:46Z",
          "tree_id": "c38b8ea1f8a7f9401085735bfcaf06faf2a32b26",
          "url": "https://github.com/uroni/hs5/commit/1bca0e56d4e39feaa305ae1e2e4c25c92e4a698f"
        },
        "date": 1773158417470,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07372225853474572,
            "unit": "iter/sec",
            "range": "stddev: 0.09277087715964363",
            "extra": "mean: 13.56442436619999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05984275413801821,
            "unit": "iter/sec",
            "range": "stddev: 0.32375616768399906",
            "extra": "mean: 16.71046084699999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04869172271029493,
            "unit": "iter/sec",
            "range": "stddev: 0.2550881554021415",
            "extra": "mean: 20.537371535399984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f19bc95db2892bbe12a3a1e0c04b20d2f4d62836",
          "message": "Revert deprecation change",
          "timestamp": "2026-03-16T22:04:07Z",
          "tree_id": "88b9b9e947093f6bed513bed36f782f3cbc070c9",
          "url": "https://github.com/uroni/hs5/commit/f19bc95db2892bbe12a3a1e0c04b20d2f4d62836"
        },
        "date": 1773699303388,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07487122996848758,
            "unit": "iter/sec",
            "range": "stddev: 0.2034679339339934",
            "extra": "mean: 13.356265155800008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.060801975878560885,
            "unit": "iter/sec",
            "range": "stddev: 0.23512535424757458",
            "extra": "mean: 16.446833931799993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05346293564821632,
            "unit": "iter/sec",
            "range": "stddev: 0.38060465067372945",
            "extra": "mean: 18.70454713859999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f19bc95db2892bbe12a3a1e0c04b20d2f4d62836",
          "message": "Revert deprecation change",
          "timestamp": "2026-03-16T22:04:07Z",
          "tree_id": "88b9b9e947093f6bed513bed36f782f3cbc070c9",
          "url": "https://github.com/uroni/hs5/commit/f19bc95db2892bbe12a3a1e0c04b20d2f4d62836"
        },
        "date": 1773701219051,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07689478987805586,
            "unit": "iter/sec",
            "range": "stddev: 0.26371438785952445",
            "extra": "mean: 13.004782269199996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06361075267674013,
            "unit": "iter/sec",
            "range": "stddev: 0.16188203206157403",
            "extra": "mean: 15.720612599599997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05436175042743403,
            "unit": "iter/sec",
            "range": "stddev: 0.3519377416168451",
            "extra": "mean: 18.39528698280001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "906113d747da39014bb1bbcf949a7a93e85566a0",
          "message": "Add no permission test",
          "timestamp": "2026-03-16T22:46:10Z",
          "tree_id": "d68c713ab4a0acab3684b2c03d46a7d7090f962e",
          "url": "https://github.com/uroni/hs5/commit/906113d747da39014bb1bbcf949a7a93e85566a0"
        },
        "date": 1773701823953,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07754538716238049,
            "unit": "iter/sec",
            "range": "stddev: 0.14752888789322857",
            "extra": "mean: 12.895673573800002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05924478550854149,
            "unit": "iter/sec",
            "range": "stddev: 0.3256733965558514",
            "extra": "mean: 16.8791226336 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04933007723991586,
            "unit": "iter/sec",
            "range": "stddev: 1.0835068957113532",
            "extra": "mean: 20.271608234800034 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "de326974aa0e1fe39812dbabc670aa728de7a57d",
          "message": "Fix metadata handling in CopyObject",
          "timestamp": "2026-03-16T23:43:49Z",
          "tree_id": "3fff96b8d64fb16d0315c1362152bdfd0c9fafc7",
          "url": "https://github.com/uroni/hs5/commit/de326974aa0e1fe39812dbabc670aa728de7a57d"
        },
        "date": 1773705202800,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09230854891057626,
            "unit": "iter/sec",
            "range": "stddev: 0.12527100617556577",
            "extra": "mean: 10.833232802400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07394622963285206,
            "unit": "iter/sec",
            "range": "stddev: 0.35890963711472634",
            "extra": "mean: 13.52333993179999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06748163192708331,
            "unit": "iter/sec",
            "range": "stddev: 0.48946344632942446",
            "extra": "mean: 14.818847313599964 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5ec3bb23099182f52edfacc88075c964daeb69f0",
          "message": "Run tests in parallel",
          "timestamp": "2026-03-17T11:32:21Z",
          "tree_id": "8b7d68c373a6660492ec17f01359e94d3d54697d",
          "url": "https://github.com/uroni/hs5/commit/5ec3bb23099182f52edfacc88075c964daeb69f0"
        },
        "date": 1773747852447,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07475010653040962,
            "unit": "iter/sec",
            "range": "stddev: 0.1450107030616508",
            "extra": "mean: 13.377907355799994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059035416875530045,
            "unit": "iter/sec",
            "range": "stddev: 0.3177419207529171",
            "extra": "mean: 16.938984306800013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.054496580937591646,
            "unit": "iter/sec",
            "range": "stddev: 0.35998330552989444",
            "extra": "mean: 18.349775028 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5ec3bb23099182f52edfacc88075c964daeb69f0",
          "message": "Run tests in parallel",
          "timestamp": "2026-03-17T11:32:21Z",
          "tree_id": "8b7d68c373a6660492ec17f01359e94d3d54697d",
          "url": "https://github.com/uroni/hs5/commit/5ec3bb23099182f52edfacc88075c964daeb69f0"
        },
        "date": 1773749730249,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07648615743734005,
            "unit": "iter/sec",
            "range": "stddev: 0.07447953482493201",
            "extra": "mean: 13.074261193199993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.061148286950222404,
            "unit": "iter/sec",
            "range": "stddev: 0.1927870017275895",
            "extra": "mean: 16.35368789339998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05406512197299593,
            "unit": "iter/sec",
            "range": "stddev: 0.23168029137667934",
            "extra": "mean: 18.49621278020002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "82c80aa983b9fe73eec86157cb607d87df4ae649",
          "message": "Ignore case of x-amz-meta prefix",
          "timestamp": "2026-03-18T21:02:43Z",
          "tree_id": "7a2dd60ca4d296867326ff942a81512599dc4ddd",
          "url": "https://github.com/uroni/hs5/commit/82c80aa983b9fe73eec86157cb607d87df4ae649"
        },
        "date": 1773868444294,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07519901251419284,
            "unit": "iter/sec",
            "range": "stddev: 0.14416659429718073",
            "extra": "mean: 13.298046963199988 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.061444589084627556,
            "unit": "iter/sec",
            "range": "stddev: 0.24007295075523863",
            "extra": "mean: 16.2748260652 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05354061876405219,
            "unit": "iter/sec",
            "range": "stddev: 0.1597923908119327",
            "extra": "mean: 18.67740835060001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "82c80aa983b9fe73eec86157cb607d87df4ae649",
          "message": "Ignore case of x-amz-meta prefix",
          "timestamp": "2026-03-18T21:02:43Z",
          "tree_id": "7a2dd60ca4d296867326ff942a81512599dc4ddd",
          "url": "https://github.com/uroni/hs5/commit/82c80aa983b9fe73eec86157cb607d87df4ae649"
        },
        "date": 1773869034504,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0784697586415788,
            "unit": "iter/sec",
            "range": "stddev: 0.14366764989859487",
            "extra": "mean: 12.743762913399985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06416055491435727,
            "unit": "iter/sec",
            "range": "stddev: 0.12228673216984312",
            "extra": "mean: 15.585900111600017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056684082198563926,
            "unit": "iter/sec",
            "range": "stddev: 0.21180683530152955",
            "extra": "mean: 17.641636967800014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "286609fb1002578f69b2e34e1ddfef2385fcc7de",
          "message": "Add Hetzner storage box use case",
          "timestamp": "2026-03-18T21:51:44Z",
          "tree_id": "f8c095ee3026688f25e312a59ec252bd0134f060",
          "url": "https://github.com/uroni/hs5/commit/286609fb1002578f69b2e34e1ddfef2385fcc7de"
        },
        "date": 1773871365875,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07662589151339813,
            "unit": "iter/sec",
            "range": "stddev: 0.1737262008882762",
            "extra": "mean: 13.050419123999996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.061680627575686646,
            "unit": "iter/sec",
            "range": "stddev: 0.22765707622759135",
            "extra": "mean: 16.212545807400012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05431600052856468,
            "unit": "iter/sec",
            "range": "stddev: 0.19211041144045746",
            "extra": "mean: 18.410781174400018 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "798aea73b96f7557bfb55a91a43f2830c4956e9a",
          "message": "Fix page order",
          "timestamp": "2026-03-18T21:52:45Z",
          "tree_id": "3ad9a75d6237d8f4b47778850ef2ce2c44c8654e",
          "url": "https://github.com/uroni/hs5/commit/798aea73b96f7557bfb55a91a43f2830c4956e9a"
        },
        "date": 1773871387023,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0779502257356331,
            "unit": "iter/sec",
            "range": "stddev: 0.1673540338773198",
            "extra": "mean: 12.8286992188 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06164916664130804,
            "unit": "iter/sec",
            "range": "stddev: 0.2631942740916573",
            "extra": "mean: 16.220819428400024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055981866379728365,
            "unit": "iter/sec",
            "range": "stddev: 0.17113588315220302",
            "extra": "mean: 17.86292713459998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "145509a17ae6a696d52d6b3f71e470cfed914591",
          "message": "Replace VM with VPS",
          "timestamp": "2026-03-18T21:57:28Z",
          "tree_id": "b429093fea152e25efa61a23cde2a54d27946a36",
          "url": "https://github.com/uroni/hs5/commit/145509a17ae6a696d52d6b3f71e470cfed914591"
        },
        "date": 1773871707188,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07706811222157425,
            "unit": "iter/sec",
            "range": "stddev: 0.10024609757088992",
            "extra": "mean: 12.975535162000018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06240809090243693,
            "unit": "iter/sec",
            "range": "stddev: 0.13962923645773215",
            "extra": "mean: 16.023563380000006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053459414964553746,
            "unit": "iter/sec",
            "range": "stddev: 0.21517440250826644",
            "extra": "mean: 18.705778966400022 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d2ff0469579e27c3fe8a59f4d6adf5b05c31f708",
          "message": "Perhaps improve formatting",
          "timestamp": "2026-03-18T21:59:18Z",
          "tree_id": "2f7bdd559cf18dfb67a6c517a66a11039bb71edc",
          "url": "https://github.com/uroni/hs5/commit/d2ff0469579e27c3fe8a59f4d6adf5b05c31f708"
        },
        "date": 1773871815428,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0745305952748411,
            "unit": "iter/sec",
            "range": "stddev: 0.05808848635694217",
            "extra": "mean: 13.41730864100001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0610810756993695,
            "unit": "iter/sec",
            "range": "stddev: 0.16339465086419255",
            "extra": "mean: 16.371682858399993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05308483989717166,
            "unit": "iter/sec",
            "range": "stddev: 0.26181845928319014",
            "extra": "mean: 18.837769915800003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "881226ff9e906764f619514c38da3efb3a491f90",
          "message": "Indent in markdown list",
          "timestamp": "2026-03-18T22:03:14Z",
          "tree_id": "09b40d2d8afcf695a9b6197d56731e8f4fe435ec",
          "url": "https://github.com/uroni/hs5/commit/881226ff9e906764f619514c38da3efb3a491f90"
        },
        "date": 1773872022957,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0816464348794569,
            "unit": "iter/sec",
            "range": "stddev: 0.21544168778978764",
            "extra": "mean: 12.247932215000002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06563944992885458,
            "unit": "iter/sec",
            "range": "stddev: 0.2426389547057256",
            "extra": "mean: 15.234740709800008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0559304388475062,
            "unit": "iter/sec",
            "range": "stddev: 0.3086486017802308",
            "extra": "mean: 17.879351934399985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3ce3ffa76043c92b872e17453126688d50dcdbe5",
          "message": "Add session expiration handling and improve logout process",
          "timestamp": "2026-03-31T11:33:18Z",
          "tree_id": "17220d3496ac12573b3e968612bf47d11f01080d",
          "url": "https://github.com/uroni/hs5/commit/3ce3ffa76043c92b872e17453126688d50dcdbe5"
        },
        "date": 1774957465085,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06977310418412468,
            "unit": "iter/sec",
            "range": "stddev: 0.4940151669036862",
            "extra": "mean: 14.332170134799991 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05954567214691779,
            "unit": "iter/sec",
            "range": "stddev: 0.12732889006747813",
            "extra": "mean: 16.79383175879999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05202368402583166,
            "unit": "iter/sec",
            "range": "stddev: 0.7103917333205",
            "extra": "mean: 19.222014333000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0eadcf7c9e7ce5f25082b637e2ec2866b231dd28",
          "message": "Allow wildcards in action in policy document",
          "timestamp": "2026-03-31T12:19:30Z",
          "tree_id": "af224ba45f9195b8359690620797b3d21dd9ba99",
          "url": "https://github.com/uroni/hs5/commit/0eadcf7c9e7ce5f25082b637e2ec2866b231dd28"
        },
        "date": 1774960282443,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07053804484223467,
            "unit": "iter/sec",
            "range": "stddev: 0.11889422112980119",
            "extra": "mean: 14.176746778799998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0568549565079157,
            "unit": "iter/sec",
            "range": "stddev: 0.3372018646629279",
            "extra": "mean: 17.58861604020001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05048016916365476,
            "unit": "iter/sec",
            "range": "stddev: 0.17178307787740546",
            "extra": "mean: 19.809759288999977 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0eadcf7c9e7ce5f25082b637e2ec2866b231dd28",
          "message": "Allow wildcards in action in policy document",
          "timestamp": "2026-03-31T12:19:30Z",
          "tree_id": "af224ba45f9195b8359690620797b3d21dd9ba99",
          "url": "https://github.com/uroni/hs5/commit/0eadcf7c9e7ce5f25082b637e2ec2866b231dd28"
        },
        "date": 1774984757926,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07403224287362521,
            "unit": "iter/sec",
            "range": "stddev: 0.05430354996363759",
            "extra": "mean: 13.507628044000011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059867494327222895,
            "unit": "iter/sec",
            "range": "stddev: 0.0827384862158481",
            "extra": "mean: 16.70355526379999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053806721465909896,
            "unit": "iter/sec",
            "range": "stddev: 0.3132853784389855",
            "extra": "mean: 18.585038685799987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "dbd25ea7e3543c541ed97e08faed6abd6bc26fba",
          "message": "Add psutil to dependencies",
          "timestamp": "2026-03-31T21:48:44Z",
          "tree_id": "36a54c3a1b620a15fe797242b05dff6fefdc56c7",
          "url": "https://github.com/uroni/hs5/commit/dbd25ea7e3543c541ed97e08faed6abd6bc26fba"
        },
        "date": 1774994377172,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07396921388420868,
            "unit": "iter/sec",
            "range": "stddev: 0.06496730713656386",
            "extra": "mean: 13.519137861399997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05985105250580184,
            "unit": "iter/sec",
            "range": "stddev: 0.10892542822223958",
            "extra": "mean: 16.708143936199985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04974632197107652,
            "unit": "iter/sec",
            "range": "stddev: 0.44385202428499704",
            "extra": "mean: 20.101988657200014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c7b7ef9282f10426442cffcf1cf7ab7af6644b4a",
          "message": "Add HS5 prefix to env variables and make more configurable via env variables",
          "timestamp": "2026-04-02T20:13:24Z",
          "tree_id": "813c73792990c8d5dc552c22736b0f9b85a3c8af",
          "url": "https://github.com/uroni/hs5/commit/c7b7ef9282f10426442cffcf1cf7ab7af6644b4a"
        },
        "date": 1775161498309,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07582431842965447,
            "unit": "iter/sec",
            "range": "stddev: 0.21543831045833878",
            "extra": "mean: 13.188380993200008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06146482557521633,
            "unit": "iter/sec",
            "range": "stddev: 0.1456241654742069",
            "extra": "mean: 16.269467791399983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05368550713521426,
            "unit": "iter/sec",
            "range": "stddev: 0.7312833482055163",
            "extra": "mean: 18.62700109140003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "65dad79cdfe659c4a080cf9df21e2e10d2704d8f",
          "message": "Add env prefix to documentation",
          "timestamp": "2026-04-02T21:30:31Z",
          "tree_id": "15c8b317e6c57d385a08c9b59b0515a2dd23d42a",
          "url": "https://github.com/uroni/hs5/commit/65dad79cdfe659c4a080cf9df21e2e10d2704d8f"
        },
        "date": 1775166115749,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06807373644912654,
            "unit": "iter/sec",
            "range": "stddev: 0.5235970326501012",
            "extra": "mean: 14.689953161999984 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05726043496942089,
            "unit": "iter/sec",
            "range": "stddev: 0.17974154979166057",
            "extra": "mean: 17.464065729399987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05063073493271973,
            "unit": "iter/sec",
            "range": "stddev: 0.3414532302383329",
            "extra": "mean: 19.75084899179999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "65dad79cdfe659c4a080cf9df21e2e10d2704d8f",
          "message": "Add env prefix to documentation",
          "timestamp": "2026-04-02T21:30:31Z",
          "tree_id": "15c8b317e6c57d385a08c9b59b0515a2dd23d42a",
          "url": "https://github.com/uroni/hs5/commit/65dad79cdfe659c4a080cf9df21e2e10d2704d8f"
        },
        "date": 1775227164641,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07529780763621326,
            "unit": "iter/sec",
            "range": "stddev: 0.1081240443263454",
            "extra": "mean: 13.280599148800002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06612039483457928,
            "unit": "iter/sec",
            "range": "stddev: 0.3344744942655561",
            "extra": "mean: 15.123926626600019 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06088198961476361,
            "unit": "iter/sec",
            "range": "stddev: 0.18734993878260056",
            "extra": "mean: 16.425218793400017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0d42bb0a650fbe1a434a754d050a76b80a6164a6",
          "message": "Add config page with tuning section",
          "timestamp": "2026-04-03T15:04:07Z",
          "tree_id": "cccfdf96b37355e201767be72f6851653df658cb",
          "url": "https://github.com/uroni/hs5/commit/0d42bb0a650fbe1a434a754d050a76b80a6164a6"
        },
        "date": 1775229305796,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07507133215935323,
            "unit": "iter/sec",
            "range": "stddev: 0.1077421164847279",
            "extra": "mean: 13.320664110200005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.060803012217531975,
            "unit": "iter/sec",
            "range": "stddev: 0.10691094781711717",
            "extra": "mean: 16.44655360859999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05488374942120888,
            "unit": "iter/sec",
            "range": "stddev: 0.12853926668051913",
            "extra": "mean: 18.220329524599993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "804dc399eec497a445fd7b8b0587efc1762d0989",
          "message": "Mark jemalloc required",
          "timestamp": "2026-04-03T16:56:08Z",
          "tree_id": "9e010e540f6b91baf2ec294c98b49f3906a7fa2b",
          "url": "https://github.com/uroni/hs5/commit/804dc399eec497a445fd7b8b0587efc1762d0989"
        },
        "date": 1775236070298,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07191131494788694,
            "unit": "iter/sec",
            "range": "stddev: 0.11505781804073152",
            "extra": "mean: 13.906017442799998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059273879433666736,
            "unit": "iter/sec",
            "range": "stddev: 0.10335224429127522",
            "extra": "mean: 16.8708377038 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05462630507395721,
            "unit": "iter/sec",
            "range": "stddev: 0.2672415663114476",
            "extra": "mean: 18.3061987928 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "57e38c691d434b57adc5ebe83ae4b72c245228b3",
          "message": "Enable jemalloc in folly",
          "timestamp": "2026-04-03T17:17:45Z",
          "tree_id": "8d555ae97b4d5929892a4824443cc1c27bec26d6",
          "url": "https://github.com/uroni/hs5/commit/57e38c691d434b57adc5ebe83ae4b72c245228b3"
        },
        "date": 1775237353835,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07399879127331507,
            "unit": "iter/sec",
            "range": "stddev: 0.04693269995320411",
            "extra": "mean: 13.513734248799995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0607929281428182,
            "unit": "iter/sec",
            "range": "stddev: 0.17962829325092955",
            "extra": "mean: 16.449281693600007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.054127793137203235,
            "unit": "iter/sec",
            "range": "stddev: 0.31183389903603115",
            "extra": "mean: 18.4747971798 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "57e38c691d434b57adc5ebe83ae4b72c245228b3",
          "message": "Enable jemalloc in folly",
          "timestamp": "2026-04-03T17:17:45Z",
          "tree_id": "8d555ae97b4d5929892a4824443cc1c27bec26d6",
          "url": "https://github.com/uroni/hs5/commit/57e38c691d434b57adc5ebe83ae4b72c245228b3"
        },
        "date": 1775238174722,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07753668443531082,
            "unit": "iter/sec",
            "range": "stddev: 0.16945032663645015",
            "extra": "mean: 12.897120985800006 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06430212147696447,
            "unit": "iter/sec",
            "range": "stddev: 0.6370064926840624",
            "extra": "mean: 15.551586433400008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05723658808957145,
            "unit": "iter/sec",
            "range": "stddev: 0.6108562538614363",
            "extra": "mean: 17.471341905199985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "github@users.noreply.github.com",
            "name": "github-action-benchmark"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8d2acec5fea8cf6096c52047c35f7d2415dab0b3",
          "message": "add Benchmark (pytest) benchmark result for 57e38c691d434b57adc5ebe83ae4b72c245228b3\n\n(cherry picked from commit cab402ef11748faf069f169d67f8224f08ad8e71)\n\n# Conflicts:\n#\thomepage/bench/data.js",
          "timestamp": "2026-04-04T22:50:10+02:00",
          "tree_id": "9ea0724c13263d1228b137fc4cf65e4645d32ed3",
          "url": "https://github.com/uroni/hs5/commit/8d2acec5fea8cf6096c52047c35f7d2415dab0b3"
        },
        "date": 1775345444235,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07163480141096482,
            "unit": "iter/sec",
            "range": "stddev: 0.06281516563806268",
            "extra": "mean: 13.959695291999992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.058257672054355565,
            "unit": "iter/sec",
            "range": "stddev: 0.22105812787874105",
            "extra": "mean: 17.165121171800003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.052359841859377095,
            "unit": "iter/sec",
            "range": "stddev: 0.2162893355350847",
            "extra": "mean: 19.098606193000002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8b0426edc774acf670b9d471c484f901db3324a3",
          "message": "Allow setting public permissions via simple permission system",
          "timestamp": "2026-04-08T21:21:06Z",
          "tree_id": "adb106e5bbb3fe705e11ce3d14e8bb3eb266a8b2",
          "url": "https://github.com/uroni/hs5/commit/8b0426edc774acf670b9d471c484f901db3324a3"
        },
        "date": 1775683924938,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07365890008798434,
            "unit": "iter/sec",
            "range": "stddev: 0.14672486639925028",
            "extra": "mean: 13.576091942800076 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.057490456734749416,
            "unit": "iter/sec",
            "range": "stddev: 0.7587712925817922",
            "extra": "mean: 17.39419125880004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.052887725455142295,
            "unit": "iter/sec",
            "range": "stddev: 0.1747599707366309",
            "extra": "mean: 18.907978957199976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9ed11e80fb3842330960c339630a639d3631d37a",
          "message": "Increment version",
          "timestamp": "2026-04-08T21:38:11Z",
          "tree_id": "17efbae82397b92f5c9e8db2aa4880394cc59ebf",
          "url": "https://github.com/uroni/hs5/commit/9ed11e80fb3842330960c339630a639d3631d37a"
        },
        "date": 1775684969145,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0739796945412348,
            "unit": "iter/sec",
            "range": "stddev: 0.535859964657758",
            "extra": "mean: 13.517222613600007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0613504591092632,
            "unit": "iter/sec",
            "range": "stddev: 0.14051234484544584",
            "extra": "mean: 16.299796521799976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05526083767993325,
            "unit": "iter/sec",
            "range": "stddev: 0.2583431432043122",
            "extra": "mean: 18.095997852799975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9ed11e80fb3842330960c339630a639d3631d37a",
          "message": "Increment version",
          "timestamp": "2026-04-08T21:38:11Z",
          "tree_id": "17efbae82397b92f5c9e8db2aa4880394cc59ebf",
          "url": "https://github.com/uroni/hs5/commit/9ed11e80fb3842330960c339630a639d3631d37a"
        },
        "date": 1775684981483,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07636145901898453,
            "unit": "iter/sec",
            "range": "stddev: 0.08040182509531353",
            "extra": "mean: 13.095611488400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06239695306681039,
            "unit": "iter/sec",
            "range": "stddev: 0.11402837254465416",
            "extra": "mean: 16.026423580799985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055065852735557363,
            "unit": "iter/sec",
            "range": "stddev: 0.15913169902707838",
            "extra": "mean: 18.160074716399983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "15ebe8b6df7976956734416f4f46e5fee24fb39e",
          "message": "Fix listObjects bugs",
          "timestamp": "2026-04-12T13:21:42Z",
          "tree_id": "5681ae53ed3aa02db20e185f75eac7f1f3d7c428",
          "url": "https://github.com/uroni/hs5/commit/15ebe8b6df7976956734416f4f46e5fee24fb39e"
        },
        "date": 1776000764874,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07227294717119784,
            "unit": "iter/sec",
            "range": "stddev: 0.18581484110639607",
            "extra": "mean: 13.836435888400013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05469957171258224,
            "unit": "iter/sec",
            "range": "stddev: 0.507724491688317",
            "extra": "mean: 18.281678790000022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053006807296107586,
            "unit": "iter/sec",
            "range": "stddev: 0.5505269567010692",
            "extra": "mean: 18.865501451799993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f7e490c2ccdddf1b224b6039e74f390dd13962db",
          "message": "Add validation for maximum objects in deleteObjects request",
          "timestamp": "2026-04-12T13:34:53Z",
          "tree_id": "4941afa47c5d90b7a48bedbfe65f5196da275f12",
          "url": "https://github.com/uroni/hs5/commit/f7e490c2ccdddf1b224b6039e74f390dd13962db"
        },
        "date": 1776001574156,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07010917071560299,
            "unit": "iter/sec",
            "range": "stddev: 0.226389453785375",
            "extra": "mean: 14.26346924080001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.056584500067372714,
            "unit": "iter/sec",
            "range": "stddev: 0.2512661246191957",
            "extra": "mean: 17.67268419459999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05082016579303942,
            "unit": "iter/sec",
            "range": "stddev: 1.0776060270511523",
            "extra": "mean: 19.677228210399996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f7e490c2ccdddf1b224b6039e74f390dd13962db",
          "message": "Add validation for maximum objects in deleteObjects request",
          "timestamp": "2026-04-12T13:34:53Z",
          "tree_id": "4941afa47c5d90b7a48bedbfe65f5196da275f12",
          "url": "https://github.com/uroni/hs5/commit/f7e490c2ccdddf1b224b6039e74f390dd13962db"
        },
        "date": 1776003148713,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07070554375814667,
            "unit": "iter/sec",
            "range": "stddev: 0.11831721069345923",
            "extra": "mean: 14.143162570400012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05630963243322474,
            "unit": "iter/sec",
            "range": "stddev: 0.2007506158412609",
            "extra": "mean: 17.758950943000002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.050253285139358374,
            "unit": "iter/sec",
            "range": "stddev: 0.3064759069274642",
            "extra": "mean: 19.89919658440001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "2d30ebe87c4b4dcba01651424df32b09b12d74be",
          "message": "Add comparison via warp",
          "timestamp": "2026-04-15T16:31:04Z",
          "tree_id": "eaef7cf78905ad27ac43a011506bc4941c66a5e2",
          "url": "https://github.com/uroni/hs5/commit/2d30ebe87c4b4dcba01651424df32b09b12d74be"
        },
        "date": 1776271382700,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.027534483375607235,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 36.31809561699998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.027454716069347674,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 36.423614706999956 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07886192263858152,
            "unit": "iter/sec",
            "range": "stddev: 0.12539114245646768",
            "extra": "mean: 12.68039082160002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06623711453834932,
            "unit": "iter/sec",
            "range": "stddev: 0.08744833702448104",
            "extra": "mean: 15.097276005599998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05867602695270008,
            "unit": "iter/sec",
            "range": "stddev: 0.2192835807471125",
            "extra": "mean: 17.042735371399978 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c224ad29fcf0e08763ebb70b3ab982982b09c6ae",
          "message": "Fix adding title to comparison",
          "timestamp": "2026-04-15T16:46:26Z",
          "tree_id": "245b3c3b6c40c3207166213ef93b3e29a23f6e83",
          "url": "https://github.com/uroni/hs5/commit/c224ad29fcf0e08763ebb70b3ab982982b09c6ae"
        },
        "date": 1776272339136,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.02761595141922807,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 36.210955936999994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.027314498807093256,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 36.610593042999994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07308816481078717,
            "unit": "iter/sec",
            "range": "stddev: 0.0702043899421227",
            "extra": "mean: 13.682105749799984 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.058735085832752415,
            "unit": "iter/sec",
            "range": "stddev: 0.15308855603063615",
            "extra": "mean: 17.025598682999977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053061145676235426,
            "unit": "iter/sec",
            "range": "stddev: 0.09390838218335545",
            "extra": "mean: 18.846181838999975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c732b70da92e298fc858c7f539c3844f214c36e4",
          "message": "Increase benchmark duration",
          "timestamp": "2026-04-15T16:48:37Z",
          "tree_id": "48943833760f60c65821ffa675963de181ad5d56",
          "url": "https://github.com/uroni/hs5/commit/c732b70da92e298fc858c7f539c3844f214c36e4"
        },
        "date": 1776272669819,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007910527629186866,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.41381799999999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00787891152994792,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.921085 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07553656986232987,
            "unit": "iter/sec",
            "range": "stddev: 0.12731213230767627",
            "extra": "mean: 13.238620734599976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.060761376751540426,
            "unit": "iter/sec",
            "range": "stddev: 0.06272408736550611",
            "extra": "mean: 16.457823266400034 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05373275156440172,
            "unit": "iter/sec",
            "range": "stddev: 0.23625321321760792",
            "extra": "mean: 18.610623332799992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c732b70da92e298fc858c7f539c3844f214c36e4",
          "message": "Increase benchmark duration",
          "timestamp": "2026-04-15T16:48:37Z",
          "tree_id": "48943833760f60c65821ffa675963de181ad5d56",
          "url": "https://github.com/uroni/hs5/commit/c732b70da92e298fc858c7f539c3844f214c36e4"
        },
        "date": 1776278009294,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007917031869401027,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.30996268500007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007880543684443618,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.89479813100002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07087032535435199,
            "unit": "iter/sec",
            "range": "stddev: 0.24916209991876642",
            "extra": "mean: 14.110278103000018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.059003318511759925,
            "unit": "iter/sec",
            "range": "stddev: 0.5326486524241012",
            "extra": "mean: 16.94819927459996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.050484099616967856,
            "unit": "iter/sec",
            "range": "stddev: 0.6310202700862717",
            "extra": "mean: 19.808216994800024 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "33dfe640e1d93b13984c656bf96f8dfadade3721",
          "message": "Increment version",
          "timestamp": "2026-04-16T20:30:10+02:00",
          "tree_id": "8c7efc80479340a99a95559dc704184f07ffbf8f",
          "url": "https://github.com/uroni/hs5/commit/33dfe640e1d93b13984c656bf96f8dfadade3721"
        },
        "date": 1776365115881,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00792202532413853,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.23034629199998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007877542705518437,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.94313917199997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08335793675902099,
            "unit": "iter/sec",
            "range": "stddev: 0.6158124035439778",
            "extra": "mean: 11.996458152399986 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06707518444383563,
            "unit": "iter/sec",
            "range": "stddev: 0.3393784611702416",
            "extra": "mean: 14.908643312599974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06149063833009061,
            "unit": "iter/sec",
            "range": "stddev: 0.1711343728762957",
            "extra": "mean: 16.26263813739997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e6ec11ddf7780217420428b0dfad0007c86216c5",
          "message": "Persist more header values",
          "timestamp": "2026-04-16T20:29:34+02:00",
          "tree_id": "9ac50a09f22eb4467fa2d25bd7c721dda903ff6e",
          "url": "https://github.com/uroni/hs5/commit/e6ec11ddf7780217420428b0dfad0007c86216c5"
        },
        "date": 1776365126110,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007911372975695148,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.40031042300001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007870870978593267,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.05074225199996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07211756788807273,
            "unit": "iter/sec",
            "range": "stddev: 0.18376586958927732",
            "extra": "mean: 13.866246869999987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.058157471562240354,
            "unit": "iter/sec",
            "range": "stddev: 0.1268632355771872",
            "extra": "mean: 17.194695249599977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.052588750032188,
            "unit": "iter/sec",
            "range": "stddev: 0.18843201019910594",
            "extra": "mean: 19.015473830199994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6309aa0204075f80438b1361fc752254adb826ee",
          "message": "Add missing copyright headers",
          "timestamp": "2026-04-16T20:33:07+02:00",
          "tree_id": "1d3166501988fd3190aecb4d104072ffb7aef895",
          "url": "https://github.com/uroni/hs5/commit/6309aa0204075f80438b1361fc752254adb826ee"
        },
        "date": 1776365264621,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007920021259265112,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.26228734299997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007868286148794958,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.09247999999997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07852976828041651,
            "unit": "iter/sec",
            "range": "stddev: 0.06341451958564617",
            "extra": "mean: 12.73402458579999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06365094135963695,
            "unit": "iter/sec",
            "range": "stddev: 0.09986989201701185",
            "extra": "mean: 15.710686733600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05727111899222387,
            "unit": "iter/sec",
            "range": "stddev: 0.1722046001669615",
            "extra": "mean: 17.46080777879995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6309aa0204075f80438b1361fc752254adb826ee",
          "message": "Add missing copyright headers",
          "timestamp": "2026-04-16T20:33:07+02:00",
          "tree_id": "1d3166501988fd3190aecb4d104072ffb7aef895",
          "url": "https://github.com/uroni/hs5/commit/6309aa0204075f80438b1361fc752254adb826ee"
        },
        "date": 1776451940829,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007916621029991898,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.31651764200001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00788453068909134,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.83063069100007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07903654641004908,
            "unit": "iter/sec",
            "range": "stddev: 0.06554946035498606",
            "extra": "mean: 12.652374697799996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06423581465742877,
            "unit": "iter/sec",
            "range": "stddev: 0.05651686736532402",
            "extra": "mean: 15.567639413200027 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056388581505076106,
            "unit": "iter/sec",
            "range": "stddev: 0.3606497177584426",
            "extra": "mean: 17.734086818800005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "227b7843234013081f51763f0585b81fc34dead6",
          "message": "Fix checksum handing",
          "timestamp": "2026-04-19T13:51:26+02:00",
          "tree_id": "a827783acde1e3d73c032fbd893ccd1d675ba3ca",
          "url": "https://github.com/uroni/hs5/commit/227b7843234013081f51763f0585b81fc34dead6"
        },
        "date": 1776600337460,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007920016079294575,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.26236992300005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00788299880112856,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.85527744300003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07211663948998448,
            "unit": "iter/sec",
            "range": "stddev: 0.10540880943811388",
            "extra": "mean: 13.86642537800003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05920072911040183,
            "unit": "iter/sec",
            "range": "stddev: 0.10224786664982279",
            "extra": "mean: 16.89168385299997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05271531810969919,
            "unit": "iter/sec",
            "range": "stddev: 0.32418295050207707",
            "extra": "mean: 18.969818182999983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "227b7843234013081f51763f0585b81fc34dead6",
          "message": "Fix checksum handing",
          "timestamp": "2026-04-19T13:51:26+02:00",
          "tree_id": "a827783acde1e3d73c032fbd893ccd1d675ba3ca",
          "url": "https://github.com/uroni/hs5/commit/227b7843234013081f51763f0585b81fc34dead6"
        },
        "date": 1776601323349,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007913844872594084,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.36082916700002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00787393238720531,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.00134454099998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07282463182926778,
            "unit": "iter/sec",
            "range": "stddev: 0.08470495025182169",
            "extra": "mean: 13.731617653000011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.058364385425432014,
            "unit": "iter/sec",
            "range": "stddev: 0.1082324358665089",
            "extra": "mean: 17.133736485200007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.052259432375928436,
            "unit": "iter/sec",
            "range": "stddev: 0.19845168083696563",
            "extra": "mean: 19.13530160079995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e3c61769242431f00b6e3a9ed5264b1f5ad753ed",
          "message": "Per bucket versioning config and version listing",
          "timestamp": "2026-04-19T16:14:55+02:00",
          "tree_id": "de779d04ca2960218702b65c157a4f6dcdfdc7ae",
          "url": "https://github.com/uroni/hs5/commit/e3c61769242431f00b6e3a9ed5264b1f5ad753ed"
        },
        "date": 1776608982574,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007477346227699305,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 133.737287207 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007516541878852008,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 133.03990267300003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09284065700838513,
            "unit": "iter/sec",
            "range": "stddev: 0.0766793506860217",
            "extra": "mean: 10.77114307700001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0765494146202674,
            "unit": "iter/sec",
            "range": "stddev: 0.06938731323284474",
            "extra": "mean: 13.063457179400007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04845878326398969,
            "unit": "iter/sec",
            "range": "stddev: 4.887270687363737",
            "extra": "mean: 20.636093864600024 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f2467c1bb26ff5d0fdd98198ff87a8e49d47e334",
          "message": "Increment version",
          "timestamp": "2026-04-21T16:48:25+02:00",
          "tree_id": "2140c32738599b11d533809f994d4cfa96d21c38",
          "url": "https://github.com/uroni/hs5/commit/f2467c1bb26ff5d0fdd98198ff87a8e49d47e334"
        },
        "date": 1776784568501,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912389236654412,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.38407566800001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007888375068102119,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.768820114 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07718712250773234,
            "unit": "iter/sec",
            "range": "stddev: 0.05390518584220227",
            "extra": "mean: 12.955528947200014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06162005605459365,
            "unit": "iter/sec",
            "range": "stddev: 0.5879806630131446",
            "extra": "mean: 16.228482478400018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05622979947820507,
            "unit": "iter/sec",
            "range": "stddev: 0.14521270125617058",
            "extra": "mean: 17.784164433799994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "81a602e28a86d9f9abaa4545692b7975b610d6e5",
          "message": "Versioning is present now",
          "timestamp": "2026-04-21T17:04:38+02:00",
          "tree_id": "4fe9913c62427ff5415bc58bd75e8b2b41cf9c4f",
          "url": "https://github.com/uroni/hs5/commit/81a602e28a86d9f9abaa4545692b7975b610d6e5"
        },
        "date": 1776784801599,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007907043257652855,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.469524374 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874233667324237,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.99648527699998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0777934802408451,
            "unit": "iter/sec",
            "range": "stddev: 0.06339199565490708",
            "extra": "mean: 12.854547667799988 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06421163792988875,
            "unit": "iter/sec",
            "range": "stddev: 0.14706400726787958",
            "extra": "mean: 15.573500883000019 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05611263135449053,
            "unit": "iter/sec",
            "range": "stddev: 0.3623490743585064",
            "extra": "mean: 17.821299337800042 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d3fef83ac5d33e505633a3e187a7a007d9bdc84a",
          "message": "Add GetObjectAttributes call support\n\nCo-authored-by: Copilot <copilot@github.com>",
          "timestamp": "2026-04-23T15:06:04+02:00",
          "tree_id": "5c166a734cd3c643c05d0304ad844f9fb99ef708",
          "url": "https://github.com/uroni/hs5/commit/d3fef83ac5d33e505633a3e187a7a007d9bdc84a"
        },
        "date": 1776950437768,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007899800783754437,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.58547061799993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00787881712164315,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.9226058380001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0750608508928075,
            "unit": "iter/sec",
            "range": "stddev: 0.1966709164868675",
            "extra": "mean: 13.322524166800008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06135068418100967,
            "unit": "iter/sec",
            "range": "stddev: 0.3585059135719237",
            "extra": "mean: 16.29973672420001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05454429432385287,
            "unit": "iter/sec",
            "range": "stddev: 0.13568627871322217",
            "extra": "mean: 18.33372330499999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5f0154fe3049e353094c8baf4df7f8bace4d98f0",
          "message": "Add GetObjectAttributes call support",
          "timestamp": "2026-04-23T15:15:45+02:00",
          "tree_id": "5c166a734cd3c643c05d0304ad844f9fb99ef708",
          "url": "https://github.com/uroni/hs5/commit/5f0154fe3049e353094c8baf4df7f8bace4d98f0"
        },
        "date": 1776951087123,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00791734265969859,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.305004467 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007882344253948424,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.86581146200001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07308188386080822,
            "unit": "iter/sec",
            "range": "stddev: 0.07210045460749431",
            "extra": "mean: 13.683281644799967 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.057564504530270205,
            "unit": "iter/sec",
            "range": "stddev: 0.5679704546402999",
            "extra": "mean: 17.37181633299999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053564407570794,
            "unit": "iter/sec",
            "range": "stddev: 0.43874146588863416",
            "extra": "mean: 18.66911341599996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e80af91a9e082973544f8e9fa39aeb62e27ea0d9",
          "message": "Add missing lock",
          "timestamp": "2026-04-23T16:04:57+02:00",
          "tree_id": "d7729e03ccc57c4621a786190563e373ea418797",
          "url": "https://github.com/uroni/hs5/commit/e80af91a9e082973544f8e9fa39aeb62e27ea0d9"
        },
        "date": 1776953983390,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007908209532602725,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.45087309299998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007883041252134114,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.85459431400005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07047384170058348,
            "unit": "iter/sec",
            "range": "stddev: 0.22255863684129815",
            "extra": "mean: 14.189662091200011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05786997431402641,
            "unit": "iter/sec",
            "range": "stddev: 0.331619877439733",
            "extra": "mean: 17.28011826259999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05319249455555047,
            "unit": "iter/sec",
            "range": "stddev: 0.2830470924788101",
            "extra": "mean: 18.79964473099999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7fe3fe7a939dc023e356aa3c02c5c2f7ba266fab",
          "message": "Increment version",
          "timestamp": "2026-04-26T20:36:05+02:00",
          "tree_id": "9f3b953785f2492a84338bdc142cb5b9921362c7",
          "url": "https://github.com/uroni/hs5/commit/7fe3fe7a939dc023e356aa3c02c5c2f7ba266fab"
        },
        "date": 1777229387396,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00791954821482926,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.269829146 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0078727423811095,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.02054145699998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07587868647174464,
            "unit": "iter/sec",
            "range": "stddev: 0.17185521809953472",
            "extra": "mean: 13.178931350800008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.062197143403753666,
            "unit": "iter/sec",
            "range": "stddev: 0.1935202427124458",
            "extra": "mean: 16.07790881180001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055524182423228916,
            "unit": "iter/sec",
            "range": "stddev: 0.09206714458540478",
            "extra": "mean: 18.01017063839995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7fe3fe7a939dc023e356aa3c02c5c2f7ba266fab",
          "message": "Increment version",
          "timestamp": "2026-04-26T20:36:05+02:00",
          "tree_id": "9f3b953785f2492a84338bdc142cb5b9921362c7",
          "url": "https://github.com/uroni/hs5/commit/7fe3fe7a939dc023e356aa3c02c5c2f7ba266fab"
        },
        "date": 1777229429855,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007917317324597467,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.30540863800002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874926778468164,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.98530768999996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0754530938152722,
            "unit": "iter/sec",
            "range": "stddev: 0.1708136228495963",
            "extra": "mean: 13.253267022399996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06055672742139421,
            "unit": "iter/sec",
            "range": "stddev: 0.39657175436147496",
            "extra": "mean: 16.513441901200032 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05563484490732008,
            "unit": "iter/sec",
            "range": "stddev: 0.16833239893018165",
            "extra": "mean: 17.97434686240001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4367239517cdb949cc4c88aeb0daf3ab9cc8eb7e",
          "message": "Implement basic form upload to public bucket",
          "timestamp": "2026-05-03T19:00:28+02:00",
          "tree_id": "a49db1ef6de3234caf2938840b66c762036680e8",
          "url": "https://github.com/uroni/hs5/commit/4367239517cdb949cc4c88aeb0daf3ab9cc8eb7e"
        },
        "date": 1777828540404,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007445782422499766,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 134.30421992700008 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007512956030185046,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 133.10340110899995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06289441209332623,
            "unit": "iter/sec",
            "range": "stddev: 3.1773222178599108",
            "extra": "mean: 15.89966368580001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0658225117376212,
            "unit": "iter/sec",
            "range": "stddev: 1.5639109647071605",
            "extra": "mean: 15.192370719400014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04944148235987641,
            "unit": "iter/sec",
            "range": "stddev: 1.9003141981088796",
            "extra": "mean: 20.225930782600017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "53a2e8612edbdfc30a360f5edb5a150420c2a96b",
          "message": "Fix lifetime issue",
          "timestamp": "2026-05-03T17:59:12Z",
          "tree_id": "1ccc4b446f81624b3633d60fd9fc687274977b85",
          "url": "https://github.com/uroni/hs5/commit/53a2e8612edbdfc30a360f5edb5a150420c2a96b"
        },
        "date": 1777832046662,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007918711473990358,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.28317160999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0078775846051773,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.94246398100006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06856643206703575,
            "unit": "iter/sec",
            "range": "stddev: 0.48158343669513",
            "extra": "mean: 14.584396035400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05307923530896977,
            "unit": "iter/sec",
            "range": "stddev: 0.2224071319410274",
            "extra": "mean: 18.839758978799978 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05336726439715029,
            "unit": "iter/sec",
            "range": "stddev: 0.12286588957143894",
            "extra": "mean: 18.73807869479999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "66789a0a9f726e76c8b65229215feb9b88061f1c",
          "message": "Fix Content-MD5 header being base64 encoded",
          "timestamp": "2026-06-21T13:56:52+02:00",
          "tree_id": "15226930264c50f211ab6fd84f26d94225d2f927",
          "url": "https://github.com/uroni/hs5/commit/66789a0a9f726e76c8b65229215feb9b88061f1c"
        },
        "date": 1782043874712,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007922426954999468,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.22394699 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007881424110635648,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.88062283700003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07169069762583086,
            "unit": "iter/sec",
            "range": "stddev: 0.1736245871230105",
            "extra": "mean: 13.948811116600018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06714729816077242,
            "unit": "iter/sec",
            "range": "stddev: 0.4259733779800273",
            "extra": "mean: 14.892631980599958 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056690029430223374,
            "unit": "iter/sec",
            "range": "stddev: 0.5214068576906383",
            "extra": "mean: 17.639786220799987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "66789a0a9f726e76c8b65229215feb9b88061f1c",
          "message": "Fix Content-MD5 header being base64 encoded",
          "timestamp": "2026-06-21T13:56:52+02:00",
          "tree_id": "15226930264c50f211ab6fd84f26d94225d2f927",
          "url": "https://github.com/uroni/hs5/commit/66789a0a9f726e76c8b65229215feb9b88061f1c"
        },
        "date": 1782044590807,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007913591079581719,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.36488162500001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007884349044551412,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.83355269399999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08667266094836003,
            "unit": "iter/sec",
            "range": "stddev: 0.056866629195149385",
            "extra": "mean: 11.537663538400011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0694212615805296,
            "unit": "iter/sec",
            "range": "stddev: 0.21201870265798578",
            "extra": "mean: 14.404808804000004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06013382720464678,
            "unit": "iter/sec",
            "range": "stddev: 0.15693805223468238",
            "extra": "mean: 16.629575174000003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "949766a48d9a07d0121d4d14cd6be038b64d27ba",
          "message": "Fix head requests",
          "timestamp": "2026-08-01T16:24:26+02:00",
          "tree_id": "d9d9d506d2e7f0eb178baf595046eaac46f34e28",
          "url": "https://github.com/uroni/hs5/commit/949766a48d9a07d0121d4d14cd6be038b64d27ba"
        },
        "date": 1785595093841,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00790147850119054,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.55859278100002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007870041231520863,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.064137351 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07668144705929575,
            "unit": "iter/sec",
            "range": "stddev: 0.2334219565655357",
            "extra": "mean: 13.040964123000004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06512424169666557,
            "unit": "iter/sec",
            "range": "stddev: 0.15146128095974826",
            "extra": "mean: 15.355265166200024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05672706274756551,
            "unit": "iter/sec",
            "range": "stddev: 0.2354054825576911",
            "extra": "mean: 17.628270380399975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "949766a48d9a07d0121d4d14cd6be038b64d27ba",
          "message": "Fix head requests",
          "timestamp": "2026-08-01T16:24:26+02:00",
          "tree_id": "d9d9d506d2e7f0eb178baf595046eaac46f34e28",
          "url": "https://github.com/uroni/hs5/commit/949766a48d9a07d0121d4d14cd6be038b64d27ba"
        },
        "date": 1785605297827,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007914079627920829,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.35708092599998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007886438585070358,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.79994768399996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08513497173261567,
            "unit": "iter/sec",
            "range": "stddev: 0.05187323307459176",
            "extra": "mean: 11.7460542906 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06845328212997967,
            "unit": "iter/sec",
            "range": "stddev: 0.25955778201897395",
            "extra": "mean: 14.6085033308 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05910966156301012,
            "unit": "iter/sec",
            "range": "stddev: 0.22585705187962254",
            "extra": "mean: 16.9177080964 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7d6cd326c42e8a91c824359f036dc4bc2dea4ba",
          "message": "Update MinIO download URLs to GitHub links",
          "timestamp": "2026-09-23T22:15:12+02:00",
          "tree_id": "bfbe4d4263b0375b49843b479c7c67e37fe37663",
          "url": "https://github.com/uroni/hs5/commit/c7d6cd326c42e8a91c824359f036dc4bc2dea4ba"
        },
        "date": 1790195339499,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00791809226162044,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.29304723399997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007882155466519946,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.86885005600004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08601120657130104,
            "unit": "iter/sec",
            "range": "stddev: 0.07872627240543818",
            "extra": "mean: 11.626391953599978 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06818935586731058,
            "unit": "iter/sec",
            "range": "stddev: 0.3104299068795604",
            "extra": "mean: 14.665045405999967 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.057273585862687895,
            "unit": "iter/sec",
            "range": "stddev: 0.1341492880454445",
            "extra": "mean: 17.46005571219998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1818ea5125d3fb6fcaa0267faded529c7633380a",
          "message": "Merge pull request #5 from uroni/copilot/integrate-vcpkg-clone-into-cmake\n\nBootstrap missing repo-local vcpkg checkout during CMake configure",
          "timestamp": "2026-09-23T22:15:41+02:00",
          "tree_id": "5232e30bf25b4e6cd0172c6c7b99f74b27ad9b05",
          "url": "https://github.com/uroni/hs5/commit/1818ea5125d3fb6fcaa0267faded529c7633380a"
        },
        "date": 1790195350715,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007915663435284987,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.33179874000001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007878379798668098,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.92965121699996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08236102000690637,
            "unit": "iter/sec",
            "range": "stddev: 0.07963639657139014",
            "extra": "mean: 12.14166604439995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0669624592396708,
            "unit": "iter/sec",
            "range": "stddev: 0.1331975009656339",
            "extra": "mean: 14.933740656400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.058612026499866215,
            "unit": "iter/sec",
            "range": "stddev: 0.3108375484631309",
            "extra": "mean: 17.0613449102 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "uroni",
            "username": "uroni"
          },
          "committer": {
            "name": "uroni",
            "username": "uroni"
          },
          "id": "c8aa4e5baa09ded88d829b1608a474c96202c8a6",
          "message": "Harden build.sh prerequisite validation and failure messages",
          "timestamp": "2026-09-23T20:15:47Z",
          "url": "https://github.com/uroni/hs5/pull/6/commits/c8aa4e5baa09ded88d829b1608a474c96202c8a6"
        },
        "date": 1790195398938,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007907554797902214,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.46134305199996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874107578230103,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.99851888800004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09408572609820015,
            "unit": "iter/sec",
            "range": "stddev: 0.1629426685899719",
            "extra": "mean: 10.62860479980002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07192650701226631,
            "unit": "iter/sec",
            "range": "stddev: 0.2260153977014389",
            "extra": "mean: 13.903080262599996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06472905996222277,
            "unit": "iter/sec",
            "range": "stddev: 0.29709062607460895",
            "extra": "mean: 15.449011627600044 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f6922c6c62e7e93e24e6abc1306dd84259e19db",
          "message": "Add vcpkg bootstrap CI check\n\nCo-authored-by: uroni <2711429+uroni@users.noreply.github.com>",
          "timestamp": "2026-09-23T20:23:01Z",
          "tree_id": "31b991d5c0cda0b95711cbed171c7a59bd4b306f",
          "url": "https://github.com/uroni/hs5/commit/7f6922c6c62e7e93e24e6abc1306dd84259e19db"
        },
        "date": 1790196046425,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007908245431348737,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.45029908100003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007872159385923299,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.02994832499996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08437812308646771,
            "unit": "iter/sec",
            "range": "stddev: 0.077423556368988",
            "extra": "mean: 11.851413179400016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06872661262967619,
            "unit": "iter/sec",
            "range": "stddev: 0.10060204952796857",
            "extra": "mean: 14.55040430099998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.059261022171949874,
            "unit": "iter/sec",
            "range": "stddev: 0.04157834546299298",
            "extra": "mean: 16.87449799799997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "uroni",
            "username": "uroni"
          },
          "committer": {
            "name": "uroni",
            "username": "uroni"
          },
          "id": "7f6922c6c62e7e93e24e6abc1306dd84259e19db",
          "message": "Add CI coverage for CMake-driven vcpkg bootstrap pinning",
          "timestamp": "2026-09-23T20:15:47Z",
          "url": "https://github.com/uroni/hs5/pull/7/commits/7f6922c6c62e7e93e24e6abc1306dd84259e19db"
        },
        "date": 1790196057768,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007910568298079405,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.41316809599994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007868467482073212,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.08955108200007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07728121469934424,
            "unit": "iter/sec",
            "range": "stddev: 0.1351928733775008",
            "extra": "mean: 12.939755203000004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06184027892904161,
            "unit": "iter/sec",
            "range": "stddev: 0.13167062312237698",
            "extra": "mean: 16.17069032219997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05411665781151394,
            "unit": "iter/sec",
            "range": "stddev: 0.2044433625372869",
            "extra": "mean: 18.4785986504 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cc3cba476f8b277b2b92b135d0636440584df10",
          "message": "Merge pull request #6 from uroni/copilot/improve-build-file-checks\n\nHarden build.sh prerequisite validation and failure messages",
          "timestamp": "2026-09-23T23:09:46+02:00",
          "tree_id": "7ba47746b3f6470224543b394d4c813f814a0ed4",
          "url": "https://github.com/uroni/hs5/commit/4cc3cba476f8b277b2b92b135d0636440584df10"
        },
        "date": 1790198479805,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.0076953573405787856,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.94848136900004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007721156554170362,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.514275871 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.11892667600946007,
            "unit": "iter/sec",
            "range": "stddev: 0.33108465000160237",
            "extra": "mean: 8.4085424192 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.08640493569899454,
            "unit": "iter/sec",
            "range": "stddev: 2.1300449345902073",
            "extra": "mean: 11.5734129296 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08995842304230602,
            "unit": "iter/sec",
            "range": "stddev: 0.1334455343268194",
            "extra": "mean: 11.116246441200019 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "uroni",
            "username": "uroni"
          },
          "committer": {
            "name": "uroni",
            "username": "uroni"
          },
          "id": "f07b8422bc716479f9f2956c2382cc3ed97597c9",
          "message": "Add CI coverage for CMake-driven vcpkg bootstrap pinning",
          "timestamp": "2026-09-23T21:09:51Z",
          "url": "https://github.com/uroni/hs5/pull/7/commits/f07b8422bc716479f9f2956c2382cc3ed97597c9"
        },
        "date": 1790198869746,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912232085247417,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.38658588700002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007879964923867376,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.904118186 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08014706510308746,
            "unit": "iter/sec",
            "range": "stddev: 0.07793611736275478",
            "extra": "mean: 12.477063242599979 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06398541200502486,
            "unit": "iter/sec",
            "range": "stddev: 0.07095416690165451",
            "extra": "mean: 15.628562334200002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05815232594965124,
            "unit": "iter/sec",
            "range": "stddev: 0.380699939033683",
            "extra": "mean: 17.196216723399992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f07b8422bc716479f9f2956c2382cc3ed97597c9",
          "message": "Avoid building in vcpkg bootstrap CI check\n\nCo-authored-by: uroni <2711429+uroni@users.noreply.github.com>",
          "timestamp": "2026-09-23T21:12:30Z",
          "tree_id": "cad7cdba0e5ea67b1f4409ab8bc2b402ccfb2430",
          "url": "https://github.com/uroni/hs5/commit/f07b8422bc716479f9f2956c2382cc3ed97597c9"
        },
        "date": 1790198897772,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007919191874670382,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.275510914 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007875839342570173,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.97059405400006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08196357994739371,
            "unit": "iter/sec",
            "range": "stddev: 0.14516730299386674",
            "extra": "mean: 12.200540784600003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0620403144413943,
            "unit": "iter/sec",
            "range": "stddev: 0.5069182724951415",
            "extra": "mean: 16.118551445200023 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05723071910721086,
            "unit": "iter/sec",
            "range": "stddev: 0.22414785190537165",
            "extra": "mean: 17.473133582800006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6222e50b74308a01e7ac9ae8d62c7aa7f360973",
          "message": "Merge pull request #7 from uroni/copilot/add-ci-check-vcpkg-bootstrap\n\nAdd CI coverage for CMake-driven vcpkg bootstrap pinning",
          "timestamp": "2026-09-23T23:40:55+02:00",
          "tree_id": "da4d8fe4c086b6a6c0ca5480548bf37eea469bdc",
          "url": "https://github.com/uroni/hs5/commit/c6222e50b74308a01e7ac9ae8d62c7aa7f360973"
        },
        "date": 1790200479140,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007909272305599476,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.43388182399997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007877281316930895,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.94735147400002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08547799188187392,
            "unit": "iter/sec",
            "range": "stddev: 0.028788851781286248",
            "extra": "mean: 11.698917791400003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06603497862941807,
            "unit": "iter/sec",
            "range": "stddev: 0.10789091868477982",
            "extra": "mean: 15.143489416600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05897201692293478,
            "unit": "iter/sec",
            "range": "stddev: 0.19026081061338931",
            "extra": "mean: 16.957195161000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "573a57ffcadd19e4f47a0f8d3fcdabed86a6d0c0",
          "message": "Fall back to date::parse when std::chrono::parse is unavailable",
          "timestamp": "2026-10-18T00:04:46+02:00",
          "tree_id": "8ac80a3dfc8ec98396e4bffa3d037eb419f95a24",
          "url": "https://github.com/uroni/hs5/commit/573a57ffcadd19e4f47a0f8d3fcdabed86a6d0c0"
        },
        "date": 1792268311963,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007705875654837224,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.77110516599993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007748962807469269,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.04952893000006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.12789913476578652,
            "unit": "iter/sec",
            "range": "stddev: 0.2220370716941943",
            "extra": "mean: 7.818661180399976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10090191425079013,
            "unit": "iter/sec",
            "range": "stddev: 0.11552161168831357",
            "extra": "mean: 9.91061475319998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08763611260691284,
            "unit": "iter/sec",
            "range": "stddev: 0.4995129896894035",
            "extra": "mean: 11.410821067400002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "72d5532d8c69413f363c6cf072220006b50f467b",
          "message": "Fix data race in readObject pause log",
          "timestamp": "2026-10-18T00:24:25+02:00",
          "tree_id": "56750cad11b50517733d8a7dc8fbf6277a1e5d0f",
          "url": "https://github.com/uroni/hs5/commit/72d5532d8c69413f363c6cf072220006b50f467b"
        },
        "date": 1792269429970,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007681511173069242,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.18271762799998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007723832725904376,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.46940146000003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13361896241180032,
            "unit": "iter/sec",
            "range": "stddev: 0.025469314308862342",
            "extra": "mean: 7.483967709000012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10118930424040866,
            "unit": "iter/sec",
            "range": "stddev: 0.1467994108594885",
            "extra": "mean: 9.88246739619999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08125903682429043,
            "unit": "iter/sec",
            "range": "stddev: 0.37470686797075986",
            "extra": "mean: 12.306323568200037 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8d2c9227ef7edc1774b77888864118d91b544ed2",
          "message": "Use default number of HTTP workers when doing perf tests",
          "timestamp": "2026-10-18T00:59:42+02:00",
          "tree_id": "d60234e9371d5ab4cef5ed896764c74c0689d5d0",
          "url": "https://github.com/uroni/hs5/commit/8d2c9227ef7edc1774b77888864118d91b544ed2"
        },
        "date": 1792271588220,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007919535393217705,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.27003357499996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007872907032136606,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.01788499700001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09730991463064478,
            "unit": "iter/sec",
            "range": "stddev: 0.04569826315168239",
            "extra": "mean: 10.276445147400022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.08035260726842054,
            "unit": "iter/sec",
            "range": "stddev: 0.05422493023742011",
            "extra": "mean: 12.445146884399993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06835613169540489,
            "unit": "iter/sec",
            "range": "stddev: 0.22566106404472008",
            "extra": "mean: 14.629265512799975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "a6da488d5d21abbc32f95ba3a15f794053dba2a0",
          "message": "Move hs5 binary lookup in test fixture into find_hs5_binary()",
          "timestamp": "2026-10-26T23:46:19+01:00",
          "tree_id": "0d1cd73df946a6cc3dfa45e1d122ae921b026a3c",
          "url": "https://github.com/uroni/hs5/commit/a6da488d5d21abbc32f95ba3a15f794053dba2a0"
        },
        "date": 1793052209143,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007600745841336262,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 131.56603587 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007723793409782689,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.47006049300006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0675996028759497,
            "unit": "iter/sec",
            "range": "stddev: 3.601237245913405",
            "extra": "mean: 14.7929863114 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06311739205575066,
            "unit": "iter/sec",
            "range": "stddev: 2.640571444973607",
            "extra": "mean: 15.843493646199999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04689840160508032,
            "unit": "iter/sec",
            "range": "stddev: 3.308640720840095",
            "extra": "mean: 21.322688317200004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "669201e56888cc77f9e03082cc54197b58a66a6a",
          "message": "Increment version",
          "timestamp": "2026-10-26T23:58:54+01:00",
          "tree_id": "56e3c5fd9867f339b19a4fd48df4b9d434feb7dc",
          "url": "https://github.com/uroni/hs5/commit/669201e56888cc77f9e03082cc54197b58a66a6a"
        },
        "date": 1793052782853,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007919817658843503,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.265533258 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00786948011671665,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.07319736099998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08488495882547237,
            "unit": "iter/sec",
            "range": "stddev: 0.08410844374608871",
            "extra": "mean: 11.780650115599974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06879705900907636,
            "unit": "iter/sec",
            "range": "stddev: 0.16513068155663524",
            "extra": "mean: 14.535505069600003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05831338421943329,
            "unit": "iter/sec",
            "range": "stddev: 0.05077524185224175",
            "extra": "mean: 17.14872174520003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "669201e56888cc77f9e03082cc54197b58a66a6a",
          "message": "Increment version",
          "timestamp": "2026-10-26T23:58:54+01:00",
          "tree_id": "56e3c5fd9867f339b19a4fd48df4b9d434feb7dc",
          "url": "https://github.com/uroni/hs5/commit/669201e56888cc77f9e03082cc54197b58a66a6a"
        },
        "date": 1793052809533,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007915703946219528,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.33115220000002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007884802951605967,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.82625122500002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08994145113985923,
            "unit": "iter/sec",
            "range": "stddev: 0.11531062908960717",
            "extra": "mean: 11.118344070799981 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07296073363314366,
            "unit": "iter/sec",
            "range": "stddev: 0.11286097766717977",
            "extra": "mean: 13.706002533200035 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0602159741594,
            "unit": "iter/sec",
            "range": "stddev: 0.15756929340503253",
            "extra": "mean: 16.606889018400032 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "b6ad448876871d9da40fd116bd512b67ce2c0c31",
          "message": "Update Hetzner prices in use case",
          "timestamp": "2026-10-27T00:10:12+01:00",
          "tree_id": "9ad487a3d34d1477b687166889ab54b2879d056e",
          "url": "https://github.com/uroni/hs5/commit/b6ad448876871d9da40fd116bd512b67ce2c0c31"
        },
        "date": 1793053488276,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007675509312338767,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.28451394 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007763407428686203,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.80941895499996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09909510486663671,
            "unit": "iter/sec",
            "range": "stddev: 0.16919427046330723",
            "extra": "mean: 10.091315825799985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0748795652441644,
            "unit": "iter/sec",
            "range": "stddev: 0.09257135168489901",
            "extra": "mean: 13.354778392999993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05819777543723012,
            "unit": "iter/sec",
            "range": "stddev: 0.0812936437453852",
            "extra": "mean: 17.18278735719996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5306060c506ac49d846c61fe0fca4a8321202935",
          "message": "Use musl build in README and website",
          "timestamp": "2026-11-01T16:34:10+01:00",
          "tree_id": "de060ddf4e759c29645b3eb3c93a656d0831dda2",
          "url": "https://github.com/uroni/hs5/commit/5306060c506ac49d846c61fe0fca4a8321202935"
        },
        "date": 1793544638162,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007722730516807134,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.487879685 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007738164124277848,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.22961880099996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.11864386098306706,
            "unit": "iter/sec",
            "range": "stddev: 0.17553028072911708",
            "extra": "mean: 8.428586120799968 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0920125436465234,
            "unit": "iter/sec",
            "range": "stddev: 0.1964511576853305",
            "extra": "mean: 10.868083419599975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08095665768281299,
            "unit": "iter/sec",
            "range": "stddev: 0.2802983720237631",
            "extra": "mean: 12.352288602599993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5306060c506ac49d846c61fe0fca4a8321202935",
          "message": "Use musl build in README and website",
          "timestamp": "2026-11-01T16:34:10+01:00",
          "tree_id": "de060ddf4e759c29645b3eb3c93a656d0831dda2",
          "url": "https://github.com/uroni/hs5/commit/5306060c506ac49d846c61fe0fca4a8321202935"
        },
        "date": 1793544684592,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007915987218112657,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.32663146699997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007873183113661924,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.01343097999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07567977254362754,
            "unit": "iter/sec",
            "range": "stddev: 0.4027078388418819",
            "extra": "mean: 13.213570368799992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06008561901651713,
            "unit": "iter/sec",
            "range": "stddev: 0.11220642432877774",
            "extra": "mean: 16.642917496199992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05433365803106727,
            "unit": "iter/sec",
            "range": "stddev: 0.31222947135251666",
            "extra": "mean: 18.4047979878 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0673fdfc01a41b044006f392dd39bc816dfef6db",
          "message": "Fix zig toolchain",
          "timestamp": "2026-11-01T17:11:55+01:00",
          "tree_id": "5c63daad686fb1b794a91cdd53fa7a1c5f288321",
          "url": "https://github.com/uroni/hs5/commit/0673fdfc01a41b044006f392dd39bc816dfef6db"
        },
        "date": 1793546810972,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007904641076822167,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.50795782900002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007879426916112606,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.91278320700002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0832034060353969,
            "unit": "iter/sec",
            "range": "stddev: 0.06158911497197952",
            "extra": "mean: 12.01873874700002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0636457896149516,
            "unit": "iter/sec",
            "range": "stddev: 0.09122103752395457",
            "extra": "mean: 15.711958419400002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05591868002203535,
            "unit": "iter/sec",
            "range": "stddev: 0.3801655802047185",
            "extra": "mean: 17.883111683000017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0673fdfc01a41b044006f392dd39bc816dfef6db",
          "message": "Fix zig toolchain",
          "timestamp": "2026-11-01T17:11:55+01:00",
          "tree_id": "5c63daad686fb1b794a91cdd53fa7a1c5f288321",
          "url": "https://github.com/uroni/hs5/commit/0673fdfc01a41b044006f392dd39bc816dfef6db"
        },
        "date": 1793547047277,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007913018563119378,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.37402427699999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007879641509851149,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.90932687100008 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0819197549137931,
            "unit": "iter/sec",
            "range": "stddev: 0.04160217853883349",
            "extra": "mean: 12.207067770800018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.061232204371117455,
            "unit": "iter/sec",
            "range": "stddev: 0.490146770645422",
            "extra": "mean: 16.331275515400012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05695985646523004,
            "unit": "iter/sec",
            "range": "stddev: 0.23105152457326852",
            "extra": "mean: 17.55622401559999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "06408f70040f5759cecdf4cda5ee1a340975e814",
          "message": "Fix musl build of folly and aws-checksums with zig\n\nDefine __ELF_NATIVE_CLASS for the zig triplets since musl lacks it, and map\n-march=armv8*-a to zig's generic CPU in the compiler wrappers.",
          "timestamp": "2026-11-01T17:36:44+01:00",
          "tree_id": "39e385e1eb5c2beba52fc5171009377b186ab868",
          "url": "https://github.com/uroni/hs5/commit/06408f70040f5759cecdf4cda5ee1a340975e814"
        },
        "date": 1793548453036,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007708564033180495,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.725847213 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007698841565895487,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.88967125 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.052573024821775366,
            "unit": "iter/sec",
            "range": "stddev: 5.996438752448045",
            "extra": "mean: 19.021161582199987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05335478279831248,
            "unit": "iter/sec",
            "range": "stddev: 2.80900747574978",
            "extra": "mean: 18.74246220399998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04821823623589584,
            "unit": "iter/sec",
            "range": "stddev: 4.580525994632564",
            "extra": "mean: 20.739041451200045 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "06408f70040f5759cecdf4cda5ee1a340975e814",
          "message": "Fix musl build of folly and aws-checksums with zig\n\nDefine __ELF_NATIVE_CLASS for the zig triplets since musl lacks it, and map\n-march=armv8*-a to zig's generic CPU in the compiler wrappers.",
          "timestamp": "2026-11-01T17:36:44+01:00",
          "tree_id": "39e385e1eb5c2beba52fc5171009377b186ab868",
          "url": "https://github.com/uroni/hs5/commit/06408f70040f5759cecdf4cda5ee1a340975e814"
        },
        "date": 1793548534512,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007916103843109002,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.32477034399994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007873074917996511,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.01517646100001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07912527701298565,
            "unit": "iter/sec",
            "range": "stddev: 0.8114321857537649",
            "extra": "mean: 12.63818640200002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06394402259395963,
            "unit": "iter/sec",
            "range": "stddev: 0.23079365881114633",
            "extra": "mean: 15.638678322599981 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05736004382830111,
            "unit": "iter/sec",
            "range": "stddev: 0.14867902199246136",
            "extra": "mean: 17.433738422399983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8ad27bf1ab12e4ece575613f515a39314bc61b54",
          "message": "Apply vcpkg triplet flags in zig toolchain\n\nThe chainloaded toolchain replaces vcpkg's linux toolchain, so VCPKG_C_FLAGS\nand VCPKG_CXX_FLAGS (e.g. __ELF_NATIVE_CLASS for folly) were not applied.",
          "timestamp": "2026-11-01T18:02:54+01:00",
          "tree_id": "12135eeea40bcb4b61afc1b79456c8bfd090d428",
          "url": "https://github.com/uroni/hs5/commit/8ad27bf1ab12e4ece575613f515a39314bc61b54"
        },
        "date": 1793549851910,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00791926481219959,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.27434789900002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007877130865556458,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.94977613900005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09744547521063478,
            "unit": "iter/sec",
            "range": "stddev: 0.01164210730339609",
            "extra": "mean: 10.262149143800002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07774084537269212,
            "unit": "iter/sec",
            "range": "stddev: 0.05361633234602817",
            "extra": "mean: 12.863250910200009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06965565723546996,
            "unit": "iter/sec",
            "range": "stddev: 0.15118253350138888",
            "extra": "mean: 14.356335719000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8ad27bf1ab12e4ece575613f515a39314bc61b54",
          "message": "Apply vcpkg triplet flags in zig toolchain\n\nThe chainloaded toolchain replaces vcpkg's linux toolchain, so VCPKG_C_FLAGS\nand VCPKG_CXX_FLAGS (e.g. __ELF_NATIVE_CLASS for folly) were not applied.",
          "timestamp": "2026-11-01T18:02:54+01:00",
          "tree_id": "12135eeea40bcb4b61afc1b79456c8bfd090d428",
          "url": "https://github.com/uroni/hs5/commit/8ad27bf1ab12e4ece575613f515a39314bc61b54"
        },
        "date": 1793549956196,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007910387216388997,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.41606189999999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007876486418987414,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.96016304800003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08401699966828252,
            "unit": "iter/sec",
            "range": "stddev: 0.10672823885925956",
            "extra": "mean: 11.902353142200013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06560984911636947,
            "unit": "iter/sec",
            "range": "stddev: 0.040535830415009515",
            "extra": "mean: 15.241614078799989 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.058558947024263584,
            "unit": "iter/sec",
            "range": "stddev: 0.2080187183256228",
            "extra": "mean: 17.076809792799985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9788a0e930346c61f79576db7c3946b06a6ff7a2",
          "message": "Define _LARGEFILE64_SOURCE for zig triplets\n\nmusl only provides off64_t etc., which folly uses, with _LARGEFILE64_SOURCE.",
          "timestamp": "2026-11-01T18:59:19+01:00",
          "tree_id": "de8d28044cffc7db2fb70b9bcb89ae5f88d5b944",
          "url": "https://github.com/uroni/hs5/commit/9788a0e930346c61f79576db7c3946b06a6ff7a2"
        },
        "date": 1793553322289,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007910322637999808,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.41709393700006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007870973755935281,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.04908325300005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08139901444817138,
            "unit": "iter/sec",
            "range": "stddev: 0.17960032093576556",
            "extra": "mean: 12.28516102779995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06468873390764024,
            "unit": "iter/sec",
            "range": "stddev: 0.2272244397861003",
            "extra": "mean: 15.458642326000017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05811529693144845,
            "unit": "iter/sec",
            "range": "stddev: 0.14159022106810115",
            "extra": "mean: 17.207173546399986 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "9788a0e930346c61f79576db7c3946b06a6ff7a2",
          "message": "Define _LARGEFILE64_SOURCE for zig triplets\n\nmusl only provides off64_t etc., which folly uses, with _LARGEFILE64_SOURCE.",
          "timestamp": "2026-11-01T18:59:19+01:00",
          "tree_id": "de8d28044cffc7db2fb70b9bcb89ae5f88d5b944",
          "url": "https://github.com/uroni/hs5/commit/9788a0e930346c61f79576db7c3946b06a6ff7a2"
        },
        "date": 1793553335068,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007914919748536357,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.34366889000006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00786705304587398,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.112400815 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08430202557195383,
            "unit": "iter/sec",
            "range": "stddev: 0.05289047861265849",
            "extra": "mean: 11.862111179600015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06524029805799489,
            "unit": "iter/sec",
            "range": "stddev: 0.15928269150736185",
            "extra": "mean: 15.327949591999982 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05873993282981188,
            "unit": "iter/sec",
            "range": "stddev: 0.12324670097990169",
            "extra": "mean: 17.024193794999995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7406348618d93541ab26ba010dd40d0f734957ec",
          "message": "Add jemalloc overlay port with musl fix\n\njemalloc declares malloc etc. with throw() on all Linux hosts, which conflicts\nwith musl's declarations when building with zig.",
          "timestamp": "2026-11-01T19:35:49+01:00",
          "tree_id": "5e55b8e0898e37947aaf9dd9f05480ad0140c672",
          "url": "https://github.com/uroni/hs5/commit/7406348618d93541ab26ba010dd40d0f734957ec"
        },
        "date": 1793555390640,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007713568607453265,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.641680899 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007725316533719936,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.44453416699997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.12131631693219858,
            "unit": "iter/sec",
            "range": "stddev: 0.21944352561137828",
            "extra": "mean: 8.242914269800007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.09715017610148492,
            "unit": "iter/sec",
            "range": "stddev: 0.2024590879115829",
            "extra": "mean: 10.29334212379997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07884887607636704,
            "unit": "iter/sec",
            "range": "stddev: 0.4018760540895605",
            "extra": "mean: 12.682488955600025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7406348618d93541ab26ba010dd40d0f734957ec",
          "message": "Add jemalloc overlay port with musl fix\n\njemalloc declares malloc etc. with throw() on all Linux hosts, which conflicts\nwith musl's declarations when building with zig.",
          "timestamp": "2026-11-01T19:35:49+01:00",
          "tree_id": "5e55b8e0898e37947aaf9dd9f05480ad0140c672",
          "url": "https://github.com/uroni/hs5/commit/7406348618d93541ab26ba010dd40d0f734957ec"
        },
        "date": 1793555542246,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007922278150308975,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.22631786299996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007877022659831546,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.95152003300007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08221424600113568,
            "unit": "iter/sec",
            "range": "stddev: 0.06618959875862765",
            "extra": "mean: 12.163342104800018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06354415142375715,
            "unit": "iter/sec",
            "range": "stddev: 0.23431862157838643",
            "extra": "mean: 15.737089529000013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05596582959737233,
            "unit": "iter/sec",
            "range": "stddev: 0.1511542544836968",
            "extra": "mean: 17.868045684199977 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ba46d99437d5b35d9e2212146b4c2582fe15ce3f",
          "message": "Set LIBRT_LIBRARY for zig triplets\n\nlibrt is part of musl's libc, so find_library cannot find it for fizz,\nwangle and mvfst.",
          "timestamp": "2026-11-01T19:48:56+01:00",
          "tree_id": "4bcb9aeb173a61af7a1f669ea636f2494a4599e9",
          "url": "https://github.com/uroni/hs5/commit/ba46d99437d5b35d9e2212146b4c2582fe15ce3f"
        },
        "date": 1793556206089,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.0076713983801755805,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.35433051999996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007726359315146415,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.42706379699996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09583860260535397,
            "unit": "iter/sec",
            "range": "stddev: 0.98152899272038",
            "extra": "mean: 10.434208897200005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.08152916071797148,
            "unit": "iter/sec",
            "range": "stddev: 0.26247436351400627",
            "extra": "mean: 12.265550033799991 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05923537786113628,
            "unit": "iter/sec",
            "range": "stddev: 0.4876648802634006",
            "extra": "mean: 16.881803343000023 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ba46d99437d5b35d9e2212146b4c2582fe15ce3f",
          "message": "Set LIBRT_LIBRARY for zig triplets\n\nlibrt is part of musl's libc, so find_library cannot find it for fizz,\nwangle and mvfst.",
          "timestamp": "2026-11-01T19:48:56+01:00",
          "tree_id": "4bcb9aeb173a61af7a1f669ea636f2494a4599e9",
          "url": "https://github.com/uroni/hs5/commit/ba46d99437d5b35d9e2212146b4c2582fe15ce3f"
        },
        "date": 1793556485297,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007699124392336577,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.88489976799997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007698578151226422,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.89411555699996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08706621940649946,
            "unit": "iter/sec",
            "range": "stddev: 1.5002774470945783",
            "extra": "mean: 11.485510761999967 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06397564850323015,
            "unit": "iter/sec",
            "range": "stddev: 0.9493582519370948",
            "extra": "mean: 15.630947452600026 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05419487168382387,
            "unit": "iter/sec",
            "range": "stddev: 0.6175838901476189",
            "extra": "mean: 18.45193039359997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e7f46fc0c599d1573a8a3c4880b25d9013c31968",
          "message": "Disable zig's -Werror=date-time in compiler wrappers\n\nzig makes -Wdate-time an error in optimized builds, which breaks duckdb's\nbundled pcg.",
          "timestamp": "2026-11-01T20:23:33+01:00",
          "tree_id": "e7d1dec7af9deef50148d81f2c71eee2154724ef",
          "url": "https://github.com/uroni/hs5/commit/e7f46fc0c599d1573a8a3c4880b25d9013c31968"
        },
        "date": 1793558365655,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007920653389414034,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.25221062399999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007882007079604368,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.87123849299996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0958902502032345,
            "unit": "iter/sec",
            "range": "stddev: 0.10639061706672251",
            "extra": "mean: 10.428588911599991 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07677012505220279,
            "unit": "iter/sec",
            "range": "stddev: 0.10083594485384885",
            "extra": "mean: 13.025900365799998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0677668846753171,
            "unit": "iter/sec",
            "range": "stddev: 0.15481468540122548",
            "extra": "mean: 14.756469989599987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e7f46fc0c599d1573a8a3c4880b25d9013c31968",
          "message": "Disable zig's -Werror=date-time in compiler wrappers\n\nzig makes -Wdate-time an error in optimized builds, which breaks duckdb's\nbundled pcg.",
          "timestamp": "2026-11-01T20:23:33+01:00",
          "tree_id": "e7d1dec7af9deef50148d81f2c71eee2154724ef",
          "url": "https://github.com/uroni/hs5/commit/e7f46fc0c599d1573a8a3c4880b25d9013c31968"
        },
        "date": 1793558407059,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007689138762581102,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.05357698400002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00775350052485755,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.97400300599998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06610309955825666,
            "unit": "iter/sec",
            "range": "stddev: 2.8220214909697487",
            "extra": "mean: 15.127883664800015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0537151476508358,
            "unit": "iter/sec",
            "range": "stddev: 3.614207476261476",
            "extra": "mean: 18.6167225398 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.057517913794466344,
            "unit": "iter/sec",
            "range": "stddev: 0.5330212773673655",
            "extra": "mean: 17.385887874400055 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "349b2340fafbcf1c62bfad883c61743e182698b2",
          "message": "Add operator== to duckdb's thrift TEnumIterator\n\nlibc++ (used by the zig build) compares the iterator range passed to the\nstd::map constructor with ==, which TEnumIterator did not define.",
          "timestamp": "2026-11-01T22:08:13+01:00",
          "tree_id": "a61e6910adc825dc074d31e48aec7d2ce7e47e6d",
          "url": "https://github.com/uroni/hs5/commit/349b2340fafbcf1c62bfad883c61743e182698b2"
        },
        "date": 1793565807299,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007767106181553844,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.74807896599987 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007718135716706327,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.56496707299993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13466421044953494,
            "unit": "iter/sec",
            "range": "stddev: 0.10858525364827944",
            "extra": "mean: 7.425878016600018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10932418625044556,
            "unit": "iter/sec",
            "range": "stddev: 0.2671103419059809",
            "extra": "mean: 9.147106731799932 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0901885899941576,
            "unit": "iter/sec",
            "range": "stddev: 0.338805149934836",
            "extra": "mean: 11.087877081399984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "349b2340fafbcf1c62bfad883c61743e182698b2",
          "message": "Add operator== to duckdb's thrift TEnumIterator\n\nlibc++ (used by the zig build) compares the iterator range passed to the\nstd::map constructor with ==, which TEnumIterator did not define.",
          "timestamp": "2026-11-01T22:08:13+01:00",
          "tree_id": "a61e6910adc825dc074d31e48aec7d2ce7e47e6d",
          "url": "https://github.com/uroni/hs5/commit/349b2340fafbcf1c62bfad883c61743e182698b2"
        },
        "date": 1793566603682,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007907490637607291,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.46236914199972 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007876903648843182,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.95343812500005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08430783991261366,
            "unit": "iter/sec",
            "range": "stddev: 0.0552314303456803",
            "extra": "mean: 11.861293101999944 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06566571857277335,
            "unit": "iter/sec",
            "range": "stddev: 0.13198706308774436",
            "extra": "mean: 15.228646266799933 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.058205738735960154,
            "unit": "iter/sec",
            "range": "stddev: 0.2321955737964075",
            "extra": "mean: 17.18043652939996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "438d12b5a1f638eda9d82bc0814b627c323cb73d",
          "message": "Set explicit duckdb platform for zig triplets\n\nduckdb runs a helper binary to detect its platform, which CMake does not\nresolve when cross compiling.",
          "timestamp": "2026-11-01T22:28:18+01:00",
          "tree_id": "9fb3224f0c34057a8df13d6be6f80cc7a5efee97",
          "url": "https://github.com/uroni/hs5/commit/438d12b5a1f638eda9d82bc0814b627c323cb73d"
        },
        "date": 1793567735043,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00773325006871632,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.31173712400005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0076580956510616475,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.58076649400027 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0844968276776586,
            "unit": "iter/sec",
            "range": "stddev: 0.17568872947292752",
            "extra": "mean: 11.834763830600059 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06608122159325647,
            "unit": "iter/sec",
            "range": "stddev: 0.31314495729106406",
            "extra": "mean: 15.132892157399965 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.050751707033450395,
            "unit": "iter/sec",
            "range": "stddev: 0.09042075223204102",
            "extra": "mean: 19.703770738999992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "438d12b5a1f638eda9d82bc0814b627c323cb73d",
          "message": "Set explicit duckdb platform for zig triplets\n\nduckdb runs a helper binary to detect its platform, which CMake does not\nresolve when cross compiling.",
          "timestamp": "2026-11-01T22:28:18+01:00",
          "tree_id": "9fb3224f0c34057a8df13d6be6f80cc7a5efee97",
          "url": "https://github.com/uroni/hs5/commit/438d12b5a1f638eda9d82bc0814b627c323cb73d"
        },
        "date": 1793568009700,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007914367802434421,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.35248006699976 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874788401931447,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.98753908800018 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08174590826682647,
            "unit": "iter/sec",
            "range": "stddev: 0.08939494013671193",
            "extra": "mean: 12.233028186999945 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06494605126898229,
            "unit": "iter/sec",
            "range": "stddev: 0.19055330186458333",
            "extra": "mean: 15.397394921800151 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05755679237396619,
            "unit": "iter/sec",
            "range": "stddev: 0.23777606849127847",
            "extra": "mean: 17.374144019400138 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3bb0adcbb82222e7a46f34f9b2cf59a5ac210334",
          "message": "Only require ICU in DuckDBConfig with the icu feature\n\nThe port always builds with WITH_INTERNAL_ICU=OFF, so the installed config\nrequired system ICU even though only the icu extension links it. The zig\nbuild cannot use the system ICU.",
          "timestamp": "2026-11-01T23:05:40+01:00",
          "tree_id": "f5114b892a5e8b6a4226078616ad754d856434c0",
          "url": "https://github.com/uroni/hs5/commit/3bb0adcbb82222e7a46f34f9b2cf59a5ac210334"
        },
        "date": 1793569625961,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00769739867475799,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.91401930099983 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00775694181502393,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.9167849710002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09205200234413385,
            "unit": "iter/sec",
            "range": "stddev: 1.7924186540672522",
            "extra": "mean: 10.863424743999895 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07972749466717997,
            "unit": "iter/sec",
            "range": "stddev: 0.5153457384348642",
            "extra": "mean: 12.542724491399985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05810102967142514,
            "unit": "iter/sec",
            "range": "stddev: 0.44902681794226307",
            "extra": "mean: 17.21139893139989 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3bb0adcbb82222e7a46f34f9b2cf59a5ac210334",
          "message": "Only require ICU in DuckDBConfig with the icu feature\n\nThe port always builds with WITH_INTERNAL_ICU=OFF, so the installed config\nrequired system ICU even though only the icu extension links it. The zig\nbuild cannot use the system ICU.",
          "timestamp": "2026-11-01T23:05:40+01:00",
          "tree_id": "f5114b892a5e8b6a4226078616ad754d856434c0",
          "url": "https://github.com/uroni/hs5/commit/3bb0adcbb82222e7a46f34f9b2cf59a5ac210334"
        },
        "date": 1793570268169,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007909602861420773,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.42859793599973 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007876961657511504,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.95250319600018 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08361056240097935,
            "unit": "iter/sec",
            "range": "stddev: 0.14617268703919803",
            "extra": "mean: 11.960211380999954 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06536052672538603,
            "unit": "iter/sec",
            "range": "stddev: 0.28528228379957316",
            "extra": "mean: 15.299754302800011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.051640915335115105,
            "unit": "iter/sec",
            "range": "stddev: 0.574934387948829",
            "extra": "mean: 19.364490220800054 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d2b7417796d3a8fedfda07b6f730e860e36a994b",
          "message": "Disable C++ module scanning in zig toolchain\n\nzig does not ship clang-scan-deps, so scanning the C++20 hs5 sources failed.",
          "timestamp": "2026-11-01T23:21:29+01:00",
          "tree_id": "19e82923f51bae46a7dfea8cda2895d4c5fcd03a",
          "url": "https://github.com/uroni/hs5/commit/d2b7417796d3a8fedfda07b6f730e860e36a994b"
        },
        "date": 1793571021297,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.0079057145233319,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.49078044099997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874202677944987,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.99698507899984 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08310568675957353,
            "unit": "iter/sec",
            "range": "stddev: 0.07447008649589007",
            "extra": "mean: 12.032870902000013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0652720127508152,
            "unit": "iter/sec",
            "range": "stddev: 0.08252298467653875",
            "extra": "mean: 15.320501970999976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05825899105439636,
            "unit": "iter/sec",
            "range": "stddev: 0.08782622862301741",
            "extra": "mean: 17.164732548600114 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d2b7417796d3a8fedfda07b6f730e860e36a994b",
          "message": "Disable C++ module scanning in zig toolchain\n\nzig does not ship clang-scan-deps, so scanning the C++20 hs5 sources failed.",
          "timestamp": "2026-11-01T23:21:29+01:00",
          "tree_id": "19e82923f51bae46a7dfea8cda2895d4c5fcd03a",
          "url": "https://github.com/uroni/hs5/commit/d2b7417796d3a8fedfda07b6f730e860e36a994b"
        },
        "date": 1793571098577,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007917083828013396,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.30913373200019 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007884049848236542,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.83836597299978 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0701994390388602,
            "unit": "iter/sec",
            "range": "stddev: 0.22651417867570367",
            "extra": "mean: 14.245128076400032 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.055936744288389455,
            "unit": "iter/sec",
            "range": "stddev: 0.5410619457654419",
            "extra": "mean: 17.87733649360007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.051437857719536476,
            "unit": "iter/sec",
            "range": "stddev: 0.5082435470852718",
            "extra": "mean: 19.440934057799858 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "79cac25dd84b0ad67ee3998f18ddbc06573fde9c",
          "message": "Fix hs5 build against musl and libc++\n\nDefine _LARGEFILE64_SOURCE (musl only declares off64_t, stat64 etc. with it),\nuse off64_t instead of glibc-internal __off64_t, and cast to\nsystem_clock::duration before to_time_t since libc++'s system_clock has\nmicrosecond resolution.",
          "timestamp": "2026-11-02T00:05:56+01:00",
          "tree_id": "88b214df4ef0188dc9152bd5e94f8ffd98f33b40",
          "url": "https://github.com/uroni/hs5/commit/79cac25dd84b0ad67ee3998f18ddbc06573fde9c"
        },
        "date": 1793571590715,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007920407330851411,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.256132826 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00787353208327924,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.00780150800006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08433777569435989,
            "unit": "iter/sec",
            "range": "stddev: 0.05679920457656261",
            "extra": "mean: 11.857082923599979 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06604921046535944,
            "unit": "iter/sec",
            "range": "stddev: 0.09112602088278231",
            "extra": "mean: 15.140226400199982 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05847480855160991,
            "unit": "iter/sec",
            "range": "stddev: 0.10693819287898422",
            "extra": "mean: 17.101381343000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "79cac25dd84b0ad67ee3998f18ddbc06573fde9c",
          "message": "Fix hs5 build against musl and libc++\n\nDefine _LARGEFILE64_SOURCE (musl only declares off64_t, stat64 etc. with it),\nuse off64_t instead of glibc-internal __off64_t, and cast to\nsystem_clock::duration before to_time_t since libc++'s system_clock has\nmicrosecond resolution.",
          "timestamp": "2026-11-02T00:05:56+01:00",
          "tree_id": "88b214df4ef0188dc9152bd5e94f8ffd98f33b40",
          "url": "https://github.com/uroni/hs5/commit/79cac25dd84b0ad67ee3998f18ddbc06573fde9c"
        },
        "date": 1793571663362,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007908744315636537,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.442322585 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007870734092366218,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.052951893 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08156940579134293,
            "unit": "iter/sec",
            "range": "stddev: 0.1592002355958486",
            "extra": "mean: 12.259498402600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06213682118286827,
            "unit": "iter/sec",
            "range": "stddev: 0.17623702931216456",
            "extra": "mean: 16.09351719259996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056495170227236255,
            "unit": "iter/sec",
            "range": "stddev: 0.39499665411429036",
            "extra": "mean: 17.700628141800006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "07ce1c27d217a2a35c6f3175c6eb33a4e78857fa",
          "message": "Remove folly's exception tracer from zig static builds\n\nIt defines __cxa_throw etc. to wrap a shared C++ runtime, which clashes with\nlibc++abi's definitions when hs5 is linked fully statically.",
          "timestamp": "2026-11-02T00:15:24+01:00",
          "tree_id": "96640959b9de43e1d43996c21cd0905442b88de6",
          "url": "https://github.com/uroni/hs5/commit/07ce1c27d217a2a35c6f3175c6eb33a4e78857fa"
        },
        "date": 1793572072676,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007696376746505384,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.93126934099996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007725065207133276,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.44874550399993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.12709957002743896,
            "unit": "iter/sec",
            "range": "stddev: 0.11377541409339231",
            "extra": "mean: 7.867847230200027 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.08445602925500555,
            "unit": "iter/sec",
            "range": "stddev: 0.6488048145458631",
            "extra": "mean: 11.840480884799968 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07842754202238342,
            "unit": "iter/sec",
            "range": "stddev: 0.34810122085551853",
            "extra": "mean: 12.750622730399959 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "07ce1c27d217a2a35c6f3175c6eb33a4e78857fa",
          "message": "Remove folly's exception tracer from zig static builds\n\nIt defines __cxa_throw etc. to wrap a shared C++ runtime, which clashes with\nlibc++abi's definitions when hs5 is linked fully statically.",
          "timestamp": "2026-11-02T00:15:24+01:00",
          "tree_id": "96640959b9de43e1d43996c21cd0905442b88de6",
          "url": "https://github.com/uroni/hs5/commit/07ce1c27d217a2a35c6f3175c6eb33a4e78857fa"
        },
        "date": 1793572306025,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007916530120188002,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.31796820300002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007876160958828591,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.96540931900006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08265957198793204,
            "unit": "iter/sec",
            "range": "stddev: 0.07553483517594144",
            "extra": "mean: 12.097812460800014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0579333968517244,
            "unit": "iter/sec",
            "range": "stddev: 0.8291949947675817",
            "extra": "mean: 17.261200867599996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05228907118518599,
            "unit": "iter/sec",
            "range": "stddev: 0.6173087834990438",
            "extra": "mean: 19.12445521279999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "73db26ecf631425a4e05f1299e5d1aaf51350b61",
          "message": "Upload hs5 binary when release tests fail\n\nAllows symbolizing crash stack traces from the test logs.",
          "timestamp": "2026-11-02T01:26:11+01:00",
          "tree_id": "c0dd5a5e898101c534208b8ae0e45f49c0a74cc5",
          "url": "https://github.com/uroni/hs5/commit/73db26ecf631425a4e05f1299e5d1aaf51350b61"
        },
        "date": 1793576461684,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007919371145114974,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.27265242100003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007866259115456756,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.12523009 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08352290228008707,
            "unit": "iter/sec",
            "range": "stddev: 0.06451163439770173",
            "extra": "mean: 11.972764028799952 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06545606090640635,
            "unit": "iter/sec",
            "range": "stddev: 0.10707381916717111",
            "extra": "mean: 15.277424063600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05952179324432107,
            "unit": "iter/sec",
            "range": "stddev: 0.12245192229901132",
            "extra": "mean: 16.800569094000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "73db26ecf631425a4e05f1299e5d1aaf51350b61",
          "message": "Upload hs5 binary when release tests fail\n\nAllows symbolizing crash stack traces from the test logs.",
          "timestamp": "2026-11-02T01:26:11+01:00",
          "tree_id": "c0dd5a5e898101c534208b8ae0e45f49c0a74cc5",
          "url": "https://github.com/uroni/hs5/commit/73db26ecf631425a4e05f1299e5d1aaf51350b61"
        },
        "date": 1793576464117,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007909805696476136,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.42535586500003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007878855879454853,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.92198147799996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08048133490250513,
            "unit": "iter/sec",
            "range": "stddev: 0.3753457722495329",
            "extra": "mean: 12.42524122159998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06471225392816257,
            "unit": "iter/sec",
            "range": "stddev: 0.24230882895406408",
            "extra": "mean: 15.4530237984 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05641984461044091,
            "unit": "iter/sec",
            "range": "stddev: 0.22966758922042782",
            "extra": "mean: 17.724260088000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f893bc4bca9db7c0753e68246ba4723e1937af64",
          "message": "Override zig libc functions that bypass jemalloc",
          "timestamp": "2026-11-02T01:54:04+01:00",
          "tree_id": "d7560fb0342c836e1aa6c6dcfdf17e3e86c34c70",
          "url": "https://github.com/uroni/hs5/commit/f893bc4bca9db7c0753e68246ba4723e1937af64"
        },
        "date": 1793578205763,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007916965115093415,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.311027706 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00787687079980002,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.95396756100001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08219429538411455,
            "unit": "iter/sec",
            "range": "stddev: 0.18714697056064683",
            "extra": "mean: 12.166294453000045 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0653745731873259,
            "unit": "iter/sec",
            "range": "stddev: 0.2711818886919507",
            "extra": "mean: 15.296466978600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055066021780877765,
            "unit": "iter/sec",
            "range": "stddev: 0.25631240782122733",
            "extra": "mean: 18.16001896739997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f893bc4bca9db7c0753e68246ba4723e1937af64",
          "message": "Override zig libc functions that bypass jemalloc",
          "timestamp": "2026-11-02T01:54:04+01:00",
          "tree_id": "d7560fb0342c836e1aa6c6dcfdf17e3e86c34c70",
          "url": "https://github.com/uroni/hs5/commit/f893bc4bca9db7c0753e68246ba4723e1937af64"
        },
        "date": 1793578272144,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00790483731346788,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.50481728400007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007879851160826496,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.90595032699991 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07542649220999123,
            "unit": "iter/sec",
            "range": "stddev: 0.18956424211598505",
            "extra": "mean: 13.257941218000019 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05842194193092636,
            "unit": "iter/sec",
            "range": "stddev: 0.5563799454114099",
            "extra": "mean: 17.116856560199995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.053613305592790664,
            "unit": "iter/sec",
            "range": "stddev: 0.5267741391331705",
            "extra": "mean: 18.652086248799947 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0a028309a8e4341bcbbd64cd54862b04719773bd",
          "message": "Only upload hs5 binary if it was built",
          "timestamp": "2026-11-02T02:05:16+01:00",
          "tree_id": "de45cd17b75456b8a45900ac1a7402944ff6cc5a",
          "url": "https://github.com/uroni/hs5/commit/0a028309a8e4341bcbbd64cd54862b04719773bd"
        },
        "date": 1793578769536,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007679049470615722,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.22445080299997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007690512775490231,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.03034117399994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09200754899732591,
            "unit": "iter/sec",
            "range": "stddev: 0.05531380576684537",
            "extra": "mean: 10.868673395799988 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07204836886180485,
            "unit": "iter/sec",
            "range": "stddev: 0.12981194182678904",
            "extra": "mean: 13.879564739599981 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05510327760563642,
            "unit": "iter/sec",
            "range": "stddev: 0.4079912569639039",
            "extra": "mean: 18.147740814199985 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "0a028309a8e4341bcbbd64cd54862b04719773bd",
          "message": "Only upload hs5 binary if it was built",
          "timestamp": "2026-11-02T02:05:16+01:00",
          "tree_id": "de45cd17b75456b8a45900ac1a7402944ff6cc5a",
          "url": "https://github.com/uroni/hs5/commit/0a028309a8e4341bcbbd64cd54862b04719773bd"
        },
        "date": 1793578883323,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007913843416471483,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.36085241699999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0078659485023507,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.13025005200006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.06884573376942524,
            "unit": "iter/sec",
            "range": "stddev: 0.3076662412318071",
            "extra": "mean: 14.525228292999987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05384523200269342,
            "unit": "iter/sec",
            "range": "stddev: 0.21514710537148346",
            "extra": "mean: 18.5717465188 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.049549040867222074,
            "unit": "iter/sec",
            "range": "stddev: 0.35748777716822705",
            "extra": "mean: 20.18202537320001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "357de039dd962e16a48ca93a74d00f9dc15fe215",
          "message": "Increment version to 1.3.1",
          "timestamp": "2026-11-02T02:17:06+01:00",
          "tree_id": "18e293abe324b16e73847539c9c60a52b4eb6404",
          "url": "https://github.com/uroni/hs5/commit/357de039dd962e16a48ca93a74d00f9dc15fe215"
        },
        "date": 1793579491357,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007917801520180238,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.29768471099999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874560244606326,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.99121842200003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08204951021272654,
            "unit": "iter/sec",
            "range": "stddev: 0.0568455849468531",
            "extra": "mean: 12.187763186000007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06380452346372523,
            "unit": "iter/sec",
            "range": "stddev: 0.18377245855500224",
            "extra": "mean: 15.672869974000037 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05618228013061416,
            "unit": "iter/sec",
            "range": "stddev: 0.23322714951442752",
            "extra": "mean: 17.79920639879997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "357de039dd962e16a48ca93a74d00f9dc15fe215",
          "message": "Increment version to 1.3.1",
          "timestamp": "2026-11-02T02:17:06+01:00",
          "tree_id": "18e293abe324b16e73847539c9c60a52b4eb6404",
          "url": "https://github.com/uroni/hs5/commit/357de039dd962e16a48ca93a74d00f9dc15fe215"
        },
        "date": 1793579528180,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912284442771865,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.38574955600001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007876311367509669,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.96298474499997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07056689380255401,
            "unit": "iter/sec",
            "range": "stddev: 0.516702380610888",
            "extra": "mean: 14.170951080799977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.055462223272674555,
            "unit": "iter/sec",
            "range": "stddev: 0.227182075484317",
            "extra": "mean: 18.030290547200003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.04979267291945125,
            "unit": "iter/sec",
            "range": "stddev: 0.32638151216155575",
            "extra": "mean: 20.08327614020004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "76ae8a649fce149e47dc546fe5d51ccab84231a9",
          "message": "Wait for reading items before asserting on stop",
          "timestamp": "2026-11-02T02:38:05+01:00",
          "tree_id": "14e3988b4f538d6187e51a79bc45ae6b46eedf76",
          "url": "https://github.com/uroni/hs5/commit/76ae8a649fce149e47dc546fe5d51ccab84231a9"
        },
        "date": 1793580782972,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007688363417569812,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.06669244 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007716193708582288,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.59757592499994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07579306255522884,
            "unit": "iter/sec",
            "range": "stddev: 1.5853486004527473",
            "extra": "mean: 13.193819675399983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.05497622204612912,
            "unit": "iter/sec",
            "range": "stddev: 1.4424549440500893",
            "extra": "mean: 18.189682062200017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05245147063531397,
            "unit": "iter/sec",
            "range": "stddev: 0.7500764010380151",
            "extra": "mean: 19.065242363800007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "bef4af2cd890c07e31227af839f27bfa4e1fb51a",
          "message": "Add disable_md5_etag option using encrypted version as ETag",
          "timestamp": "2026-11-02T22:44:12+01:00",
          "tree_id": "d5394bc29c1763f8807c50918fe56578293da4a5",
          "url": "https://github.com/uroni/hs5/commit/bef4af2cd890c07e31227af839f27bfa4e1fb51a"
        },
        "date": 1793653233480,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007685470415001191,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.11565278400008 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007691614995578626,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.01170762899994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08303338610892415,
            "unit": "iter/sec",
            "range": "stddev: 0.10313102028063728",
            "extra": "mean: 12.043348427199977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0643217255487921,
            "unit": "iter/sec",
            "range": "stddev: 0.07086392108516724",
            "extra": "mean: 15.546846597600005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05013571559930132,
            "unit": "iter/sec",
            "range": "stddev: 0.18321358680543295",
            "extra": "mean: 19.945860711199977 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "3c770a1ff2a366c12d736169fb02cd6e5e9e5b10",
          "message": "Add clang thread safety annotations to WalFile\n\nCheck them with libc++ in CI via cmake/thread-safety-check.sh.",
          "timestamp": "2026-11-07T17:09:08+01:00",
          "tree_id": "393fa362a4f5baa7471b896348baf20436e9390e",
          "url": "https://github.com/uroni/hs5/commit/3c770a1ff2a366c12d736169fb02cd6e5e9e5b10"
        },
        "date": 1794065105685,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007712089378407449,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.666547019 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007538566468139341,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 132.65121481999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07990163469300535,
            "unit": "iter/sec",
            "range": "stddev: 0.8544363775792527",
            "extra": "mean: 12.51538850039999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.058287359189749754,
            "unit": "iter/sec",
            "range": "stddev: 1.9203670395081958",
            "extra": "mean: 17.156378568200033 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0552380975914065,
            "unit": "iter/sec",
            "range": "stddev: 0.5631365261450828",
            "extra": "mean: 18.103447504600013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f431a65e54b3a9c1b4bea399ee41ceaa539d44ab",
          "message": "Suppress TSan reports for LMDB lock-free reader table",
          "timestamp": "2026-11-07T22:16:33+01:00",
          "tree_id": "61b09350d4726c1e43efee591aa08825c92cfaec",
          "url": "https://github.com/uroni/hs5/commit/f431a65e54b3a9c1b4bea399ee41ceaa539d44ab"
        },
        "date": 1794083619676,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007704361800710201,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.796604296 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007704227699480177,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.79886355999997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09757797050117975,
            "unit": "iter/sec",
            "range": "stddev: 0.47736487276805817",
            "extra": "mean: 10.248214785200002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07251614437045385,
            "unit": "iter/sec",
            "range": "stddev: 1.402785602440758",
            "extra": "mean: 13.790032670399977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06210423189590394,
            "unit": "iter/sec",
            "range": "stddev: 0.7840156518908559",
            "extra": "mean: 16.101962289400035 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7aebb4d941b99a48641de8641699b56dd5ef7690",
          "message": "Send x-amz-mp-parts-count for partNumber requests",
          "timestamp": "2026-11-07T22:49:03+01:00",
          "tree_id": "1a9f20ec17737505735c553bec5e69ac846f35ec",
          "url": "https://github.com/uroni/hs5/commit/7aebb4d941b99a48641de8641699b56dd5ef7690"
        },
        "date": 1794085400309,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007696836152323186,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.92351405300002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007671195395789663,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.35777977299995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09786431324383059,
            "unit": "iter/sec",
            "range": "stddev: 0.5269729780746442",
            "extra": "mean: 10.218229371400003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.08305300864100175,
            "unit": "iter/sec",
            "range": "stddev: 0.11643809593711364",
            "extra": "mean: 12.04050300360002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.061956053664768064,
            "unit": "iter/sec",
            "range": "stddev: 0.12808777454541465",
            "extra": "mean: 16.140472816600003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "379252085cfba407bccb0c4cdeb3fac3a4ca6e00",
          "message": "Add requestOwner role to S3Handler",
          "timestamp": "2026-11-08T20:04:10+01:00",
          "tree_id": "cb1fff124c7a0332ce2813dca2e8a4ff2db377c3",
          "url": "https://github.com/uroni/hs5/commit/379252085cfba407bccb0c4cdeb3fac3a4ca6e00"
        },
        "date": 1794162065891,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912628504933348,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.38025396699999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007866692937926169,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.11821954800001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07923514776622925,
            "unit": "iter/sec",
            "range": "stddev: 0.10665395594001507",
            "extra": "mean: 12.620661766800026 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0633148436567722,
            "unit": "iter/sec",
            "range": "stddev: 0.40512933543850654",
            "extra": "mean: 15.794084644999975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05691386671280404,
            "unit": "iter/sec",
            "range": "stddev: 0.2445275865328816",
            "extra": "mean: 17.570410477400014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e766737f4dc283311b4984cd4b54ac8560cc8646",
          "message": "Increment version to 1.4.0",
          "timestamp": "2026-11-08T20:21:52+01:00",
          "tree_id": "e74d6b4d89f3a86b8d04ba6b8f6f285aab7dc20f",
          "url": "https://github.com/uroni/hs5/commit/e766737f4dc283311b4984cd4b54ac8560cc8646"
        },
        "date": 1794163027780,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007717418156862715,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.57701392799999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007710611246088654,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.69140423300007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.11119739135147137,
            "unit": "iter/sec",
            "range": "stddev: 0.056554579158332924",
            "extra": "mean: 8.993016723200025 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0895652467266172,
            "unit": "iter/sec",
            "range": "stddev: 0.03330014940733234",
            "extra": "mean: 11.165044886800024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0637400838825347,
            "unit": "iter/sec",
            "range": "stddev: 0.1639339322220377",
            "extra": "mean: 15.688714841399952 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e766737f4dc283311b4984cd4b54ac8560cc8646",
          "message": "Increment version to 1.4.0",
          "timestamp": "2026-11-08T20:21:52+01:00",
          "tree_id": "e74d6b4d89f3a86b8d04ba6b8f6f285aab7dc20f",
          "url": "https://github.com/uroni/hs5/commit/e766737f4dc283311b4984cd4b54ac8560cc8646"
        },
        "date": 1794163066153,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007917508235002906,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.30236310700002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007878654927975752,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.92521872599997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08195392622832715,
            "unit": "iter/sec",
            "range": "stddev: 0.3525965911771892",
            "extra": "mean: 12.20197794080002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06557781322423248,
            "unit": "iter/sec",
            "range": "stddev: 0.02811952845544532",
            "extra": "mean: 15.24905987000002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056841489059724706,
            "unit": "iter/sec",
            "range": "stddev: 0.21273188056412043",
            "extra": "mean: 17.592783309200012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6f76e58abc4e8190774ff86fa6b2c8e11421b25d",
          "message": "Wrap description column in config table",
          "timestamp": "2026-11-08T20:37:57+01:00",
          "tree_id": "d1a1922f7b93f60aa1eb7ee3ea67f10abb8d27ee",
          "url": "https://github.com/uroni/hs5/commit/6f76e58abc4e8190774ff86fa6b2c8e11421b25d"
        },
        "date": 1794163836321,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007714208492691542,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.630927262 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007779016454458046,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.55095574799998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.128518418942324,
            "unit": "iter/sec",
            "range": "stddev: 0.06201451231046758",
            "extra": "mean: 7.780985855799986 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.09922674276099862,
            "unit": "iter/sec",
            "range": "stddev: 0.14818531722648132",
            "extra": "mean: 10.07792831019999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07466183606100499,
            "unit": "iter/sec",
            "range": "stddev: 0.39104507931171284",
            "extra": "mean: 13.393723657999999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "088f32c0e745373ce6a6626611f86234b7d940dc",
          "message": "Wrap long names and defaults in config table",
          "timestamp": "2026-11-08T20:49:05+01:00",
          "tree_id": "57a2db25734763e8f0719a80ba8d103d14f0a1cf",
          "url": "https://github.com/uroni/hs5/commit/088f32c0e745373ce6a6626611f86234b7d940dc"
        },
        "date": 1794164677151,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912260743630242,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.386128112 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007881794578320883,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.87465907199999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0794497972021514,
            "unit": "iter/sec",
            "range": "stddev: 0.0869600457697293",
            "extra": "mean: 12.586564537799996 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0610817361992897,
            "unit": "iter/sec",
            "range": "stddev: 0.17473566823070658",
            "extra": "mean: 16.371505825199982 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05374489527737114,
            "unit": "iter/sec",
            "range": "stddev: 0.11960050848885488",
            "extra": "mean: 18.60641824380002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "be60285af6b7cd72765981a80638e14bc7cb6001",
          "message": "Don't add reading item for missing key in unsynced read",
          "timestamp": "2026-11-08T21:02:08+01:00",
          "tree_id": "74b8288bba5f2c0c64e4dc890e19101b5f0a40d0",
          "url": "https://github.com/uroni/hs5/commit/be60285af6b7cd72765981a80638e14bc7cb6001"
        },
        "date": 1794165483749,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007911222985096467,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.40270687399999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007874062334580297,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.99924861 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08404417740580088,
            "unit": "iter/sec",
            "range": "stddev: 0.026036315318611065",
            "extra": "mean: 11.898504225600027 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06516955357003196,
            "unit": "iter/sec",
            "range": "stddev: 0.11088826054719197",
            "extra": "mean: 15.344588772200018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.058367566151063484,
            "unit": "iter/sec",
            "range": "stddev: 0.2282329760473835",
            "extra": "mean: 17.132802786599996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "59b29107fa3988dfa17bfb6c31ae9c5fd201eca3",
          "message": "Add changelog tab to homepage",
          "timestamp": "2026-11-08T21:21:29+01:00",
          "tree_id": "d1c682012ad504d592dfef1f782a5c79a889cd78",
          "url": "https://github.com/uroni/hs5/commit/59b29107fa3988dfa17bfb6c31ae9c5fd201eca3"
        },
        "date": 1794166609203,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007916170440453922,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.32370759600002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007872774121976414,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.0200293449999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08195181903786708,
            "unit": "iter/sec",
            "range": "stddev: 0.18517355337588623",
            "extra": "mean: 12.202291684800002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06248411778772183,
            "unit": "iter/sec",
            "range": "stddev: 0.3590037767774669",
            "extra": "mean: 16.004066879799986 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0566311300758977,
            "unit": "iter/sec",
            "range": "stddev: 0.1637129801954298",
            "extra": "mean: 17.658132526400028 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "235be47c55bc7991b0e8378daed2b2dffa76fa77",
          "message": "Update web interface screenshot",
          "timestamp": "2026-11-08T21:32:09+01:00",
          "tree_id": "7882694847cebf0cfafbf3a6e02b5786a647dcfa",
          "url": "https://github.com/uroni/hs5/commit/235be47c55bc7991b0e8378daed2b2dffa76fa77"
        },
        "date": 1794167272026,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912959616734803,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.37496568100005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007865239868832722,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.14170408999996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08443789909628852,
            "unit": "iter/sec",
            "range": "stddev: 0.07207847342548047",
            "extra": "mean: 11.843023224199987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06651272909562993,
            "unit": "iter/sec",
            "range": "stddev: 0.02996804879953373",
            "extra": "mean: 15.034716115200013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05856547053242289,
            "unit": "iter/sec",
            "range": "stddev: 0.1443984323619836",
            "extra": "mean: 17.07490763599999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "2a27239bdf73b0e586c2bdcfb226c2a57d622632",
          "message": "Store multipart upload checksum type as varint",
          "timestamp": "2026-11-11T22:37:11+01:00",
          "tree_id": "f328edf6d82d6b35c23e88ffa3799b71076db3aa",
          "url": "https://github.com/uroni/hs5/commit/2a27239bdf73b0e586c2bdcfb226c2a57d622632"
        },
        "date": 1794434025884,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007712422098135306,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.660953106 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007762633161564511,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.82226677300002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13599870019253157,
            "unit": "iter/sec",
            "range": "stddev: 0.11387834538866974",
            "extra": "mean: 7.353011452200008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10274584662563027,
            "unit": "iter/sec",
            "range": "stddev: 0.09232554344204745",
            "extra": "mean: 9.732753516000002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08512682385625762,
            "unit": "iter/sec",
            "range": "stddev: 0.4104824512147701",
            "extra": "mean: 11.747178559000009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.42397026210850425,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3586559940000598 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3580534529299204,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7928790849999814 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.32037144552271074,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1213768079999227 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2501159941686334,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9981449539999403 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5039192432525905,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.984444954999958 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5366264409429455,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8634937150000042 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3941965713781065,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5368054230000325 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.17520358550199172,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.707645748999994 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "78d6e6682d40d614ec30c47ad62d5bb2677e8f41",
          "message": "Bump vcpkg to latest to fix libunwind hash mismatch\n\nInclude fmt/format.h since fmt 12.2 no longer exposes fmt::format via core.h.",
          "timestamp": "2026-11-20T20:15:53+01:00",
          "tree_id": "80414ea31e4fea70a6b3840f3e0ef665975efccd",
          "url": "https://github.com/uroni/hs5/commit/78d6e6682d40d614ec30c47ad62d5bb2677e8f41"
        },
        "date": 1795206552713,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007654654488859833,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.63946928699988 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007704276453731794,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.79804216599996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13203783495052654,
            "unit": "iter/sec",
            "range": "stddev: 0.3501738127547453",
            "extra": "mean: 7.573586770600196 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10269395754195872,
            "unit": "iter/sec",
            "range": "stddev: 0.31423544996922276",
            "extra": "mean: 9.737671270399915 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08744239679929601,
            "unit": "iter/sec",
            "range": "stddev: 0.26084555602093945",
            "extra": "mean: 11.436100068199995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.25287756646787796,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9544828510006482 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.1782387548474294,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.610452120000446 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.16150247880109117,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.1918554280000535 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.17384173755810567,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.7523585189992446 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.36911008867593287,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.709218822999901 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.35166201128297386,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.843639539999458 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2737263124280105,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6532841550006196 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.22365411040869027,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.4711899019994235 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.44407405096267394,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.251876680999885 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.4356649336092924,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.295341953999923 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3972877011317399,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5170675990002565 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.16880266019273063,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.924077255999691 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ef272a6e806b89710f1a29a1ae81f5b70aad2e4d",
          "message": "AMQP flow control, batched deliveries, graceful client close",
          "timestamp": "2026-11-21T20:38:57+01:00",
          "tree_id": "4764046a3ea61fe16b4871108b8ece8aa9d914b1",
          "url": "https://github.com/uroni/hs5/commit/ef272a6e806b89710f1a29a1ae81f5b70aad2e4d"
        },
        "date": 1795291087174,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007909598111792988,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.42867385500006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007881537218276967,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.87880197799996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08920078145581992,
            "unit": "iter/sec",
            "range": "stddev: 0.11847240943579254",
            "extra": "mean: 11.210664118399995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07177336450014621,
            "unit": "iter/sec",
            "range": "stddev: 0.10627692953308475",
            "extra": "mean: 13.932745203799982 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.060524234589795854,
            "unit": "iter/sec",
            "range": "stddev: 0.28111519787079026",
            "extra": "mean: 16.52230725060001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.35693217372060737,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8016527330000827 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.23098885241145317,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.329213248000087 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.22269937815731322,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.490358294999851 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.222614272818784,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.492074956999886 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.2996594556973685,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.3371214590001728 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2860850936005377,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4954634910000095 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2355729149215584,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.244970184000067 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.19146077939412973,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.223001823999994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4298170640893688,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.326571194000053 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.4015069390557334,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4906169799999134 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2663950424671178,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7538236099999267 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1406032970528585,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.112208753000004 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ea57fda402f44b7193f79adc8f801886be7080b9",
          "message": "Stop server via SIGTERM so HTTPServer::stop() runs on the main event base",
          "timestamp": "2026-11-21T20:56:32+01:00",
          "tree_id": "8d8923168aa6ee30aed9fba493857de4840fc39b",
          "url": "https://github.com/uroni/hs5/commit/ea57fda402f44b7193f79adc8f801886be7080b9"
        },
        "date": 1795292102734,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007695457177614807,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.94679548199997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007694530502306918,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.96244536300003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.10707646252907838,
            "unit": "iter/sec",
            "range": "stddev: 0.26104454159238555",
            "extra": "mean: 9.339120628199998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07693751693147324,
            "unit": "iter/sec",
            "range": "stddev: 0.4099653790524292",
            "extra": "mean: 12.997560096599955 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06678814164307947,
            "unit": "iter/sec",
            "range": "stddev: 0.6341898250520426",
            "extra": "mean: 14.972717841799977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.19883233978619225,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.029362934999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.14958769198310312,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.6850419759999795 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.12179563292857273,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.210475006000024 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.1321599651271517,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.566587952999953 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.30684150502579804,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.2590115209998203 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.26703262077411855,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7448608229999536 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2309420344611071,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.330090892000044 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18068359100219378,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.534536891000016 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.42898449326633553,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.331086590999803 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.41814642553851533,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.391506751999941 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.31283058587232704,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1966183780000392 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14134767480312993,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.074753804000011 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4c281408bd3b1ecc7444f4a56de36a35315a033e",
          "message": "Send stop SIGTERM to the server main thread via pthread_kill\n\nA process-directed SIGTERM could land on a worker thread's fatal signal\nhandler, since libevent's signalfd backend only blocks it on the event\nbase thread.",
          "timestamp": "2026-11-21T21:21:23+01:00",
          "tree_id": "78d61d43809f6a6fb11ae630af5034651147e3d4",
          "url": "https://github.com/uroni/hs5/commit/4c281408bd3b1ecc7444f4a56de36a35315a033e"
        },
        "date": 1795293516821,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007928045391042648,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.134494781 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007865943752104672,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.13032682600004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08771528690243499,
            "unit": "iter/sec",
            "range": "stddev: 0.1852871548354253",
            "extra": "mean: 11.400521337999976 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07091467708141834,
            "unit": "iter/sec",
            "range": "stddev: 0.23507521287814",
            "extra": "mean: 14.101453199199977 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.056623964884800204,
            "unit": "iter/sec",
            "range": "stddev: 0.7710639530277053",
            "extra": "mean: 17.6603669848 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.34126459333272025,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9302776189999804 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.24488402414324187,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.083565693999958 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.21974497273489296,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.550729818999912 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.21512279338442644,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.648507879000022 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.29156527682187044,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4297636909999483 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.27181637178406437,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6789542640000263 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.22122970215353707,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.520188700999938 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.1743779350531127,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.734670499999993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.38585498516041805,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5916472210000165 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.38078501832113576,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.6261537399999497 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2796230095517767,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5762436059999345 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.12856617046116953,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.778095873999973 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "58b34ffd98bfb1f2e2a2faaf3cdf219140e330fa",
          "message": "Remove exclusive AMQP queues before sending connection close-ok",
          "timestamp": "2026-11-21T21:37:21+01:00",
          "tree_id": "67ce0be9ad595348dceebba5cb10da867364bc23",
          "url": "https://github.com/uroni/hs5/commit/58b34ffd98bfb1f2e2a2faaf3cdf219140e330fa"
        },
        "date": 1795294375795,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007695511971899538,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.945870223 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007776118162273271,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.59886888700004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.12407711322826,
            "unit": "iter/sec",
            "range": "stddev: 0.19994749406659124",
            "extra": "mean: 8.059504077600014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.09709648712083122,
            "unit": "iter/sec",
            "range": "stddev: 0.27999704981063867",
            "extra": "mean: 10.299033771999962 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07402930127220819,
            "unit": "iter/sec",
            "range": "stddev: 0.5863039902179824",
            "extra": "mean: 13.508164778200012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.2112966700413275,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.732682251000028 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.15424207529015257,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.483315257000072 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.1287692630613321,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.765828399000043 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.14300189593386686,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.992914278999933 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.39041178758252987,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.561398072000088 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.34164204334308695,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9270402150000336 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2877893603088896,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4747636220000686 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2018120360035923,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.955105849000006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5997629083244674,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.667325515000016 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5263169307503955,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8999958800000059 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.32586339861010294,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0687705469999855 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.15729144852947965,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.357624710999971 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "175b0e31e2c21e72ab4bdb29c3a80031a7e0eb17",
          "message": "Preallocate data file in a separate thread",
          "timestamp": "2026-11-22T12:23:11+01:00",
          "tree_id": "108691a947fa63ec89d3c0d9db1b6ff5cb4c5a1b",
          "url": "https://github.com/uroni/hs5/commit/175b0e31e2c21e72ab4bdb29c3a80031a7e0eb17"
        },
        "date": 1795347791540,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912009759154398,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.39013732799992 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007878934119984917,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.92072109899993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08787223257455641,
            "unit": "iter/sec",
            "range": "stddev: 0.1805194109974305",
            "extra": "mean: 11.380159245999995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07004503756091242,
            "unit": "iter/sec",
            "range": "stddev: 0.19464481814822085",
            "extra": "mean: 14.276528856600043 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05954954986778234,
            "unit": "iter/sec",
            "range": "stddev: 0.3013554698117664",
            "extra": "mean: 16.7927381856 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.35061244466431574,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8521520420001707 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.24880321046686116,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.019240740999976 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.22416848559329944,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.460930345999941 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22146255413458174,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.515436047000094 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3083998455450887,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.242543777000037 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.281144528805729,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5568894200000614 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.23166028799213584,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.316665617000126 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17963100379549624,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.566967722000072 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.40036758532729766,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.497704700999975 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.2929933432718108,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4130468250000376 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.276582423347357,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6155587470000228 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14035969414572766,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.124552429999994 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "051ab6a9e24cd3b4801d2f0417600c147e0ecfb0",
          "message": "Add ASan+UBSan build variants with SQLite-based LMDB API support",
          "timestamp": "2026-11-24T20:26:00+01:00",
          "tree_id": "fd0e8e6bdbc93f77b1b9337559739c3fe96c6d19",
          "url": "https://github.com/uroni/hs5/commit/051ab6a9e24cd3b4801d2f0417600c147e0ecfb0"
        },
        "date": 1795549514518,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007911238230239287,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.40246329300004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007866068863919324,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.12830478599994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07467897755832974,
            "unit": "iter/sec",
            "range": "stddev: 0.8461070545100744",
            "extra": "mean: 13.390649319199998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06567572065715432,
            "unit": "iter/sec",
            "range": "stddev: 0.2486729848219844",
            "extra": "mean: 15.226327019999985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.055863954900249216,
            "unit": "iter/sec",
            "range": "stddev: 0.6303413344178151",
            "extra": "mean: 17.90063023259993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.28717895780410757,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.482149275999973 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2263692153988236,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.417561805999867 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.18744114808353166,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.33500786899981 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.18241180645035815,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.482101293000142 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.27237490987379503,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.67141011800004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2453128949514691,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.076426557999866 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.18773445192388288,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.326672807000023 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.14402266765161753,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.94335146200001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.3880111197437289,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.577245726000001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.32559474821659923,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0713026100002025 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2541118151723357,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.93527549800001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.12269880924657134,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.150038343000006 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d071ea21d484f14cc388a353ad1c98ad721c455a",
          "message": "Add Redis and RabbitMQ API sections to documentation",
          "timestamp": "2026-11-24T20:34:14+01:00",
          "tree_id": "ea1700d2bc19f66da98126c57c607f993418a462",
          "url": "https://github.com/uroni/hs5/commit/d071ea21d484f14cc388a353ad1c98ad721c455a"
        },
        "date": 1795549835306,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007703790120370195,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.8062362 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007692502383152312,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.99670980800005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1053752065841436,
            "unit": "iter/sec",
            "range": "stddev: 0.2799496176509383",
            "extra": "mean: 9.489898358599998 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.08443582088548969,
            "unit": "iter/sec",
            "range": "stddev: 0.22887662396927005",
            "extra": "mean: 11.843314715400016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07231036912210545,
            "unit": "iter/sec",
            "range": "stddev: 0.6640887144189389",
            "extra": "mean: 13.829275277399983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.2176116608486298,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.595341977999965 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.1560770720424861,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.407090977000053 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.1291541872999176,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.742683539000041 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.16050722161892247,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.230249267999966 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.36270152248803256,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7570879579999428 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.34215819375187584,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.92262473400001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2965408620240746,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.372216541000057 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.21995097623106308,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.546467658999973 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.35351944657076645,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8286987029999864 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.42017904590511174,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.379937813999959 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.28929055356082256,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.45673229800002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1435132886265214,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.967995853000048 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e922d2ffb3078528ad0caea015af53badea6ec99",
          "message": "Increment version to 1.5.0",
          "timestamp": "2026-11-24T23:13:03+01:00",
          "tree_id": "a48f805f88441996d47aeade021390a272cb529d",
          "url": "https://github.com/uroni/hs5/commit/e922d2ffb3078528ad0caea015af53badea6ec99"
        },
        "date": 1795559264240,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007757513446278958,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.90728542400007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00776320460207265,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.81278431500004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1363614444253162,
            "unit": "iter/sec",
            "range": "stddev: 0.019620771550692848",
            "extra": "mean: 7.333451212800037 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10324417168366817,
            "unit": "iter/sec",
            "range": "stddev: 0.063470323574818",
            "extra": "mean: 9.685776772600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.09776438736835731,
            "unit": "iter/sec",
            "range": "stddev: 0.04867736542477058",
            "extra": "mean: 10.228673517200013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.4051156598970157,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4684308680000413 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2466907115741419,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.05365890600001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20688213116926463,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.833670236999978 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.23899788530846622,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.184137440000086 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.4817477955703814,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.0757749370000056 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.40647573054280783,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.460171480999861 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.33094272169957534,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0216709250000804 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2769394341078844,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.610897824000176 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7274360385150823,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.3746913089998998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5251355735289706,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9042701549999492 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.4320609580980059,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3144882249998773 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.21309176655157078,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.692813880999893 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "e922d2ffb3078528ad0caea015af53badea6ec99",
          "message": "Increment version to 1.5.0",
          "timestamp": "2026-11-24T23:13:03+01:00",
          "tree_id": "a48f805f88441996d47aeade021390a272cb529d",
          "url": "https://github.com/uroni/hs5/commit/e922d2ffb3078528ad0caea015af53badea6ec99"
        },
        "date": 1795559394413,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007926271668898586,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.16272085700001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007862531438992905,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.18550097499997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08796621486736883,
            "unit": "iter/sec",
            "range": "stddev: 0.11702265846209636",
            "extra": "mean: 11.368000788800009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06960011267124594,
            "unit": "iter/sec",
            "range": "stddev: 0.24060260504129136",
            "extra": "mean: 14.367792832800001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05981532283720939,
            "unit": "iter/sec",
            "range": "stddev: 0.2374486230527535",
            "extra": "mean: 16.718124262599964 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3541148345979951,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.823942693999925 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25077676736959437,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.987610217999986 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.21841818118776135,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.578373442000043 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22049840328804388,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.5351802330000055 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3056695873527216,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.2715063629999577 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2766502892166808,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.614671804000068 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.23026089867932623,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.342899752999983 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18472445724576103,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.413468335000061 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.3895448003334707,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5670988269999953 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3959543545958056,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5255436350000764 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.28526324442498946,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5055339919999824 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14128364330708043,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.077960169999983 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "ec2db0d698fcbc94e57fc91519059fa4c4498852",
          "message": "Wait for commit item refs to drain in stop checks",
          "timestamp": "2026-11-25T00:01:31+01:00",
          "tree_id": "7a734693871317435791f6c1be0fc5e57a813bb2",
          "url": "https://github.com/uroni/hs5/commit/ec2db0d698fcbc94e57fc91519059fa4c4498852"
        },
        "date": 1795567179258,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007614340965103532,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 131.33112958599997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0077002535703434025,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.86585323000003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.07126944884588206,
            "unit": "iter/sec",
            "range": "stddev: 2.6674499686537234",
            "extra": "mean: 14.031257659400012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07950501251571333,
            "unit": "iter/sec",
            "range": "stddev: 0.7643521881592829",
            "extra": "mean: 12.577823313999989 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06199961858784493,
            "unit": "iter/sec",
            "range": "stddev: 1.232098721058802",
            "extra": "mean: 16.129131481399963 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.20505183158610657,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.876815740999973 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.14137160394372641,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.073556302000043 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.1251729438836022,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.988946883999915 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.12379783164549932,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.077685906999932 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.25475379088945194,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9253586629999973 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.26895441522788277,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7181021889999784 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.21430632776846442,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.6662177939999765 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.19743243906653654,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.065023785999983 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.512482470710043,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9512862530000348 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5080591329598079,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9682748230000016 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3513662373333544,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.846033266000063 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.12913299256257596,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.743954353999925 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f3dd541cc1202cb4b3faa64ed5c9959371fbe26a",
          "message": "Remove MANUAL_COMMIT_LIST_CONSISTENT from config docs",
          "timestamp": "2026-11-25T19:56:38+01:00",
          "tree_id": "fe162847701c91880c9bec85bbe70f37faddb7be",
          "url": "https://github.com/uroni/hs5/commit/f3dd541cc1202cb4b3faa64ed5c9959371fbe26a"
        },
        "date": 1795634060617,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007913404834498396,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.36785567199996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007875720951195377,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.97250273299994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08573430876564385,
            "unit": "iter/sec",
            "range": "stddev: 0.11320552292071663",
            "extra": "mean: 11.663941943400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06535317935010487,
            "unit": "iter/sec",
            "range": "stddev: 0.440157611785502",
            "extra": "mean: 15.301474387999997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.057426064304681036,
            "unit": "iter/sec",
            "range": "stddev: 0.6689446473211399",
            "extra": "mean: 17.4136955424 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3438904465563213,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9079028220000964 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.21955732629241642,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.5546191370000315 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.21520756881920736,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.6466767199999595 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.20940961876184447,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.77532983399999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.289723102918571,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4515714829999524 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.26034066929306604,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8411209540000755 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2048986112536783,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.880462556000111 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.1702113038785563,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.875050465000186 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.3817204038591231,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.6197184899999684 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3491256432279049,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8642983390000154 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2757447180988883,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6265427200000886 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1375867075025116,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.268143981000094 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "710d4a015381a56f803fe8343a3565fe720987bf",
          "message": "Document Redis API durability in manual commit mode",
          "timestamp": "2026-11-28T12:46:16+01:00",
          "tree_id": "20df71f7037d14370fd82f2c6dccf39c0410ec73",
          "url": "https://github.com/uroni/hs5/commit/710d4a015381a56f803fe8343a3565fe720987bf"
        },
        "date": 1795867213020,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007710824004558101,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.68782576400002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007712902996422077,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.65286876600004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13335515500902967,
            "unit": "iter/sec",
            "range": "stddev: 0.2039292692652842",
            "extra": "mean: 7.4987727315999795 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.1059817822244086,
            "unit": "iter/sec",
            "range": "stddev: 0.15904781614628963",
            "extra": "mean: 9.435583918399994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0888955796174544,
            "unit": "iter/sec",
            "range": "stddev: 0.067514099687993",
            "extra": "mean: 11.249153268400004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.2174536013064322,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.598682174000032 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.13786193254867218,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.253633991000015 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.12697211622810317,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.875744925000049 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.14929776083506427,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.698024099000008 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.38817689222375407,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5761451030000444 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.36750679485610604,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.72103812499995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2875290887320725,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4779089809999277 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2215149770304225,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.51436744099999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5156679205396758,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9392325180000398 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5088322374693864,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9652842850000525 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.33642571522086173,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.972424386000057 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.16758653561407313,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.967066485000032 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c7ff8f312e97f0dbd6e0f71b486f99a649a03261",
          "message": "Fail startup on invalid initial bucket names",
          "timestamp": "2026-12-08T23:37:58+01:00",
          "tree_id": "22188c77c0357734abef81bebe6e085cb65133fe",
          "url": "https://github.com/uroni/hs5/commit/c7ff8f312e97f0dbd6e0f71b486f99a649a03261"
        },
        "date": 1796770595809,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007624144023748979,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 131.16226515200003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007679940653154158,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.20933951999996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0881351117381636,
            "unit": "iter/sec",
            "range": "stddev: 0.07496019732163808",
            "extra": "mean: 11.346215830200027 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06821044916688233,
            "unit": "iter/sec",
            "range": "stddev: 0.2193352852599174",
            "extra": "mean: 14.660510408799974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05098430039655787,
            "unit": "iter/sec",
            "range": "stddev: 0.3588474512638194",
            "extra": "mean: 19.61388098340001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.18309301762019475,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.461704727999972 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.13058379326270866,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.657918145999929 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.1092741607816926,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 9.151294257000018 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.12985359562866314,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.700980439999967 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.29178216826108017,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.427214233000086 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2510560033096891,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.983175016000132 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2105866867808343,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.748638270000129 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.14937136256207725,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.694723692999787 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.38624127946275594,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.589055217999885 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3827516776336224,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.6126600049999524 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.26077119400101134,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.834779389000005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.11465066788077194,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.72214718400005 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "55a4138c37d9927897ff7a2c3aa594624f65181d",
          "message": "Fix thread safety analysis errors in s3handler",
          "timestamp": "2026-12-08T23:59:47+01:00",
          "tree_id": "46247fa333fdc04f0a00b8f6e3f8552bc9b1414b",
          "url": "https://github.com/uroni/hs5/commit/55a4138c37d9927897ff7a2c3aa594624f65181d"
        },
        "date": 1796771649319,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007833580094818129,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.65555313100003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007755599822515809,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.93909212500006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.138317325085964,
            "unit": "iter/sec",
            "range": "stddev: 0.04532754633565215",
            "extra": "mean: 7.229752306 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10652002498291467,
            "unit": "iter/sec",
            "range": "stddev: 0.22715114554684557",
            "extra": "mean: 9.387906172199973 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.09902951704509932,
            "unit": "iter/sec",
            "range": "stddev: 0.059529480044413136",
            "extra": "mean: 10.097999362600012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.4274923997686539,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.339222874000029 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25520087920541,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.918481798000016 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20848560679021114,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.79649418200006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.24138001067147133,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.142845123000029 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5358123059737026,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.866325182999958 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.4445131278470835,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.249652344000083 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.3697301721700405,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7046751259999837 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2831061690800984,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5322437629999968 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7143352968088917,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.3999028250000265 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6311380172092226,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.5844394929999908 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.46270161195542986,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.1612200480000183 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.2292447915245213,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.362149270000032 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "845c16cc3b469165a3b36203cf2c957b4a4dbdf3",
          "message": "Handle chained body buffers in onBodyCPU\n\nForm data is chained if the form parser held back a '\\r' at the end of\na read. Only the first buffer was written, corrupting POST uploads.",
          "timestamp": "2026-12-09T01:29:58+01:00",
          "tree_id": "bb61a236d3d7c3c10e2745d21c97e10ee9401aed",
          "url": "https://github.com/uroni/hs5/commit/845c16cc3b469165a3b36203cf2c957b4a4dbdf3"
        },
        "date": 1796777201153,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007908695168227169,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.44310834200002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0078775160273759,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.94356908000003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0867652432365509,
            "unit": "iter/sec",
            "range": "stddev: 0.3124572731616233",
            "extra": "mean: 11.52535234960003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07120969725329641,
            "unit": "iter/sec",
            "range": "stddev: 0.17148280320421638",
            "extra": "mean: 14.043031196200014 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05887414243565873,
            "unit": "iter/sec",
            "range": "stddev: 0.1631445243587329",
            "extra": "mean: 16.985385410800017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3640559121278328,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.746830821000003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25381976260637595,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9398035429999254 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.2237691965596678,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.468890336000072 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.21809447178998426,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.585168949000035 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3270783119003397,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0573717780000607 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.29876520609210644,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.3471099700000195 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.23663753549515174,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.225872272999936 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18509327194524527,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.402681520999977 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.47452750561932966,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.1073594010000534 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3630445167157802,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7544831389999445 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2976891640489381,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.359208599999988 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.13880615176633088,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.20429164899997 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5bdc405052c3408794892924ea4029c5b089d4d0",
          "message": "Add bug fixes to 1.6.0 changelog",
          "timestamp": "2026-12-09T01:31:37+01:00",
          "tree_id": "bffda6ebef2e57c3d452f866cb7c67edd4d32a94",
          "url": "https://github.com/uroni/hs5/commit/5bdc405052c3408794892924ea4029c5b089d4d0"
        },
        "date": 1796778089411,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007686688957596728,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.09502602700002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007767455329204841,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.74229173099997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13158060682494505,
            "unit": "iter/sec",
            "range": "stddev: 0.23706724007218785",
            "extra": "mean: 7.599904151000009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10757887099819423,
            "unit": "iter/sec",
            "range": "stddev: 0.21488997677103452",
            "extra": "mean: 9.29550562039999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08349420939152957,
            "unit": "iter/sec",
            "range": "stddev: 0.4105774253132982",
            "extra": "mean: 11.976878483999986 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.22013240855629304,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.542720476999989 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.1644063681582861,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.082489451000015 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.13244045305025118,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.550563117000024 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.1490110248326503,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.710912840999981 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.42828682396183776,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3348838769999247 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3642553668884043,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.745326742999964 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.30764090865849203,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.2505429929999536 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.23978443068920446,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.170412553999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.6462037796122877,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.54749946000004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5738134045328103,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.7427268029999823 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.39962707009625786,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5023329869999316 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.17090345226041742,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.85125687499999 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "5bdc405052c3408794892924ea4029c5b089d4d0",
          "message": "Add bug fixes to 1.6.0 changelog",
          "timestamp": "2026-12-09T01:31:37+01:00",
          "tree_id": "bffda6ebef2e57c3d452f866cb7c67edd4d32a94",
          "url": "https://github.com/uroni/hs5/commit/5bdc405052c3408794892924ea4029c5b089d4d0"
        },
        "date": 1796778318707,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007901608238162282,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.55651480800003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007872516213458943,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.02419060000011 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08406590254818595,
            "unit": "iter/sec",
            "range": "stddev: 0.18164936685261765",
            "extra": "mean: 11.895429296400016 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06585634669345528,
            "unit": "iter/sec",
            "range": "stddev: 0.39825612646994646",
            "extra": "mean: 15.184565348799993 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05407187843608051,
            "unit": "iter/sec",
            "range": "stddev: 0.20705406394580922",
            "extra": "mean: 18.493901616200013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3415306071825216,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9279952630001844 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2441711807341574,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.095487424000112 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.218393546325339,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.578889884000091 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.1995492205457413,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.011294943999928 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.29412867454840497,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.399872526999843 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.27004190043308973,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7031290269999317 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.21662873489214662,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.616192770999987 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.1782655501628544,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.609608806000097 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4282768683680959,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.334938152999939 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3724487085156679,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.684933461000128 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.26528910544683687,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7694725469998502 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1321887492006144,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.564940330000127 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "acbef9b8abcf835b1ab8b582c1e5b0db77e495ed",
          "message": "Fix test_random_interrupt with manual commit",
          "timestamp": "2026-12-12T19:46:23+01:00",
          "tree_id": "10ec7c33b74638b7e32ad0a5b9f9acf37ce4169b",
          "url": "https://github.com/uroni/hs5/commit/acbef9b8abcf835b1ab8b582c1e5b0db77e495ed"
        },
        "date": 1797102055056,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007830956210501032,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.69832611999999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007769057033675522,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.71574962900002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13643230307044923,
            "unit": "iter/sec",
            "range": "stddev: 0.028654168775629617",
            "extra": "mean: 7.3296424490000165 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.1075807853598163,
            "unit": "iter/sec",
            "range": "stddev: 0.08524390858826464",
            "extra": "mean: 9.295340210200038 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.09903538593265432,
            "unit": "iter/sec",
            "range": "stddev: 0.09438239502034217",
            "extra": "mean: 10.097400949999997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.40677800853301077,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4583433199999263 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2566713986297743,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.896032067999954 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20430281317179802,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.894695204999948 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.25265832670888866,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9579142830000364 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5250729357549611,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9044973219999974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.44496133843061775,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2473862639999425 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.3711313511511018,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.694463824999957 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2979300682556874,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.356492366999987 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7804441877178456,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.2813216060000059 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6214344935705651,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6091800670000111 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.46254985369262935,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.1619291239999257 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.23027306069681705,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.342670379999959 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c0a4fb02b114d408cd970f79d727ae342e81bd7e",
          "message": "Increment version to 1.7.0",
          "timestamp": "2026-12-12T19:48:15+01:00",
          "tree_id": "b6d189bcbb9303a2d2243407a24a44835ff1d34e",
          "url": "https://github.com/uroni/hs5/commit/c0a4fb02b114d408cd970f79d727ae342e81bd7e"
        },
        "date": 1797102144340,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007774776833824256,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.62105516000003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007755094558368733,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.94749283500005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1362293316304652,
            "unit": "iter/sec",
            "range": "stddev: 0.020435278331690128",
            "extra": "mean: 7.340563064000003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10508921225493506,
            "unit": "iter/sec",
            "range": "stddev: 0.14811384877417502",
            "extra": "mean: 9.51572457860002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0988802183071575,
            "unit": "iter/sec",
            "range": "stddev: 0.06478535752523444",
            "extra": "mean: 10.113246280399995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.4128111745607196,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4224150449999797 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2521658307602198,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9656443420000187 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20890902628729555,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.786772586000097 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.23790518153669246,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.203355276000025 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5361554799206387,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8651306149999982 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.4515331655566629,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2146767420000515 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.3657030761919466,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7344588140000496 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.29724721241132757,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.364203122000049 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7775016173239028,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.286170957999957 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.625405295856392,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.5989631149999468 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.4495262206934233,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.224564338999926 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.23385709168052832,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.276115779999941 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "6b09e4dec9c21498b6382f42f0b27c69b1c5f7c0",
          "message": "Compare warp results as minio vs hs5",
          "timestamp": "2026-12-12T20:18:44+01:00",
          "tree_id": "fc0b1d1c319c8e8bcd6068289f3d7417be7bab67",
          "url": "https://github.com/uroni/hs5/commit/6b09e4dec9c21498b6382f42f0b27c69b1c5f7c0"
        },
        "date": 1797104060870,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007708931217115209,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.719668244 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007716492340099442,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.59256044400001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.10910894505503978,
            "unit": "iter/sec",
            "range": "stddev: 0.12016887748993658",
            "extra": "mean: 9.165151395200018 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0885327726307595,
            "unit": "iter/sec",
            "range": "stddev: 0.166525872032656",
            "extra": "mean: 11.295252258400001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06301270656374747,
            "unit": "iter/sec",
            "range": "stddev: 0.0380105025410634",
            "extra": "mean: 15.869815066399974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.21058798610435972,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.748608971000067 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.15328076785321496,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.523975668999924 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.125027939571687,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.998212266999985 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.14346271712390807,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.970452115000057 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3817143483738988,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.6197600489999786 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.338270832503085,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9562111300000424 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.27166827019587164,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.680959868000059 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.19090796658785866,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.238126087000069 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.49324697320016986,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.0273819290000574 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.49211339854866876,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.032051968000019 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3563644124294274,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.806116338000038 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1358316053035714,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.362056848000066 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "fb21ee27e2e12375c813a1998152dfbc74cc2adf",
          "message": "Require requestOwner in parseResponseOverrides",
          "timestamp": "2026-12-12T20:07:44+01:00",
          "tree_id": "06c2f36043026d26db10c7add38aac04c252f8a5",
          "url": "https://github.com/uroni/hs5/commit/fb21ee27e2e12375c813a1998152dfbc74cc2adf"
        },
        "date": 1797104068727,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007916365674849527,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.32059218500007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007881797000050286,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.87462008900002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.08847104686463798,
            "unit": "iter/sec",
            "range": "stddev: 0.11655089575382648",
            "extra": "mean: 11.303132894200008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07138631513250898,
            "unit": "iter/sec",
            "range": "stddev: 0.2663021767881009",
            "extra": "mean: 14.008287136600007 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.061034657162038757,
            "unit": "iter/sec",
            "range": "stddev: 0.22061847802165477",
            "extra": "mean: 16.384133973999973 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3570752054193956,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8005304899999146 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25721825936010134,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.887748880999993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.2159730778811605,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.630206735999991 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22476412546913982,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.449108583999987 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3169203935668686,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.155366522000122 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2829544029567831,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5341383259999475 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2370588354363192,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.218362071000001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.1893608257085443,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.280923318000077 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.45532795405458887,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.1962192109999705 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.4015705330382535,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4902225580001414 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2926456371798729,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.417102026999828 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1434957168777094,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.96884911799998 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4fcfc1ac121e752071c5c97cbd3da7a0661ceffd",
          "message": "Fix black formatting in test_redis.py",
          "timestamp": "2026-12-12T20:31:41+01:00",
          "tree_id": "5734eed2d730f7614648d4f3abc767282975cb02",
          "url": "https://github.com/uroni/hs5/commit/4fcfc1ac121e752071c5c97cbd3da7a0661ceffd"
        },
        "date": 1797104806406,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00783076021559352,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.70152226200003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007777015097607239,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.58403737800006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1349669523853322,
            "unit": "iter/sec",
            "range": "stddev: 0.046684310913483434",
            "extra": "mean: 7.409221163600023 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10382314613406696,
            "unit": "iter/sec",
            "range": "stddev: 0.1955092932550677",
            "extra": "mean: 9.63176360220002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.09719816776977958,
            "unit": "iter/sec",
            "range": "stddev: 0.07251656659069189",
            "extra": "mean: 10.288259778400015 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.40840189453309916,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.448568464999994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2661985049886269,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7565951020000057 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20300628062657985,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.925955970000018 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.25153981430488104,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.975513787999944 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5030727570811401,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9877840449998985 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.43070313652365433,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3217848100000538 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.34652226397350927,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.885817460999988 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2754633817323314,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6302465820001544 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7568297522090537,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.3213011210000332 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6090955827976057,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6417784469999788 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.41279888797397774,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4224871459998667 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.22270535888134857,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.490237707000006 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "320b785c17d73e26e3a09112430ea37b74f5ad9b",
          "message": "Fix slow tests with manual commit",
          "timestamp": "2026-12-12T20:56:55+01:00",
          "tree_id": "4860c0a58244c9001567d6810a1d8ad3b08bf27d",
          "url": "https://github.com/uroni/hs5/commit/320b785c17d73e26e3a09112430ea37b74f5ad9b"
        },
        "date": 1797106265085,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007824025284786472,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.81144789299992 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0077759284320019625,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.60200666000003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1329196517404718,
            "unit": "iter/sec",
            "range": "stddev: 0.04013970347624408",
            "extra": "mean: 7.523342010800024 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10487937546115188,
            "unit": "iter/sec",
            "range": "stddev: 0.12459289482695078",
            "extra": "mean: 9.534763108600009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.09705305268153831,
            "unit": "iter/sec",
            "range": "stddev: 0.05130473518928926",
            "extra": "mean: 10.303642929000034 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.4106817940374478,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4349752400000853 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2529531036647345,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.953301958000111 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20816200672124185,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.803950614000087 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.24497991332400174,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.081967318999887 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5357223211663934,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8666386680001779 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.43833823176233144,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2813433270000587 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.35389140516156614,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8257255910000367 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.28420010773429344,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.51864750499999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.6987590745281674,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.4311084270000265 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6049342251326771,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6530722820000392 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.4462215539108872,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2410392129997945 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.22798230998441177,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.386305235999998 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "320b785c17d73e26e3a09112430ea37b74f5ad9b",
          "message": "Fix slow tests with manual commit",
          "timestamp": "2026-12-12T20:56:55+01:00",
          "tree_id": "4860c0a58244c9001567d6810a1d8ad3b08bf27d",
          "url": "https://github.com/uroni/hs5/commit/320b785c17d73e26e3a09112430ea37b74f5ad9b"
        },
        "date": 1797107593375,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007839530623500757,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.55865727499997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007714740817902888,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.621982592 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13687567013197138,
            "unit": "iter/sec",
            "range": "stddev: 0.02549096760363253",
            "extra": "mean: 7.305900303800013 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10585796265733617,
            "unit": "iter/sec",
            "range": "stddev: 0.17413618761618155",
            "extra": "mean: 9.44662049880003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.10054455900799576,
            "unit": "iter/sec",
            "range": "stddev: 0.059939557094187336",
            "extra": "mean: 9.94583903759999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.42149681201835854,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3724971849999292 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25348016543687485,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9450818499999514 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.2071241983594479,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.828021100000001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.24882037402034302,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.01896349499998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5407658595512587,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8492291669999759 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.441404522104764,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.265495593999958 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.36356848354959426,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.750513438999974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2954243712658296,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.384961083999997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7858761600928588,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.2724651169999106 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6223121207674123,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.606910690999939 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.46214525171281573,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.163821864000056 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.2353181389226816,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.249566159999972 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c67c53797f6cc5e0a45397c306a09f84c438db83",
          "message": "Set release notes from changelog in release workflow",
          "timestamp": "2026-12-12T21:23:26+01:00",
          "tree_id": "64eead3d252bf99d9111e185771c89398a6261b8",
          "url": "https://github.com/uroni/hs5/commit/c67c53797f6cc5e0a45397c306a09f84c438db83"
        },
        "date": 1797111671260,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007905805422970532,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.48932607100005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007868798060617079,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.08421188299997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.0791608335882355,
            "unit": "iter/sec",
            "range": "stddev: 0.12967202373933423",
            "extra": "mean: 12.632509723199973 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.06550147412411611,
            "unit": "iter/sec",
            "range": "stddev: 0.25087314042205316",
            "extra": "mean: 15.266831981599989 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.05703600067469539,
            "unit": "iter/sec",
            "range": "stddev: 0.15838936314986074",
            "extra": "mean: 17.532786103000035 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3525909369833025,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8361477710000145 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2473924296741523,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.042160874999809 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.20731113645227794,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.8236675420000665 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.21509867100126853,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.649029188999975 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.30127860866987216,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.319186863000141 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2681525287172483,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.7292208460000893 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.22267582291866722,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.490833296999881 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17368955368594804,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.75739863900003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4319398189377138,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3151373319999493 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3298775086233607,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0314282540000477 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2743073736962575,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6455454570000256 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1344310908097106,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.438755379999975 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8c1c400dec982184a939bd90b817ad11e486672c",
          "message": "Add test for cancelled concurrent PUTs to one key",
          "timestamp": "2026-12-13T11:47:39+01:00",
          "tree_id": "c7ec313e656c618806ea33522317d55fa6c92a48",
          "url": "https://github.com/uroni/hs5/commit/8c1c400dec982184a939bd90b817ad11e486672c"
        },
        "date": 1797163347277,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007784308046875938,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.46356978400001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0077526444480677265,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.98824481100002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1377680720773503,
            "unit": "iter/sec",
            "range": "stddev: 0.04551942307606431",
            "extra": "mean: 7.258575843600011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.1109391945137544,
            "unit": "iter/sec",
            "range": "stddev: 0.03837158362398412",
            "extra": "mean: 9.013946823600008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.09908131577709747,
            "unit": "iter/sec",
            "range": "stddev: 0.06122566178259602",
            "extra": "mean: 10.092720228400003 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.42563291178774165,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3494423769999457 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25723144722701263,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.887549562000004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.21102110937934643,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.738862396000059 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.2511873097896345,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.981092837999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5200219796026202,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9229956409999431 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.4462416402078498,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2409383389999675 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.368996250473386,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.710054637999974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2916543191529539,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4287165810000033 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7902416541513915,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.2654356990000224 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.62458803812548,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6010553180000215 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.4714144589026903,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.121275622999974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.23346654848207113,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.283268872999997 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "fcb0b05b4c6393b146e7f4c12c73671bdf8a84d7",
          "message": "Store small S3 objects inline",
          "timestamp": "2026-12-13T12:56:09+01:00",
          "tree_id": "230d78e12cd3bcb94b11ba39859f3b836b0907c2",
          "url": "https://github.com/uroni/hs5/commit/fcb0b05b4c6393b146e7f4c12c73671bdf8a84d7"
        },
        "date": 1797164003207,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007921382396937482,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.24059159000001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007876196581343014,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.96483507900007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.09002150641712958,
            "unit": "iter/sec",
            "range": "stddev: 0.14998319032058036",
            "extra": "mean: 11.108456632200022 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07113501844632746,
            "unit": "iter/sec",
            "range": "stddev: 0.22800757071033917",
            "extra": "mean: 14.057773820000012 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.061757274440614934,
            "unit": "iter/sec",
            "range": "stddev: 0.185019897333379",
            "extra": "mean: 16.19242443999999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.37194467635670597,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.688571885999977 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2587370857227871,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8649271990000216 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.22211010637116974,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.502271491999977 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22774912014900944,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.390796325999986 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.31788265160823614,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1458149569999705 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.28702125677045737,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.484062508999955 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.24307065704596634,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.1140301019999015 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18817838663568998,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.314106565999964 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4307202917995655,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.321692334999966 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.3849257320231558,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5979037430000744 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.279907484429629,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5726090069999827 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14444157830465118,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.923214296999959 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "51605f180afdf5abfcc015c1797ccb61c31dc257",
          "message": "Fix clang-format violations",
          "timestamp": "2026-12-13T13:02:17+01:00",
          "tree_id": "76a9a726281157ff91026d548e5127be20b7c7ad",
          "url": "https://github.com/uroni/hs5/commit/51605f180afdf5abfcc015c1797ccb61c31dc257"
        },
        "date": 1797164207162,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007715348016623318,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.611781328 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007768492972549259,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.725095528 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.13820663466625635,
            "unit": "iter/sec",
            "range": "stddev: 0.10499626994173203",
            "extra": "mean: 7.235542652599975 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10730956840958529,
            "unit": "iter/sec",
            "range": "stddev: 0.13225858105874896",
            "extra": "mean: 9.31883349100001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08807918723645877,
            "unit": "iter/sec",
            "range": "stddev: 0.14471789403406876",
            "extra": "mean: 11.35341993239997 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.21804618264112272,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.586184394000043 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.17185624953259404,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.81881661400007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.13417099484048634,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.453175712000075 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.15426595334688314,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.482311737000032 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.43447606769523595,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.301622746000021 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.38695441945446757,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.584283702999983 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.32023128691888564,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1227429699999902 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.24542304676078158,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.074596959000019 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.6076773626201664,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6456100909999805 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6050490425345141,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6527585860000045 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.4258973509504587,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.347983611000018 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.17159558149566426,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.82765588299992 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "51605f180afdf5abfcc015c1797ccb61c31dc257",
          "message": "Fix clang-format violations",
          "timestamp": "2026-12-13T13:02:17+01:00",
          "tree_id": "76a9a726281157ff91026d548e5127be20b7c7ad",
          "url": "https://github.com/uroni/hs5/commit/51605f180afdf5abfcc015c1797ccb61c31dc257"
        },
        "date": 1797165621761,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007634085786172077,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.99145438099998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0077012103826805504,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.84971846100007 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.10174335867691324,
            "unit": "iter/sec",
            "range": "stddev: 0.09518992715592259",
            "extra": "mean: 9.828651353799978 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07798583392841836,
            "unit": "iter/sec",
            "range": "stddev: 0.0744782819261896",
            "extra": "mean: 12.82284165760002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06444916011372638,
            "unit": "iter/sec",
            "range": "stddev: 0.23354492343638564",
            "extra": "mean: 15.516106001000002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.20316659035651743,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.922069116999978 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.15164589775909362,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.5943096040000455 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.12284221372813882,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.140524088999996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.13009744188204467,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.686546218999979 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.32137019499175645,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1116762399999516 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.27690014737568364,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6114101399998617 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.22231494034780566,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.49812324100003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.1723490194983207,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.8021798029999445 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5185221918833512,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.92855776600004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.4725477348654112,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.116188326000156 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3335774465318229,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9978045889999976 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.138582445472966,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.215921154999933 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8c42ed74ee5a35bade41afea793d67d2dd6c21b8",
          "message": "Use put_object in upload many files perf test",
          "timestamp": "2026-12-13T18:07:45+01:00",
          "tree_id": "8004920263e4ce315dea4280aa92445a27f79531",
          "url": "https://github.com/uroni/hs5/commit/8c42ed74ee5a35bade41afea793d67d2dd6c21b8"
        },
        "date": 1797182549567,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007814139722375935,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.97314042599999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007765764809544063,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.7703174799999 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.21309340269065927,
            "unit": "iter/sec",
            "range": "stddev: 0.024238965115439937",
            "extra": "mean: 4.6927778494 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.1542447266716138,
            "unit": "iter/sec",
            "range": "stddev: 0.056489454067218885",
            "extra": "mean: 6.483203812399983 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.12801770017539088,
            "unit": "iter/sec",
            "range": "stddev: 0.04233722311391654",
            "extra": "mean: 7.811419816399985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.43431976281081536,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3024510640000244 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25812427193129994,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8741029369998614 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.21571596161960688,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.635725573999935 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.2524637281984949,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.960965035000072 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.5181015119670109,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9301236860001154 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.4415867454565703,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.264560724000148 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.35800535148905077,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7932543350000287 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2824368997116882,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5406138539999574 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.7325550759043566,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.365085074000035 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6113605170605875,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.63569607799991 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.42036424238766457,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.378889303999813 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.22049690790681403,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.535210989999996 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "06f5797d38f1dfa70ad7f065ba9ba7d510b76ee7",
          "message": "Fix thread safety analysis of small PUT processing in the HTTP thread",
          "timestamp": "2026-12-13T21:04:38+01:00",
          "tree_id": "27951fdf7e2ed319700a84c52c9763783d9f8faa",
          "url": "https://github.com/uroni/hs5/commit/06f5797d38f1dfa70ad7f065ba9ba7d510b76ee7"
        },
        "date": 1797193232381,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007696047732987646,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.93682402899998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007556092468905433,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 132.343536572 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.16632257979980525,
            "unit": "iter/sec",
            "range": "stddev: 0.2918836683589225",
            "extra": "mean: 6.012412753599984 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.1207778742266701,
            "unit": "iter/sec",
            "range": "stddev: 0.2442514406890103",
            "extra": "mean: 8.279662201399969 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07305356653426512,
            "unit": "iter/sec",
            "range": "stddev: 0.4862033960613136",
            "extra": "mean: 13.688585615200031 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.20746000489920147,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.8202061909998974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.09842988076608909,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 10.15951652299998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.130726240262551,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.649573627999985 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.09355719985151434,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 10.688648244999968 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3252459973951716,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0745958690000634 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3479560080415961,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8739265220000334 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.27968476609190385,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.575453943999946 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18975025886285124,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.270085037000058 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5596297643936666,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.7868956649999745 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5051641634153984,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.9795545140000286 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3230468973935887,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.095525782999971 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.138006323042327,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.246044804000007 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "cb83d621a123ff0efda23d80780be66983749614",
          "message": "Read applied commit items without the commit thread",
          "timestamp": "2026-12-13T21:43:18+01:00",
          "tree_id": "766ecadb0a3900448536b5921f2199e563d41e42",
          "url": "https://github.com/uroni/hs5/commit/cb83d621a123ff0efda23d80780be66983749614"
        },
        "date": 1797195520281,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00788801520101732,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.77460356199992 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007871567925933758,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.03949320000004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.14528373706601744,
            "unit": "iter/sec",
            "range": "stddev: 0.03610820570807201",
            "extra": "mean: 6.883082857 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10384119429733667,
            "unit": "iter/sec",
            "range": "stddev: 0.10540471310959629",
            "extra": "mean: 9.630089549400031 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08144369182999948,
            "unit": "iter/sec",
            "range": "stddev: 0.15431264030512876",
            "extra": "mean: 12.278421784799956 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.37092430556857237,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.695967843000062 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25475949399525466,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.925270789000024 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.23313058545257576,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.289441464999982 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22286720715051406,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.4869768540000905 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.30746191531592865,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.252435343000002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.289783841327695,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4508480370000143 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.23553580942039357,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.245638922000012 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17901153072128204,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.586232328000051 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4091171794533997,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4442874810000603 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.40357808292540864,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4778352499999983 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2850055396384069,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5087037300002066 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14051792371739083,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.1165298599999005 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "190301e29e1cd94c2f9f123d95fabd8ab884da55",
          "message": "Add option to start data writeback right away",
          "timestamp": "2026-12-13T22:56:46+01:00",
          "tree_id": "8a5379960c57d9775f0e61ecff2cfa56851fbd65",
          "url": "https://github.com/uroni/hs5/commit/190301e29e1cd94c2f9f123d95fabd8ab884da55"
        },
        "date": 1797199933554,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912043859970037,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.38959258800003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00787605495639721,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.96711812399997 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1457902901102809,
            "unit": "iter/sec",
            "range": "stddev: 0.0183143031812788",
            "extra": "mean: 6.8591673645999665 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10385199344973699,
            "unit": "iter/sec",
            "range": "stddev: 0.27746991631327794",
            "extra": "mean: 9.629088155 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07903434263402985,
            "unit": "iter/sec",
            "range": "stddev: 0.3595024180895027",
            "extra": "mean: 12.652727493800011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.36619936006609466,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7307529970000815 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.26055588554393644,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8379482310000412 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.23132825698015733,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.322861431000092 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22913350300524482,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.36426793499993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.30998090020755265,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.2260052130000076 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2857562155402387,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4994864349999943 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.23097005363428527,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.329565604999971 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18567538784254836,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.385743428999831 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4509182352619905,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2176969610000015 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.4106098961037808,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4354016049999245 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2301460606692379,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.345066767999924 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14697006450352781,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.8041066959999625 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "7c0b04d81184f65b6fbadb25701a6ef0bd036a9b",
          "message": "Sync data file in separate thread before committing added objects",
          "timestamp": "2026-12-14T00:41:34+01:00",
          "tree_id": "6663fdb2c4500893b74588d4333eaa8166ad54d3",
          "url": "https://github.com/uroni/hs5/commit/7c0b04d81184f65b6fbadb25701a6ef0bd036a9b"
        },
        "date": 1797206101485,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007686524130121164,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.09781574500005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00769302609803436,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.98786007700005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.19087828169923768,
            "unit": "iter/sec",
            "range": "stddev: 0.14841669314929443",
            "extra": "mean: 5.23894070660001 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.1364570717621471,
            "unit": "iter/sec",
            "range": "stddev: 0.19461558895253886",
            "extra": "mean: 7.328312025800028 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.10246302191022989,
            "unit": "iter/sec",
            "range": "stddev: 0.09219818975727695",
            "extra": "mean: 9.75961845899999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.2248132400259651,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.448136594999937 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.16563585286171045,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.0373402420000275 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.13591864946756504,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.357342086000017 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.1527976493476368,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.544603299000073 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.40838656257741685,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4486603910000895 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3725965000474231,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.6838684739999508 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.29861498502879746,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.348793764999982 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.23274539690078305,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.296540396999944 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.599539393908239,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6679471110001032 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5931428312499533,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.6859345630000462 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.427142293506041,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3411402129999033 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.16970482160376735,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.892584492000083 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "d25af7a723c210c4abe4d0a93941b68782a767b1",
          "message": "Wait for deletes instead of fixed time in staged puts kill test",
          "timestamp": "2026-12-14T21:24:07+01:00",
          "tree_id": "7ab7b233904aa7238b288086dc197e04e227d476",
          "url": "https://github.com/uroni/hs5/commit/d25af7a723c210c4abe4d0a93941b68782a767b1"
        },
        "date": 1797280922895,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.0077042676498409466,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.79819049000002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007728406232510457,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.39278421899996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.17024054505908312,
            "unit": "iter/sec",
            "range": "stddev: 0.28097633939899774",
            "extra": "mean: 5.874041343399972 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.12223361760985606,
            "unit": "iter/sec",
            "range": "stddev: 0.6486961716376",
            "extra": "mean: 8.181055421199995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08299873704978412,
            "unit": "iter/sec",
            "range": "stddev: 0.055330758769277094",
            "extra": "mean: 12.048376102399994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.20384830443087226,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.905608622999921 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.16338911105360066,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.120358900000042 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.12402090593573184,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.063156711000033 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.14206716511240247,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.0389241540000285 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3662684755859287,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7302376990000994 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3333446002697157,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.999898600999927 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2872454570612176,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4813431349999746 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.20420215147097162,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.897108050999918 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5635734476799771,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.7743916150000132 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.49326953085973874,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.0272892149998825 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.36295085940405863,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7551939170000423 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.13737711457057478,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.279232811999918 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "1b7870731fc0b6f5a910d36008ebec3f475e4e2d",
          "message": "Keep data out of WAL in data sync tests",
          "timestamp": "2026-12-14T21:54:10+01:00",
          "tree_id": "fecef5fa8acd8e9b5232d1abf1272c8e0f1c78fb",
          "url": "https://github.com/uroni/hs5/commit/1b7870731fc0b6f5a910d36008ebec3f475e4e2d"
        },
        "date": 1797282733978,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007914158766576678,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.35581740199996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007871346598509809,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 127.04306531100008 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1385201470645906,
            "unit": "iter/sec",
            "range": "stddev: 0.12412671049225653",
            "extra": "mean: 7.219166461999999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.09964401170612769,
            "unit": "iter/sec",
            "range": "stddev: 0.07136576489421333",
            "extra": "mean: 10.035726009799987 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07592199536293333,
            "unit": "iter/sec",
            "range": "stddev: 0.21976720264524022",
            "extra": "mean: 13.171413570199979 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3499833149654359,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8572790680000253 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25563927686484483,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9117619649999824 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.22486211034339337,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.44716986100002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22055170669338572,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.53408416100001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.29221040111537433,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.422191668000096 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2571686967481306,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.888498143999982 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.22672339431700853,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.410660853999843 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17569724024446984,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.691609035000056 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4427548484543604,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.258586221000087 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.39331842769242864,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5424692300000515 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.279064065760635,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5834065459998783 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.13753972851047022,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.270626536999998 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c4a8d641dd575d48c166f058aec08361e2a2f935",
          "message": "Increment version to 1.9.0",
          "timestamp": "2026-12-30T21:55:08+01:00",
          "tree_id": "6e8774a8b3e2bd8171f5f5ffaf39c85242e17076",
          "url": "https://github.com/uroni/hs5/commit/c4a8d641dd575d48c166f058aec08361e2a2f935"
        },
        "date": 1798664924025,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00770155816996549,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.843854702 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007765154740583543,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 128.78043431300006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.21605819799588888,
            "unit": "iter/sec",
            "range": "stddev: 0.05446164439775867",
            "extra": "mean: 4.628382580600009 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.14681566222200135,
            "unit": "iter/sec",
            "range": "stddev: 0.10924500232345943",
            "extra": "mean: 6.81126240120002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.10462950755679416,
            "unit": "iter/sec",
            "range": "stddev: 0.16331873791929422",
            "extra": "mean: 9.557533274800017 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.222745217102211,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.489434220000021 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.15931467532194718,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.2768856540000115 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.13539084242187951,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.38602391500001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.14483531935315544,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.90439324099998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.40986667438341984,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.439817780999988 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3916958556166049,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5530012269999816 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.32436073383423353,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0829872289999685 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.2412603610335706,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.144899707999912 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.6299618345434459,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.5873977519999016 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5323568276553392,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8784393249999312 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3680511688584714,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7170135149999624 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1661712777121028,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.017887169000005 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "c4a8d641dd575d48c166f058aec08361e2a2f935",
          "message": "Increment version to 1.9.0",
          "timestamp": "2026-12-30T21:55:08+01:00",
          "tree_id": "6e8774a8b3e2bd8171f5f5ffaf39c85242e17076",
          "url": "https://github.com/uroni/hs5/commit/c4a8d641dd575d48c166f058aec08361e2a2f935"
        },
        "date": 1798664978941,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007911765987010887,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.39403157799995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007880900684129865,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.88904987900003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1436096354154772,
            "unit": "iter/sec",
            "range": "stddev: 0.03989148527804751",
            "extra": "mean: 6.963321068999994 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10625082383116968,
            "unit": "iter/sec",
            "range": "stddev: 0.04787521604348907",
            "extra": "mean: 9.411691730399934 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.0831355558384761,
            "unit": "iter/sec",
            "range": "stddev: 0.10399376092319372",
            "extra": "mean: 12.02854771239995 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.3430049969839148,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.915409422000039 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2628386822065748,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8046150269999544 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.23106019039907047,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.327876638000134 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.22599442504206171,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.42488791400001 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3125509193306997,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1994786709999516 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.28507817660636386,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.507809724000026 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2321949381067368,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.306726099000116 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.18306570704379677,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.462519530000009 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.42278756500714726,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3652540489999865 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.41219570216994456,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4260320880000563 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.2928191261750958,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.415077467999936 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14413370927911026,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.938002255000129 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4d7551a9cd3018fab6ce8f99f63ca787ef12d6b1",
          "message": "Increment version to 1.9.1",
          "timestamp": "2027-01-01T17:38:41+01:00",
          "tree_id": "60fc5b164385f0f822b076183ed256f25a150c33",
          "url": "https://github.com/uroni/hs5/commit/4d7551a9cd3018fab6ce8f99f63ca787ef12d6b1"
        },
        "date": 1798826477490,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007693080203194015,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.98694587699993 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.00774364204716937,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.13820059199952 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.17096136573666984,
            "unit": "iter/sec",
            "range": "stddev: 0.11558547538166848",
            "extra": "mean: 5.849274751000121 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10998077978531663,
            "unit": "iter/sec",
            "range": "stddev: 1.0807974524094135",
            "extra": "mean: 9.092497816000286 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08616338747272974,
            "unit": "iter/sec",
            "range": "stddev: 1.3860995529555986",
            "extra": "mean: 11.605857538000055 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.2223905161959367,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.496594625999933 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.17684726885044208,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.654596797000522 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.12398284707823617,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.065631848000521 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.1627343309149512,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.144984861999546 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.36420426536069944,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7457119400005467 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.34600126640892476,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8901628319999872 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.28949650268293553,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4542731629999253 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.20876878761990877,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.789988059999814 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4177657833767277,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3936857440003223 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.4946466820786862,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.0216450170000826 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.3470583975233928,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8813594690000173 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14429108619295558,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.930435042000681 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "4d7551a9cd3018fab6ce8f99f63ca787ef12d6b1",
          "message": "Increment version to 1.9.1",
          "timestamp": "2027-01-01T17:38:41+01:00",
          "tree_id": "60fc5b164385f0f822b076183ed256f25a150c33",
          "url": "https://github.com/uroni/hs5/commit/4d7551a9cd3018fab6ce8f99f63ca787ef12d6b1"
        },
        "date": 1798826608644,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007595779917831655,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 131.65205032500035 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007723404048153632,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.47658749499988 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.11650030146656914,
            "unit": "iter/sec",
            "range": "stddev: 2.3380533437113824",
            "extra": "mean: 8.583668775200204 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.07444253424936305,
            "unit": "iter/sec",
            "range": "stddev: 1.1830293581169173",
            "extra": "mean: 13.433180507399992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08118736158311522,
            "unit": "iter/sec",
            "range": "stddev: 0.9121972183382907",
            "extra": "mean: 12.317188051199992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.186301968991753,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.367629797000518 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.17623566330745075,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.674220422999497 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.12198276273728505,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.197879582000496 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.12230716903707237,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.176135609000085 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.20586349709213977,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.8575877419998506 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3210579459311477,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.1147025410000424 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.17281508092454484,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.7865320239998255 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.09118394273848744,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 10.966843174000132 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.1779037515349296,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.621016934000181 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.18432945361769426,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.425068974999704 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.12774620905511044,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.828020943999945 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.06141801808747912,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 16.281866969000475 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f7f448ee07cf0f8d4dd648d1be12581e114b4424",
          "message": "Add test for interrupted multipart part re-upload",
          "timestamp": "2027-01-01T17:34:51+01:00",
          "tree_id": "03a690a1b8e636fb435721bb9cf2ea6f30fb84fc",
          "url": "https://github.com/uroni/hs5/commit/f7f448ee07cf0f8d4dd648d1be12581e114b4424"
        },
        "date": 1798827558309,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.00791669495065917,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.31533818500066 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007875527449014064,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.97562245500012 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.14422118297354047,
            "unit": "iter/sec",
            "range": "stddev: 0.14212985867124425",
            "extra": "mean: 6.933794186000159 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10268543148670135,
            "unit": "iter/sec",
            "range": "stddev: 0.12335489478449933",
            "extra": "mean: 9.738479797199943 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08277368737817958,
            "unit": "iter/sec",
            "range": "stddev: 0.3062251915176363",
            "extra": "mean: 12.081133892599974 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.352653643641398,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.835643464999521 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.25684765446484864,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8933585049999238 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.23157727240172746,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.318213050999475 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.2243392930368446,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.457533882999996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.29397815001693556,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4016133510003783 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.27742991996072613,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6045138899999074 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2277463732685898,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.390849284000069 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17671690772707563,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.658768099000554 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.4132927676892401,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.4195923040006164 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.39361155302812634,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.5405758349997996 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.28862814925490493,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.464665531000719 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14228658809116604,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.028069288999177 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "f393d4c79be2a9a802ac2b2f9953d306ae31f25e",
          "message": "Fix AMQP publisher hang if flow control unblocks while pausing",
          "timestamp": "2027-01-01T20:46:03+01:00",
          "tree_id": "31e0f6be5870ef62444ca20ce4ab4a06e16b7993",
          "url": "https://github.com/uroni/hs5/commit/f393d4c79be2a9a802ac2b2f9953d306ae31f25e"
        },
        "date": 1798833743587,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007651743111778141,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.68917570699995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0077294370972237686,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.375527276 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.12454976954986972,
            "unit": "iter/sec",
            "range": "stddev: 1.0571005586258295",
            "extra": "mean: 8.028918910199991 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.0847135044239116,
            "unit": "iter/sec",
            "range": "stddev: 1.991005961574429",
            "extra": "mean: 11.804493354400005 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.06583689740477655,
            "unit": "iter/sec",
            "range": "stddev: 1.5674629342156963",
            "extra": "mean: 15.18905111600002 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.19310524933256779,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.178523128999927 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.12772391138824268,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.829387537000002 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.09874575944679995,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 10.127017156000079 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.12355988557841072,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.093241551000006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.2449370645957269,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.082681408999974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.24799969011347575,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.032263102999991 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.2167711597590899,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.6131597999999485 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17182444051608517,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.819893823000029 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.24877699723060046,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.01966424200009 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.34372592813209446,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.909294638999995 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.16896834452867665,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.918268316999956 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.09207928977107623,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 10.860205399999927 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "8f8dc7015654728a91e39492534f54d9859dbe57",
          "message": "Fix WAL recovery of extents freed after the last commit",
          "timestamp": "2027-01-01T23:00:42+01:00",
          "tree_id": "210e52d14b9c209c6f64e71edb39bb87f471410d",
          "url": "https://github.com/uroni/hs5/commit/8f8dc7015654728a91e39492534f54d9859dbe57"
        },
        "date": 1798842305553,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007691839279235197,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.00791666300006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007729184071324036,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.37976256899992 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.24017001303980556,
            "unit": "iter/sec",
            "range": "stddev: 0.057334682534085024",
            "extra": "mean: 4.163717140800008 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.15190633165048348,
            "unit": "iter/sec",
            "range": "stddev: 0.17990541565354415",
            "extra": "mean: 6.583004073199982 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.12241751284070931,
            "unit": "iter/sec",
            "range": "stddev: 0.2717694967884071",
            "extra": "mean: 8.168765863599992 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.15969820129158005,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.261811290999958 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.15067041922515576,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.637002837999944 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.1278052521807634,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.824404576000006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.14817691466555752,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.748689580000018 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.4041049635228167,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.474604596000063 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3868911493354414,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.584706322999864 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.31039317884817436,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.221720282999968 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.23898071844342997,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.184438002000206 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5407481436909731,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.8492897510000148 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.6116699546659107,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.634868595999933 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.41782065458532847,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.393371388000105 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.15868520950733814,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.3017845399999715 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "25a951701a899cab67e2fdeff09ce436d2f4e402",
          "message": "Fix used space stats if the data file ends within the write extent",
          "timestamp": "2027-01-01T23:19:49+01:00",
          "tree_id": "7b9a9db76bb7228ffb3f3fdf67a45aa0111d198c",
          "url": "https://github.com/uroni/hs5/commit/25a951701a899cab67e2fdeff09ce436d2f4e402"
        },
        "date": 1798842937662,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007658051289341708,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 130.581522925 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.0077387400465081385,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 129.22000144600003 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.161619997810146,
            "unit": "iter/sec",
            "range": "stddev: 0.05775248917290007",
            "extra": "mean: 6.1873531341999755 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.11479842605579398,
            "unit": "iter/sec",
            "range": "stddev: 0.11990552499999632",
            "extra": "mean: 8.71092082319999 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.08479904666713738,
            "unit": "iter/sec",
            "range": "stddev: 0.12218849788642928",
            "extra": "mean: 11.792585404000011 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.2058160184505386,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.858708313999955 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.14927745424895025,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.698935247999998 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.1275113485374344,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.842439214000024 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.13877135259849718,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.206098242000053 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.3468269963615055,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.8832818969999607 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.3067739363989977,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.259729335999964 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.24928279998549527,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.011508214999935 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.1892248504329041,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.284718141999974 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.5744189805576129,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.7408895490000305 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.5200926574610367,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 1.92273431600006 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.34241831769913333,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.9204045120000046 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.14793734374530335,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.759618462000049 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "committer": {
            "email": "martin@urbackup.org",
            "name": "Martin Raiber",
            "username": "uroni"
          },
          "distinct": true,
          "id": "1e19b6bbdfb7c11d4502b2d399646d28e0ad5ec6",
          "message": "Fix used space stats after interrupted uploads",
          "timestamp": "2027-01-01T23:33:26+01:00",
          "tree_id": "c3f8bdbc8700e216b0446629dd7ac8e89ad721ae",
          "url": "https://github.com/uroni/hs5/commit/1e19b6bbdfb7c11d4502b2d399646d28e0ad5ec6"
        },
        "date": 1798843881417,
        "tool": "pytest",
        "benches": [
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[hs5]",
            "value": 0.007912461703213079,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.38291817500004 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_warp_mixed[minio]",
            "value": 0.007883036787955265,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 126.85466615200005 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_hs5",
            "value": 0.1437606711752802,
            "unit": "iter/sec",
            "range": "stddev: 0.12179580833348147",
            "extra": "mean: 6.956005365199985 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_minio",
            "value": 0.10347681305867265,
            "unit": "iter/sec",
            "range": "stddev: 0.14843276305258557",
            "extra": "mean: 9.664000759600004 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf.py::test_perf_upload_many_files_garage_sqlite",
            "value": 0.07939806940911232,
            "unit": "iter/sec",
            "range": "stddev: 0.07755180485798675",
            "extra": "mean: 12.594764676799969 sec\nrounds: 5"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_filesystem",
            "value": 0.36891254957894115,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.7106695100000024 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5",
            "value": 0.2554554353240273,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.914577111000085 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_hs5_no_wal",
            "value": 0.23123092596613254,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.324681034000037 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_docker_registry.py::test_perf_docker_registry_minio",
            "value": 0.21591145050474242,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.631528330999913 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[local_file]",
            "value": 0.30489523315919487,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.279815134000046 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[hs5_perf]",
            "value": 0.2867499194245512,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.487359306000144 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[minio]",
            "value": 0.22600533093102534,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.424674391000053 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync[garage_sqlite]",
            "value": 0.17354344625025794,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.762245832999952 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[local_file]",
            "value": 0.41909645906414394,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.3860855380000885 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[hs5_perf]",
            "value": 0.39668458261375716,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.520894544000157 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[minio]",
            "value": 0.29189446310027123,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.42589574800013 sec\nrounds: 1"
          },
          {
            "name": "test/test_perf_litestream.py::test_perf_litestream_sync_multi_db[garage_sqlite]",
            "value": 0.1414914300187323,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.06756585800008 sec\nrounds: 1"
          }
        ]
      }
    ]
  }
}