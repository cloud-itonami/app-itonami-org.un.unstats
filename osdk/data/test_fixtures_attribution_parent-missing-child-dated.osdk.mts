// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: test/fixtures/attribution/parent-missing-child-dated.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "test/fixtures/attribution/parent-missing-child-dated.edn",
  "sourceSha256": "4b91e583bbbe017e8f595d8092c53b575007df339148d316ff09eba58f12f343",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AttributionParentMissingChildDatedRecord"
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
    "occurrences": 2
  },
  {
    "ednKey": ":sub",
    "keyKind": "keyword",
    "localName": "sub",
    "osdkProperty": "sub",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AttributionParentMissingChildDatedRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/parent-missing-child-dated.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/parent-missing-child-dated.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::test/fixtures/attribution/parent-missing-child-dated.edn#root",
      "fixtureId": ":attribution-parent-missing-child-dated",
      "fixtureNote": "Synthetic negative: parent source record dateless; nested child is an independent dated record of another source. The child date must not count for the parent. Sources: UN SDG Global Database (UNSD), UNSD M49.",
      "source": "https://unstats.un.org/sdgapi",
      "sub": "{\":source\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":retrieved-at\":\"2026-12-03\"}",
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
          "name": "attribution-parent-missing-child-dated"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "fixture",
          "name": "note"
        },
        "Synthetic negative: parent source record dateless; nested child is an independent dated record of another source. The child date must not count for the parent. Sources: UN SDG Global Database (UNSD), UNSD M49."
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
          "name": "sub"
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
              "2026-12-03"
            ]
          ]
        }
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
