import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceCatalogEntry } from './SourceCatalogEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AttributionRecord {
  export type PropertyKeys =
    | 'attributionDate'
    | 'attributionId'
    | 'attributionStatus'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'licenseIsolationVerified'
    | 'nestedSourceCount'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceAccessKey'
    | 'sourceDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceEntry: SourceCatalogEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttributionDate'
     */
    readonly attributionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttributionId'
     */
    readonly attributionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AttributionStatus'
     */
    readonly attributionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseIsolationVerified'
     */
    readonly licenseIsolationVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NestedSourceCount'
     */
    readonly nestedSourceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceAccessKey'
     */
    readonly sourceAccessKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceDate'
     */
    readonly sourceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AttributionRecord, AttributionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttributionRecord.Props = keyof AttributionRecord.Props,
  > = $Osdk.Instance<AttributionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttributionRecord.Props = keyof AttributionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttributionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttributionRecord';
  primaryKeyApiName: 'attributionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttributionRecord.ObjectSet;
    props: AttributionRecord.Props;
    linksType: AttributionRecord.Links;
    strictProps: AttributionRecord.StrictProps;
    requiredProps: 'attributionId';
    apiName: 'AttributionRecord';
    description: 'An attribution entry linking a derived artifact to its source provenance, used for license isolation verification.';
    displayName: 'Attribution Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      sourceEntry: $ObjectMetadata.Link<SourceCatalogEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attributionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttributionDate'
       */
      attributionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttributionId'
       */
      attributionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttributionStatus'
       */
      attributionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseIsolationVerified'
       */
      licenseIsolationVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NestedSourceCount'
       */
      nestedSourceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceAccessKey'
       */
      sourceAccessKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceDate'
       */
      sourceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AttributionRecord';
    status: 'ACTIVE';
    titleProperty: 'attributionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttributionRecord = {
  type: 'object',
  apiName: 'AttributionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attributionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttributionRecord',
  },
} satisfies AttributionRecord & { internalDoNotUseMetadata: { rid: string } } as AttributionRecord;
