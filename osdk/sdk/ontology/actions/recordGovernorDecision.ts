import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateStatus: {
      displayName: 'GateStatus';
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
    isRoboticsPremiseSatisfied: {
      displayName: 'IsRoboticsPremiseSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operatorSignOffId: {
      displayName: 'OperatorSignOffId';
      multiplicity: false;
      nullable: true;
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
   * Logs the outcome of a Governor gate evaluation, including operator sign-off and robotics premise verification.
   */
  export interface Params {
    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoboticsPremiseSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly operatorSignOffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the outcome of a Governor gate evaluation, including operator sign-off and robotics premise verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the outcome of a Governor gate evaluation, including operator sign-off and robotics premise verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRoboticsPremiseSatisfied
 * @param {ActionParam.PrimitiveType<"string">} [operatorSignOffId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernorDecision extends ActionDefinition<recordGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernorDecision';
    description: 'Logs the outcome of a Governor gate evaluation, including operator sign-off and robotics premise verification.';
    displayName: 'Record Governor Decision';
    modifiedEntities: {
      GovernorGate: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernorDecision.ParamsDefinition;
    rid: 'ri.action.record-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governor-decision';

    signatures: recordGovernorDecision.Signatures;
  };
  apiName: 'recordGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'record-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernorDecision: recordGovernorDecision = {
  apiName: 'recordGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'record-governor-decision',
  osdkMetadata: $osdkMetadata,
};
