// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: storage/byte-corrections.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "storage/byte-corrections.edn",
  "sourceSha256": "7e4b3998fb1a2afe32eccda0eec370dba7498d3597005d8ad8da91fb2a2116d8",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "StorageByteCorrectionsRecord",
  "StorageByteCorrectionsCorrectionsEntriesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 4
  },
  {
    "ednKey": ":change",
    "keyKind": "keyword",
    "localName": "change",
    "osdkProperty": "change",
    "occurrences": 2
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 2
  },
  {
    "ednKey": ":corrections/entries",
    "keyKind": "keyword",
    "namespace": "corrections",
    "localName": "entries",
    "osdkProperty": "correctionsEntries",
    "occurrences": 1
  },
  {
    "ednKey": ":corrections/id",
    "keyKind": "keyword",
    "namespace": "corrections",
    "localName": "id",
    "osdkProperty": "correctionsId",
    "occurrences": 1
  },
  {
    "ednKey": ":corrections/note",
    "keyKind": "keyword",
    "namespace": "corrections",
    "localName": "note",
    "osdkProperty": "correctionsNote",
    "occurrences": 1
  },
  {
    "ednKey": ":new",
    "keyKind": "keyword",
    "localName": "new",
    "osdkProperty": "new",
    "occurrences": 2
  },
  {
    "ednKey": ":old",
    "keyKind": "keyword",
    "localName": "old",
    "osdkProperty": "old",
    "occurrences": 2
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 2
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "StorageByteCorrectionsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn#root",
      "correctionsId": ":un-wording-corrections-2026-12",
      "correctionsNote": "Wording-only fixes (Legal #246/e10536 + App QA #620): README, DIFF :diff/sources, and catalog :consumers text changed without re-fetching bytes. storage/cid-manifest.edn rows and storage/yataverse-receipts stay the fetched-bytes history; corrected bytes are NOT mapped to those CIDs and were NOT re-uploaded. Existing published bytes are kept; corrections are recorded here only.",
      "correctionsEntries": "[{\":path\":\"derived/2026-11-21/DIFF.edn\",\":old\":{\":bytes\":3625,\":sha256\":\"345ef71c7fbd264b811dd6aab090cec6097a75730b8195975c1d6846d594a850\",\":cid\":\"bafkreibul33ry755ezfychowvkyjbtwgbf5hk4ylqgkzoxa5nbdnlffika\"},\":new\":{\":bytes\":4018,\":sha256\":\"7bef366b04ed686cc0e5772c2e6a338ecb34d194388827b92d780df08fa7fe8e\"},\":change\":\"Legal #246/e10536 wording fix: UNdata-terms claims removed; SDG/M49 sources and dates separated; terms unconfirmed.\"},{\":path\":\"raw/source-catalog.edn\",\":old\":{\":bytes\":25091,\":sha256\":\"904710a8e794f3b1c2b88680ce48ee1d5cef37b5109507f193d28016fc7a8fa6\",\":cid\":\"bafkreieqi4ikrz4u6oy4foegqdher3q5ltxtpniqsud7de6sqalpy6upuy\"},\":new\":{\":bytes\":25649,\":sha256\":\"f7b340bd5f3b905c4a28e5efe9788c1e083acfbed03d3d446cbb32a37c7d8100\"},\":change\":\"BR01 :consumers pointer plus App QA #620 accurate default/args wording; no data switch.\"}]"
    }
  },
  {
    "objectApiName": "StorageByteCorrectionsCorrectionsEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn#:corrections/entries[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn#:corrections/entries[0]",
      "path": "derived/2026-11-21/DIFF.edn",
      "old": "{\":bytes\":3625,\":sha256\":\"345ef71c7fbd264b811dd6aab090cec6097a75730b8195975c1d6846d594a850\",\":cid\":\"bafkreibul33ry755ezfychowvkyjbtwgbf5hk4ylqgkzoxa5nbdnlffika\"}",
      "new": "{\":bytes\":4018,\":sha256\":\"7bef366b04ed686cc0e5772c2e6a338ecb34d194388827b92d780df08fa7fe8e\"}",
      "change": "Legal #246/e10536 wording fix: UNdata-terms claims removed; SDG/M49 sources and dates separated; terms unconfirmed."
    }
  },
  {
    "objectApiName": "StorageByteCorrectionsCorrectionsEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn#:corrections/entries[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/byte-corrections.edn#:corrections/entries[1]",
      "path": "raw/source-catalog.edn",
      "old": "{\":bytes\":25091,\":sha256\":\"904710a8e794f3b1c2b88680ce48ee1d5cef37b5109507f193d28016fc7a8fa6\",\":cid\":\"bafkreieqi4ikrz4u6oy4foegqdher3q5ltxtpniqsud7de6sqalpy6upuy\"}",
      "new": "{\":bytes\":25649,\":sha256\":\"f7b340bd5f3b905c4a28e5efe9788c1e083acfbed03d3d446cbb32a37c7d8100\"}",
      "change": "BR01 :consumers pointer plus App QA #620 accurate default/args wording; no data switch."
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "corrections",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "un-wording-corrections-2026-12"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "corrections",
          "name": "note"
        },
        "Wording-only fixes (Legal #246/e10536 + App QA #620): README, DIFF :diff/sources, and catalog :consumers text changed without re-fetching bytes. storage/cid-manifest.edn rows and storage/yataverse-receipts stay the fetched-bytes history; corrected bytes are NOT mapped to those CIDs and were NOT re-uploaded. Existing published bytes are kept; corrections are recorded here only."
      ],
      [
        {
          "$edn": "kw",
          "ns": "corrections",
          "name": "entries"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "derived/2026-11-21/DIFF.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "old"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "bytes"
                        },
                        3625
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "sha256"
                        },
                        "345ef71c7fbd264b811dd6aab090cec6097a75730b8195975c1d6846d594a850"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "cid"
                        },
                        "bafkreibul33ry755ezfychowvkyjbtwgbf5hk4ylqgkzoxa5nbdnlffika"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "new"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "bytes"
                        },
                        4018
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "sha256"
                        },
                        "7bef366b04ed686cc0e5772c2e6a338ecb34d194388827b92d780df08fa7fe8e"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "change"
                  },
                  "Legal #246/e10536 wording fix: UNdata-terms claims removed; SDG/M49 sources and dates separated; terms unconfirmed."
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/source-catalog.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "old"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "bytes"
                        },
                        25091
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "sha256"
                        },
                        "904710a8e794f3b1c2b88680ce48ee1d5cef37b5109507f193d28016fc7a8fa6"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "cid"
                        },
                        "bafkreieqi4ikrz4u6oy4foegqdher3q5ltxtpniqsud7de6sqalpy6upuy"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "new"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "bytes"
                        },
                        25649
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "sha256"
                        },
                        "f7b340bd5f3b905c4a28e5efe9788c1e083acfbed03d3d446cbb32a37c7d8100"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "change"
                  },
                  "BR01 :consumers pointer plus App QA #620 accurate default/args wording; no data switch."
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
