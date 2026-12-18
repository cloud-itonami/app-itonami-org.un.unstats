// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/crosswalk/pinned.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/crosswalk/pinned.edn",
  "sourceSha256": "de3cd1439ddca5ae3750a3105bd109fa36ff6045f4161fe8ea12d62b7250e50e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CrosswalkPinnedRecord",
  "CrosswalkPinnedCrosswalkEntriesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":country/iso3",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "iso3",
    "osdkProperty": "countryIso3",
    "occurrences": 2
  },
  {
    "ednKey": ":country/name",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "name",
    "osdkProperty": "countryName",
    "occurrences": 2
  },
  {
    "ednKey": ":crosswalk/entries",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "entries",
    "osdkProperty": "crosswalkEntries",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/id",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "id",
    "osdkProperty": "crosswalkId",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/note",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "note",
    "osdkProperty": "crosswalkNote",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/retrieved-at",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "retrieved-at",
    "osdkProperty": "crosswalkRetrievedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":geo/m49",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "m49",
    "osdkProperty": "geoM49",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CrosswalkPinnedRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn#root",
      "crosswalkId": ":fixture-crosswalk",
      "crosswalkNote": "Synthetic 2-entry crosswalk. Codes 001/002 are not real M49 assignments here.",
      "crosswalkRetrievedAt": "2026-12-03",
      "crosswalkEntries": "[{\":geo/m49\":\"001\",\":country/iso3\":\"FIX\",\":country/name\":\"Fixtureland Alpha\"},{\":geo/m49\":\"002\",\":country/iso3\":\"DEM\",\":country/name\":\"Demoland Beta\"}]"
    }
  },
  {
    "objectApiName": "CrosswalkPinnedCrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn#:crosswalk/entries[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn#:crosswalk/entries[0]",
      "geoM49": "001",
      "countryIso3": "FIX",
      "countryName": "Fixtureland Alpha"
    }
  },
  {
    "objectApiName": "CrosswalkPinnedCrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn#:crosswalk/entries[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/crosswalk/pinned.edn#:crosswalk/entries[1]",
      "geoM49": "002",
      "countryIso3": "DEM",
      "countryName": "Demoland Beta"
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
          "ns": "crosswalk",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "fixture-crosswalk"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "note"
        },
        "Synthetic 2-entry crosswalk. Codes 001/002 are not real M49 assignments here."
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "retrieved-at"
        },
        "2026-12-03"
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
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
                    "ns": "geo",
                    "name": "m49"
                  },
                  "001"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FIX"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Fixtureland Alpha"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "002"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DEM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Demoland Beta"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
