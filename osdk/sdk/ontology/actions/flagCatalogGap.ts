import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagCatalogGap {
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
    gapDescription: {
      displayName: 'GapDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gapType: {
      displayName: 'GapType';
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
    identifiedAt: {
      displayName: 'IdentifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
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
   * Record an identified gap in the source catalog where a source was not fetched, quoted, or a self-regulatory code is absent.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapDescription: ActionParam.PrimitiveType<'string'>;

    readonly gapType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an identified gap in the source catalog where a source was not fetched, quoted, or a self-regulatory code is absent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagCatalogGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagCatalogGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an identified gap in the source catalog where a source was not fetched, quoted, or a self-regulatory code is absent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gapDescription
 * @param {ActionParam.PrimitiveType<"string">} gapType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [identifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagCatalogGap extends ActionDefinition<flagCatalogGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagCatalogGap';
    description: 'Record an identified gap in the source catalog where a source was not fetched, quoted, or a self-regulatory code is absent.';
    displayName: 'Flag Catalog Gap';
    modifiedEntities: {
      CatalogGap: {
        created: true;
        modified: false;
      };
    };
    parameters: flagCatalogGap.ParamsDefinition;
    rid: 'ri.action.flag-catalog-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-catalog-gap';

    signatures: flagCatalogGap.Signatures;
  };
  apiName: 'flagCatalogGap';
  type: 'action';
  unsanitizedApiName: 'flag-catalog-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagCatalogGap: flagCatalogGap = {
  apiName: 'flagCatalogGap',
  type: 'action',
  unsanitizedApiName: 'flag-catalog-gap',
  osdkMetadata: $osdkMetadata,
};
