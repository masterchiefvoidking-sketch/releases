import { describe, it, expect } from "vitest";
import { createReleasePlan, validateReleasePlan } from "../src/plan.js";
import { sampleRepository, sampleVersion } from "./fixtures.js";

describe("createReleasePlan", () => {
  it("creates a planned release with defaults", () => {
    const plan = createReleasePlan({
      id: "plan-1",
      name: "July Release",
      description: "Monthly feature release",
      targetVersion: sampleVersion,
      repository: sampleRepository,
      scope: ["feature-a", "bugfix-b"],
    });

    expect(plan.status).toBe("planned");
    expect(plan.risks).toEqual(["low"]);
    expect(plan.scope).toEqual(["feature-a", "bugfix-b"]);
    expect(plan.createdAt).toBeDefined();
    expect(plan.updatedAt).toBe(plan.createdAt);
  });
});

describe("validateReleasePlan", () => {
  it("validates a complete plan", () => {
    const plan = createReleasePlan({
      id: "plan-1",
      name: "July Release",
      description: "Monthly feature release",
      targetVersion: sampleVersion,
      repository: sampleRepository,
      scope: ["feature-a"],
    });

    const result = validateReleasePlan(plan);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects plan without id", () => {
    const plan = createReleasePlan({
      id: " ",
      name: "July Release",
      description: "Monthly feature release",
      targetVersion: sampleVersion,
      repository: sampleRepository,
    });

    const result = validateReleasePlan(plan);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Release plan must have an id");
  });

  it("warns on empty scope", () => {
    const plan = createReleasePlan({
      id: "plan-1",
      name: "July Release",
      description: "Monthly feature release",
      targetVersion: sampleVersion,
      repository: sampleRepository,
    });

    const result = validateReleasePlan(plan);
    expect(result.warnings).toContain("Release plan has no defined scope");
  });
});
