import type {
  ReleasePlan,
  ReleaseRisk,
  RepositoryReference,
  SemanticVersion,
  ValidationResult,
} from "./types.js";

export interface CreateReleasePlanInput {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly targetVersion: SemanticVersion;
  readonly repository: RepositoryReference;
  readonly scope?: readonly string[];
  readonly risks?: readonly ReleaseRisk[];
  readonly createdAt?: string;
}

export function createReleasePlan(input: CreateReleasePlanInput): ReleasePlan {
  const now = input.createdAt ?? new Date().toISOString();

  return {
    id: input.id,
    name: input.name,
    description: input.description,
    targetVersion: input.targetVersion,
    repository: input.repository,
    scope: input.scope ?? [],
    risks: input.risks ?? ["low"],
    status: "planned",
    createdAt: now,
    updatedAt: now,
  };
}

export function validateReleasePlan(plan: ReleasePlan): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!plan.id.trim()) {
    errors.push("Release plan must have an id");
  }
  if (!plan.name.trim()) {
    errors.push("Release plan must have a name");
  }
  if (!plan.description.trim()) {
    errors.push("Release plan must have a description");
  }
  if (!plan.repository.id.trim()) {
    errors.push("Release plan must reference a repository");
  }
  if (!plan.repository.name.trim()) {
    errors.push("Release plan repository must have a name");
  }
  if (plan.targetVersion.major < 0 || plan.targetVersion.minor < 0 || plan.targetVersion.patch < 0) {
    errors.push("Target version components must be non-negative");
  }
  if (plan.scope.length === 0) {
    warnings.push("Release plan has no defined scope");
  }
  if (plan.risks.length === 0) {
    warnings.push("Release plan has no assessed risks");
  }
  if (plan.status !== "planned" && plan.status !== "cancelled") {
    warnings.push(`Release plan status is '${plan.status}'; expected 'planned' or 'cancelled'`);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
