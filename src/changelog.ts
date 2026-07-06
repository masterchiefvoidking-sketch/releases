import type { ChangelogEntry, SemanticVersion } from "./types.js";
import { formatVersion } from "./version.js";

export interface CreateChangelogEntryInput {
  readonly id: string;
  readonly version: SemanticVersion;
  readonly date?: string;
  readonly type: ChangelogEntry["type"];
  readonly scope?: string;
  readonly description: string;
  readonly breaking?: boolean;
}

export function createChangelogEntry(input: CreateChangelogEntryInput): ChangelogEntry {
  if (!input.description.trim()) {
    throw new Error("Changelog entry must have a description");
  }

  return {
    id: input.id,
    version: input.version,
    date: input.date ?? new Date().toISOString().slice(0, 10),
    type: input.type,
    ...(input.scope !== undefined ? { scope: input.scope } : {}),
    description: input.description,
    breaking: input.breaking ?? false,
  };
}

export function formatChangelogEntry(entry: ChangelogEntry): string {
  const version = formatVersion(entry.version);
  const scope = entry.scope ? `**${entry.scope}:** ` : "";
  const breaking = entry.breaking ? " **[BREAKING]**" : "";
  return `- ${scope}${entry.description}${breaking} (${version}, ${entry.type})`;
}

export function groupChangelogByVersion(
  entries: readonly ChangelogEntry[],
): Map<string, ChangelogEntry[]> {
  const grouped = new Map<string, ChangelogEntry[]>();

  for (const entry of entries) {
    const key = formatVersion(entry.version);
    const existing = grouped.get(key) ?? [];
    existing.push(entry);
    grouped.set(key, existing);
  }

  return grouped;
}

export function formatChangelog(entries: readonly ChangelogEntry[]): string {
  const grouped = groupChangelogByVersion(entries);
  const versions = [...grouped.keys()].sort((a, b) => b.localeCompare(a));
  const lines: string[] = ["# Changelog", ""];

  for (const version of versions) {
    const versionEntries = grouped.get(version) ?? [];
    const date = versionEntries[0]?.date ?? "";
    lines.push(`## ${version}${date ? ` (${date})` : ""}`, "");

    for (const entry of versionEntries) {
      lines.push(formatChangelogEntry(entry));
    }
    lines.push("");
  }

  return lines.join("\n").trimEnd();
}
