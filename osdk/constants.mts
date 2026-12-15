export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6492-eu-emf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.euemfindustrysourcecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6492EuEmf" as const;
export const ONTOLOGY_DISPLAY_NAME = "European Mortgage Federation Source Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference archive ontology cataloguing the European Mortgage Federation (EMF/EMF-ECBC) as an ISIC 6492 supranational industry association, its compliance sources, and jurisdictional linkages" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/eu-emf-industry-source-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryAssociation": "entityId",
  "ComplianceSource": "entityId",
  "Jurisdiction": "entityId",
  "CatalogGap": "entityId",
  "FamilyMember": "entityId",
  "GovernanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "catalogue-association-source": {
    "objectType": "ComplianceSource",
    "primaryKey": "entityId"
  },
  "flag-catalog-gap": {
    "objectType": "CatalogGap",
    "primaryKey": "entityId"
  },
  "link-family-member": {
    "objectType": "FamilyMember",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceRecord",
    "primaryKey": "entityId"
  },
  "verify-source-availability": {
    "objectType": "ComplianceSource",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
