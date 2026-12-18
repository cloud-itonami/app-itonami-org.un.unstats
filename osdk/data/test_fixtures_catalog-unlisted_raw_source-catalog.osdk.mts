// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/catalog-unlisted/raw/source-catalog.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/catalog-unlisted/raw/source-catalog.edn",
  "sourceSha256": "3d76fae5a89c5160a319b4b41503a922e19c4ebf25fa4f0332fce96ee31699b3",
  "artifactKind": "catalog",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RawSourceCatalogRecord4",
  "RawSourceCatalogSeriesItem4",
  "RawSourceCatalogSnapshotsItem4"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 3
  },
  {
    "ednKey": ":catalog/id",
    "keyKind": "keyword",
    "namespace": "catalog",
    "localName": "id",
    "osdkProperty": "catalogId",
    "occurrences": 1
  },
  {
    "ednKey": ":catalog/note",
    "keyKind": "keyword",
    "namespace": "catalog",
    "localName": "note",
    "osdkProperty": "catalogNote",
    "occurrences": 1
  },
  {
    "ednKey": ":indicator",
    "keyKind": "keyword",
    "localName": "indicator",
    "osdkProperty": "indicator",
    "occurrences": 2
  },
  {
    "ednKey": ":page-number",
    "keyKind": "keyword",
    "localName": "page-number",
    "osdkProperty": "pageNumber",
    "occurrences": 2
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 3
  },
  {
    "ednKey": ":reference",
    "keyKind": "keyword",
    "localName": "reference",
    "osdkProperty": "reference",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
    "occurrences": 3
  },
  {
    "ednKey": ":series",
    "keyKind": "keyword",
    "localName": "series",
    "osdkProperty": "series",
    "occurrences": 3
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 3
  },
  {
    "ednKey": ":snapshots",
    "keyKind": "keyword",
    "localName": "snapshots",
    "osdkProperty": "snapshots",
    "occurrences": 1
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":time-period",
    "keyKind": "keyword",
    "localName": "time-period",
    "osdkProperty": "timePeriod",
    "occurrences": 2
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 2
  },
  {
    "ednKey": ":total-elements",
    "keyKind": "keyword",
    "localName": "total-elements",
    "osdkProperty": "totalElements",
    "occurrences": 2
  },
  {
    "ednKey": ":total-pages",
    "keyKind": "keyword",
    "localName": "total-pages",
    "osdkProperty": "totalPages",
    "occurrences": 2
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RawSourceCatalogRecord4",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#root",
      "catalogId": ":fixture/catalog-pass",
      "catalogNote": "Synthetic pass-shape fixture. Never real data; no network.",
      "sources": "[]",
      "series": "[{\":indicator\":\"9.9.9\",\":series\":\"EG_FIX\",\":title\":\"Fixture series\",\":time-period\":\"2000:2001\",\":page-number\":1,\":total-pages\":1,\":total-elements\":2,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000\",\":path\":\"raw/sdg-series/fix-2000-2001.p1.json\",\":sha256\":\"a2ecb2e9bb1207c859c8ec82376932109603e5a5b1b85af23190f6a8c3413d5c\",\":bytes\":155,\":retrieved-at\":\"2026-12-03T00:00:00Z\"}]",
      "snapshots": "[{\":reference\":\"Fixture M49 overview\",\":path\":\"raw/m49/2026-11-21/overview.html\",\":sha256\":\"34c6a5f3f35070917fff8d6741dd3b6b67d7f1d593aa0dd0d795e8fd2dbd6312\",\":bytes\":46,\":url\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":retrieved-at\":\"2026-12-03T00:00:00Z\"},{\":indicator\":\"9.9.9\",\":series\":\"EG_FIX\",\":title\":\"Fixture series\",\":time-period\":\"2000\",\":page-number\":1,\":total-pages\":1,\":total-elements\":2,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX&timePeriod=2000&page=1&pageSize=1000\",\":path\":\"raw/sdg/2026-11-21/fix-2000.p1.json\",\":sha256\":\"a2ecb2e9bb1207c859c8ec82376932109603e5a5b1b85af23190f6a8c3413d5c\",\":bytes\":155,\":retrieved-at\":\"2026-12-03T00:00:00Z\"}]"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem4",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#:series[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#:series[0]",
      "indicator": "9.9.9",
      "series": "EG_FIX",
      "timePeriod": "2000:2001",
      "pageNumber": 1,
      "totalPages": 1,
      "totalElements": 2,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000",
      "path": "raw/sdg-series/fix-2000-2001.p1.json",
      "sha256": "a2ecb2e9bb1207c859c8ec82376932109603e5a5b1b85af23190f6a8c3413d5c",
      "bytes": 155,
      "retrievedAt": "2026-12-03T00:00:00Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSnapshotsItem4",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#:snapshots[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#:snapshots[0]",
      "reference": "Fixture M49 overview",
      "path": "raw/m49/2026-11-21/overview.html",
      "sha256": "34c6a5f3f35070917fff8d6741dd3b6b67d7f1d593aa0dd0d795e8fd2dbd6312",
      "bytes": 46,
      "url": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "retrievedAt": "2026-12-03T00:00:00Z",
      "indicator": "",
      "series": "",
      "timePeriod": "",
      "pageNumber": 0,
      "totalPages": 0,
      "totalElements": 0
    }
  },
  {
    "objectApiName": "RawSourceCatalogSnapshotsItem4",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#:snapshots[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/catalog-unlisted/raw/source-catalog.edn#:snapshots[1]",
      "reference": "",
      "path": "raw/sdg/2026-11-21/fix-2000.p1.json",
      "sha256": "a2ecb2e9bb1207c859c8ec82376932109603e5a5b1b85af23190f6a8c3413d5c",
      "bytes": 155,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX&timePeriod=2000&page=1&pageSize=1000",
      "retrievedAt": "2026-12-03T00:00:00Z",
      "indicator": "9.9.9",
      "series": "EG_FIX",
      "timePeriod": "2000",
      "pageNumber": 1,
      "totalPages": 1,
      "totalElements": 2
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
          "ns": "catalog",
          "name": "id"
        },
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "catalog-pass"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "catalog",
          "name": "note"
        },
        "Synthetic pass-shape fixture. Never real data; no network."
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "series"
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
                    "name": "indicator"
                  },
                  "9.9.9"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "series"
                  },
                  "EG_FIX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Fixture series"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2001"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/fix-2000-2001.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "a2ecb2e9bb1207c859c8ec82376932109603e5a5b1b85af23190f6a8c3413d5c"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  155
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "retrieved-at"
                  },
                  "2026-12-03T00:00:00Z"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "snapshots"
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
                    "name": "reference"
                  },
                  "Fixture M49 overview"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/m49/2026-11-21/overview.html"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "34c6a5f3f35070917fff8d6741dd3b6b67d7f1d593aa0dd0d795e8fd2dbd6312"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  46
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/unsd/methodology/m49/overview/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "retrieved-at"
                  },
                  "2026-12-03T00:00:00Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "indicator"
                  },
                  "9.9.9"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "series"
                  },
                  "EG_FIX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Fixture series"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX&timePeriod=2000&page=1&pageSize=1000"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg/2026-11-21/fix-2000.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "a2ecb2e9bb1207c859c8ec82376932109603e5a5b1b85af23190f6a8c3413d5c"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  155
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "retrieved-at"
                  },
                  "2026-12-03T00:00:00Z"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
