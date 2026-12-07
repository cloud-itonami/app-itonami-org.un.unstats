// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/series-missing-page/catalog.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/series-missing-page/catalog.edn",
  "sourceSha256": "ea6c1abd2aa8185162f82370fa0c55f88f7d1c181f324f38f34951908729297d",
  "artifactKind": "catalog",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeriesMissingPageCatalogRecord",
  "SeriesMissingPageCatalogSeriesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 2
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
    "occurrences": 2
  },
  {
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
    "occurrences": 2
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
    "occurrences": 2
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
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeriesMissingPageCatalogRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn#root",
      "catalogId": ":fixture/series-missing-page",
      "catalogNote": "Synthetic incomplete series group: rows claim 3 pages, only 2 listed.",
      "sources": "[]",
      "series": "[{\":indicator\":\"9.9.9\",\":series\":\"EG_FIX3\",\":title\":\"Fixture series gap\",\":time-period\":\"2000:2001\",\":page-number\":1,\":total-pages\":3,\":total-elements\":2,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX3&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000\",\":path\":\"pages/p1.json\",\":sha256\":\"3268b314a8af4f26002d0e03d6ddbdf632452560eb2b1da93bf2df4f1866e693\",\":bytes\":155,\":retrieved-at\":\"2026-12-03T00:00:00Z\"},{\":indicator\":\"9.9.9\",\":series\":\"EG_FIX3\",\":title\":\"Fixture series gap\",\":time-period\":\"2000:2001\",\":page-number\":2,\":total-pages\":3,\":total-elements\":2,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX3&timePeriod=2000&timePeriod=2001&page=2&pageSize=1000\",\":path\":\"pages/p2.json\",\":sha256\":\"bb57781e8676e00f99e953d8ecb27dea2b9801c16d02fafb8c194730e4be1971\",\":bytes\":59,\":retrieved-at\":\"2026-12-03T00:00:00Z\"}]",
      "snapshots": "[]"
    }
  },
  {
    "objectApiName": "SeriesMissingPageCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn#:series[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn#:series[0]",
      "indicator": "9.9.9",
      "series": "EG_FIX3",
      "timePeriod": "2000:2001",
      "pageNumber": 1,
      "totalPages": 3,
      "totalElements": 2,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX3&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000",
      "path": "pages/p1.json",
      "sha256": "3268b314a8af4f26002d0e03d6ddbdf632452560eb2b1da93bf2df4f1866e693",
      "bytes": 155,
      "retrievedAt": "2026-12-03T00:00:00Z"
    }
  },
  {
    "objectApiName": "SeriesMissingPageCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn#:series[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-missing-page/catalog.edn#:series[1]",
      "indicator": "9.9.9",
      "series": "EG_FIX3",
      "timePeriod": "2000:2001",
      "pageNumber": 2,
      "totalPages": 3,
      "totalElements": 2,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX3&timePeriod=2000&timePeriod=2001&page=2&pageSize=1000",
      "path": "pages/p2.json",
      "sha256": "bb57781e8676e00f99e953d8ecb27dea2b9801c16d02fafb8c194730e4be1971",
      "bytes": 59,
      "retrievedAt": "2026-12-03T00:00:00Z"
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
          "name": "series-missing-page"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "catalog",
          "name": "note"
        },
        "Synthetic incomplete series group: rows claim 3 pages, only 2 listed."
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
                  "EG_FIX3"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Fixture series gap"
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
                  3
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
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX3&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "pages/p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3268b314a8af4f26002d0e03d6ddbdf632452560eb2b1da93bf2df4f1866e693"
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
                  "EG_FIX3"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Fixture series gap"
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
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  3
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
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX3&timePeriod=2000&timePeriod=2001&page=2&pageSize=1000"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "pages/p2.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "bb57781e8676e00f99e953d8ecb27dea2b9801c16d02fafb8c194730e4be1971"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  59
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
          "items": []
        }
      ]
    ]
  }
] as const;
