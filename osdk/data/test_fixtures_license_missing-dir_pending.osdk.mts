// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/license/missing-dir/pending.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/license/missing-dir/pending.edn",
  "sourceSha256": "c288711393929ea077e4bf5d545c9d4965697d2a9e7acb74ab8fc9a7de6d60a8",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MissingDirPendingEntry"
] as const;

export const EDN_KEY_MAPPING = [] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "MissingDirPendingEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/license/missing-dir/pending.edn#forms",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/license/missing-dir/pending.edn",
      "title": "pending",
      "payloadJson": "[[\"required/\"]]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      "required/"
    ]
  }
] as const;
