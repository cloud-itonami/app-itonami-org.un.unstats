// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/license/clean/pending.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/license/clean/pending.edn",
  "sourceSha256": "7e507c1b59b780277e38f9d2285f4a332fde2031982d97b1500d27a1ed61360b",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CleanPendingEntry"
] as const;

export const EDN_KEY_MAPPING = [] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CleanPendingEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/license/clean/pending.edn#forms",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/license/clean/pending.edn",
      "title": "pending",
      "payloadJson": "[[\"notices/pending-note.md\"]]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      "notices/pending-note.md"
    ]
  }
] as const;
