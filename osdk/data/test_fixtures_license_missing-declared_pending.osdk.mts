// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/license/missing-declared/pending.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/license/missing-declared/pending.edn",
  "sourceSha256": "d6ca46568d01544feeffa277e53d3956cd93497b41f2c008d3438eb2240ea4cc",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MissingDeclaredPendingEntry"
] as const;

export const EDN_KEY_MAPPING = [] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "MissingDeclaredPendingEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/license/missing-declared/pending.edn#forms",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/license/missing-declared/pending.edn",
      "title": "pending",
      "payloadJson": "[[\"gone.cljk\"]]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      "gone.cljk"
    ]
  }
] as const;
