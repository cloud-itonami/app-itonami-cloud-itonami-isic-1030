export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1030" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-103-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fruitvegetableprocessing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1030" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fruit & Vegetable Processing Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC 1030 domain ontology covering fruit and vegetable processing operations, cold-chain monitoring, food-safety governance, and harvest-to-shelf traceability for the cloud-itonami community food-manu" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fruit-vegetable-processing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessingOperation": "operationId",
  "ColdChainRecord": "coldChainId",
  "FoodSafetyAssessment": "assessmentId",
  "HarvestBatch": "batchId",
  "GovernorGate": "gateId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-processing-operation": {
    "objectType": "ProcessingOperation",
    "primaryKey": "operationId"
  },
  "approve-food-safety-assessment": {
    "objectType": "FoodSafetyAssessment",
    "primaryKey": "assessmentId"
  },
  "register-harvest-batch": {
    "objectType": "HarvestBatch",
    "primaryKey": "batchId"
  },
  "update-cold-chain-reading": {
    "objectType": "ColdChainRecord",
    "primaryKey": "coldChainId"
  },
  "record-governor-decision": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
