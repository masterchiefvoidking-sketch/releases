/**
 * Core types for the releases engineering machine.
 */

export type ReleaseStatus =
  | "planned"
  | "candidate"
  | "approved"
  | "released"
  | "failed"
  | "rolled_back"
  | "deprecated"
  | "cancelled";

export type ReleaseRisk = "low" | "medium" | "high" | "critical";

export type ApprovalDecision = "approved" | "rejected";

export interface RepositoryReference {
  readonly id: string;
  readonly name: string;
  readonly url?: string;
}

export interface ArtifactReference {
  readonly id: string;
  readonly type: string;
  readonly uri: string;
  readonly digest?: string;
}

export interface EvidenceReference {
  readonly id: string;
  readonly source: string;
  readonly uri: string;
  readonly summary?: string;
  readonly recordedAt: string;
}

export interface DeploymentPlan {
  readonly id: string;
  readonly targetEnvironment: string;
  readonly strategy: string;
  readonly steps: readonly string[];
}

export interface DeploymentResult {
  readonly id: string;
  readonly targetEnvironment: string;
  readonly status: "succeeded" | "failed" | "partial";
  readonly completedAt: string;
}

export interface RollbackPlan {
  readonly id: string;
  readonly strategy: string;
  readonly steps: readonly string[];
}

export interface NoRollbackReason {
  readonly reason: string;
  readonly approvedBy: string;
  readonly recordedAt: string;
}

export interface SemanticVersion {
  readonly major: number;
  readonly minor: number;
  readonly patch: number;
  readonly prerelease?: string;
  readonly build?: string;
}

export interface ReleasePlan {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly targetVersion: SemanticVersion;
  readonly repository: RepositoryReference;
  readonly scope: readonly string[];
  readonly risks: readonly ReleaseRisk[];
  readonly status: ReleaseStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface ReleaseCandidate {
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
  readonly status: ReleaseStatus;
  readonly createdAt: string;
}

export interface ReleaseRecord {
  readonly id: string;
  readonly candidateId: string;
  readonly planId: string;
  readonly version: SemanticVersion;
  readonly repository: RepositoryReference;
  readonly artifact: ArtifactReference;
  readonly status: ReleaseStatus;
  readonly releasedAt: string;
  readonly releasedBy: string;
  readonly approvalId: string;
  readonly notesId: string;
  readonly changelogEntryIds: readonly string[];
}

export interface ReleaseNotes {
  readonly id: string;
  readonly version: SemanticVersion;
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly breakingChanges: readonly string[];
  readonly knownIssues: readonly string[];
  readonly contributors: readonly string[];
  readonly createdAt: string;
}

export interface ReleaseApproval {
  readonly id: string;
  readonly candidateId: string;
  readonly decision: ApprovalDecision;
  readonly approver: string;
  readonly rationale: string;
  readonly conditions: readonly string[];
  readonly decidedAt: string;
}

export interface ReleaseReport {
  readonly id: string;
  readonly recordId: string;
  readonly version: SemanticVersion;
  readonly status: ReleaseStatus;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly risks: readonly ReleaseRisk[];
  readonly approvals: readonly string[];
  readonly changelogEntryIds: readonly string[];
  readonly generatedAt: string;
}

export interface ChangelogEntry {
  readonly id: string;
  readonly version: SemanticVersion;
  readonly date: string;
  readonly type: "added" | "changed" | "deprecated" | "removed" | "fixed" | "security";
  readonly scope?: string;
  readonly description: string;
  readonly breaking: boolean;
}

export interface ValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}
