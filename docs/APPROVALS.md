# Approvals

Release approvals gate the transition from candidate to recorded release.

## Purpose

Approvals ensure that a human (or authorized agent) has reviewed the evidence and explicitly authorized a release.

## Workflow

```
ReleaseCandidate (status: candidate)
        │
        ├── approveRelease() ──► ReleaseApproval (approved)
        │                              │
        │                              ▼
        │                        Candidate (status: approved)
        │                              │
        │                              ▼
        │                        createReleaseRecord()
        │
        └── rejectRelease() ──► ReleaseApproval (rejected)
                                       │
                                       ▼
                                 Candidate (status: failed)
```

## Approving a release

```typescript
import { approveRelease } from "@ecosystem/releases";

const { approval, candidate } = approveRelease({
  id: "approval-2.0.0",
  candidate,
  approver: "release-manager",
  rationale: "All qualification gates passed. Staging deployment verified.",
  conditions: [
    "Monitor error rate for 24 hours post-release",
    "Verify OAuth2 provider connectivity within 1 hour",
  ],
});
```

### Approval requirements

| Requirement | Severity |
|-------------|----------|
| Approver identity must be non-empty | Error |
| Rationale must be non-empty | Error |
| Candidate must be in `candidate` status | Error |

### Approval record

| Field | Purpose |
|-------|---------|
| `decision` | `approved` or `rejected` |
| `approver` | Who made the decision |
| `rationale` | Why the decision was made |
| `conditions` | Optional post-release conditions |
| `decidedAt` | Timestamp of the decision |

## Rejecting a release

```typescript
import { rejectRelease } from "@ecosystem/releases";

const { approval, candidate } = rejectRelease({
  id: "approval-2.0.0-rejected",
  candidate,
  approver: "release-manager",
  rationale: "Smoke tests failed on staging after deployment",
});
```

Rejection sets the candidate status to `failed`. A new candidate can be created for the same plan.

## Multiple approvals

The model supports multiple approval records per candidate (e.g., re-approval after conditions are met). However, `createReleaseRecord()` requires a single approval with `decision: "approved"`.

## Future integration

- Approver identity will be verified against the **identity** machine
- Approval events will be emitted to the **events** machine
- Approval policies will be enforced by the **governance** machine

## What approvals are not

- Not automated gate checks (those belong to **qualification**)
- Not deployment authorization (that belongs to **deployment**)
- Not code review (that belongs to the development workflow)

Approvals are explicit human decisions about whether to release.
