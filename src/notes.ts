import type { ReleaseNotes, SemanticVersion } from "./types.js";

export interface CreateReleaseNotesInput {
  readonly id: string;
  readonly version: SemanticVersion;
  readonly title: string;
  readonly summary: string;
  readonly highlights?: readonly string[];
  readonly breakingChanges?: readonly string[];
  readonly knownIssues?: readonly string[];
  readonly contributors?: readonly string[];
  readonly createdAt?: string;
}

export function createReleaseNotes(input: CreateReleaseNotesInput): ReleaseNotes {
  if (!input.title.trim()) {
    throw new Error("Release notes must have a title");
  }
  if (!input.summary.trim()) {
    throw new Error("Release notes must have a summary");
  }

  return {
    id: input.id,
    version: input.version,
    title: input.title,
    summary: input.summary,
    highlights: input.highlights ?? [],
    breakingChanges: input.breakingChanges ?? [],
    knownIssues: input.knownIssues ?? [],
    contributors: input.contributors ?? [],
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}

export function formatReleaseNotes(notes: ReleaseNotes): string {
  const lines: string[] = [
    `# ${notes.title}`,
    "",
    `Version: ${notes.version.major}.${notes.version.minor}.${notes.version.patch}`,
    "",
    notes.summary,
    "",
  ];

  if (notes.highlights.length > 0) {
    lines.push("## Highlights", "");
    for (const highlight of notes.highlights) {
      lines.push(`- ${highlight}`);
    }
    lines.push("");
  }

  if (notes.breakingChanges.length > 0) {
    lines.push("## Breaking Changes", "");
    for (const change of notes.breakingChanges) {
      lines.push(`- ${change}`);
    }
    lines.push("");
  }

  if (notes.knownIssues.length > 0) {
    lines.push("## Known Issues", "");
    for (const issue of notes.knownIssues) {
      lines.push(`- ${issue}`);
    }
    lines.push("");
  }

  if (notes.contributors.length > 0) {
    lines.push("## Contributors", "");
    for (const contributor of notes.contributors) {
      lines.push(`- ${contributor}`);
    }
    lines.push("");
  }

  return lines.join("\n").trimEnd();
}
