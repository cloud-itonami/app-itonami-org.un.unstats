import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSdgSeriesSnapshot = defineObject({
  apiName: "SdgSeriesSnapshot",
  displayName: "SDG Series Snapshot",
  pluralDisplayName: "SDG Series Snapshots",
  description: "A paginated snapshot of a UN SDG indicator series retrieved from the UN SDG API v1, covering a specific indicator code and time range.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    seriesCode: str(),
    indicatorLabel: str(),
    timePeriodStart: int(),
    timePeriodEnd: int(),
    totalElements: int(),
    totalPages: int(),
    catalogEntryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSdgObservation = defineObject({
  apiName: "SdgObservation",
  displayName: "SDG Observation",
  pluralDisplayName: "SDG Observations",
  description: "A single data point from the UN SDG API representing one country-area and year combination for a given indicator.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    geoAreaCode: str(),
    timePeriod: int(),
    unit: str(),
    value: dbl(),
    breakdownCategory: str(),
    sourcePage: int(),
    snapshotId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objM49GeoArea = defineObject({
  apiName: "M49GeoArea",
  displayName: "M49 Geographic Area",
  pluralDisplayName: "M49 Geographic Areas",
  description: "A UN M49 geographic area code used as the canonical region identifier across all SDG datasets.",
  primaryKeyPropertyApiName: "geoAreaCode",
  titlePropertyApiName: "geoAreaCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    geoAreaCode: str(),
    areaNameEn: str(),
    iso3Code: str(),
    regionGroup: str(),
    subregion: str(),
    crosswalkPinned: bool(),
    observationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A provenance record in the source catalog documenting a retrieval event including URL, checksum, byte count, and timestamp.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    relativePath: str(),
    sourceSha256: str(),
    byteCount: int(),
    retrievedAtUtc: ts(),
    catalogCategory: str(),
    licenseDeclared: bool(),
    attributionId: str(),
    recordId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageCidManifestRecord = defineObject({
  apiName: "StorageCidManifestRecord",
  displayName: "Storage CID Manifest Record",
  pluralDisplayName: "Storage CID Manifest Records",
  description: "A content-addressable storage manifest record tracking file integrity via CID references.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    manifestVersion: int(),
    cid: str(),
    fileCount: int(),
    byteCorrectionsApplied: bool(),
    lastUpdatedUtc: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributionRecord = defineObject({
  apiName: "AttributionRecord",
  displayName: "Attribution Record",
  pluralDisplayName: "Attribution Records",
  description: "An attribution entry linking a derived artifact to its source provenance, used for license isolation verification.",
  primaryKeyPropertyApiName: "attributionId",
  titlePropertyApiName: "attributionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attributionId: str(),
    sourceAccessKey: str(),
    sourceDate: ts(),
    attributionDate: ts(),
    attributionStatus: str(),
    nestedSourceCount: int(),
    licenseIsolationVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSnapshotContainsObservations = defineLink({
  apiName: "snapshotContainsObservations",
  one: {
    object: objSdgSeriesSnapshot,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSdgObservation,
    metadata: {
      apiName: "containingSnapshot",
      displayName: "containingSnapshot",
      pluralDisplayName: "containingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkObservationMappedToGeoArea = defineLink({
  apiName: "observationMappedToGeoArea",
  one: {
    object: objSdgObservation,
    metadata: {
      apiName: "geoArea",
      displayName: "geoArea",
      pluralDisplayName: "geoArea",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objM49GeoArea,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkCatalogEntryCoversArtifact = defineLink({
  apiName: "catalogEntryCoversArtifact",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "coveredSnapshot",
      displayName: "coveredSnapshot",
      pluralDisplayName: "coveredSnapshot",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSdgSeriesSnapshot,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const linkAttributionLinksToSource = defineLink({
  apiName: "attributionLinksToSource",
  one: {
    object: objAttributionRecord,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "attributions",
      displayName: "attributions",
      pluralDisplayName: "attributions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attributionId",
});

export const linkManifestCoversCatalogEntry = defineLink({
  apiName: "manifestCoversCatalogEntry",
  one: {
    object: objStorageCidManifestRecord,
    metadata: {
      apiName: "coveredEntries",
      displayName: "coveredEntries",
      pluralDisplayName: "coveredEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "manifestRecord",
      displayName: "manifestRecord",
      pluralDisplayName: "manifestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "unSdgEnergySnapshotToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "unSdgEnergySnapshotGovernedRecords",
      displayName: "unSdgEnergySnapshotGovernedRecords",
      pluralDisplayName: "unSdgEnergySnapshotGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSdgSeriesSnapshot,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "unSdgEnergySnapshotToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "unSdgEnergySnapshotDomainItems",
      displayName: "unSdgEnergySnapshotDomainItems",
      pluralDisplayName: "unSdgEnergySnapshotDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSdgSeriesSnapshot,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSeriesSnapshot = defineCreateObjectAction({
  objectType: objSdgSeriesSnapshot,
  apiName: "register-series-snapshot",
  displayName: "Register Series Snapshot",
  description: "Registers a new UN SDG API series snapshot with its retrieval metadata, checksum, and page count.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    seriesCode: reqStr(),
    indicatorLabel: reqStr(),
    timePeriodStart: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttributionIntegrity = defineCreateObjectAction({
  objectType: objAttributionRecord,
  apiName: "verify-attribution-integrity",
  displayName: "Verify Attribution Integrity",
  description: "Runs the attribution verification pipeline to check date consistency, source linkage, and license isolation for a given attribution record.",
  status: "active",
  parameterConfiguration: {
    attributionId: reqStr(),
    sourceAccessKey: reqStr(),
    sourceDate: reqTs(),
    attributionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinM49Crosswalk = defineCreateObjectAction({
  objectType: objM49GeoArea,
  apiName: "pin-m49-crosswalk",
  displayName: "Pin M49 Crosswalk",
  description: "Pins the ISO-3 crosswalk mapping for a geographic area to a verified version, preventing drift from upstream changes.",
  status: "active",
  parameterConfiguration: {
    geoAreaCode: reqStr(),
    areaNameEn: reqStr(),
    iso3Code: reqStr(),
    regionGroup: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCidManifest = defineCreateObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "update-cid-manifest",
  displayName: "Update CID Manifest",
  description: "Updates the content-addressable storage manifest record with new file counts, CID references, and byte correction status.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    manifestVersion: reqInt(),
    cid: reqStr(),
    fileCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagLicenseGap = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "flag-license-gap",
  displayName: "Flag License Gap",
  description: "Marks a source catalog entry as having a missing or undeclared license, triggering the license isolation verification workflow.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    relativePath: reqStr(),
    sourceSha256: reqStr(),
    byteCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
