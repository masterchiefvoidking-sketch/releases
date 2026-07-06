// Types
export type {
  ReleaseStatus,
  ReleaseRisk,
  ApprovalDecision,
  RepositoryReference,
  ArtifactReference,
  EvidenceReference,
  DeploymentPlan,
  DeploymentResult,
  RollbackPlan,
  NoRollbackReason,
  SemanticVersion,
  ReleasePlan,
  ReleaseCandidate,
  ReleaseRecord,
  ReleaseNotes,
  ReleaseApproval,
  ReleaseReport,
  ChangelogEntry,
  ValidationResult,
} from "./types.js";

// Release plan
export { createReleasePlan, validateReleasePlan } from "./plan.js";
export type { CreateReleasePlanInput } from "./plan.js";

// Release candidate
export { createReleaseCandidate, validateReleaseCandidateReadiness } from "./candidate.js";
export type { CreateReleaseCandidateInput } from "./candidate.js";

// Release record
export {
  createReleaseRecord,
  validateReleaseRecord,
  markReleaseFailed,
  markReleaseRolledBack,
  markReleaseDeprecated,
} from "./record.js";
export type { CreateReleaseRecordInput } from "./record.js";

// Release notes
export { createReleaseNotes, formatReleaseNotes } from "./notes.js";
export type { CreateReleaseNotesInput } from "./notes.js";

// Approvals
export { approveRelease, rejectRelease } from "./approval.js";
export type { ApproveReleaseInput, RejectReleaseInput } from "./approval.js";

// Changelog
export {
  createChangelogEntry,
  formatChangelogEntry,
  formatChangelog,
  groupChangelogByVersion,
} from "./changelog.js";
export type { CreateChangelogEntryInput } from "./changelog.js";

// Versioning
export {
  parseVersion,
  formatVersion,
  bumpVersion,
  compareVersions,
  isPrerelease,
  withPrerelease,
  withBuildMetadata,
} from "./version.js";
export type { ParseVersionResult } from "./version.js";

// Validation and reporting
export { validateRelease, summarizeRelease, mergeValidationResults } from "./validate.js";
export type { SummarizeReleaseInput } from "./validate.js";

// Provider model
export {
  createProviderRegistry,
  PROVIDER_TYPES,
  DEFAULT_PROVIDER_CAPABILITIES,
} from "./provider.js";
export type {
  ProviderType,
  ProviderCapabilities,
  ProviderPublishInput,
  ProviderPublishResult,
  ReleaseProvider,
  ProviderRegistry,
} from "./provider.js";
