import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHarvestBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isTraceable: {
      displayName: 'IsTraceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originFarmId: {
      displayName: 'OriginFarmId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityKilograms: {
      displayName: 'QuantityKilograms';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    variety: {
      displayName: 'Variety';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Registers a new harvest batch with origin farm details, quantity, and variety, initiating traceability tracking.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isTraceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originFarmId: ActionParam.PrimitiveType<'string'>;

    readonly quantityKilograms: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variety?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new harvest batch with origin farm details, quantity, and variety, initiating traceability tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHarvestBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHarvestBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new harvest batch with origin farm details, quantity, and variety, initiating traceability tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isTraceable]
 * @param {ActionParam.PrimitiveType<"string">} originFarmId
 * @param {ActionParam.PrimitiveType<"double">} quantityKilograms
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [variety]
 */
export interface registerHarvestBatch extends ActionDefinition<registerHarvestBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHarvestBatch';
    description: 'Registers a new harvest batch with origin farm details, quantity, and variety, initiating traceability tracking.';
    displayName: 'Register Harvest Batch';
    modifiedEntities: {
      HarvestBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHarvestBatch.ParamsDefinition;
    rid: 'ri.action.register-harvest-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-harvest-batch';

    signatures: registerHarvestBatch.Signatures;
  };
  apiName: 'registerHarvestBatch';
  type: 'action';
  unsanitizedApiName: 'register-harvest-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHarvestBatch: registerHarvestBatch = {
  apiName: 'registerHarvestBatch',
  type: 'action',
  unsanitizedApiName: 'register-harvest-batch',
  osdkMetadata: $osdkMetadata,
};
