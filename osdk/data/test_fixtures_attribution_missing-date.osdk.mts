// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/attribution/missing-date.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/attribution/missing-date.edn",
  "sourceSha256": "ce11c8b663eae756b22c8780e701124c5a6df332cfb0cb6429d51e9b50821a1b",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AttributionMissingDateRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":entries",
    "keyKind": "keyword",
    "localName": "entries",
    "osdkProperty": "entries",
    "occurrences": 1
  },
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
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AttributionMissingDateRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/missing-date.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/missing-date.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/missing-date.edn#root",
      "fixtureId": ":attribution-missing-date",
      "fixtureNote": "Synthetic negative: source record without any retrieval key. Source: UN SDG Global Database (UNSD).",
      "source": "https://unstats.un.org/sdgapi",
      "entries": "[]"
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
          "name": "attribution-missing-date"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "note"
        },
        "Synthetic negative: source record without any retrieval key. Source: UN SDG Global Database (UNSD)."
      ],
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
          "name": "entries"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ]
    ]
  }
] as const;
