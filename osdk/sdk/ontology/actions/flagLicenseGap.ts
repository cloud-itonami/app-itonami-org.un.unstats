import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagLicenseGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributionId: {
      displayName: 'AttributionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    byteCount: {
      displayName: 'ByteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogCategory: {
      displayName: 'CatalogCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: false;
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
    licenseDeclared: {
      displayName: 'LicenseDeclared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relativePath: {
      displayName: 'RelativePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retrievedAtUtc: {
      displayName: 'RetrievedAtUtc';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceSha256: {
      displayName: 'SourceSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a source catalog entry as having a missing or undeclared license, triggering the license isolation verification workflow.
   */
  export interface Params {
    readonly attributionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly byteCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseDeclared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly relativePath: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retrievedAtUtc?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceSha256: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a source catalog entry as having a missing or undeclared license, triggering the license isolation verification workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagLicenseGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagLicenseGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a source catalog entry as having a missing or undeclared license, triggering the license isolation verification workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [attributionId]
 * @param {ActionParam.PrimitiveType<"integer">} byteCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [catalogCategory]
 * @param {ActionParam.PrimitiveType<"string">} catalogEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [licenseDeclared]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} relativePath
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAtUtc]
 * @param {ActionParam.PrimitiveType<"string">} sourceSha256
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagLicenseGap extends ActionDefinition<flagLicenseGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagLicenseGap';
    description: 'Marks a source catalog entry as having a missing or undeclared license, triggering the license isolation verification workflow.';
    displayName: 'Flag License Gap';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagLicenseGap.ParamsDefinition;
    rid: 'ri.action.flag-license-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-license-gap';

    signatures: flagLicenseGap.Signatures;
  };
  apiName: 'flagLicenseGap';
  type: 'action';
  unsanitizedApiName: 'flag-license-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagLicenseGap: flagLicenseGap = {
  apiName: 'flagLicenseGap',
  type: 'action',
  unsanitizedApiName: 'flag-license-gap',
  osdkMetadata: $osdkMetadata,
};
