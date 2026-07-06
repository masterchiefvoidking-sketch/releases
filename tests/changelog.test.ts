import { describe, it, expect } from "vitest";
import {
  createChangelogEntry,
  formatChangelogEntry,
  formatChangelog,
  groupChangelogByVersion,
} from "../src/changelog.js";
import { sampleVersion } from "./fixtures.js";

describe("createChangelogEntry", () => {
  it("creates a changelog entry", () => {
    const entry = createChangelogEntry({
      id: "changelog-1",
      version: sampleVersion,
      type: "added",
      description: "New export API",
      scope: "api",
    });

    expect(entry.breaking).toBe(false);
    expect(entry.scope).toBe("api");
    expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("requires description", () => {
    expect(() =>
      createChangelogEntry({
        id: "changelog-1",
        version: sampleVersion,
        type: "fixed",
        description: " ",
      }),
    ).toThrow(/description/i);
  });
});

describe("formatChangelogEntry", () => {
  it("formats entry with scope and breaking marker", () => {
    const entry = createChangelogEntry({
      id: "changelog-1",
      version: sampleVersion,
      type: "removed",
      description: "Legacy endpoint",
      scope: "api",
      breaking: true,
    });

    const formatted = formatChangelogEntry(entry);
    expect(formatted).toContain("**api:**");
    expect(formatted).toContain("**[BREAKING]**");
  });
});

describe("formatChangelog", () => {
  it("groups and formats entries by version", () => {
    const entries = [
      createChangelogEntry({
        id: "c1",
        version: { major: 1, minor: 1, patch: 0 },
        type: "added",
        description: "Feature A",
      }),
      createChangelogEntry({
        id: "c2",
        version: { major: 1, minor: 0, patch: 1 },
        type: "fixed",
        description: "Bug B",
      }),
    ];

    const grouped = groupChangelogByVersion(entries);
    expect(grouped.size).toBe(2);

    const formatted = formatChangelog(entries);
    expect(formatted).toContain("# Changelog");
    expect(formatted).toContain("## 1.1.0");
    expect(formatted).toContain("## 1.0.1");
  });
});
