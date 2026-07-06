# Release Candidate

A release candidate represents a specific version that has passed readiness gates and is ready for approval.

## Purpose

Candidates bridge the gap between planning and recording. They aggregate evidence from other engineering machines to prove a version is ready to release.

## Readiness requirements

A candidate **cannot be created** without all of the following:

| Requirement | Source machine | Field |
|-------------|---------------|-------|
| Version | releases | `version` |
| Repository reference | repositories | `repository` |
| Artifact reference | build / packages | `artifact` |
| Test evidence | testing | `testEvidence` |
| Build evidence | build | `buildEvidence` |
| Qualification evidence | qualification | `qualificationEvidence` |
| Deployment plan **or** result | deployment | `deploymentPlan` / `deploymentResult` |
| Known risks | releases | `knownRisks` |
| Rollback plan **or** no-rollback reason | deployment / governance | `rollbackPlan` / `noRollbackReason` |
| Release notes | releases | `releaseNotesId` |

If any requirement is missing, `createReleaseCandidate()` throws an error.

## Creating a candidate

```typescript
import { createReleaseCandidate } from "@ecosystem/releases";

const candidate = createReleaseCandidate({
  id: "candidate-2.0.0-rc1",
  planId: "plan-2026-q3",
  version: { major: 2, minor: 0, patch: 0, prerelease: "rc.1" },
  repository: { id: "repo-auth", name: "auth-service" },
  artifact: {
    id: "art-2.0.0-rc1",
    type: "container-image",
    uri: "registry.example/auth:2.0.0-rc.1",
  },
  testEvidence: {
    id: "test-run-42",
    source: "testing",
    uri: "evidence://testing/run-42",
    recordedAt: "2026-07-01T10:00:00Z",
  },
  buildEvidence: {
    id: "build-run-17",
    source: "build",
    uri: "evidence://build/run-17",
    recordedAt: "2026-07-01T09:00:00Z",
  },
  qualificationEvidence: {
    id: "qual-run-5",
    source: "qualification",
    uri: "evidence://qualification/run-5",
    recordedAt: "2026-07-01T11:00:00Z",
  },
  deploymentPlan: {
    id: "deploy-staging",
    targetEnvironment: "staging",
    strategy: "rolling",
    steps: ["deploy to staging", "run smoke tests"],
  },
  knownRisks: ["medium"],
  rollbackPlan: {
    id: "rollback-1.9",
    strategy: "redeploy-previous",
    steps: ["redeploy auth:1.9.0", "verify health checks"],
  },
  releaseNotesId: "notes-2.0.0-rc1",
});
```

## Deployment flexibility

Candidates accept either:

- **Deployment plan** — for releases not yet deployed (pre-production approval)
- **Deployment result** — for releases already deployed to staging (post-deployment approval)

At least one must be present.

## Rollback flexibility

Candidates accept either:

- **Rollback plan** — documented steps to revert the release
- **No-rollback reason** — explicit justification when rollback is not possible (e.g., irreversible data migration), with approver identity

At least one must be present.

## Status transitions

| From | To | Trigger |
|------|----|---------|
| — | `candidate` | `createReleaseCandidate()` |
| `candidate` | `approved` | `approveRelease()` |
| `candidate` | `failed` | `rejectRelease()` |

## Multiple candidates per plan

If a candidate is rejected or fails, a new candidate can be created for the same plan with a different artifact or version. Each candidate is independently validated.
