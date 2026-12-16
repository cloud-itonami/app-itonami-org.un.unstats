<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-org.un.unstats — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-org-un-unstats-v1`
- **Display Name**: UN SDG Energy Snapshot Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `unSdgEnergySnapshotToRepositoryAnchor` -> `gov.RepositoryAnchor`, `unSdgEnergySnapshotToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SdgSeriesSnapshot` (PK: `snapshotId`) — A paginated snapshot of a UN SDG indicator series retrieved from the UN SDG API v1, covering a specific indicator code and time range.
- `SdgObservation` (PK: `observationId`) — A single data point from the UN SDG API representing one country-area and year combination for a given indicator.
- `M49GeoArea` (PK: `geoAreaCode`) — A UN M49 geographic area code used as the canonical region identifier across all SDG datasets.
- `SourceCatalogEntry` (PK: `catalogEntryId`) — A provenance record in the source catalog documenting a retrieval event including URL, checksum, byte count, and timestamp.
- `StorageCidManifestRecord` (PK: `recordId`) — A content-addressable storage manifest record tracking file integrity via CID references.
- `AttributionRecord` (PK: `attributionId`) — An attribution entry linking a derived artifact to its source provenance, used for license isolation verification.
