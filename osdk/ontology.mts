import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1030 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcessingOperation = defineObject({
  apiName: "ProcessingOperation",
  displayName: "Processing Operation",
  pluralDisplayName: "Processing Operations",
  description: "A discrete processing step (sorting, washing, chilling, packing) executed by robots under safety classes, governed by the Fruit & Vegetable Processing Governor.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    robotFleetId: str(),
    isCompleted: bool(),
    throughputRate: dbl(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColdChainRecord = defineObject({
  apiName: "ColdChainRecord",
  displayName: "Cold-Chain Record",
  pluralDisplayName: "Cold-Chain Records",
  description: "Temperature and humidity monitoring record for a cold-storage or transport segment, enforcing batch-temperature and storage-time range checks.",
  primaryKeyPropertyApiName: "coldChainId",
  titlePropertyApiName: "coldChainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coldChainId: str(),
    storageLocation: str(),
    currentTemperatureCelsius: dbl(),
    currentHumidityPercent: dbl(),
    lastReadingTimestamp: ts(),
    isWithinRange: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyAssessment = defineObject({
  apiName: "FoodSafetyAssessment",
  displayName: "Food Safety Assessment",
  pluralDisplayName: "Food Safety Assessments",
  description: "Pest residue, spoilage, and sanitation evaluation record produced by the advisor LLM and gated by the independent Governor.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    assessmentType: str(),
    riskScore: dbl(),
    isApproved: bool(),
    assessedAt: ts(),
    notes: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestBatch = defineObject({
  apiName: "HarvestBatch",
  displayName: "Harvest Batch",
  pluralDisplayName: "Harvest Batchs",
  description: "A batch of harvested fruit or vegetables tracked from farm origin through processing to shelf placement for traceability.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    originFarmId: str(),
    harvestDate: ts(),
    quantityKilograms: dbl(),
    variety: str(),
    isTraceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "An independent governance checkpoint that gates every proposed action before execution, implementing the fleet-standard advisor-governor separation pattern.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateStatus: str(),
    evaluatedAt: ts(),
    isRoboticsPremiseSatisfied: bool(),
    operatorSignOffId: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing every governed action, assessment, and state transition.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    recordedAt: ts(),
    actorIdentity: str(),
    isImmutable: bool(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperationColdChain = defineLink({
  apiName: "operationColdChain",
  one: {
    object: objProcessingOperation,
    metadata: {
      apiName: "coldChainRecords",
      displayName: "coldChainRecords",
      pluralDisplayName: "coldChainRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColdChainRecord,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationSafetyAssessment = defineLink({
  apiName: "operationSafetyAssessment",
  one: {
    object: objProcessingOperation,
    metadata: {
      apiName: "safetyAssessments",
      displayName: "safetyAssessments",
      pluralDisplayName: "safetyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyAssessment,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkHarvestBatchOperation = defineLink({
  apiName: "harvestBatchOperation",
  one: {
    object: objHarvestBatch,
    metadata: {
      apiName: "processingOperations",
      displayName: "processingOperations",
      pluralDisplayName: "processingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingOperation,
    metadata: {
      apiName: "harvestBatch",
      displayName: "harvestBatch",
      pluralDisplayName: "harvestBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkGovernorGateAudit = defineLink({
  apiName: "governorGateAudit",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorGate",
      displayName: "governorGate",
      pluralDisplayName: "governorGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkSafetyAssessmentGovernor = defineLink({
  apiName: "safetyAssessmentGovernor",
  one: {
    object: objFoodSafetyAssessment,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "safetyAssessment",
      displayName: "safetyAssessment",
      pluralDisplayName: "safetyAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const actionScheduleProcessingOperation = defineCreateObjectAction({
  objectType: objProcessingOperation,
  apiName: "schedule-processing-operation",
  displayName: "Schedule Processing Operation",
  description: "Drafts a new processing operation schedule via the advisor LLM, then routes it through the Governor gate for approval before robot fleet assignment.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveFoodSafetyAssessment = defineCreateObjectAction({
  objectType: objFoodSafetyAssessment,
  apiName: "approve-food-safety-assessment",
  displayName: "Approve Food Safety Assessment",
  description: "Submits a food safety assessment for Governor review and records the approval or rejection decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    assessmentType: reqStr(),
    riskScore: reqDbl(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterHarvestBatch = defineCreateObjectAction({
  objectType: objHarvestBatch,
  apiName: "register-harvest-batch",
  displayName: "Register Harvest Batch",
  description: "Registers a new harvest batch with origin farm details, quantity, and variety, initiating traceability tracking.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    originFarmId: reqStr(),
    harvestDate: reqTs(),
    quantityKilograms: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateColdChainReading = defineCreateObjectAction({
  objectType: objColdChainRecord,
  apiName: "update-cold-chain-reading",
  displayName: "Update Cold-Chain Reading",
  description: "Ingests a new sensor reading for a cold-chain segment and triggers range-check validation against food-safety thresholds.",
  status: "active",
  parameterConfiguration: {
    coldChainId: reqStr(),
    storageLocation: reqStr(),
    currentTemperatureCelsius: reqDbl(),
    currentHumidityPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Logs the outcome of a Governor gate evaluation, including operator sign-off and robotics premise verification.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateStatus: reqStr(),
    evaluatedAt: reqTs(),
    isRoboticsPremiseSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
