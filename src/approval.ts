import type { ReleaseApproval, ReleaseCandidate } from "./types.js";

export interface ApproveReleaseInput {
  readonly id: string;
  readonly candidate: ReleaseCandidate;
  readonly approver: string;
  readonly rationale: string;
  readonly conditions?: readonly string[];
  readonly decidedAt?: string;
}

export interface RejectReleaseInput {
  readonly id: string;
  readonly candidate: ReleaseCandidate;
  readonly approver: string;
  readonly rationale: string;
  readonly conditions?: readonly string[];
  readonly decidedAt?: string;
}

export function approveRelease(input: ApproveReleaseInput): {
  approval: ReleaseApproval;
  candidate: ReleaseCandidate;
} {
  if (!input.approver.trim()) {
    throw new Error("Approver identity is required");
  }
  if (!input.rationale.trim()) {
    throw new Error("Approval rationale is required");
  }
  if (input.candidate.status !== "candidate") {
    throw new Error(`Cannot approve candidate with status '${input.candidate.status}'`);
  }

  const approval: ReleaseApproval = {
    id: input.id,
    candidateId: input.candidate.id,
    decision: "approved",
    approver: input.approver,
    rationale: input.rationale,
    conditions: input.conditions ?? [],
    decidedAt: input.decidedAt ?? new Date().toISOString(),
  };

  const candidate: ReleaseCandidate = {
    ...input.candidate,
    status: "approved",
  };

  return { approval, candidate };
}

export function rejectRelease(input: RejectReleaseInput): {
  approval: ReleaseApproval;
  candidate: ReleaseCandidate;
} {
  if (!input.approver.trim()) {
    throw new Error("Approver identity is required");
  }
  if (!input.rationale.trim()) {
    throw new Error("Rejection rationale is required");
  }
  if (input.candidate.status !== "candidate" && input.candidate.status !== "approved") {
    throw new Error(`Cannot reject candidate with status '${input.candidate.status}'`);
  }

  const approval: ReleaseApproval = {
    id: input.id,
    candidateId: input.candidate.id,
    decision: "rejected",
    approver: input.approver,
    rationale: input.rationale,
    conditions: input.conditions ?? [],
    decidedAt: input.decidedAt ?? new Date().toISOString(),
  };

  const candidate: ReleaseCandidate = {
    ...input.candidate,
    status: "failed",
  };

  return { approval, candidate };
}
