// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/attribution/unrelated-access-key.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/attribution/unrelated-access-key.edn",
  "sourceSha256": "155793048bb0992dfa634467dad59d12cfd3b1e565802c5ab6631b04c74835b1",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AttributionUnrelatedAccessKeyRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":accessibility-review",
    "keyKind": "keyword",
    "localName": "accessibility-review",
    "osdkProperty": "accessibilityReview",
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
    "objectApiName": "AttributionUnrelatedAccessKeyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/unrelated-access-key.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/unrelated-access-key.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/unrelated-access-key.edn#root",
      "fixtureId": ":attribution-unrelated-access-key",
      "fixtureNote": "Synthetic negative: retrieval is nil; the only date sits under unrelated :accessibility-review. Source: UN SDG Global Database (UNSD).",
      "source": "https://unstats.un.org/sdgapi",
      "retrievedAt": "",
      "accessibilityReview": "2026-01-01",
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
          "name": "attribution-unrelated-access-key"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "note"
        },
        "Synthetic negative: retrieval is nil; the only date sits under unrelated :accessibility-review. Source: UN SDG Global Database (UNSD)."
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
        null
      ],
      [
        {
          "$edn": "kw",
          "name": "accessibility-review"
        },
        "2026-01-01"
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
