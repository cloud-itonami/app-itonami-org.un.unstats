// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-org.un.unstats
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: storage/cid-manifest.edn (namespace: manifest)
export const objStorageCidManifestRecord = defineObject({
  apiName: "StorageCidManifestRecord",
  displayName: "StorageCidManifest Record",
  pluralDisplayName: "StorageCidManifest Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    manifestVersion: integer, // :manifest/version
    cid: string, // :cid
    files: string, // :files
  },
});

// Source: storage/cid-manifest.edn (namespace: :files)
export const objStorageCidManifestFilesItem = defineObject({
  apiName: "StorageCidManifestFilesItem",
  displayName: "StorageCidManifest :files Item",
  pluralDisplayName: "StorageCidManifest :files Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    bytes: integer, // :bytes
    sha256: string, // :sha256
    cid: string, // :cid
  },
});

// Source: raw/source-catalog.edn (namespace: catalog)
export const objRawSourceCatalogRecord = defineObject({
  apiName: "RawSourceCatalogRecord",
  displayName: "RawSourceCatalog Record",
  pluralDisplayName: "RawSourceCatalog Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    catalogId: string, // :catalog/id
    catalogSourceDomain: string, // :catalog/source-domain
    catalogRetrievedAt: string, // :catalog/retrieved-at
    sources: string, // :sources
    projectionNote: string, // :projection-note
    consumers: string, // :consumers
    series: string, // :series
    snapshots: string, // :snapshots
  },
});

// Source: raw/source-catalog.edn (namespace: :sources)
export const objRawSourceCatalogSourcesItem = defineObject({
  apiName: "RawSourceCatalogSourcesItem",
  displayName: "RawSourceCatalog :sources Item",
  pluralDisplayName: "RawSourceCatalog :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    observationYear: integer, // :observation-year
    path: string, // :path
    sha256: string, // :sha256
    projectionFilter: string, // :projection-filter
    reference: string, // :reference
    url: string, // :url
    derivedPath: string, // :derived-path
  },
});

// Source: raw/source-catalog.edn (namespace: :consumers)
export const objRawSourceCatalogConsumersItem = defineObject({
  apiName: "RawSourceCatalogConsumersItem",
  displayName: "RawSourceCatalog :consumers Item",
  pluralDisplayName: "RawSourceCatalog :consumers Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    consumerId: string, // :consumer/id
    repository: string, // :repository
    revision: string, // :revision
    observedAt: string, // :observed-at
    reads: string, // :reads
    note: string, // :note
  },
});

// Source: raw/source-catalog.edn (namespace: :series)
export const objRawSourceCatalogSeriesItem = defineObject({
  apiName: "RawSourceCatalogSeriesItem",
  displayName: "RawSourceCatalog :series Item",
  pluralDisplayName: "RawSourceCatalog :series Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    url: string, // :url
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    retrievedAt: string, // :retrieved-at
  },
});

// Source: raw/source-catalog.edn (namespace: :snapshots)
export const objRawSourceCatalogSnapshotsItem = defineObject({
  apiName: "RawSourceCatalogSnapshotsItem",
  displayName: "RawSourceCatalog :snapshots Item",
  pluralDisplayName: "RawSourceCatalog :snapshots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reference: string, // :reference
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    url: string, // :url
    retrievedAt: string, // :retrieved-at
    derivedPath: string, // :derived-path
    indicator: string, // :indicator
    series: string, // :series
    observationYear: integer, // :observation-year
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    projectionFilter: string, // :projection-filter
  },
});

// Source: test/fixtures/catalog-pass/raw/source-catalog.edn (namespace: catalog)
export const objRawSourceCatalogRecord2 = defineObject({
  apiName: "RawSourceCatalogRecord2",
  displayName: "RawSourceCatalog Record",
  pluralDisplayName: "RawSourceCatalog Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    catalogId: string, // :catalog/id
    catalogNote: string, // :catalog/note
    sources: string, // :sources
    series: string, // :series
    snapshots: string, // :snapshots
  },
});

// Source: test/fixtures/catalog-pass/raw/source-catalog.edn (namespace: :series)
export const objRawSourceCatalogSeriesItem2 = defineObject({
  apiName: "RawSourceCatalogSeriesItem2",
  displayName: "RawSourceCatalog :series Item",
  pluralDisplayName: "RawSourceCatalog :series Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    url: string, // :url
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    retrievedAt: string, // :retrieved-at
  },
});

// Source: test/fixtures/catalog-pass/raw/source-catalog.edn (namespace: :snapshots)
export const objRawSourceCatalogSnapshotsItem2 = defineObject({
  apiName: "RawSourceCatalogSnapshotsItem2",
  displayName: "RawSourceCatalog :snapshots Item",
  pluralDisplayName: "RawSourceCatalog :snapshots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reference: string, // :reference
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    url: string, // :url
    retrievedAt: string, // :retrieved-at
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
  },
});

// Source: test/fixtures/catalog-tamper/raw/source-catalog.edn (namespace: catalog)
export const objRawSourceCatalogRecord3 = defineObject({
  apiName: "RawSourceCatalogRecord3",
  displayName: "RawSourceCatalog Record",
  pluralDisplayName: "RawSourceCatalog Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    catalogId: string, // :catalog/id
    catalogNote: string, // :catalog/note
    sources: string, // :sources
    series: string, // :series
    snapshots: string, // :snapshots
  },
});

// Source: test/fixtures/catalog-tamper/raw/source-catalog.edn (namespace: :series)
export const objRawSourceCatalogSeriesItem3 = defineObject({
  apiName: "RawSourceCatalogSeriesItem3",
  displayName: "RawSourceCatalog :series Item",
  pluralDisplayName: "RawSourceCatalog :series Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    url: string, // :url
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    retrievedAt: string, // :retrieved-at
  },
});

// Source: test/fixtures/catalog-tamper/raw/source-catalog.edn (namespace: :snapshots)
export const objRawSourceCatalogSnapshotsItem3 = defineObject({
  apiName: "RawSourceCatalogSnapshotsItem3",
  displayName: "RawSourceCatalog :snapshots Item",
  pluralDisplayName: "RawSourceCatalog :snapshots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reference: string, // :reference
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    url: string, // :url
    retrievedAt: string, // :retrieved-at
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
  },
});

// Source: test/fixtures/catalog-unlisted/raw/source-catalog.edn (namespace: catalog)
export const objRawSourceCatalogRecord4 = defineObject({
  apiName: "RawSourceCatalogRecord4",
  displayName: "RawSourceCatalog Record",
  pluralDisplayName: "RawSourceCatalog Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    catalogId: string, // :catalog/id
    catalogNote: string, // :catalog/note
    sources: string, // :sources
    series: string, // :series
    snapshots: string, // :snapshots
  },
});

// Source: test/fixtures/catalog-unlisted/raw/source-catalog.edn (namespace: :series)
export const objRawSourceCatalogSeriesItem4 = defineObject({
  apiName: "RawSourceCatalogSeriesItem4",
  displayName: "RawSourceCatalog :series Item",
  pluralDisplayName: "RawSourceCatalog :series Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    url: string, // :url
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    retrievedAt: string, // :retrieved-at
  },
});

// Source: test/fixtures/catalog-unlisted/raw/source-catalog.edn (namespace: :snapshots)
export const objRawSourceCatalogSnapshotsItem4 = defineObject({
  apiName: "RawSourceCatalogSnapshotsItem4",
  displayName: "RawSourceCatalog :snapshots Item",
  pluralDisplayName: "RawSourceCatalog :snapshots Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reference: string, // :reference
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    url: string, // :url
    retrievedAt: string, // :retrieved-at
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
  },
});

// Source: test/fixtures/series-missing-page/catalog.edn (namespace: catalog)
export const objSeriesMissingPageCatalogRecord = defineObject({
  apiName: "SeriesMissingPageCatalogRecord",
  displayName: "SeriesMissingPageCatalog Record",
  pluralDisplayName: "SeriesMissingPageCatalog Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    catalogId: string, // :catalog/id
    catalogNote: string, // :catalog/note
    sources: string, // :sources
    series: string, // :series
    snapshots: string, // :snapshots
  },
});

