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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6492-eu-emf under ADR-2608130100 and ADR-0093.",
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

export const objIndustryAssociation = defineObject({
  apiName: "IndustryAssociation",
  displayName: "Industry Association",
  pluralDisplayName: "Industry Associations",
  description: "A supranational or national industry association catalogued under ISIC 6492 (other credit granting), such as the European Mortgage Federation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    isicCode: str(),
    iso3166Code: str(),
    isSupranational: bool(),
    cataloguedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceSource = defineObject({
  apiName: "ComplianceSource",
  displayName: "Compliance Source",
  pluralDisplayName: "Compliance Sources",
  description: "A located document or regulatory source referenced by an industry association for compliance transparency purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceTitle: str(),
    sourceUrl: str(),
    isFetched: bool(),
    hasSelfRegulatoryCode: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A geographic or political jurisdiction (country or supranational entity) to which mortgage procedures and associations are linked.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionName: str(),
    iso3166Code: str(),
    isSupranational: bool(),
    mortgageRegistryLinked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogGap = defineObject({
  apiName: "CatalogGap",
  displayName: "Catalog Gap",
  pluralDisplayName: "Catalog Gaps",
  description: "An enumerated gap in the source catalog where a source was not fetched, quoted, or a self-regulatory code was absent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gapDescription: str(),
    gapType: str(),
    severity: int(),
    identifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyMember = defineObject({
  apiName: "FamilyMember",
  displayName: "Family Member",
  pluralDisplayName: "Family Members",
  description: "A sibling repository in the cloud-itonami-assoc-* compliance-fact family, linked by shared ISIC code and association governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositorySlug: str(),
    isicCode: str(),
    countryCode: str(),
    waveNumber: int(),
    adrReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An audit-ledger entry recording governance decisions, ADR references, and compliance-governor actions for the association catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrId: str(),
    governorName: str(),
    decisionTimestamp: ts(),
    isApproved: bool(),
    socialImpactCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssociationHasComplianceSource = defineLink({
  apiName: "associationHasComplianceSource",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "complianceSources",
      displayName: "complianceSources",
      pluralDisplayName: "complianceSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceSource,
    metadata: {
      apiName: "parentAssociation",
      displayName: "parentAssociation",
      pluralDisplayName: "parentAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationCoversJurisdiction = defineLink({
  apiName: "associationCoversJurisdiction",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "coveredJurisdictions",
      displayName: "coveredJurisdictions",
      pluralDisplayName: "coveredJurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "parentAssociation",
      displayName: "parentAssociation",
      pluralDisplayName: "parentAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationHasCatalogGap = defineLink({
  apiName: "associationHasCatalogGap",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "catalogGaps",
      displayName: "catalogGaps",
      pluralDisplayName: "catalogGaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogGap,
    metadata: {
      apiName: "parentAssociation",
      displayName: "parentAssociation",
      pluralDisplayName: "parentAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationSharesFamilyWith = defineLink({
  apiName: "associationSharesFamilyWith",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "familyMembers",
      displayName: "familyMembers",
      pluralDisplayName: "familyMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyMember,
    metadata: {
      apiName: "parentAssociation",
      displayName: "parentAssociation",
      pluralDisplayName: "parentAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionHasGovernanceRecord = defineLink({
  apiName: "jurisdictionHasGovernanceRecord",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "parentJurisdiction",
      displayName: "parentJurisdiction",
      pluralDisplayName: "parentJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCatalogueAssociationSource = defineCreateObjectAction({
  objectType: objComplianceSource,
  apiName: "catalogue-association-source",
  displayName: "Catalogue Association Source",
  description: "Register a new compliance source document against an industry association, recording fetch status and self-regulatory code presence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceTitle: reqStr(),
    sourceUrl: reqStr(),
    isFetched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCatalogGap = defineCreateObjectAction({
  objectType: objCatalogGap,
  apiName: "flag-catalog-gap",
  displayName: "Flag Catalog Gap",
  description: "Record an identified gap in the source catalog where a source was not fetched, quoted, or a self-regulatory code is absent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gapDescription: reqStr(),
    gapType: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkFamilyMember = defineCreateObjectAction({
  objectType: objFamilyMember,
  apiName: "link-family-member",
  displayName: "Link Family Member",
  description: "Establish a sibling relationship between two association repositories sharing the same ISIC code within the cloud-itonami-assoc-* family.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositorySlug: reqStr(),
    isicCode: reqStr(),
    countryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Log an ADR-backed governance decision by the association-compliance-governor, including approval status and social impact categorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrId: reqStr(),
    governorName: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceAvailability = defineCreateObjectAction({
  objectType: objComplianceSource,
  apiName: "verify-source-availability",
  displayName: "Verify Source Availability",
  description: "Re-verify the availability and accessibility of a catalogued compliance source, updating the last verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceTitle: reqStr(),
    sourceUrl: reqStr(),
    isFetched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
