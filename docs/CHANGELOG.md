# Changelog

Changelog entries provide structured, atomic descriptions of individual changes grouped by version.

## Purpose

While release notes tell a narrative, changelog entries catalog every change with a type and scope. They enable automated changelog generation.

## Entry structure

| Field | Purpose |
|-------|---------|
| `version` | Which release this change belongs to |
| `date` | When the change was recorded |
| `type` | Category of change |
| `scope` | Optional scope (e.g., module name) |
| `description` | What changed |
| `breaking` | Whether this is a breaking change |

## Change types

| Type | Meaning |
|------|---------|
| `added` | New feature or capability |
| `changed` | Change to existing behavior |
| `deprecated` | Feature marked for removal |
| `removed` | Feature removed |
| `fixed` | Bug fix |
| `security` | Security-related fix |

## Creating entries

```typescript
import { createChangelogEntry, formatChangelog } from "@ecosystem/releases";

const entries = [
  createChangelogEntry({
    id: "cl-1",
    version: { major: 2, minor: 0, patch: 0 },
    type: "added",
    scope: "auth",
    description: "OAuth2 provider integration",
  }),
  createChangelogEntry({
    id: "cl-2",
    version: { major: 2, minor: 0, patch: 0 },
    type: "removed",
    scope: "auth",
    description: "Legacy token format",
    breaking: true,
  }),
  createChangelogEntry({
    id: "cl-3",
    version: { major: 2, minor: 0, patch: 0 },
    type: "fixed",
    scope: "cache",
    description: "Race condition in cache invalidation",
  }),
];

const markdown = formatChangelog(entries);
```

## Formatted output

```markdown
# Changelog

## 2.0.0 (2026-07-01)

- **auth:** OAuth2 provider integration (2.0.0, added)
- **auth:** Legacy token format **[BREAKING]** (2.0.0, removed)
- **cache:** Race condition in cache invalidation (2.0.0, fixed)
```

## Grouping

`groupChangelogByVersion()` groups entries by version string for custom formatting or filtering.

## Relationship to release records

Release records reference changelog entries via `changelogEntryIds`. This links the immutable release history to the specific changes included.

## What changelog is not

- Not a commit log (commits belong to **repositories**)
- Not release notes (notes are narrative; changelog is atomic)
- Not a publishing format (Keep a Changelog, conventional commits output are provider concerns)

releases models changelog data. Formatting for specific standards is a future provider concern.
