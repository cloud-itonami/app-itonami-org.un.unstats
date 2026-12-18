// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/series-pass/catalog.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/series-pass/catalog.edn",
  "sourceSha256": "e943e6df1ba5ccff87e0bc8d1238ff2712a84c3b9f3238a58af63d20df03fb01",
  "artifactKind": "catalog",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeriesPassCatalogRecord",
  "SeriesPassCatalogSeriesItem"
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
    "objectApiName": "SeriesPassCatalogRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn#root",
      "catalogId": ":fixture/series-pass",
      "catalogNote": "Synthetic complete series group. Never real data; no network.",
      "sources": "[]",
      "series": "[{\":indicator\":\"9.9.9\",\":series\":\"EG_FIX2\",\":title\":\"Fixture series two pages\",\":time-period\":\"2000:2001\",\":page-number\":1,\":total-pages\":2,\":total-elements\":3,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX2&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000\",\":path\":\"pages/p1.json\",\":sha256\":\"6d4b5bc1ac1fe6066214b37661f5e07f2852d3944cd354acb8583083c6f168e0\",\":bytes\":155,\":retrieved-at\":\"2026-12-03T00:00:00Z\"},{\":indicator\":\"9.9.9\",\":series\":\"EG_FIX2\",\":title\":\"Fixture series two pages\",\":time-period\":\"2000:2001\",\":page-number\":2,\":total-pages\":2,\":total-elements\":3,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX2&timePeriod=2000&timePeriod=2001&page=2&pageSize=1000\",\":path\":\"pages/p2.json\",\":sha256\":\"3dc721a16e25a8ee46fdd4f22d2f1747a5b2ceab407638e72494191a56280033\",\":bytes\":110,\":retrieved-at\":\"2026-12-03T00:00:00Z\"}]",
      "snapshots": "[]"
    }
  },
  {
    "objectApiName": "SeriesPassCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn#:series[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn#:series[0]",
      "indicator": "9.9.9",
      "series": "EG_FIX2",
      "timePeriod": "2000:2001",
      "pageNumber": 1,
      "totalPages": 2,
      "totalElements": 3,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX2&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000",
      "path": "pages/p1.json",
      "sha256": "6d4b5bc1ac1fe6066214b37661f5e07f2852d3944cd354acb8583083c6f168e0",
      "bytes": 155,
      "retrievedAt": "2026-12-03T00:00:00Z"
    }
  },
  {
    "objectApiName": "SeriesPassCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn#:series[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/series-pass/catalog.edn#:series[1]",
      "indicator": "9.9.9",
      "series": "EG_FIX2",
      "timePeriod": "2000:2001",
      "pageNumber": 2,
      "totalPages": 2,
      "totalElements": 3,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX2&timePeriod=2000&timePeriod=2001&page=2&pageSize=1000",
      "path": "pages/p2.json",
      "sha256": "3dc721a16e25a8ee46fdd4f22d2f1747a5b2ceab407638e72494191a56280033",
      "bytes": 110,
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
          "name": "series-pass"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "catalog",
          "name": "note"
        },
        "Synthetic complete series group. Never real data; no network."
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
                  "EG_FIX2"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Fixture series two pages"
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
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  3
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX2&timePeriod=2000&timePeriod=2001&page=1&pageSize=1000"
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
                  "6d4b5bc1ac1fe6066214b37661f5e07f2852d3944cd354acb8583083c6f168e0"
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
                  "EG_FIX2"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Fixture series two pages"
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
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  3
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FIX2&timePeriod=2000&timePeriod=2001&page=2&pageSize=1000"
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
                  "3dc721a16e25a8ee46fdd4f22d2f1747a5b2ceab407638e72494191a56280033"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  110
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
