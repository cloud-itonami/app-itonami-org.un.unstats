import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSeriesSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorLabel: {
      displayName: 'IndicatorLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seriesCode: {
      displayName: 'SeriesCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    timePeriodEnd: {
      displayName: 'TimePeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    timePeriodStart: {
      displayName: 'TimePeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalElements: {
      displayName: 'TotalElements';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalPages: {
      displayName: 'TotalPages';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new UN SDG API series snapshot with its retrieval metadata, checksum, and page count.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorLabel: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seriesCode: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly timePeriodEnd?: ActionParam.PrimitiveType<'integer'> | null;

    readonly timePeriodStart: ActionParam.PrimitiveType<'integer'>;

    readonly totalElements?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalPages?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new UN SDG API series snapshot with its retrieval metadata, checksum, and page count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSeriesSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSeriesSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new UN SDG API series snapshot with its retrieval metadata, checksum, and page count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indicatorLabel
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} seriesCode
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"integer">} [timePeriodEnd]
 * @param {ActionParam.PrimitiveType<"integer">} timePeriodStart
 * @param {ActionParam.PrimitiveType<"integer">} [totalElements]
 * @param {ActionParam.PrimitiveType<"integer">} [totalPages]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSeriesSnapshot extends ActionDefinition<registerSeriesSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSeriesSnapshot';
    description: 'Registers a new UN SDG API series snapshot with its retrieval metadata, checksum, and page count.';
    displayName: 'Register Series Snapshot';
    modifiedEntities: {
      SdgSeriesSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSeriesSnapshot.ParamsDefinition;
    rid: 'ri.action.register-series-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-series-snapshot';

    signatures: registerSeriesSnapshot.Signatures;
  };
  apiName: 'registerSeriesSnapshot';
  type: 'action';
  unsanitizedApiName: 'register-series-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSeriesSnapshot: registerSeriesSnapshot = {
  apiName: 'registerSeriesSnapshot',
  type: 'action',
  unsanitizedApiName: 'register-series-snapshot',
  osdkMetadata: $osdkMetadata,
};
