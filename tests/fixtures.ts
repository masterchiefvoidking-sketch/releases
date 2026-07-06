import type {
  ArtifactReference,
  DeploymentPlan,
  EvidenceReference,
  NoRollbackReason,
  RepositoryReference,
  RollbackPlan,
  SemanticVersion,
} from "../src/types.js";

export const sampleVersion: SemanticVersion = {
  major: 1,
  minor: 2,
  patch: 3,
};

export const sampleRepository: RepositoryReference = {
  id: "repo-1",
  name: "example-app",
  url: "https://github.com/example/example-app",
};

export const sampleArtifact: ArtifactReference = {
  id: "artifact-1",
  type: "container-image",
  uri: "registry.example.com/example-app:1.2.3",
  digest: "sha256:abc123",
};

export const sampleTestEvidence: EvidenceReference = {
  id: "test-evidence-1",
  source: "testing",
  uri: "evidence://testing/run-123",
  summary: "All tests passed",
  recordedAt: "2026-07-01T10:00:00.000Z",
};

export const sampleBuildEvidence: EvidenceReference = {
  id: "build-evidence-1",
  source: "build",
  uri: "evidence://build/run-456",
  summary: "Build succeeded",
  recordedAt: "2026-07-01T09:00:00.000Z",
};

export const sampleQualificationEvidence: EvidenceReference = {
  id: "qualification-evidence-1",
  source: "qualification",
  uri: "evidence://qualification/run-789",
  summary: "Qualification gate passed",
  recordedAt: "2026-07-01T11:00:00.000Z",
};

export const sampleDeploymentPlan: DeploymentPlan = {
  id: "deploy-plan-1",
  targetEnvironment: "staging",
  strategy: "rolling",
  steps: ["deploy to staging", "smoke test"],
};

export const sampleRollbackPlan: RollbackPlan = {
  id: "rollback-plan-1",
  strategy: "redeploy-previous",
  steps: ["redeploy v1.2.2", "verify health"],
};

export const sampleNoRollbackReason: NoRollbackReason = {
  reason: "Forward-only data migration",
  approvedBy: "release-manager",
  recordedAt: "2026-07-01T08:00:00.000Z",
};