// Source: test/fixtures/series-missing-page/catalog.edn (namespace: :series)
export const objSeriesMissingPageCatalogSeriesItem = defineObject({
  apiName: "SeriesMissingPageCatalogSeriesItem",
  displayName: "SeriesMissingPageCatalog :series Item",
  pluralDisplayName: "SeriesMissingPageCatalog :series Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    url: string, // :url
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    retrievedAt: string, // :retrieved-at
  },
});

// Source: test/fixtures/series-pass/catalog.edn (namespace: catalog)
export const objSeriesPassCatalogRecord = defineObject({
  apiName: "SeriesPassCatalogRecord",
  displayName: "SeriesPassCatalog Record",
  pluralDisplayName: "SeriesPassCatalog Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    catalogId: string, // :catalog/id
    catalogNote: string, // :catalog/note
    sources: string, // :sources
    series: string, // :series
    snapshots: string, // :snapshots
  },
});

// Source: test/fixtures/series-pass/catalog.edn (namespace: :series)
export const objSeriesPassCatalogSeriesItem = defineObject({
  apiName: "SeriesPassCatalogSeriesItem",
  displayName: "SeriesPassCatalog :series Item",
  pluralDisplayName: "SeriesPassCatalog :series Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    indicator: string, // :indicator
    series: string, // :series
    timePeriod: string, // :time-period
    pageNumber: integer, // :page-number
    totalPages: integer, // :total-pages
    totalElements: integer, // :total-elements
    url: string, // :url
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    retrievedAt: string, // :retrieved-at
  },
});

// Source: README.edn (namespace: README)
export const objReadmeRecord = defineObject({
  apiName: "ReadmeRecord",
  displayName: "Readme Record",
  pluralDisplayName: "Readme Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    repository: string, // :repository
    kind: string, // :kind
    storage: string, // :storage
    boundary: string, // :boundary
    migration: string, // :migration
  },
});

// Source: derived/2026-11-21/DIFF.edn (namespace: diff)
export const objObj20261121DiffRecord = defineObject({
  apiName: "Obj20261121DiffRecord",
  displayName: "Obj20261121Diff Record",
  pluralDisplayName: "Obj20261121Diff Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    diffId: string, // :diff/id
    diffNote: string, // :diff/note
    diffSources: string, // :diff/sources
    crosswalk: string, // :crosswalk
    sdg: string, // :sdg
  },
});

// Source: derived/2026-11-21/DIFF.edn (namespace: :sdg)
export const objObj20261121DiffSdgItem = defineObject({
  apiName: "Obj20261121DiffSdgItem",
  displayName: "Obj20261121Diff :sdg Item",
  pluralDisplayName: "Obj20261121Diff :sdg Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    series: string, // :series
    new: string, // :new
    areaCodesValueDiffer: string, // :area-codes-value-differ
    areaCodesOnlyInOld: string, // :area-codes-only-in-old
    areaCodesValueDifferCount: integer, // :area-codes-value-differ-count
    indicator: string, // :indicator
    areaCodesOnlyInNew: string, // :area-codes-only-in-new
    recordsValueDifferCount: integer, // :records-value-differ-count
    old: string, // :old
    recordsNonValueFieldDiffer: string, // :records-non-value-field-differ
  },
});

// Source: derived/2026-11-21/m49-iso3.edn (namespace: crosswalk)
export const objObj20261121M49Iso3Record = defineObject({
  apiName: "Obj20261121M49Iso3Record",
  displayName: "Obj20261121M49Iso3 Record",
  pluralDisplayName: "Obj20261121M49Iso3 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    crosswalkId: string, // :crosswalk/id
    crosswalkSource: string, // :crosswalk/source
    crosswalkSourceUrl: string, // :crosswalk/source-url
    crosswalkRetrievedAt: string, // :crosswalk/retrieved-at
    crosswalkEntries: string, // :crosswalk/entries
  },
});

// Source: derived/2026-11-21/m49-iso3.edn (namespace: :crosswalk/entries)
export const objObj20261121M49Iso3CrosswalkEntriesItem = defineObject({
  apiName: "Obj20261121M49Iso3CrosswalkEntriesItem",
  displayName: "Obj20261121M49Iso3 :crosswalk/entries Item",
  pluralDisplayName: "Obj20261121M49Iso3 :crosswalk/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    geoM49: string, // :geo/m49
    countryIso3: string, // :country/iso3
    countryName: string, // :country/name
  },
});

// Source: derived/m49-iso3.edn (namespace: crosswalk)
export const objDerivedM49Iso3Record = defineObject({
  apiName: "DerivedM49Iso3Record",
  displayName: "DerivedM49Iso3 Record",
  pluralDisplayName: "DerivedM49Iso3 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    crosswalkId: string, // :crosswalk/id
    crosswalkSource: string, // :crosswalk/source
    crosswalkSourceUrl: string, // :crosswalk/source-url
    crosswalkRetrievedAt: string, // :crosswalk/retrieved-at
    crosswalkEntries: string, // :crosswalk/entries
  },
});

// Source: derived/m49-iso3.edn (namespace: :crosswalk/entries)
export const objDerivedM49Iso3CrosswalkEntriesItem = defineObject({
  apiName: "DerivedM49Iso3CrosswalkEntriesItem",
  displayName: "DerivedM49Iso3 :crosswalk/entries Item",
  pluralDisplayName: "DerivedM49Iso3 :crosswalk/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    geoM49: string, // :geo/m49
    countryIso3: string, // :country/iso3
    countryName: string, // :country/name
  },
});

// Source: derived/sdg-aggregates-without-iso3.edn (namespace: gap-list)
export const objDerivedSdgAggregatesWithoutIso3Record = defineObject({
  apiName: "DerivedSdgAggregatesWithoutIso3Record",
  displayName: "DerivedSdgAggregatesWithoutIso3 Record",
  pluralDisplayName: "DerivedSdgAggregatesWithoutIso3 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gapListId: string, // :gap-list/id
    gapListNote: string, // :gap-list/note
    gapListSourceDomain: string, // :gap-list/source-domain
    gapListCrosswalk: string, // :gap-list/crosswalk
    gapListInputs: string, // :gap-list/inputs
    gapListEntries: string, // :gap-list/entries
    gapListResidual: string, // :gap-list/residual
  },
});

// Source: derived/sdg-aggregates-without-iso3.edn (namespace: :gap-list/inputs)
export const objDerivedSdgAggregatesWithoutIso3GapListInputsItem = defineObject({
  apiName: "DerivedSdgAggregatesWithoutIso3GapListInputsItem",
  displayName: "DerivedSdgAggregatesWithoutIso3 :gap-list/inputs Item",
  pluralDisplayName: "DerivedSdgAggregatesWithoutIso3 :gap-list/inputs Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    totalElements: integer, // :total-elements
    records: integer, // :records
  },
});

// Source: derived/sdg-aggregates-without-iso3.edn (namespace: :gap-list/entries)
export const objDerivedSdgAggregatesWithoutIso3GapListEntriesItem = defineObject({
  apiName: "DerivedSdgAggregatesWithoutIso3GapListEntriesItem",
  displayName: "DerivedSdgAggregatesWithoutIso3 :gap-list/entries Item",
  pluralDisplayName: "DerivedSdgAggregatesWithoutIso3 :gap-list/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    geoM49: string, // :geo/m49
    aggregateName: string, // :aggregate/name
    occurrences: integer, // :occurrences
    files: string, // :files
  },
});

// Source: storage/byte-corrections.edn (namespace: corrections)
export const objStorageByteCorrectionsRecord = defineObject({
  apiName: "StorageByteCorrectionsRecord",
  displayName: "StorageByteCorrections Record",
  pluralDisplayName: "StorageByteCorrections Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    correctionsId: string, // :corrections/id
    correctionsNote: string, // :corrections/note
    correctionsEntries: string, // :corrections/entries
  },
});

