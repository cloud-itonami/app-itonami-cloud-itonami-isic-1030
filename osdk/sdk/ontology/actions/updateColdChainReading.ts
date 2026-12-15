import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateColdChainReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coldChainId: {
      displayName: 'ColdChainId';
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
    currentHumidityPercent: {
      displayName: 'CurrentHumidityPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    currentTemperatureCelsius: {
      displayName: 'CurrentTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isWithinRange: {
      displayName: 'IsWithinRange';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReadingTimestamp: {
      displayName: 'LastReadingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    storageLocation: {
      displayName: 'StorageLocation';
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
   * Ingests a new sensor reading for a cold-chain segment and triggers range-check validation against food-safety thresholds.
   */
  export interface Params {
    readonly coldChainId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentHumidityPercent: ActionParam.PrimitiveType<'double'>;

    readonly currentTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinRange?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReadingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly storageLocation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new sensor reading for a cold-chain segment and triggers range-check validation against food-safety thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateColdChainReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateColdChainReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new sensor reading for a cold-chain segment and triggers range-check validation against food-safety thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coldChainId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentHumidityPercent
 * @param {ActionParam.PrimitiveType<"double">} currentTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinRange]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReadingTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} storageLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateColdChainReading extends ActionDefinition<updateColdChainReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateColdChainReading';
    description: 'Ingests a new sensor reading for a cold-chain segment and triggers range-check validation against food-safety thresholds.';
    displayName: 'Update Cold-Chain Reading';
    modifiedEntities: {
      ColdChainRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateColdChainReading.ParamsDefinition;
    rid: 'ri.action.update-cold-chain-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-cold-chain-reading';

    signatures: updateColdChainReading.Signatures;
  };
  apiName: 'updateColdChainReading';
  type: 'action';
  unsanitizedApiName: 'update-cold-chain-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateColdChainReading: updateColdChainReading = {
  apiName: 'updateColdChainReading',
  type: 'action',
  unsanitizedApiName: 'update-cold-chain-reading',
  osdkMetadata: $osdkMetadata,
};
