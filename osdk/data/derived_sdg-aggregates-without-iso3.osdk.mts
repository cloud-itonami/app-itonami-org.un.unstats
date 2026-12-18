// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: derived/sdg-aggregates-without-iso3.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "derived/sdg-aggregates-without-iso3.edn",
  "sourceSha256": "657d41b0d71f355ba630e4bdafe4cce66efe5710faaad5b168e32a9c3e389cb1",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DerivedSdgAggregatesWithoutIso3Record",
  "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
  "DerivedSdgAggregatesWithoutIso3GapListEntriesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":aggregate/name",
    "keyKind": "keyword",
    "namespace": "aggregate",
    "localName": "name",
    "osdkProperty": "aggregateName",
    "occurrences": 42
  },
  {
    "ednKey": ":entries",
    "keyKind": "keyword",
    "localName": "entries",
    "osdkProperty": "entries",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 42
  },
  {
    "ednKey": ":gap-list/crosswalk",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "crosswalk",
    "osdkProperty": "gapListCrosswalk",
    "occurrences": 1
  },
  {
    "ednKey": ":gap-list/entries",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "entries",
    "osdkProperty": "gapListEntries",
    "occurrences": 1
  },
  {
    "ednKey": ":gap-list/id",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "id",
    "osdkProperty": "gapListId",
    "occurrences": 1
  },
  {
    "ednKey": ":gap-list/inputs",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "inputs",
    "osdkProperty": "gapListInputs",
    "occurrences": 1
  },
  {
    "ednKey": ":gap-list/note",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "note",
    "osdkProperty": "gapListNote",
    "occurrences": 1
  },
  {
    "ednKey": ":gap-list/residual",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "residual",
    "osdkProperty": "gapListResidual",
    "occurrences": 1
  },
  {
    "ednKey": ":gap-list/source-domain",
    "keyKind": "keyword",
    "namespace": "gap-list",
    "localName": "source-domain",
    "osdkProperty": "gapListSourceDomain",
    "occurrences": 1
  },
  {
    "ednKey": ":geo/m49",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "m49",
    "osdkProperty": "geoM49",
    "occurrences": 42
  },
  {
    "ednKey": ":occurrences",
    "keyKind": "keyword",
    "localName": "occurrences",
    "osdkProperty": "occurrences",
    "occurrences": 42
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 31
  },
  {
    "ednKey": ":records",
    "keyKind": "keyword",
    "localName": "records",
    "osdkProperty": "records",
    "occurrences": 30
  },
  {
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":total-elements",
    "keyKind": "keyword",
    "localName": "total-elements",
    "osdkProperty": "totalElements",
    "occurrences": 30
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3Record",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#root",
      "gapListId": ":un-sdg-aggregates-without-iso3",
      "gapListNote": "Committed SDG observation areas that have no ISO3 mapping in derived/m49-iso3.edn (M49 regional aggregates plus Kosovo 412). Self-made list; never guess an ISO3. Depends on AWAI-3805 (M49 pin) for mapping stability.",
      "gapListSourceDomain": "unstats.un.org",
      "gapListCrosswalk": "{\":path\":\"derived/m49-iso3.edn\",\":retrieved-at\":\"2026-07-10\",\":entries\":248}",
      "gapListInputs": "[{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p1.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p10.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p11.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p14.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p17.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p19.json\",\":total-elements\":18072,\":records\":72},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p2.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p7.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p8.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\":total-elements\":18072,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\":total-elements\":6504,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\":total-elements\":6504,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\":total-elements\":6504,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\":total-elements\":6504,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\":total-elements\":6504,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\":total-elements\":6504,\":records\":1000},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\":total-elements\":6504,\":records\":504},{\":path\":\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\":total-elements\":753,\":records\":753},{\":path\":\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\":total-elements\":271,\":records\":271},{\":path\":\"raw/sdg/electricity-access-2022.json\",\":total-elements\":753,\":records\":753},{\":path\":\"raw/sdg/renewable-final-energy-share-2022.json\",\":total-elements\":271,\":records\":271}]",
      "gapListEntries": "[{\":geo/m49\":\"001\",\":aggregate/name\":\"World\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"002\",\":aggregate/name\":\"Africa\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"005\",\":aggregate/name\":\"South America\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"009\",\":aggregate/name\":\"Oceania\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"011\",\":aggregate/name\":\"Western Africa\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"013\",\":aggregate/name\":\"Central America\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"014\",\":aggregate/name\":\"Eastern Africa\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"015\",\":aggregate/name\":\"Northern Africa\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"017\",\":aggregate/name\":\"Middle Africa\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p11.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"018\",\":aggregate/name\":\"Southern Africa\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"019\",\":aggregate/name\":\"Americas\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"021\",\":aggregate/name\":\"Northern America\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"029\",\":aggregate/name\":\"Caribbean\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"030\",\":aggregate/name\":\"Eastern Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"034\",\":aggregate/name\":\"Southern Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"035\",\":aggregate/name\":\"South-Eastern Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"039\",\":aggregate/name\":\"Southern Europe\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"053\",\":aggregate/name\":\"Australia and New Zealand\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p1.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"054\",\":aggregate/name\":\"Melanesia\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"057\",\":aggregate/name\":\"Micronesia\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"061\",\":aggregate/name\":\"Polynesia\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"062\",\":aggregate/name\":\"Central and Southern Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"142\",\":aggregate/name\":\"Asia\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"143\",\":aggregate/name\":\"Central Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"145\",\":aggregate/name\":\"Western Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"150\",\":aggregate/name\":\"Europe\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"151\",\":aggregate/name\":\"Eastern Europe\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"154\",\":aggregate/name\":\"Northern Europe\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"155\",\":aggregate/name\":\"Western Europe\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"199\",\":aggregate/name\":\"Least Developed Countries (LDCs)\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"202\",\":aggregate/name\":\"Sub-Saharan Africa\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"412\",\":aggregate/name\":\"Kosovo\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"419\",\":aggregate/name\":\"Latin America and the Caribbean\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"432\",\":aggregate/name\":\"Landlocked developing countries (LLDCs)\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"513\",\":aggregate/name\":\"Europe and Northern America\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"514\",\":aggregate/name\":\"Developed regions (Europe, Cyprus, Israel, Northern America, Japan, Australia & New Zealand)\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"515\",\":aggregate/name\":\"Developing regions\",\":occurrences\":26,\":files\":[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"543\",\":aggregate/name\":\"Oceania (exc. Australia and New Zealand)\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"722\",\":aggregate/name\":\"Small island developing States (SIDS)\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"747\",\":aggregate/name\":\"Northern Africa and Western Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"753\",\":aggregate/name\":\"Eastern and South-Eastern Asia\",\":occurrences\":104,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]},{\":geo/m49\":\"830\",\":aggregate/name\":\"Channel Islands\",\":occurrences\":78,\":files\":[\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\"]}]",
      "gapListResidual": "[]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[0]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p1.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[1]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p10.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[2]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p11.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[3]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[3]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p12.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[4]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[4]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p13.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[5]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[5]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p14.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[6]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[6]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p15.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[7]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[7]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p16.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[8]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[8]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p17.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[9]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[9]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p18.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[10]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[10]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p19.json",
      "totalElements": 18072,
      "records": 72
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[11]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[11]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p2.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[12]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[12]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p3.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[13]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[13]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p4.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[14]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[14]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p5.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[15]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[15]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p6.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[16]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[16]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p7.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[17]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[17]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p8.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[18]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[18]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p9.json",
      "totalElements": 18072,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[19]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[19]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
      "totalElements": 6504,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[20]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[20]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
      "totalElements": 6504,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[21]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[21]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json",
      "totalElements": 6504,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[22]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[22]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
      "totalElements": 6504,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[23]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[23]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
      "totalElements": 6504,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[24]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[24]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
      "totalElements": 6504,
      "records": 1000
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[25]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[25]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
      "totalElements": 6504,
      "records": 504
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[26]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[26]",
      "path": "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
      "totalElements": 753,
      "records": 753
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[27]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[27]",
      "path": "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
      "totalElements": 271,
      "records": 271
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[28]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[28]",
      "path": "raw/sdg/electricity-access-2022.json",
      "totalElements": 753,
      "records": 753
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[29]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/inputs[29]",
      "path": "raw/sdg/renewable-final-energy-share-2022.json",
      "totalElements": 271,
      "records": 271
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[0]",
      "geoM49": "001",
      "aggregateName": "World",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[1]",
      "geoM49": "002",
      "aggregateName": "Africa",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[2]",
      "geoM49": "005",
      "aggregateName": "South America",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[3]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[3]",
      "geoM49": "009",
      "aggregateName": "Oceania",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[4]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[4]",
      "geoM49": "011",
      "aggregateName": "Western Africa",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[5]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[5]",
      "geoM49": "013",
      "aggregateName": "Central America",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[6]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[6]",
      "geoM49": "014",
      "aggregateName": "Eastern Africa",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[7]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[7]",
      "geoM49": "015",
      "aggregateName": "Northern Africa",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[8]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[8]",
      "geoM49": "017",
      "aggregateName": "Middle Africa",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p11.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[9]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[9]",
      "geoM49": "018",
      "aggregateName": "Southern Africa",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[10]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[10]",
      "geoM49": "019",
      "aggregateName": "Americas",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[11]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[11]",
      "geoM49": "021",
      "aggregateName": "Northern America",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[12]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[12]",
      "geoM49": "029",
      "aggregateName": "Caribbean",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[13]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[13]",
      "geoM49": "030",
      "aggregateName": "Eastern Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[14]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[14]",
      "geoM49": "034",
      "aggregateName": "Southern Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[15]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[15]",
      "geoM49": "035",
      "aggregateName": "South-Eastern Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[16]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[16]",
      "geoM49": "039",
      "aggregateName": "Southern Europe",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[17]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[17]",
      "geoM49": "053",
      "aggregateName": "Australia and New Zealand",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p1.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[18]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[18]",
      "geoM49": "054",
      "aggregateName": "Melanesia",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[19]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[19]",
      "geoM49": "057",
      "aggregateName": "Micronesia",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[20]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[20]",
      "geoM49": "061",
      "aggregateName": "Polynesia",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[21]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[21]",
      "geoM49": "062",
      "aggregateName": "Central and Southern Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[22]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[22]",
      "geoM49": "142",
      "aggregateName": "Asia",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[23]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[23]",
      "geoM49": "143",
      "aggregateName": "Central Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[24]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[24]",
      "geoM49": "145",
      "aggregateName": "Western Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[25]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[25]",
      "geoM49": "150",
      "aggregateName": "Europe",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[26]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[26]",
      "geoM49": "151",
      "aggregateName": "Eastern Europe",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[27]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[27]",
      "geoM49": "154",
      "aggregateName": "Northern Europe",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[28]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[28]",
      "geoM49": "155",
      "aggregateName": "Western Europe",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[29]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[29]",
      "geoM49": "199",
      "aggregateName": "Least Developed Countries (LDCs)",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[30]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[30]",
      "geoM49": "202",
      "aggregateName": "Sub-Saharan Africa",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[31]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[31]",
      "geoM49": "412",
      "aggregateName": "Kosovo",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[32]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[32]",
      "geoM49": "419",
      "aggregateName": "Latin America and the Caribbean",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[33]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[33]",
      "geoM49": "432",
      "aggregateName": "Landlocked developing countries (LLDCs)",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[34]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[34]",
      "geoM49": "513",
      "aggregateName": "Europe and Northern America",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[35]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[35]",
      "geoM49": "514",
      "aggregateName": "Developed regions (Europe, Cyprus, Israel, Northern America, Japan, Australia & New Zealand)",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[36]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[36]",
      "geoM49": "515",
      "aggregateName": "Developing regions",
      "occurrences": 26,
      "files": "[\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[37]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[37]",
      "geoM49": "543",
      "aggregateName": "Oceania (exc. Australia and New Zealand)",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[38]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[38]",
      "geoM49": "722",
      "aggregateName": "Small island developing States (SIDS)",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[39]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[39]",
      "geoM49": "747",
      "aggregateName": "Northern Africa and Western Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[40]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[40]",
      "geoM49": "753",
      "aggregateName": "Eastern and South-Eastern Asia",
      "occurrences": 104,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\",\"raw/sdg/renewable-final-energy-share-2022.json\"]"
    }
  },
  {
    "objectApiName": "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[41]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/sdg-aggregates-without-iso3.edn#:gap-list/entries[41]",
      "geoM49": "830",
      "aggregateName": "Channel Islands",
      "occurrences": 78,
      "files": "[\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\"raw/sdg/electricity-access-2022.json\"]"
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
          "ns": "gap-list",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "un-sdg-aggregates-without-iso3"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "gap-list",
          "name": "note"
        },
        "Committed SDG observation areas that have no ISO3 mapping in derived/m49-iso3.edn (M49 regional aggregates plus Kosovo 412). Self-made list; never guess an ISO3. Depends on AWAI-3805 (M49 pin) for mapping stability."
      ],
      [
        {
          "$edn": "kw",
          "ns": "gap-list",
          "name": "source-domain"
        },
        "unstats.un.org"
      ],
      [
        {
          "$edn": "kw",
          "ns": "gap-list",
          "name": "crosswalk"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "path"
              },
              "derived/m49-iso3.edn"
            ],
            [
              {
                "$edn": "kw",
                "name": "retrieved-at"
              },
              "2026-07-10"
            ],
            [
              {
                "$edn": "kw",
                "name": "entries"
              },
              248
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "gap-list",
          "name": "inputs"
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
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p10.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p11.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p12.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p13.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p14.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p15.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p16.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p17.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p18.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p19.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  72
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p2.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p3.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p4.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p5.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p6.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p7.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p8.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p9.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  1000
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  504
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg/2026-11-21/electricity-access-2022.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  753
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  753
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  271
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  271
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg/electricity-access-2022.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  753
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  753
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg/renewable-final-energy-share-2022.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  271
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records"
                  },
                  271
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "gap-list",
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
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "World"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p18.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "005"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "South America"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p15.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "009"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Oceania"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p13.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "011"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Western Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p18.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "013"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Central America"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p3.json",
                      "raw/sdg-series/electricity-access-2000-2023.p4.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "014"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Eastern Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p5.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "015"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Northern Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p12.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "017"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Middle Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p11.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "018"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Southern Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p16.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "019"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Americas"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "021"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Northern America"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p12.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "029"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Caribbean"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p3.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "030"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Eastern Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p5.json",
                      "raw/sdg-series/electricity-access-2000-2023.p6.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "034"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Southern Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p16.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "035"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "South-Eastern Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p15.json",
                      "raw/sdg-series/electricity-access-2000-2023.p16.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "039"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Southern Europe"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p16.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "053"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Australia and New Zealand"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p1.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "054"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Melanesia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "057"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Micronesia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "061"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Polynesia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "062"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Central and Southern Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p4.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "142"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "143"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Central Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p4.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "145"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Western Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p18.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "150"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Europe"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p6.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "151"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Eastern Europe"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p6.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "154"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Northern Europe"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p12.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "155"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Western Europe"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p18.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "199"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Least Developed Countries (LDCs)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p9.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "202"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Sub-Saharan Africa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p16.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "412"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Kosovo"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "419"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Latin America and the Caribbean"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p9.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "432"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Landlocked developing countries (LLDCs)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p9.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "513"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Europe and Northern America"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p6.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "514"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Developed regions (Europe, Cyprus, Israel, Northern America, Japan, Australia & New Zealand)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "515"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Developing regions"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  26
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "543"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Oceania (exc. Australia and New Zealand)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p13.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "722"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Small island developing States (SIDS)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p15.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "747"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Northern Africa and Western Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p12.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "753"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Eastern and South-Eastern Asia"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  104
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p5.json",
                      "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json",
                      "raw/sdg/renewable-final-energy-share-2022.json"
                    ]
                  }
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
                  "830"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "aggregate",
                    "name": "name"
                  },
                  "Channel Islands"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "occurrences"
                  },
                  78
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "files"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "raw/sdg-series/electricity-access-2000-2023.p4.json",
                      "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
                      "raw/sdg/electricity-access-2022.json"
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "gap-list",
          "name": "residual"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ]
    ]
  }
] as const;
