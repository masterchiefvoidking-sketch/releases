import { describe, it, expect } from "vitest";
import { createReleaseCandidate } from "../src/candidate.js";
import { approveRelease, rejectRelease } from "../src/approval.js";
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

function createCandidate() {
  return createReleaseCandidate({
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
}

describe("approveRelease", () => {
  it("approves a candidate", () => {
    const candidate = createCandidate();
    const { approval, candidate: approved } = approveRelease({
      id: "approval-1",
      candidate,
      approver: "release-manager",
      rationale: "All gates passed",
      conditions: ["Monitor error rate for 24h"],
    });

    expect(approval.decision).toBe("approved");
    expect(approved.status).toBe("approved");
    expect(approval.conditions).toEqual(["Monitor error rate for 24h"]);
  });

  it("requires approver and rationale", () => {
    const candidate = createCandidate();
    expect(() =>
      approveRelease({
        id: "approval-1",
        candidate,
        approver: "",
        rationale: "ok",
      }),
    ).toThrow(/approver/i);
  });
});

describe("rejectRelease", () => {
  it("rejects a candidate", () => {
    const candidate = createCandidate();
    const { approval, candidate: rejected } = rejectRelease({
      id: "approval-1",
      candidate,
      approver: "release-manager",
      rationale: "Failed smoke test",
    });

    expect(approval.decision).toBe("rejected");
    expect(rejected.status).toBe("failed");
  });
});
