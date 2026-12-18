// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/attribution/mixed-sources.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/attribution/mixed-sources.edn",
  "sourceSha256": "4988e178677668aab33d542156f069872d0862cfae645b6af5cbdedc238a72bc",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AttributionMixedSourcesRecord",
  "AttributionMixedSourcesSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":fixture/id",
    "keyKind": "keyword",
    "namespace": "fixture",
    "localName": "id",
    "osdkProperty": "fixtureId",
    "occurrences": 1
  },
  {
    "ednKey": ":fixture/note",
    "keyKind": "keyword",
    "namespace": "fixture",
    "localName": "note",
    "osdkProperty": "fixtureNote",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 2
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AttributionMixedSourcesRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn#root",
      "fixtureId": ":attribution-mixed-sources",
      "fixtureNote": "Synthetic negative: first source record dated, second source record dateless. Sources: UN SDG Global Database (UNSD), UNSD M49.",
      "sources": "[{\":source\":\"https://unstats.un.org/sdgapi\",\":retrieved-at\":\"2026-12-03\"},{\":source\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":retrieved-at\":null}]"
    }
  },
  {
    "objectApiName": "AttributionMixedSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn#:sources[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn#:sources[0]",
      "source": "https://unstats.un.org/sdgapi",
      "retrievedAt": "2026-12-03"
    }
  },
  {
    "objectApiName": "AttributionMixedSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn#:sources[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/mixed-sources.edn#:sources[1]",
      "source": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "retrievedAt": ""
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
          "ns": "fixture",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "attribution-mixed-sources"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "note"
        },
        "Synthetic negative: first source record dated, second source record dateless. Sources: UN SDG Global Database (UNSD), UNSD M49."
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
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
                    "name": "source"
                  },
                  "https://unstats.un.org/sdgapi"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "retrieved-at"
                  },
                  "2026-12-03"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  "https://unstats.un.org/unsd/methodology/m49/overview/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "retrieved-at"
                  },
                  null
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
