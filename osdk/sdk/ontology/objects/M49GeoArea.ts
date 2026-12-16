import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SdgObservation } from './SdgObservation.js';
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

export namespace M49GeoArea {
  export type PropertyKeys =
    | 'areaNameEn'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'crosswalkPinned'
    | 'egressPermitted'
    | 'executionMode'
    | 'geoAreaCode'
    | 'governanceStatus'
    | 'iso3Code'
    | 'observationId'
    | 'ontologyVerificationState'
    | 'regionGroup'
    | 'repositoryAnchorId'
    | 'subregion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly observations: $SingleLinkAccessor<SdgObservation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaNameEn'
     */
    readonly areaNameEn: $PropType['string'] | undefined;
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
     *   display name: 'CrosswalkPinned'
     */
    readonly crosswalkPinned: $PropType['boolean'] | undefined;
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
    readonly geoAreaCode: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3Code'
     */
    readonly iso3Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionGroup'
     */
    readonly regionGroup: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Subregion'
     */
    readonly subregion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<M49GeoArea, M49GeoArea.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof M49GeoArea.Props = keyof M49GeoArea.Props,
  > = $Osdk.Instance<M49GeoArea, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof M49GeoArea.Props = keyof M49GeoArea.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface M49GeoArea extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'M49GeoArea';
  primaryKeyApiName: 'geoAreaCode';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: M49GeoArea.ObjectSet;
    props: M49GeoArea.Props;
    linksType: M49GeoArea.Links;
    strictProps: M49GeoArea.StrictProps;
    requiredProps: 'geoAreaCode';
    apiName: 'M49GeoArea';
    description: 'A UN M49 geographic area code used as the canonical region identifier across all SDG datasets.';
    displayName: 'M49 Geographic Area';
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
      observations: $ObjectMetadata.Link<SdgObservation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'geoAreaCode';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaNameEn'
       */
      areaNameEn: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'CrosswalkPinned'
       */
      crosswalkPinned: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      geoAreaCode: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3Code'
       */
      iso3Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionGroup'
       */
      regionGroup: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Subregion'
       */
      subregion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.M49GeoArea';
    status: 'ACTIVE';
    titleProperty: 'geoAreaCode';
    type: 'object';
    visibility: undefined;
  };
}

export const M49GeoArea = {
  type: 'object',
  apiName: 'M49GeoArea',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'geoAreaCode',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.M49GeoArea',
  },
} satisfies M49GeoArea & { internalDoNotUseMetadata: { rid: string } } as M49GeoArea;
