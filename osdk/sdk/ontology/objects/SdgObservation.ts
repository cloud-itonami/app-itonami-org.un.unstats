import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SdgSeriesSnapshot } from './SdgSeriesSnapshot.js';
import type { M49GeoArea } from './M49GeoArea.js';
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

export namespace SdgObservation {
  export type PropertyKeys =
    | 'breakdownCategory'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'geoAreaCode'
    | 'governanceStatus'
    | 'observationId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'snapshotId'
    | 'sourcePage'
    | 'timePeriod'
    | 'unit'
    | 'updatedAt'
    | 'validationDigest'
    | 'value';

  export interface Links {
    readonly containingSnapshot: $SingleLinkAccessor<SdgSeriesSnapshot>;
    readonly geoArea: M49GeoArea.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BreakdownCategory'
     */
    readonly breakdownCategory: $PropType['string'] | undefined;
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
     *   display name: 'GeoAreaCode'
     */
    readonly geoAreaCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'];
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
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourcePage'
     */
    readonly sourcePage: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TimePeriod'
     */
    readonly timePeriod: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Unit'
     */
    readonly unit: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Value'
     */
    readonly value: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SdgObservation, SdgObservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SdgObservation.Props = keyof SdgObservation.Props,
  > = $Osdk.Instance<SdgObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SdgObservation.Props = keyof SdgObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SdgObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SdgObservation';
  primaryKeyApiName: 'observationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SdgObservation.ObjectSet;
    props: SdgObservation.Props;
    linksType: SdgObservation.Links;
    strictProps: SdgObservation.StrictProps;
    requiredProps: 'observationId';
    apiName: 'SdgObservation';
    description: 'A single data point from the UN SDG API representing one country-area and year combination for a given indicator.';
    displayName: 'SDG Observation';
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
      containingSnapshot: $ObjectMetadata.Link<SdgSeriesSnapshot, false>;
      geoArea: $ObjectMetadata.Link<M49GeoArea, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'observationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BreakdownCategory'
       */
      breakdownCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GeoAreaCode'
       */
      geoAreaCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePage'
       */
      sourcePage: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TimePeriod'
       */
      timePeriod: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Unit'
       */
      unit: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Value'
       */
      value: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.SdgObservation';
    status: 'ACTIVE';
    titleProperty: 'observationId';
    type: 'object';
    visibility: undefined;
  };
}

export const SdgObservation = {
  type: 'object',
  apiName: 'SdgObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'observationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SdgObservation',
  },
} satisfies SdgObservation & { internalDoNotUseMetadata: { rid: string } } as SdgObservation;
