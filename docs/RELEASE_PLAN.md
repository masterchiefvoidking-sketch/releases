# Release Plan

A release plan declares intent to release a specific version of a repository.

## Purpose

Planning happens before artifacts exist. A plan captures:

- What version is targeted
- Which repository is involved
- What scope of changes is included
- What risks are anticipated

## Creating a plan

```typescript
import { createReleasePlan, validateReleasePlan } from "@ecosystem/releases";

const plan = createReleasePlan({
  id: "plan-2026-q3",
  name: "Q3 Feature Release",
  description: "Quarterly feature release with auth improvements",
  targetVersion: { major: 2, minor: 0, patch: 0 },
  repository: { id: "repo-auth", name: "auth-service" },
  scope: ["oauth2", "session-refresh", "rate-limiting"],
  risks: ["medium"],
});
```

## Validation rules

| Rule | Severity |
|------|----------|
| Must have `id` | Error |
| Must have `name` | Error |
| Must have `description` | Error |
| Must reference a repository with `id` and `name` | Error |
| Version components must be non-negative | Error |
| Should define scope | Warning |
| Should assess risks | Warning |

## Status

Plans start in `planned` status. A plan can be `cancelled` if the release is abandoned before a candidate is created.

Plans do not transition to `candidate` or beyond — that status belongs to release candidates derived from the plan.

## Relationship to candidates

One plan may produce multiple candidates (e.g., if the first candidate fails qualification). Each candidate references its parent plan via `planId`.

## What a plan does not include

- Artifact references (artifacts do not exist at planning time)
- Evidence (build, test, qualification happen after planning)
- Deployment details (deployment is planned at candidate stage)
- Release notes content (notes are authored when a candidate is prepared)
