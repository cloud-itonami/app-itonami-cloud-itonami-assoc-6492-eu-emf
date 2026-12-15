import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkFamilyMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrReference: {
      displayName: 'AdrReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositorySlug: {
      displayName: 'RepositorySlug';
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
    waveNumber: {
      displayName: 'WaveNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Establish a sibling relationship between two association repositories sharing the same ISIC code within the cloud-itonami-assoc-* family.
   */
  export interface Params {
    readonly adrReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly repositorySlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveNumber?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establish a sibling relationship between two association repositories sharing the same ISIC code within the cloud-itonami-assoc-* family.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkFamilyMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkFamilyMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establish a sibling relationship between two association repositories sharing the same ISIC code within the cloud-itonami-assoc-* family.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adrReference]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} repositorySlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [waveNumber]
 */
export interface linkFamilyMember extends ActionDefinition<linkFamilyMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkFamilyMember';
    description: 'Establish a sibling relationship between two association repositories sharing the same ISIC code within the cloud-itonami-assoc-* family.';
    displayName: 'Link Family Member';
    modifiedEntities: {
      FamilyMember: {
        created: true;
        modified: false;
      };
    };
    parameters: linkFamilyMember.ParamsDefinition;
    rid: 'ri.action.link-family-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-family-member';

    signatures: linkFamilyMember.Signatures;
  };
  apiName: 'linkFamilyMember';
  type: 'action';
  unsanitizedApiName: 'link-family-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkFamilyMember: linkFamilyMember = {
  apiName: 'linkFamilyMember',
  type: 'action',
  unsanitizedApiName: 'link-family-member',
  osdkMetadata: $osdkMetadata,
};
