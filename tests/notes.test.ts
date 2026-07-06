import { describe, it, expect } from "vitest";
import { createReleaseNotes, formatReleaseNotes } from "../src/notes.js";
import { sampleVersion } from "./fixtures.js";

describe("createReleaseNotes", () => {
  it("creates release notes with defaults", () => {
    const notes = createReleaseNotes({
      id: "notes-1",
      version: sampleVersion,
      title: "Release 1.2.3",
      summary: "Bug fixes and improvements",
    });

    expect(notes.highlights).toEqual([]);
    expect(notes.breakingChanges).toEqual([]);
    expect(notes.createdAt).toBeDefined();
  });

  it("requires title and summary", () => {
    expect(() =>
      createReleaseNotes({
        id: "notes-1",
        version: sampleVersion,
        title: " ",
        summary: "Summary",
      }),
    ).toThrow(/title/i);
  });
});

describe("formatReleaseNotes", () => {
  it("formats notes as markdown", () => {
    const notes = createReleaseNotes({
      id: "notes-1",
      version: sampleVersion,
      title: "Release 1.2.3",
      summary: "Bug fixes and improvements",
      highlights: ["Faster startup"],
      breakingChanges: ["Removed legacy API"],
      knownIssues: ["Minor UI glitch"],
      contributors: ["alice", "bob"],
    });

    const formatted = formatReleaseNotes(notes);
    expect(formatted).toContain("# Release 1.2.3");
    expect(formatted).toContain("## Highlights");
    expect(formatted).toContain("- Faster startup");
    expect(formatted).toContain("## Breaking Changes");
    expect(formatted).toContain("## Known Issues");
    expect(formatted).toContain("## Contributors");
  });
});
