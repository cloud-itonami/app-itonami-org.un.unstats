// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/attribution/unrelated-date.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/attribution/unrelated-date.edn",
  "sourceSha256": "7e1a7172edbc517b2355a05e26cd5f11d3206958f866cb2e43d5cb1dccd2057b",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AttributionUnrelatedDateRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":built",
    "keyKind": "keyword",
    "localName": "built",
    "osdkProperty": "built",
    "occurrences": 1
  },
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
    "objectApiName": "AttributionUnrelatedDateRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/unrelated-date.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/unrelated-date.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/unrelated-date.edn#root",
      "fixtureId": ":attribution-unrelated-date",
      "fixtureNote": "Synthetic negative: the only date sits under an unrelated key, not a retrieval key. Source: UN SDG Global Database (UNSD) (https://unstats.un.org/sdgapi).",
      "source": "https://unstats.un.org/sdgapi",
      "built": "2026-12-03",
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
          "name": "attribution-unrelated-date"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "note"
        },
        "Synthetic negative: the only date sits under an unrelated key, not a retrieval key. Source: UN SDG Global Database (UNSD) (https://unstats.un.org/sdgapi)."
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
          "name": "built"
        },
        "2026-12-03"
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
