import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAttributionIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributionDate: {
      displayName: 'AttributionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    attributionId: {
      displayName: 'AttributionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attributionStatus: {
      displayName: 'AttributionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    licenseIsolationVerified: {
      displayName: 'LicenseIsolationVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nestedSourceCount: {
      displayName: 'NestedSourceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    sourceAccessKey: {
      displayName: 'SourceAccessKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceDate: {
      displayName: 'SourceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Runs the attribution verification pipeline to check date consistency, source linkage, and license isolation for a given attribution record.
   */
  export interface Params {
    readonly attributionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly attributionId: ActionParam.PrimitiveType<'string'>;

    readonly attributionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseIsolationVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nestedSourceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceAccessKey: ActionParam.PrimitiveType<'string'>;

    readonly sourceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the attribution verification pipeline to check date consistency, source linkage, and license isolation for a given attribution record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAttributionIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAttributionIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the attribution verification pipeline to check date consistency, source linkage, and license isolation for a given attribution record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attributionDate
 * @param {ActionParam.PrimitiveType<"string">} attributionId
 * @param {ActionParam.PrimitiveType<"string">} [attributionStatus]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [licenseIsolationVerified]
 * @param {ActionParam.PrimitiveType<"integer">} [nestedSourceCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceAccessKey
 * @param {ActionParam.PrimitiveType<"timestamp">} sourceDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAttributionIntegrity extends ActionDefinition<verifyAttributionIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAttributionIntegrity';
    description: 'Runs the attribution verification pipeline to check date consistency, source linkage, and license isolation for a given attribution record.';
    displayName: 'Verify Attribution Integrity';
    modifiedEntities: {
      AttributionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAttributionIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-attribution-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-attribution-integrity';

    signatures: verifyAttributionIntegrity.Signatures;
  };
  apiName: 'verifyAttributionIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-attribution-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAttributionIntegrity: verifyAttributionIntegrity = {
  apiName: 'verifyAttributionIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-attribution-integrity',
  osdkMetadata: $osdkMetadata,
};
