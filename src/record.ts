import type {
  ReleaseApproval,
  ReleaseCandidate,
  ReleaseRecord,
  ValidationResult,
} from "./types.js";

export interface CreateReleaseRecordInput {
  readonly id: string;
  readonly candidate: ReleaseCandidate;
  readonly approval: ReleaseApproval;
  readonly releasedBy: string;
  readonly releasedAt?: string;
  readonly changelogEntryIds?: readonly string[];
}

export function createReleaseRecord(input: CreateReleaseRecordInput): ReleaseRecord {
  if (input.approval.decision !== "approved") {
    throw new Error("Cannot create release record without an approved release");
  }
  if (input.approval.candidateId !== input.candidate.id) {
    throw new Error("Approval does not match release candidate");
  }
  if (input.candidate.status !== "approved" && input.candidate.status !== "candidate") {
    throw new Error(`Release candidate status must be approved or candidate, got '${input.candidate.status}'`);
  }

  return {
    id: input.id,
    candidateId: input.candidate.id,
    planId: input.candidate.planId,
    version: input.candidate.version,
    repository: input.candidate.repository,
    artifact: input.candidate.artifact,
    status: "released",
    releasedAt: input.releasedAt ?? new Date().toISOString(),
    releasedBy: input.releasedBy,
    approvalId: input.approval.id,
    notesId: input.candidate.releaseNotesId,
    changelogEntryIds: input.changelogEntryIds ?? [],
  };
}

export function validateReleaseRecord(record: ReleaseRecord): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!record.id.trim()) {
    errors.push("Release record must have an id");
  }
  if (!record.candidateId.trim()) {
    errors.push("Release record must reference a candidate");
  }
  if (!record.planId.trim()) {
    errors.push("Release record must reference a plan");
  }
  if (!record.repository.id.trim()) {
    errors.push("Release record must reference a repository");
  }
  if (!record.artifact.id.trim() || !record.artifact.uri.trim()) {
    errors.push("Release record must reference an artifact");
  }
  if (!record.approvalId.trim()) {
    errors.push("Release record must reference an approval");
  }
  if (!record.notesId.trim()) {
    errors.push("Release record must reference release notes");
  }
  if (!record.releasedBy.trim()) {
    errors.push("Release record must identify who released");
  }
  if (!record.releasedAt.trim()) {
    errors.push("Release record must have a release timestamp");
  }
  if (record.status !== "released" && record.status !== "rolled_back" && record.status !== "deprecated") {
    warnings.push(`Release record status is '${record.status}'; expected released, rolled_back, or deprecated`);
  }
  if (record.changelogEntryIds.length === 0) {
    warnings.push("Release record has no associated changelog entries");
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function markReleaseFailed(
  record: ReleaseRecord,
  reason: string,
): ReleaseRecord {
  return {
    ...record,
    status: "failed",
    artifact: {
      ...record.artifact,
      type: `${record.artifact.type}:failed`,
      uri: `${record.artifact.uri}#failed:${encodeURIComponent(reason)}`,
    },
  };
}

export function markReleaseRolledBack(record: ReleaseRecord): ReleaseRecord {
  return {
    ...record,
    status: "rolled_back",
  };
}

export function markReleaseDeprecated(record: ReleaseRecord): ReleaseRecord {
  return {
    ...record,
    status: "deprecated",
  };
}
