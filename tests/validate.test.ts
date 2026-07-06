import { describe, it, expect } from "vitest";
import { createReleasePlan } from "../src/plan.js";
import { createReleaseCandidate } from "../src/candidate.js";
import { approveRelease } from "../src/approval.js";
import { createReleaseRecord } from "../src/record.js";
import { createReleaseNotes } from "../src/notes.js";
import { validateRelease, summarizeRelease, mergeValidationResults } from "../src/validate.js";
import { createProviderRegistry, PROVIDER_TYPES } from "../src/provider.js";
import {
  sampleArtifact,
  sampleBuildEvidence,
  sampleDeploymentPlan,
  sampleQualificationEvidence,
  sampleRepository,
  sampleRollbackPlan,
  sampleTestEvidence,
  sampleVersion,
} from "./fixtures.js";

describe("validateRelease", () => {
  it("validates plans, candidates, and records", () => {
    const plan = createReleasePlan({
      id: "plan-1",
      name: "July Release",
      description: "Monthly release",
      targetVersion: sampleVersion,
      repository: sampleRepository,
      scope: ["feature-a"],
    });
    expect(validateRelease(plan).valid).toBe(true);

    const candidate = createReleaseCandidate({
      id: "candidate-1",
      planId: plan.id,
      version: sampleVersion,
      repository: sampleRepository,
      artifact: sampleArtifact,
      testEvidence: sampleTestEvidence,
      buildEvidence: sampleBuildEvidence,
      qualificationEvidence: sampleQualificationEvidence,
      deploymentPlan: sampleDeploymentPlan,
      knownRisks: ["low"],
      rollbackPlan: sampleRollbackPlan,
      releaseNotesId: "notes-1",
    });
    expect(validateRelease(candidate).valid).toBe(true);

    const { approval, candidate: approved } = approveRelease({
      id: "approval-1",
      candidate,
      approver: "release-manager",
      rationale: "Ready",
    });

    const record = createReleaseRecord({
      id: "record-1",
      candidate: approved,
      approval,
      releasedBy: "release-manager",
      changelogEntryIds: ["changelog-1"],
    });
    expect(validateRelease(record).valid).toBe(true);
  });
});

describe("summarizeRelease", () => {
  it("generates a release report", () => {
    const candidate = createReleaseCandidate({
      id: "candidate-1",
      planId: "plan-1",
      version: sampleVersion,
      repository: sampleRepository,
      artifact: sampleArtifact,
      testEvidence: sampleTestEvidence,
      buildEvidence: sampleBuildEvidence,
      qualificationEvidence: sampleQualificationEvidence,
      deploymentPlan: sampleDeploymentPlan,
      knownRisks: ["low"],
      rollbackPlan: sampleRollbackPlan,
      releaseNotesId: "notes-1",
    });

    const { approval, candidate: approved } = approveRelease({
      id: "approval-1",
      candidate,
      approver: "release-manager",
      rationale: "Ready",
    });

    const record = createReleaseRecord({
      id: "record-1",
      candidate: approved,
      approval,
      releasedBy: "release-manager",
    });

    const notes = createReleaseNotes({
      id: "notes-1",
      version: sampleVersion,
      title: "Release 1.2.3",
      summary: "Improvements",
      highlights: ["Faster builds"],
    });

    const report = summarizeRelease({
      record,
      notes,
      approvals: [approval],
    });

    expect(report.recordId).toBe("record-1");
    expect(report.highlights).toEqual(["Faster builds"]);
    expect(report.summary).toContain("1.2.3");
  });
});

describe("mergeValidationResults", () => {
  it("merges multiple validation results", () => {
    const merged = mergeValidationResults(
      { valid: true, errors: [], warnings: ["warn-a"] },
      { valid: false, errors: ["error-b"], warnings: [] },
    );

    expect(merged.valid).toBe(false);
    expect(merged.errors).toEqual(["error-b"]);
    expect(merged.warnings).toEqual(["warn-a"]);
  });
});

describe("provider registry", () => {
  it("lists known provider types without implementations", () => {
    const registry = createProviderRegistry();
    expect(registry.list()).toHaveLength(0);
    expect(PROVIDER_TYPES).toContain("github-releases");
    expect(PROVIDER_TYPES).toContain("npm");
  });
});
