# Release Notes

Release notes document what changed in a release for human consumption.

## Purpose

Release notes serve multiple audiences:

- **Users** — what is new, what broke, what to watch for
- **Operators** — deployment context and known issues
- **Approvers** — summary of changes being approved

## Structure

| Field | Purpose |
|-------|---------|
| `title` | Release title (e.g., "Release 2.0.0") |
| `summary` | Brief overview of the release |
| `highlights` | Notable new features or improvements |
| `breakingChanges` | Changes that require user action |
| `knownIssues` | Issues present in this release |
| `contributors` | People who contributed |

## Creating release notes

```typescript
import { createReleaseNotes, formatReleaseNotes } from "@ecosystem/releases";

const notes = createReleaseNotes({
  id: "notes-2.0.0",
  version: { major: 2, minor: 0, patch: 0 },
  title: "Release 2.0.0 — Authentication Overhaul",
  summary: "Major authentication rewrite with OAuth2 support",
  highlights: [
    "OAuth2 provider integration",
    "Session refresh without re-login",
    "50% reduction in auth latency",
  ],
  breakingChanges: [
    "Removed legacy token format — migrate to JWT",
    "API key endpoints moved from /v1/keys to /v2/credentials",
  ],
  knownIssues: [
    "Rate limiting may be aggressive for bulk operations",
  ],
  contributors: ["alice", "bob", "charlie"],
});

const markdown = formatReleaseNotes(notes);
```

## Formatted output

`formatReleaseNotes()` produces markdown suitable for inclusion in release communications:

```markdown
# Release 2.0.0 — Authentication Overhaul

Version: 2.0.0

Major authentication rewrite with OAuth2 support

## Highlights

- OAuth2 provider integration
- Session refresh without re-login

## Breaking Changes

- Removed legacy token format — migrate to JWT

## Known Issues

- Rate limiting may be aggressive for bulk operations
```

## Relationship to changelog

Release notes are **narrative** — they tell a story about the release.

Changelog entries are **atomic** — each describes a single change with a type (added, changed, fixed, etc.).

A release typically has one set of release notes and multiple changelog entries.

## Requirements

- Every release candidate must reference release notes via `releaseNotesId`
- Release notes must have a non-empty `title` and `summary`
- Release notes are created before the candidate, not after the release

## What release notes are not

- Not a full documentation site (see **documentation** machine)
- Not a commit log (see **changelog** entries)
- Not marketing copy (releases formats facts, not campaigns)
