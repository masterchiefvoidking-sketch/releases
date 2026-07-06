import type {
  ReleaseApproval,
  ReleaseCandidate,
  ReleaseNotes,
  ReleasePlan,
  ReleaseRecord,
  ReleaseReport,
  ValidationResult,
} from "./types.js";
import { validateReleasePlan } from "./plan.js";
import { validateReleaseCandidateReadiness } from "./candidate.js";
import { validateReleaseRecord } from "./record.js";
import { formatVersion } from "./version.js";

export function validateRelease(
  entity: ReleasePlan | ReleaseCandidate | ReleaseRecord,
): ValidationResult {
  if ("targetVersion" in entity && "scope" in entity) {
    return validateReleasePlan(entity);
  }
  if ("testEvidence" in entity && "buildEvidence" in entity) {
    return validateReleaseCandidateReadiness(entity);
  }
  if ("releasedAt" in entity && "approvalId" in entity) {
    return validateReleaseRecord(entity);
  }

  return {
    valid: false,
    errors: ["Unknown release entity type"],
    warnings: [],
  };
}

export interface SummarizeReleaseInput {
  readonly record: ReleaseRecord;
  readonly notes: ReleaseNotes;
  readonly approvals: readonly ReleaseApproval[];
  readonly changelogEntryIds?: readonly string[];
}

export function summarizeRelease(input: SummarizeReleaseInput): ReleaseReport {
  const versionLabel = formatVersion(input.record.version);
  const approvalIds = input.approvals.map((a) => a.id);

  return {
    id: `report-${input.record.id}`,
    recordId: input.record.id,
    version: input.record.version,
    status: input.record.status,
    summary: `${versionLabel} released from ${input.record.repository.name} on ${input.record.releasedAt}`,
    highlights: input.notes.highlights,
    risks: input.notes.knownIssues.length > 0 ? ["medium"] : ["low"],
    approvals: approvalIds,
    changelogEntryIds: input.changelogEntryIds ?? input.record.changelogEntryIds,
    generatedAt: new Date().toISOString(),
  };
}

export function mergeValidationResults(
  ...results: readonly ValidationResult[]
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const result of results) {
    errors.push(...result.errors);
    warnings.push(...result.warnings);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
