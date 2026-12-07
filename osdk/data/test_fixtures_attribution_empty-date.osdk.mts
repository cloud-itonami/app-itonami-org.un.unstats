// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/attribution/empty-date.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/attribution/empty-date.edn",
  "sourceSha256": "e9763786ab497d97c714b913b11c12a4b886ef912fe67a8f195332f3e9a0b23b",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AttributionEmptyDateRecord"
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
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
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
    "objectApiName": "AttributionEmptyDateRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/empty-date.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/empty-date.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/empty-date.edn#root",
      "fixtureId": ":attribution-empty-date",
      "fixtureNote": "Synthetic negative: source marker present, retrieval value empty. Source: UN SDG Global Database (UNSD) (https://unstats.un.org/sdgapi).",
      "source": "https://unstats.un.org/sdgapi",
      "retrievedAt": "",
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
          "name": "attribution-empty-date"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "note"
        },
        "Synthetic negative: source marker present, retrieval value empty. Source: UN SDG Global Database (UNSD) (https://unstats.un.org/sdgapi)."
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
          "name": "retrieved-at"
        },
        ""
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
