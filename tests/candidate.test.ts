import { describe, it, expect } from "vitest";
import {
  createReleaseCandidate,
  validateReleaseCandidateReadiness,
} from "../src/candidate.js";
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

const baseInput = {
  id: "candidate-1",
  planId: "plan-1",
  version: sampleVersion,
  repository: sampleRepository,
  artifact: sampleArtifact,
  testEvidence: sampleTestEvidence,
  buildEvidence: sampleBuildEvidence,
  qualificationEvidence: sampleQualificationEvidence,
  deploymentPlan: sampleDeploymentPlan,
  knownRisks: ["low" as const],
  rollbackPlan: sampleRollbackPlan,
  releaseNotesId: "notes-1",
};

describe("createReleaseCandidate", () => {
  it("creates a candidate when readiness requirements are met", () => {
    const candidate = createReleaseCandidate(baseInput);

    expect(candidate.status).toBe("candidate");
    expect(candidate.version).toEqual(sampleVersion);
    expect(candidate.artifact).toEqual(sampleArtifact);
  });

  it("throws when readiness requirements are not met", () => {
    expect(() =>
      createReleaseCandidate({
        ...baseInput,
        testEvidence: { ...sampleTestEvidence, uri: "" },
      }),
    ).toThrow(/test evidence/i);
  });
});

describe("validateReleaseCandidateReadiness", () => {
  it("passes for complete input", () => {
    const result = validateReleaseCandidateReadiness(baseInput);
    expect(result.valid).toBe(true);
  });

  it("requires deployment plan or result", () => {
    const result = validateReleaseCandidateReadiness({
      ...baseInput,
      deploymentPlan: undefined,
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "Release candidate must include a deployment plan or deployment result",
    );
  });

  it("requires rollback plan or no-rollback reason", () => {
    const result = validateReleaseCandidateReadiness({
      ...baseInput,
      rollbackPlan: undefined,
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "Release candidate must include a rollback plan or no-rollback reason",
    );
  });

  it("warns on critical risk", () => {
    const result = validateReleaseCandidateReadiness({
      ...baseInput,
      knownRisks: ["critical"],
    });
    expect(result.warnings).toContain("Release candidate has critical risk level");
  });
});