// Source: storage/byte-corrections.edn (namespace: :corrections/entries)
export const objStorageByteCorrectionsCorrectionsEntriesItem = defineObject({
  apiName: "StorageByteCorrectionsCorrectionsEntriesItem",
  displayName: "StorageByteCorrections :corrections/entries Item",
  pluralDisplayName: "StorageByteCorrections :corrections/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    old: string, // :old
    new: string, // :new
    change: string, // :change
  },
});

// Source: test/fixtures/attribution/bad.edn (namespace: fixture)
export const objAttributionBadRecord = defineObject({
  apiName: "AttributionBadRecord",
  displayName: "AttributionBad Record",
  pluralDisplayName: "AttributionBad Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/empty-date.edn (namespace: fixture)
export const objAttributionEmptyDateRecord = defineObject({
  apiName: "AttributionEmptyDateRecord",
  displayName: "AttributionEmptyDate Record",
  pluralDisplayName: "AttributionEmptyDate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    retrievedAt: string, // :retrieved-at
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/good.edn (namespace: fixture)
export const objAttributionGoodRecord = defineObject({
  apiName: "AttributionGoodRecord",
  displayName: "AttributionGood Record",
  pluralDisplayName: "AttributionGood Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    retrievedAt: string, // :retrieved-at
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/invalid-date.edn (namespace: fixture)
export const objAttributionInvalidDateRecord = defineObject({
  apiName: "AttributionInvalidDateRecord",
  displayName: "AttributionInvalidDate Record",
  pluralDisplayName: "AttributionInvalidDate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    retrievedAt: string, // :retrieved-at
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/missing-date.edn (namespace: fixture)
export const objAttributionMissingDateRecord = defineObject({
  apiName: "AttributionMissingDateRecord",
  displayName: "AttributionMissingDate Record",
  pluralDisplayName: "AttributionMissingDate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/mixed-sources.edn (namespace: fixture)
export const objAttributionMixedSourcesRecord = defineObject({
  apiName: "AttributionMixedSourcesRecord",
  displayName: "AttributionMixedSources Record",
  pluralDisplayName: "AttributionMixedSources Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    sources: string, // :sources
  },
});

// Source: test/fixtures/attribution/mixed-sources.edn (namespace: :sources)
export const objAttributionMixedSourcesSourcesItem = defineObject({
  apiName: "AttributionMixedSourcesSourcesItem",
  displayName: "AttributionMixedSources :sources Item",
  pluralDisplayName: "AttributionMixedSources :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    source: string, // :source
    retrievedAt: string, // :retrieved-at
  },
});

// Source: test/fixtures/attribution/nil-date.edn (namespace: fixture)
export const objAttributionNilDateRecord = defineObject({
  apiName: "AttributionNilDateRecord",
  displayName: "AttributionNilDate Record",
  pluralDisplayName: "AttributionNilDate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    retrievedAt: string, // :retrieved-at
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/parent-missing-child-dated.edn (namespace: fixture)
export const objAttributionParentMissingChildDatedRecord = defineObject({
  apiName: "AttributionParentMissingChildDatedRecord",
  displayName: "AttributionParentMissingChildDated Record",
  pluralDisplayName: "AttributionParentMissingChildDated Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    sub: string, // :sub
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/same-source-nested.edn (namespace: fixture)
export const objAttributionSameSourceNestedRecord = defineObject({
  apiName: "AttributionSameSourceNestedRecord",
  displayName: "AttributionSameSourceNested Record",
  pluralDisplayName: "AttributionSameSourceNested Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    meta: string, // :meta
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/unrelated-access-key.edn (namespace: fixture)
export const objAttributionUnrelatedAccessKeyRecord = defineObject({
  apiName: "AttributionUnrelatedAccessKeyRecord",
  displayName: "AttributionUnrelatedAccessKey Record",
  pluralDisplayName: "AttributionUnrelatedAccessKey Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    retrievedAt: string, // :retrieved-at
    accessibilityReview: string, // :accessibility-review
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/unrelated-date.edn (namespace: fixture)
export const objAttributionUnrelatedDateRecord = defineObject({
  apiName: "AttributionUnrelatedDateRecord",
  displayName: "AttributionUnrelatedDate Record",
  pluralDisplayName: "AttributionUnrelatedDate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    built: string, // :built
    entries: string, // :entries
  },
});

// Source: test/fixtures/attribution/wrong-type-date.edn (namespace: fixture)
export const objAttributionWrongTypeDateRecord = defineObject({
  apiName: "AttributionWrongTypeDateRecord",
  displayName: "AttributionWrongTypeDate Record",
  pluralDisplayName: "AttributionWrongTypeDate Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fixtureId: string, // :fixture/id
    fixtureNote: string, // :fixture/note
    source: string, // :source
    retrievedAt: integer, // :retrieved-at
    entries: string, // :entries
  },
});

// Source: test/fixtures/crosswalk/pinned.edn (namespace: crosswalk)
export const objCrosswalkPinnedRecord = defineObject({
  apiName: "CrosswalkPinnedRecord",
  displayName: "CrosswalkPinned Record",
  pluralDisplayName: "CrosswalkPinned Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    crosswalkId: string, // :crosswalk/id
    crosswalkNote: string, // :crosswalk/note
    crosswalkRetrievedAt: string, // :crosswalk/retrieved-at
    crosswalkEntries: string, // :crosswalk/entries
  },
});

// Source: test/fixtures/crosswalk/pinned.edn (namespace: :crosswalk/entries)
export const objCrosswalkPinnedCrosswalkEntriesItem = defineObject({
  apiName: "CrosswalkPinnedCrosswalkEntriesItem",
  displayName: "CrosswalkPinned :crosswalk/entries Item",
  pluralDisplayName: "CrosswalkPinned :crosswalk/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    geoM49: string, // :geo/m49
    countryIso3: string, // :country/iso3
    countryName: string, // :country/name
  },
});

// Source: test/fixtures/crosswalk/recorded.edn (namespace: crosswalk)
export const objCrosswalkRecordedRecord = defineObject({
  apiName: "CrosswalkRecordedRecord",
  displayName: "CrosswalkRecorded Record",
  pluralDisplayName: "CrosswalkRecorded Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    crosswalkId: string, // :crosswalk/id
    crosswalkNote: string, // :crosswalk/note
    crosswalkRetrievedAt: string, // :crosswalk/retrieved-at
    crosswalkEntries: string, // :crosswalk/entries
  },
});

// Source: test/fixtures/crosswalk/recorded.edn (namespace: :crosswalk/entries)
export const objCrosswalkRecordedCrosswalkEntriesItem = defineObject({
  apiName: "CrosswalkRecordedCrosswalkEntriesItem",
  displayName: "CrosswalkRecorded :crosswalk/entries Item",
  pluralDisplayName: "CrosswalkRecorded :crosswalk/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    geoM49: string, // :geo/m49
    countryIso3: string, // :country/iso3
    countryName: string, // :country/name
  },
});

// Source: test/fixtures/crosswalk/swapped.edn (namespace: crosswalk)
export const objCrosswalkSwappedRecord = defineObject({
  apiName: "CrosswalkSwappedRecord",
  displayName: "CrosswalkSwapped Record",
  pluralDisplayName: "CrosswalkSwapped Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    crosswalkId: string, // :crosswalk/id
    crosswalkNote: string, // :crosswalk/note
    crosswalkRetrievedAt: string, // :crosswalk/retrieved-at
    crosswalkEntries: string, // :crosswalk/entries
  },
});

// Source: test/fixtures/crosswalk/swapped.edn (namespace: :crosswalk/entries)
export const objCrosswalkSwappedCrosswalkEntriesItem = defineObject({
  apiName: "CrosswalkSwappedCrosswalkEntriesItem",
  displayName: "CrosswalkSwapped :crosswalk/entries Item",
  pluralDisplayName: "CrosswalkSwapped :crosswalk/entries Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    geoM49: string, // :geo/m49
    countryIso3: string, // :country/iso3
    countryName: string, // :country/name
  },
});

// Source: test/fixtures/license/clean/pending.edn (namespace: pending)
export const objCleanPendingEntry = defineObject({
  apiName: "CleanPendingEntry",
  displayName: "CleanPending Entry",
  pluralDisplayName: "CleanPending Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    payloadJson: string, // :osdk/payload
  },
});

// Source: test/fixtures/license/missing-declared/pending.edn (namespace: pending)
export const objMissingDeclaredPendingEntry = defineObject({
  apiName: "MissingDeclaredPendingEntry",
  displayName: "MissingDeclaredPending Entry",
  pluralDisplayName: "MissingDeclaredPending Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    payloadJson: string, // :osdk/payload
  },
});

// Source: test/fixtures/license/missing-dir/pending.edn (namespace: pending)
export const objMissingDirPendingEntry = defineObject({
  apiName: "MissingDirPendingEntry",
  displayName: "MissingDirPending Entry",
  pluralDisplayName: "MissingDirPending Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    payloadJson: string, // :osdk/payload
  },
});

// Source: test/fixtures/license/undeclared-marked/pending.edn (namespace: pending)
export const objUndeclaredMarkedPendingEntry = defineObject({
  apiName: "UndeclaredMarkedPendingEntry",
  displayName: "UndeclaredMarkedPending Entry",
  pluralDisplayName: "UndeclaredMarkedPending Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    payloadJson: string, // :osdk/payload
  },
});

// ── Directed Links (55) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestRecord" } },
  toMany: { object: objStorageCidManifestRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-files-item-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestFilesItem" } },
  toMany: { object: objStorageCidManifestFilesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-raw-source-catalog-record-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogRecord" } },
  toMany: { object: objRawSourceCatalogRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-raw-source-catalog-sources-item-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSourcesItem" } },
  toMany: { object: objRawSourceCatalogSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-raw-source-catalog-consumers-item-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogConsumersItem" } },
  toMany: { object: objRawSourceCatalogConsumersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-raw-source-catalog-series-item-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSeriesItem" } },
  toMany: { object: objRawSourceCatalogSeriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-raw-source-catalog-snapshots-item-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSnapshotsItem" } },
  toMany: { object: objRawSourceCatalogSnapshotsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-raw-source-catalog-record2-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogRecord2" } },
  toMany: { object: objRawSourceCatalogRecord2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-raw-source-catalog-series-item2-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSeriesItem2" } },
  toMany: { object: objRawSourceCatalogSeriesItem2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-raw-source-catalog-snapshots-item2-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSnapshotsItem2" } },
  toMany: { object: objRawSourceCatalogSnapshotsItem2, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-raw-source-catalog-record3-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogRecord3" } },
  toMany: { object: objRawSourceCatalogRecord3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-raw-source-catalog-series-item3-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSeriesItem3" } },
  toMany: { object: objRawSourceCatalogSeriesItem3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-raw-source-catalog-snapshots-item3-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSnapshotsItem3" } },
  toMany: { object: objRawSourceCatalogSnapshotsItem3, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-raw-source-catalog-record4-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogRecord4" } },
  toMany: { object: objRawSourceCatalogRecord4, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-raw-source-catalog-series-item4-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSeriesItem4" } },
  toMany: { object: objRawSourceCatalogSeriesItem4, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-raw-source-catalog-snapshots-item4-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsRawSourceCatalogSnapshotsItem4" } },
  toMany: { object: objRawSourceCatalogSnapshotsItem4, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-series-missing-page-catalog-record-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeriesMissingPageCatalogRecord" } },
  toMany: { object: objSeriesMissingPageCatalogRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-series-missing-page-catalog-series-item-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeriesMissingPageCatalogSeriesItem" } },
  toMany: { object: objSeriesMissingPageCatalogSeriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-series-pass-catalog-record-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeriesPassCatalogRecord" } },
  toMany: { object: objSeriesPassCatalogRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-series-pass-catalog-series-item-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeriesPassCatalogSeriesItem" } },
  toMany: { object: objSeriesPassCatalogSeriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-readme-record-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsReadmeRecord" } },
  toMany: { object: objReadmeRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-obj20261121-diff-record-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsObj20261121DiffRecord" } },
  toMany: { object: objObj20261121DiffRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-obj20261121-diff-sdg-item-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsObj20261121DiffSdgItem" } },
  toMany: { object: objObj20261121DiffSdgItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-obj20261121-m49-iso3-record-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsObj20261121M49Iso3Record" } },
  toMany: { object: objObj20261121M49Iso3Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-obj20261121-m49-iso3-crosswalk-entries-item-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsObj20261121M49Iso3CrosswalkEntriesItem" } },
  toMany: { object: objObj20261121M49Iso3CrosswalkEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link26 = defineLink({
  apiName: "artifact-to-derived-m49-iso3-record-26",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDerivedM49Iso3Record" } },
  toMany: { object: objDerivedM49Iso3Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link27 = defineLink({
  apiName: "artifact-to-derived-m49-iso3-crosswalk-entries-item-27",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDerivedM49Iso3CrosswalkEntriesItem" } },
  toMany: { object: objDerivedM49Iso3CrosswalkEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link28 = defineLink({
  apiName: "artifact-to-derived-sdg-aggregates-without-iso3-record-28",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDerivedSdgAggregatesWithoutIso3Record" } },
  toMany: { object: objDerivedSdgAggregatesWithoutIso3Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link29 = defineLink({
  apiName: "artifact-to-derived-sdg-aggregates-without-iso3-gap-list-inputs-item-29",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDerivedSdgAggregatesWithoutIso3GapListInputsItem" } },
  toMany: { object: objDerivedSdgAggregatesWithoutIso3GapListInputsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link30 = defineLink({
  apiName: "artifact-to-derived-sdg-aggregates-without-iso3-gap-list-entries-item-30",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDerivedSdgAggregatesWithoutIso3GapListEntriesItem" } },
  toMany: { object: objDerivedSdgAggregatesWithoutIso3GapListEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link31 = defineLink({
  apiName: "artifact-to-storage-byte-corrections-record-31",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageByteCorrectionsRecord" } },
  toMany: { object: objStorageByteCorrectionsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link32 = defineLink({
  apiName: "artifact-to-storage-byte-corrections-corrections-entries-item-32",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageByteCorrectionsCorrectionsEntriesItem" } },
  toMany: { object: objStorageByteCorrectionsCorrectionsEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link33 = defineLink({
  apiName: "artifact-to-attribution-bad-record-33",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionBadRecord" } },
  toMany: { object: objAttributionBadRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link34 = defineLink({
  apiName: "artifact-to-attribution-empty-date-record-34",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionEmptyDateRecord" } },
  toMany: { object: objAttributionEmptyDateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link35 = defineLink({
  apiName: "artifact-to-attribution-good-record-35",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionGoodRecord" } },
  toMany: { object: objAttributionGoodRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link36 = defineLink({
  apiName: "artifact-to-attribution-invalid-date-record-36",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionInvalidDateRecord" } },
  toMany: { object: objAttributionInvalidDateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link37 = defineLink({
  apiName: "artifact-to-attribution-missing-date-record-37",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionMissingDateRecord" } },
  toMany: { object: objAttributionMissingDateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link38 = defineLink({
  apiName: "artifact-to-attribution-mixed-sources-record-38",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionMixedSourcesRecord" } },
  toMany: { object: objAttributionMixedSourcesRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link39 = defineLink({
  apiName: "artifact-to-attribution-mixed-sources-sources-item-39",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionMixedSourcesSourcesItem" } },
  toMany: { object: objAttributionMixedSourcesSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link40 = defineLink({
  apiName: "artifact-to-attribution-nil-date-record-40",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionNilDateRecord" } },
  toMany: { object: objAttributionNilDateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link41 = defineLink({
  apiName: "artifact-to-attribution-parent-missing-child-dated-record-41",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionParentMissingChildDatedRecord" } },
  toMany: { object: objAttributionParentMissingChildDatedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link42 = defineLink({
  apiName: "artifact-to-attribution-same-source-nested-record-42",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionSameSourceNestedRecord" } },
  toMany: { object: objAttributionSameSourceNestedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link43 = defineLink({
  apiName: "artifact-to-attribution-unrelated-access-key-record-43",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionUnrelatedAccessKeyRecord" } },
  toMany: { object: objAttributionUnrelatedAccessKeyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link44 = defineLink({
  apiName: "artifact-to-attribution-unrelated-date-record-44",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionUnrelatedDateRecord" } },
  toMany: { object: objAttributionUnrelatedDateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link45 = defineLink({
  apiName: "artifact-to-attribution-wrong-type-date-record-45",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAttributionWrongTypeDateRecord" } },
  toMany: { object: objAttributionWrongTypeDateRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link46 = defineLink({
  apiName: "artifact-to-crosswalk-pinned-record-46",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCrosswalkPinnedRecord" } },
  toMany: { object: objCrosswalkPinnedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link47 = defineLink({
  apiName: "artifact-to-crosswalk-pinned-crosswalk-entries-item-47",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCrosswalkPinnedCrosswalkEntriesItem" } },
  toMany: { object: objCrosswalkPinnedCrosswalkEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link48 = defineLink({
  apiName: "artifact-to-crosswalk-recorded-record-48",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCrosswalkRecordedRecord" } },
  toMany: { object: objCrosswalkRecordedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link49 = defineLink({
  apiName: "artifact-to-crosswalk-recorded-crosswalk-entries-item-49",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCrosswalkRecordedCrosswalkEntriesItem" } },
  toMany: { object: objCrosswalkRecordedCrosswalkEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link50 = defineLink({
  apiName: "artifact-to-crosswalk-swapped-record-50",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCrosswalkSwappedRecord" } },
  toMany: { object: objCrosswalkSwappedRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link51 = defineLink({
  apiName: "artifact-to-crosswalk-swapped-crosswalk-entries-item-51",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCrosswalkSwappedCrosswalkEntriesItem" } },
  toMany: { object: objCrosswalkSwappedCrosswalkEntriesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link52 = defineLink({
  apiName: "artifact-to-clean-pending-entry-52",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCleanPendingEntry" } },
  toMany: { object: objCleanPendingEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link53 = defineLink({
  apiName: "artifact-to-missing-declared-pending-entry-53",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMissingDeclaredPendingEntry" } },
  toMany: { object: objMissingDeclaredPendingEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link54 = defineLink({
  apiName: "artifact-to-missing-dir-pending-entry-54",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMissingDirPendingEntry" } },
  toMany: { object: objMissingDirPendingEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link55 = defineLink({
  apiName: "artifact-to-undeclared-marked-pending-entry-55",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsUndeclaredMarkedPendingEntry" } },
  toMany: { object: objUndeclaredMarkedPendingEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createStorageCidManifestRecord = defineCreateObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "create-storage-cid-manifest-record",
  displayName: "Create StorageCidManifest Record",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestRecord = defineModifyObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "modify-storage-cid-manifest-record",
  displayName: "Modify StorageCidManifest Record",
});
export const createStorageCidManifestFilesItem = defineCreateObjectAction({
  objectType: objStorageCidManifestFilesItem,
  apiName: "create-storage-cid-manifest-files-item",
  displayName: "Create StorageCidManifest :files Item",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestFilesItem = defineModifyObjectAction({
  objectType: objStorageCidManifestFilesItem,
  apiName: "modify-storage-cid-manifest-files-item",
  displayName: "Modify StorageCidManifest :files Item",
});
export const createRawSourceCatalogRecord = defineCreateObjectAction({
  objectType: objRawSourceCatalogRecord,
  apiName: "create-raw-source-catalog-record",
  displayName: "Create RawSourceCatalog Record",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogRecord = defineModifyObjectAction({
  objectType: objRawSourceCatalogRecord,
  apiName: "modify-raw-source-catalog-record",
  displayName: "Modify RawSourceCatalog Record",
});
export const createRawSourceCatalogSourcesItem = defineCreateObjectAction({
  objectType: objRawSourceCatalogSourcesItem,
  apiName: "create-raw-source-catalog-sources-item",
  displayName: "Create RawSourceCatalog :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSourcesItem = defineModifyObjectAction({
  objectType: objRawSourceCatalogSourcesItem,
  apiName: "modify-raw-source-catalog-sources-item",
  displayName: "Modify RawSourceCatalog :sources Item",
});
export const createRawSourceCatalogConsumersItem = defineCreateObjectAction({
  objectType: objRawSourceCatalogConsumersItem,
  apiName: "create-raw-source-catalog-consumers-item",
  displayName: "Create RawSourceCatalog :consumers Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogConsumersItem = defineModifyObjectAction({
  objectType: objRawSourceCatalogConsumersItem,
  apiName: "modify-raw-source-catalog-consumers-item",
  displayName: "Modify RawSourceCatalog :consumers Item",
});
export const createRawSourceCatalogSeriesItem = defineCreateObjectAction({
  objectType: objRawSourceCatalogSeriesItem,
  apiName: "create-raw-source-catalog-series-item",
  displayName: "Create RawSourceCatalog :series Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSeriesItem = defineModifyObjectAction({
  objectType: objRawSourceCatalogSeriesItem,
  apiName: "modify-raw-source-catalog-series-item",
  displayName: "Modify RawSourceCatalog :series Item",
});
export const createRawSourceCatalogSnapshotsItem = defineCreateObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem,
  apiName: "create-raw-source-catalog-snapshots-item",
  displayName: "Create RawSourceCatalog :snapshots Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSnapshotsItem = defineModifyObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem,
  apiName: "modify-raw-source-catalog-snapshots-item",
  displayName: "Modify RawSourceCatalog :snapshots Item",
});
export const createRawSourceCatalogRecord2 = defineCreateObjectAction({
  objectType: objRawSourceCatalogRecord2,
  apiName: "create-raw-source-catalog-record2",
  displayName: "Create RawSourceCatalog Record",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogRecord2 = defineModifyObjectAction({
  objectType: objRawSourceCatalogRecord2,
  apiName: "modify-raw-source-catalog-record2",
  displayName: "Modify RawSourceCatalog Record",
});
export const createRawSourceCatalogSeriesItem2 = defineCreateObjectAction({
  objectType: objRawSourceCatalogSeriesItem2,
  apiName: "create-raw-source-catalog-series-item2",
  displayName: "Create RawSourceCatalog :series Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSeriesItem2 = defineModifyObjectAction({
  objectType: objRawSourceCatalogSeriesItem2,
  apiName: "modify-raw-source-catalog-series-item2",
  displayName: "Modify RawSourceCatalog :series Item",
});
export const createRawSourceCatalogSnapshotsItem2 = defineCreateObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem2,
  apiName: "create-raw-source-catalog-snapshots-item2",
  displayName: "Create RawSourceCatalog :snapshots Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSnapshotsItem2 = defineModifyObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem2,
  apiName: "modify-raw-source-catalog-snapshots-item2",
  displayName: "Modify RawSourceCatalog :snapshots Item",
});
export const createRawSourceCatalogRecord3 = defineCreateObjectAction({
  objectType: objRawSourceCatalogRecord3,
  apiName: "create-raw-source-catalog-record3",
  displayName: "Create RawSourceCatalog Record",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogRecord3 = defineModifyObjectAction({
  objectType: objRawSourceCatalogRecord3,
  apiName: "modify-raw-source-catalog-record3",
  displayName: "Modify RawSourceCatalog Record",
});
export const createRawSourceCatalogSeriesItem3 = defineCreateObjectAction({
  objectType: objRawSourceCatalogSeriesItem3,
  apiName: "create-raw-source-catalog-series-item3",
  displayName: "Create RawSourceCatalog :series Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSeriesItem3 = defineModifyObjectAction({
  objectType: objRawSourceCatalogSeriesItem3,
  apiName: "modify-raw-source-catalog-series-item3",
  displayName: "Modify RawSourceCatalog :series Item",
});
export const createRawSourceCatalogSnapshotsItem3 = defineCreateObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem3,
  apiName: "create-raw-source-catalog-snapshots-item3",
  displayName: "Create RawSourceCatalog :snapshots Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSnapshotsItem3 = defineModifyObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem3,
  apiName: "modify-raw-source-catalog-snapshots-item3",
  displayName: "Modify RawSourceCatalog :snapshots Item",
});
export const createRawSourceCatalogRecord4 = defineCreateObjectAction({
  objectType: objRawSourceCatalogRecord4,
  apiName: "create-raw-source-catalog-record4",
  displayName: "Create RawSourceCatalog Record",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogRecord4 = defineModifyObjectAction({
  objectType: objRawSourceCatalogRecord4,
  apiName: "modify-raw-source-catalog-record4",
  displayName: "Modify RawSourceCatalog Record",
});
export const createRawSourceCatalogSeriesItem4 = defineCreateObjectAction({
  objectType: objRawSourceCatalogSeriesItem4,
  apiName: "create-raw-source-catalog-series-item4",
  displayName: "Create RawSourceCatalog :series Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSeriesItem4 = defineModifyObjectAction({
  objectType: objRawSourceCatalogSeriesItem4,
  apiName: "modify-raw-source-catalog-series-item4",
  displayName: "Modify RawSourceCatalog :series Item",
});
export const createRawSourceCatalogSnapshotsItem4 = defineCreateObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem4,
  apiName: "create-raw-source-catalog-snapshots-item4",
  displayName: "Create RawSourceCatalog :snapshots Item",
  primaryKeyOption: "userInput",
});
export const modifyRawSourceCatalogSnapshotsItem4 = defineModifyObjectAction({
  objectType: objRawSourceCatalogSnapshotsItem4,
  apiName: "modify-raw-source-catalog-snapshots-item4",
  displayName: "Modify RawSourceCatalog :snapshots Item",
});
export const createSeriesMissingPageCatalogRecord = defineCreateObjectAction({
  objectType: objSeriesMissingPageCatalogRecord,
  apiName: "create-series-missing-page-catalog-record",
  displayName: "Create SeriesMissingPageCatalog Record",
  primaryKeyOption: "userInput",
});
export const modifySeriesMissingPageCatalogRecord = defineModifyObjectAction({
  objectType: objSeriesMissingPageCatalogRecord,
  apiName: "modify-series-missing-page-catalog-record",
  displayName: "Modify SeriesMissingPageCatalog Record",
});
export const createSeriesMissingPageCatalogSeriesItem = defineCreateObjectAction({
  objectType: objSeriesMissingPageCatalogSeriesItem,
  apiName: "create-series-missing-page-catalog-series-item",
  displayName: "Create SeriesMissingPageCatalog :series Item",
  primaryKeyOption: "userInput",
});
export const modifySeriesMissingPageCatalogSeriesItem = defineModifyObjectAction({
  objectType: objSeriesMissingPageCatalogSeriesItem,
  apiName: "modify-series-missing-page-catalog-series-item",
  displayName: "Modify SeriesMissingPageCatalog :series Item",
});
export const createSeriesPassCatalogRecord = defineCreateObjectAction({
  objectType: objSeriesPassCatalogRecord,
  apiName: "create-series-pass-catalog-record",
  displayName: "Create SeriesPassCatalog Record",
  primaryKeyOption: "userInput",
});
export const modifySeriesPassCatalogRecord = defineModifyObjectAction({
  objectType: objSeriesPassCatalogRecord,
  apiName: "modify-series-pass-catalog-record",
  displayName: "Modify SeriesPassCatalog Record",
});
export const createSeriesPassCatalogSeriesItem = defineCreateObjectAction({
  objectType: objSeriesPassCatalogSeriesItem,
  apiName: "create-series-pass-catalog-series-item",
  displayName: "Create SeriesPassCatalog :series Item",
  primaryKeyOption: "userInput",
});
export const modifySeriesPassCatalogSeriesItem = defineModifyObjectAction({
  objectType: objSeriesPassCatalogSeriesItem,
  apiName: "modify-series-pass-catalog-series-item",
  displayName: "Modify SeriesPassCatalog :series Item",
});
export const createReadmeRecord = defineCreateObjectAction({
  objectType: objReadmeRecord,
  apiName: "create-readme-record",
  displayName: "Create Readme Record",
  primaryKeyOption: "userInput",
});
export const modifyReadmeRecord = defineModifyObjectAction({
  objectType: objReadmeRecord,
  apiName: "modify-readme-record",
  displayName: "Modify Readme Record",
});
export const createObj20261121DiffRecord = defineCreateObjectAction({
  objectType: objObj20261121DiffRecord,
  apiName: "create-obj20261121-diff-record",
  displayName: "Create Obj20261121Diff Record",
  primaryKeyOption: "userInput",
});
export const modifyObj20261121DiffRecord = defineModifyObjectAction({
  objectType: objObj20261121DiffRecord,
  apiName: "modify-obj20261121-diff-record",
  displayName: "Modify Obj20261121Diff Record",
});
export const createObj20261121DiffSdgItem = defineCreateObjectAction({
  objectType: objObj20261121DiffSdgItem,
  apiName: "create-obj20261121-diff-sdg-item",
  displayName: "Create Obj20261121Diff :sdg Item",
  primaryKeyOption: "userInput",
});
export const modifyObj20261121DiffSdgItem = defineModifyObjectAction({
  objectType: objObj20261121DiffSdgItem,
  apiName: "modify-obj20261121-diff-sdg-item",
  displayName: "Modify Obj20261121Diff :sdg Item",
});
export const createObj20261121M49Iso3Record = defineCreateObjectAction({
  objectType: objObj20261121M49Iso3Record,
  apiName: "create-obj20261121-m49-iso3-record",
  displayName: "Create Obj20261121M49Iso3 Record",
  primaryKeyOption: "userInput",
});
export const modifyObj20261121M49Iso3Record = defineModifyObjectAction({
  objectType: objObj20261121M49Iso3Record,
  apiName: "modify-obj20261121-m49-iso3-record",
  displayName: "Modify Obj20261121M49Iso3 Record",
});
export const createObj20261121M49Iso3CrosswalkEntriesItem = defineCreateObjectAction({
  objectType: objObj20261121M49Iso3CrosswalkEntriesItem,
  apiName: "create-obj20261121-m49-iso3-crosswalk-entries-item",
  displayName: "Create Obj20261121M49Iso3 :crosswalk/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyObj20261121M49Iso3CrosswalkEntriesItem = defineModifyObjectAction({
  objectType: objObj20261121M49Iso3CrosswalkEntriesItem,
  apiName: "modify-obj20261121-m49-iso3-crosswalk-entries-item",
  displayName: "Modify Obj20261121M49Iso3 :crosswalk/entries Item",
});
export const createDerivedM49Iso3Record = defineCreateObjectAction({
  objectType: objDerivedM49Iso3Record,
  apiName: "create-derived-m49-iso3-record",
  displayName: "Create DerivedM49Iso3 Record",
  primaryKeyOption: "userInput",
});
export const modifyDerivedM49Iso3Record = defineModifyObjectAction({
  objectType: objDerivedM49Iso3Record,
  apiName: "modify-derived-m49-iso3-record",
  displayName: "Modify DerivedM49Iso3 Record",
});
export const createDerivedM49Iso3CrosswalkEntriesItem = defineCreateObjectAction({
  objectType: objDerivedM49Iso3CrosswalkEntriesItem,
  apiName: "create-derived-m49-iso3-crosswalk-entries-item",
  displayName: "Create DerivedM49Iso3 :crosswalk/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyDerivedM49Iso3CrosswalkEntriesItem = defineModifyObjectAction({
  objectType: objDerivedM49Iso3CrosswalkEntriesItem,
  apiName: "modify-derived-m49-iso3-crosswalk-entries-item",
  displayName: "Modify DerivedM49Iso3 :crosswalk/entries Item",
});
export const createDerivedSdgAggregatesWithoutIso3Record = defineCreateObjectAction({
  objectType: objDerivedSdgAggregatesWithoutIso3Record,
  apiName: "create-derived-sdg-aggregates-without-iso3-record",
  displayName: "Create DerivedSdgAggregatesWithoutIso3 Record",
  primaryKeyOption: "userInput",
});
export const modifyDerivedSdgAggregatesWithoutIso3Record = defineModifyObjectAction({
  objectType: objDerivedSdgAggregatesWithoutIso3Record,
  apiName: "modify-derived-sdg-aggregates-without-iso3-record",
  displayName: "Modify DerivedSdgAggregatesWithoutIso3 Record",
});
export const createDerivedSdgAggregatesWithoutIso3GapListInputsItem = defineCreateObjectAction({
  objectType: objDerivedSdgAggregatesWithoutIso3GapListInputsItem,
  apiName: "create-derived-sdg-aggregates-without-iso3-gap-list-inputs-item",
  displayName: "Create DerivedSdgAggregatesWithoutIso3 :gap-list/inputs Item",
  primaryKeyOption: "userInput",
});
export const modifyDerivedSdgAggregatesWithoutIso3GapListInputsItem = defineModifyObjectAction({
  objectType: objDerivedSdgAggregatesWithoutIso3GapListInputsItem,
  apiName: "modify-derived-sdg-aggregates-without-iso3-gap-list-inputs-item",
  displayName: "Modify DerivedSdgAggregatesWithoutIso3 :gap-list/inputs Item",
});
export const createDerivedSdgAggregatesWithoutIso3GapListEntriesItem = defineCreateObjectAction({
  objectType: objDerivedSdgAggregatesWithoutIso3GapListEntriesItem,
  apiName: "create-derived-sdg-aggregates-without-iso3-gap-list-entries-item",
  displayName: "Create DerivedSdgAggregatesWithoutIso3 :gap-list/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyDerivedSdgAggregatesWithoutIso3GapListEntriesItem = defineModifyObjectAction({
  objectType: objDerivedSdgAggregatesWithoutIso3GapListEntriesItem,
  apiName: "modify-derived-sdg-aggregates-without-iso3-gap-list-entries-item",
  displayName: "Modify DerivedSdgAggregatesWithoutIso3 :gap-list/entries Item",
});
export const createStorageByteCorrectionsRecord = defineCreateObjectAction({
  objectType: objStorageByteCorrectionsRecord,
  apiName: "create-storage-byte-corrections-record",
  displayName: "Create StorageByteCorrections Record",
  primaryKeyOption: "userInput",
});
export const modifyStorageByteCorrectionsRecord = defineModifyObjectAction({
  objectType: objStorageByteCorrectionsRecord,
  apiName: "modify-storage-byte-corrections-record",
  displayName: "Modify StorageByteCorrections Record",
});
export const createStorageByteCorrectionsCorrectionsEntriesItem = defineCreateObjectAction({
  objectType: objStorageByteCorrectionsCorrectionsEntriesItem,
  apiName: "create-storage-byte-corrections-corrections-entries-item",
  displayName: "Create StorageByteCorrections :corrections/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyStorageByteCorrectionsCorrectionsEntriesItem = defineModifyObjectAction({
  objectType: objStorageByteCorrectionsCorrectionsEntriesItem,
  apiName: "modify-storage-byte-corrections-corrections-entries-item",
  displayName: "Modify StorageByteCorrections :corrections/entries Item",
});
export const createAttributionBadRecord = defineCreateObjectAction({
  objectType: objAttributionBadRecord,
  apiName: "create-attribution-bad-record",
  displayName: "Create AttributionBad Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionBadRecord = defineModifyObjectAction({
  objectType: objAttributionBadRecord,
  apiName: "modify-attribution-bad-record",
  displayName: "Modify AttributionBad Record",
});
export const createAttributionEmptyDateRecord = defineCreateObjectAction({
  objectType: objAttributionEmptyDateRecord,
  apiName: "create-attribution-empty-date-record",
  displayName: "Create AttributionEmptyDate Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionEmptyDateRecord = defineModifyObjectAction({
  objectType: objAttributionEmptyDateRecord,
  apiName: "modify-attribution-empty-date-record",
  displayName: "Modify AttributionEmptyDate Record",
});
export const createAttributionGoodRecord = defineCreateObjectAction({
  objectType: objAttributionGoodRecord,
  apiName: "create-attribution-good-record",
  displayName: "Create AttributionGood Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionGoodRecord = defineModifyObjectAction({
  objectType: objAttributionGoodRecord,
  apiName: "modify-attribution-good-record",
  displayName: "Modify AttributionGood Record",
});
export const createAttributionInvalidDateRecord = defineCreateObjectAction({
  objectType: objAttributionInvalidDateRecord,
  apiName: "create-attribution-invalid-date-record",
  displayName: "Create AttributionInvalidDate Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionInvalidDateRecord = defineModifyObjectAction({
  objectType: objAttributionInvalidDateRecord,
  apiName: "modify-attribution-invalid-date-record",
  displayName: "Modify AttributionInvalidDate Record",
});
export const createAttributionMissingDateRecord = defineCreateObjectAction({
  objectType: objAttributionMissingDateRecord,
  apiName: "create-attribution-missing-date-record",
  displayName: "Create AttributionMissingDate Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionMissingDateRecord = defineModifyObjectAction({
  objectType: objAttributionMissingDateRecord,
  apiName: "modify-attribution-missing-date-record",
  displayName: "Modify AttributionMissingDate Record",
});
export const createAttributionMixedSourcesRecord = defineCreateObjectAction({
  objectType: objAttributionMixedSourcesRecord,
  apiName: "create-attribution-mixed-sources-record",
  displayName: "Create AttributionMixedSources Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionMixedSourcesRecord = defineModifyObjectAction({
  objectType: objAttributionMixedSourcesRecord,
  apiName: "modify-attribution-mixed-sources-record",
  displayName: "Modify AttributionMixedSources Record",
});
export const createAttributionMixedSourcesSourcesItem = defineCreateObjectAction({
  objectType: objAttributionMixedSourcesSourcesItem,
  apiName: "create-attribution-mixed-sources-sources-item",
  displayName: "Create AttributionMixedSources :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyAttributionMixedSourcesSourcesItem = defineModifyObjectAction({
  objectType: objAttributionMixedSourcesSourcesItem,
  apiName: "modify-attribution-mixed-sources-sources-item",
  displayName: "Modify AttributionMixedSources :sources Item",
});
export const createAttributionNilDateRecord = defineCreateObjectAction({
  objectType: objAttributionNilDateRecord,
  apiName: "create-attribution-nil-date-record",
  displayName: "Create AttributionNilDate Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionNilDateRecord = defineModifyObjectAction({
  objectType: objAttributionNilDateRecord,
  apiName: "modify-attribution-nil-date-record",
  displayName: "Modify AttributionNilDate Record",
});
export const createAttributionParentMissingChildDatedRecord = defineCreateObjectAction({
  objectType: objAttributionParentMissingChildDatedRecord,
  apiName: "create-attribution-parent-missing-child-dated-record",
  displayName: "Create AttributionParentMissingChildDated Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionParentMissingChildDatedRecord = defineModifyObjectAction({
  objectType: objAttributionParentMissingChildDatedRecord,
  apiName: "modify-attribution-parent-missing-child-dated-record",
  displayName: "Modify AttributionParentMissingChildDated Record",
});
export const createAttributionSameSourceNestedRecord = defineCreateObjectAction({
  objectType: objAttributionSameSourceNestedRecord,
  apiName: "create-attribution-same-source-nested-record",
  displayName: "Create AttributionSameSourceNested Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionSameSourceNestedRecord = defineModifyObjectAction({
  objectType: objAttributionSameSourceNestedRecord,
  apiName: "modify-attribution-same-source-nested-record",
  displayName: "Modify AttributionSameSourceNested Record",
});
export const createAttributionUnrelatedAccessKeyRecord = defineCreateObjectAction({
  objectType: objAttributionUnrelatedAccessKeyRecord,
  apiName: "create-attribution-unrelated-access-key-record",
  displayName: "Create AttributionUnrelatedAccessKey Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionUnrelatedAccessKeyRecord = defineModifyObjectAction({
  objectType: objAttributionUnrelatedAccessKeyRecord,
  apiName: "modify-attribution-unrelated-access-key-record",
  displayName: "Modify AttributionUnrelatedAccessKey Record",
});
export const createAttributionUnrelatedDateRecord = defineCreateObjectAction({
  objectType: objAttributionUnrelatedDateRecord,
  apiName: "create-attribution-unrelated-date-record",
  displayName: "Create AttributionUnrelatedDate Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionUnrelatedDateRecord = defineModifyObjectAction({
  objectType: objAttributionUnrelatedDateRecord,
  apiName: "modify-attribution-unrelated-date-record",
  displayName: "Modify AttributionUnrelatedDate Record",
});
export const createAttributionWrongTypeDateRecord = defineCreateObjectAction({
  objectType: objAttributionWrongTypeDateRecord,
  apiName: "create-attribution-wrong-type-date-record",
  displayName: "Create AttributionWrongTypeDate Record",
  primaryKeyOption: "userInput",
});
export const modifyAttributionWrongTypeDateRecord = defineModifyObjectAction({
  objectType: objAttributionWrongTypeDateRecord,
  apiName: "modify-attribution-wrong-type-date-record",
  displayName: "Modify AttributionWrongTypeDate Record",
});
export const createCrosswalkPinnedRecord = defineCreateObjectAction({
  objectType: objCrosswalkPinnedRecord,
  apiName: "create-crosswalk-pinned-record",
  displayName: "Create CrosswalkPinned Record",
  primaryKeyOption: "userInput",
});
export const modifyCrosswalkPinnedRecord = defineModifyObjectAction({
  objectType: objCrosswalkPinnedRecord,
  apiName: "modify-crosswalk-pinned-record",
  displayName: "Modify CrosswalkPinned Record",
});
export const createCrosswalkPinnedCrosswalkEntriesItem = defineCreateObjectAction({
  objectType: objCrosswalkPinnedCrosswalkEntriesItem,
  apiName: "create-crosswalk-pinned-crosswalk-entries-item",
  displayName: "Create CrosswalkPinned :crosswalk/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyCrosswalkPinnedCrosswalkEntriesItem = defineModifyObjectAction({
  objectType: objCrosswalkPinnedCrosswalkEntriesItem,
  apiName: "modify-crosswalk-pinned-crosswalk-entries-item",
  displayName: "Modify CrosswalkPinned :crosswalk/entries Item",
});
export const createCrosswalkRecordedRecord = defineCreateObjectAction({
  objectType: objCrosswalkRecordedRecord,
  apiName: "create-crosswalk-recorded-record",
  displayName: "Create CrosswalkRecorded Record",
  primaryKeyOption: "userInput",
});
export const modifyCrosswalkRecordedRecord = defineModifyObjectAction({
  objectType: objCrosswalkRecordedRecord,
  apiName: "modify-crosswalk-recorded-record",
  displayName: "Modify CrosswalkRecorded Record",
});
export const createCrosswalkRecordedCrosswalkEntriesItem = defineCreateObjectAction({
  objectType: objCrosswalkRecordedCrosswalkEntriesItem,
  apiName: "create-crosswalk-recorded-crosswalk-entries-item",
  displayName: "Create CrosswalkRecorded :crosswalk/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyCrosswalkRecordedCrosswalkEntriesItem = defineModifyObjectAction({
  objectType: objCrosswalkRecordedCrosswalkEntriesItem,
  apiName: "modify-crosswalk-recorded-crosswalk-entries-item",
  displayName: "Modify CrosswalkRecorded :crosswalk/entries Item",
});
export const createCrosswalkSwappedRecord = defineCreateObjectAction({
  objectType: objCrosswalkSwappedRecord,
  apiName: "create-crosswalk-swapped-record",
  displayName: "Create CrosswalkSwapped Record",
  primaryKeyOption: "userInput",
});
export const modifyCrosswalkSwappedRecord = defineModifyObjectAction({
  objectType: objCrosswalkSwappedRecord,
  apiName: "modify-crosswalk-swapped-record",
  displayName: "Modify CrosswalkSwapped Record",
});
export const createCrosswalkSwappedCrosswalkEntriesItem = defineCreateObjectAction({
  objectType: objCrosswalkSwappedCrosswalkEntriesItem,
  apiName: "create-crosswalk-swapped-crosswalk-entries-item",
  displayName: "Create CrosswalkSwapped :crosswalk/entries Item",
  primaryKeyOption: "userInput",
});
export const modifyCrosswalkSwappedCrosswalkEntriesItem = defineModifyObjectAction({
  objectType: objCrosswalkSwappedCrosswalkEntriesItem,
  apiName: "modify-crosswalk-swapped-crosswalk-entries-item",
  displayName: "Modify CrosswalkSwapped :crosswalk/entries Item",
});
export const createCleanPendingEntry = defineCreateObjectAction({
  objectType: objCleanPendingEntry,
  apiName: "create-clean-pending-entry",
  displayName: "Create CleanPending Entry",
  primaryKeyOption: "userInput",
});
export const modifyCleanPendingEntry = defineModifyObjectAction({
  objectType: objCleanPendingEntry,
  apiName: "modify-clean-pending-entry",
  displayName: "Modify CleanPending Entry",
});
export const createMissingDeclaredPendingEntry = defineCreateObjectAction({
  objectType: objMissingDeclaredPendingEntry,
  apiName: "create-missing-declared-pending-entry",
  displayName: "Create MissingDeclaredPending Entry",
  primaryKeyOption: "userInput",
});
export const modifyMissingDeclaredPendingEntry = defineModifyObjectAction({
  objectType: objMissingDeclaredPendingEntry,
  apiName: "modify-missing-declared-pending-entry",
  displayName: "Modify MissingDeclaredPending Entry",
});
export const createMissingDirPendingEntry = defineCreateObjectAction({
  objectType: objMissingDirPendingEntry,
  apiName: "create-missing-dir-pending-entry",
  displayName: "Create MissingDirPending Entry",
  primaryKeyOption: "userInput",
});
export const modifyMissingDirPendingEntry = defineModifyObjectAction({
  objectType: objMissingDirPendingEntry,
  apiName: "modify-missing-dir-pending-entry",
  displayName: "Modify MissingDirPending Entry",
});
export const createUndeclaredMarkedPendingEntry = defineCreateObjectAction({
  objectType: objUndeclaredMarkedPendingEntry,
  apiName: "create-undeclared-marked-pending-entry",
  displayName: "Create UndeclaredMarkedPending Entry",
  primaryKeyOption: "userInput",
});
export const modifyUndeclaredMarkedPendingEntry = defineModifyObjectAction({
  objectType: objUndeclaredMarkedPendingEntry,
  apiName: "modify-undeclared-marked-pending-entry",
  displayName: "Modify UndeclaredMarkedPending Entry",
});
