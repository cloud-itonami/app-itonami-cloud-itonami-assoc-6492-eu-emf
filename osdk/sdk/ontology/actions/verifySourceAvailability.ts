import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySourceAvailability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hasSelfRegulatoryCode: {
      displayName: 'HasSelfRegulatoryCode';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isFetched: {
      displayName: 'IsFetched';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceTitle: {
      displayName: 'SourceTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Re-verify the availability and accessibility of a catalogued compliance source, updating the last verification timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSelfRegulatoryCode?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isFetched: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify the availability and accessibility of a catalogued compliance source, updating the last verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySourceAvailability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySourceAvailability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify the availability and accessibility of a catalogued compliance source, updating the last verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasSelfRegulatoryCode]
 * @param {ActionParam.PrimitiveType<"boolean">} isFetched
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceTitle
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySourceAvailability extends ActionDefinition<verifySourceAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySourceAvailability';
    description: 'Re-verify the availability and accessibility of a catalogued compliance source, updating the last verification timestamp.';
    displayName: 'Verify Source Availability';
    modifiedEntities: {
      ComplianceSource: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySourceAvailability.ParamsDefinition;
    rid: 'ri.action.verify-source-availability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-source-availability';

    signatures: verifySourceAvailability.Signatures;
  };
  apiName: 'verifySourceAvailability';
  type: 'action';
  unsanitizedApiName: 'verify-source-availability';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySourceAvailability: verifySourceAvailability = {
  apiName: 'verifySourceAvailability',
  type: 'action',
  unsanitizedApiName: 'verify-source-availability',
  osdkMetadata: $osdkMetadata,
};
