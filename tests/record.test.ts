import { describe, it, expect } from "vitest";
import { createReleaseCandidate } from "../src/candidate.js";
import { approveRelease } from "../src/approval.js";
import {
  createReleaseRecord,
  validateReleaseRecord,
  markReleaseRolledBack,
  markReleaseDeprecated,
} from "../src/record.js";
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

function createApprovedCandidate() {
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
    rationale: "All gates passed",
  });

  return { candidate: approved, approval };
}

describe("createReleaseRecord", () => {
  it("creates a release record from approved candidate", () => {
    const { candidate, approval } = createApprovedCandidate();

    const record = createReleaseRecord({
      id: "record-1",
      candidate,
      approval,
      releasedBy: "release-manager",
      changelogEntryIds: ["changelog-1"],
    });

    expect(record.status).toBe("released");
    expect(record.approvalId).toBe("approval-1");
    expect(record.changelogEntryIds).toEqual(["changelog-1"]);
  });

  it("rejects unapproved candidate", () => {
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

    expect(() =>
      createReleaseRecord({
        id: "record-1",
        candidate,
        approval: {
          id: "approval-1",
          candidateId: candidate.id,
          decision: "rejected",
          approver: "release-manager",
          rationale: "Failed gate",
          conditions: [],
          decidedAt: new Date().toISOString(),
        },
        releasedBy: "release-manager",
      }),
    ).toThrow(/approved release/i);
  });
});

describe("validateReleaseRecord", () => {
  it("validates a complete record", () => {
    const { candidate, approval } = createApprovedCandidate();
    const record = createReleaseRecord({
      id: "record-1",
      candidate,
      approval,
      releasedBy: "release-manager",
      changelogEntryIds: ["changelog-1"],
    });

    const result = validateReleaseRecord(record);
    expect(result.valid).toBe(true);
  });
});

describe("release record status transitions", () => {
  it("marks release as rolled back", () => {
    const { candidate, approval } = createApprovedCandidate();
    const record = createReleaseRecord({
      id: "record-1",
      candidate,
      approval,
      releasedBy: "release-manager",
    });

    const rolledBack = markReleaseRolledBack(record);
    expect(rolledBack.status).toBe("rolled_back");
  });

  it("marks release as deprecated", () => {
    const { candidate, approval } = createApprovedCandidate();
    const record = createReleaseRecord({
      id: "record-1",
      candidate,
      approval,
      releasedBy: "release-manager",
    });

    const deprecated = markReleaseDeprecated(record);
    expect(deprecated.status).toBe("deprecated");
  });
});
