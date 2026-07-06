import type {
  ArtifactReference,
  DeploymentPlan,
  DeploymentResult,
  EvidenceReference,
  NoRollbackReason,
  ReleaseCandidate,
  ReleaseRisk,
  RepositoryReference,
  RollbackPlan,
  SemanticVersion,
  ValidationResult,
} from "./types.js";

export interface CreateReleaseCandidateInput {
  readonly id: string;
  readonly planId: string;
  readonly version: SemanticVersion;
  readonly repository: RepositoryReference;
  readonly artifact: ArtifactReference;
  readonly testEvidence: EvidenceReference;
  readonly buildEvidence: EvidenceReference;
  readonly qualificationEvidence: EvidenceReference;
  readonly deploymentPlan?: DeploymentPlan;
  readonly deploymentResult?: DeploymentResult;
  readonly knownRisks: readonly ReleaseRisk[];
  readonly rollbackPlan?: RollbackPlan;
  readonly noRollbackReason?: NoRollbackReason;
  readonly releaseNotesId: string;
  readonly createdAt?: string;
}

export function createReleaseCandidate(
  input: CreateReleaseCandidateInput,
): ReleaseCandidate {
  const readiness = validateReleaseCandidateReadiness(input);
  if (!readiness.valid) {
    throw new Error(
      `Release candidate readiness requirements not met: ${readiness.errors.join("; ")}`,
    );
  }

  return {
    id: input.id,
    planId: input.planId,
    version: input.version,
    repository: input.repository,
    artifact: input.artifact,
    testEvidence: input.testEvidence,
    buildEvidence: input.buildEvidence,
    qualificationEvidence: input.qualificationEvidence,
    ...(input.deploymentPlan !== undefined ? { deploymentPlan: input.deploymentPlan } : {}),
    ...(input.deploymentResult !== undefined ? { deploymentResult: input.deploymentResult } : {}),
    knownRisks: input.knownRisks,
    ...(input.rollbackPlan !== undefined ? { rollbackPlan: input.rollbackPlan } : {}),
    ...(input.noRollbackReason !== undefined ? { noRollbackReason: input.noRollbackReason } : {}),
    releaseNotesId: input.releaseNotesId,
    status: "candidate",
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}

export function validateReleaseCandidateReadiness(
  input: CreateReleaseCandidateInput,
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!input.id.trim()) {
    errors.push("Release candidate must have an id");
  }
  if (!input.planId.trim()) {
    errors.push("Release candidate must reference a release plan");
  }
  if (!input.version) {
    errors.push("Release candidate must have a version");
  }
  if (!input.repository?.id.trim()) {
    errors.push("Release candidate must reference a repository");
  }
  if (!input.artifact?.id.trim() || !input.artifact.uri.trim()) {
    errors.push("Release candidate must reference an artifact");
  }
  if (!input.testEvidence?.id.trim() || !input.testEvidence.uri.trim()) {
    errors.push("Release candidate must include test evidence");
  }
  if (!input.buildEvidence?.id.trim() || !input.buildEvidence.uri.trim()) {
    errors.push("Release candidate must include build evidence");
  }
  if (!input.qualificationEvidence?.id.trim() || !input.qualificationEvidence.uri.trim()) {
    errors.push("Release candidate must include qualification evidence");
  }
  if (!input.deploymentPlan && !input.deploymentResult) {
    errors.push("Release candidate must include a deployment plan or deployment result");
  }
  if (!input.knownRisks || input.knownRisks.length === 0) {
    errors.push("Release candidate must document known risks");
  }
  if (!input.rollbackPlan && !input.noRollbackReason) {
    errors.push("Release candidate must include a rollback plan or no-rollback reason");
  }
  if (!input.releaseNotesId.trim()) {
    errors.push("Release candidate must reference release notes");
  }

  if (input.knownRisks.includes("critical")) {
    warnings.push("Release candidate has critical risk level");
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
