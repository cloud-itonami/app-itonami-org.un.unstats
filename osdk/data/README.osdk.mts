// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: README.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "README.edn",
  "sourceSha256": "e5bd53a987daadef2676a4e235c59c6610c3b255068e518f05d580918f8dc3a7",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ReadmeRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":boundary",
    "keyKind": "keyword",
    "localName": "boundary",
    "osdkProperty": "boundary",
    "occurrences": 1
  },
  {
    "ednKey": ":date",
    "keyKind": "keyword",
    "localName": "date",
    "osdkProperty": "date",
    "occurrences": 1
  },
  {
    "ednKey": ":does-not-own",
    "keyKind": "keyword",
    "localName": "does-not-own",
    "osdkProperty": "doesNotOwn",
    "occurrences": 1
  },
  {
    "ednKey": ":from",
    "keyKind": "keyword",
    "localName": "from",
    "osdkProperty": "from",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":migration",
    "keyKind": "keyword",
    "localName": "migration",
    "osdkProperty": "migration",
    "occurrences": 1
  },
  {
    "ednKey": ":owns",
    "keyKind": "keyword",
    "localName": "owns",
    "osdkProperty": "owns",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  },
  {
    "ednKey": ":storage",
    "keyKind": "keyword",
    "localName": "storage",
    "osdkProperty": "storage",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ReadmeRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::README.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::README.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::README.edn#root",
      "schema": "etzhayyim.repository/v1",
      "repository": "kotoba-lang/org.un.unstats",
      "kind": ":public-corpus-dataset",
      "storage": ":datalad-git-annex",
      "boundary": "{\":owns\":\":public-corpus-and-query-surface\",\":does-not-own\":\":tamaki-organism-runtime\"}",
      "migration": "{\":from\":\"etzhayyim/org.un.unstats\",\":date\":\"2026-08-11\"}"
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
          "name": "schema"
        },
        "etzhayyim.repository/v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "repository"
        },
        "kotoba-lang/org.un.unstats"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "public-corpus-dataset"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "storage"
        },
        {
          "$edn": "kw",
          "name": "datalad-git-annex"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "boundary"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "owns"
              },
              {
                "$edn": "kw",
                "name": "public-corpus-and-query-surface"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "does-not-own"
              },
              {
                "$edn": "kw",
                "name": "tamaki-organism-runtime"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "migration"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "from"
              },
              "etzhayyim/org.un.unstats"
            ],
            [
              {
                "$edn": "kw",
                "name": "date"
              },
              "2026-08-11"
            ]
          ]
        }
      ]
    ]
  }
] as const;
