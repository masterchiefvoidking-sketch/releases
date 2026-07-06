# Release Model

The releases machine models the complete lifecycle of a software release from planning through recording.

## Core entities

### ReleasePlan

A forward-looking declaration of intent to release. Created before any artifacts exist.

| Field | Purpose |
|-------|---------|
| `id` | Unique plan identifier |
| `name` | Human-readable plan name |
| `description` | What this release aims to deliver |
| `targetVersion` | Intended semantic version |
| `repository` | Which repository is being released |
| `scope` | Features, fixes, or changes in scope |
| `risks` | Assessed risk levels |
| `status` | Lifecycle status (starts as `planned`) |

### ReleaseCandidate

A specific version ready for approval. Requires evidence from build, testing, qualification, and deployment machines.

| Field | Purpose |
|-------|---------|
| `version` | Exact semantic version |
| `artifact` | Reference to the built artifact |
| `testEvidence` | Proof tests passed |
| `buildEvidence` | Proof build succeeded |
| `qualificationEvidence` | Proof qualification gates passed |
| `deploymentPlan` or `deploymentResult` | How or whether deployment occurred |
| `knownRisks` | Documented risks for this candidate |
| `rollbackPlan` or `noRollbackReason` | Recovery strategy |
| `releaseNotesId` | Link to release notes |

### ReleaseRecord

An immutable record that a release occurred. Created only after approval.

| Field | Purpose |
|-------|---------|
| `candidateId` | Which candidate was released |
| `approvalId` | Which approval authorized it |
| `releasedAt` | When the release happened |
| `releasedBy` | Who performed the release |
| `changelogEntryIds` | Associated changelog entries |

### ReleaseNotes

Human-readable documentation of what changed in a release.

### ReleaseApproval

A decision record — approved or rejected — with rationale and optional conditions.

### ReleaseReport

A summary generated from a release record, notes, and approvals.

### ChangelogEntry

A structured, versioned change description for changelog generation.

## Status lifecycle

```
planned ──► candidate ──► approved ──► released
                │              │
                ▼              ▼
             failed        rolled_back
                              │
                              ▼
                          deprecated

planned ──► cancelled
```

| Status | Meaning |
|--------|---------|
| `planned` | Release is intended but no candidate exists |
| `candidate` | Artifact exists, evidence collected, awaiting approval |
| `approved` | Approved for release, not yet recorded |
| `released` | Release recorded and complete |
| `failed` | Candidate rejected or release failed |
| `rolled_back` | Released version was rolled back |
| `deprecated` | Release is no longer supported |
| `cancelled` | Plan abandoned before candidate creation |

## Risk levels

| Level | Meaning |
|-------|---------|
| `low` | Routine release, minimal impact |
| `medium` | Notable changes, standard monitoring |
| `high` | Significant changes, enhanced monitoring required |
| `critical` | High-impact release, requires explicit escalation |

## Relationships

```
ReleasePlan
    │
    ├──► ReleaseCandidate (1..n attempts)
    │         │
    │         ├──► ReleaseApproval (1..n decisions)
    │         │
    │         └──► ReleaseNotes (1 per candidate)
    │
    └──► ReleaseRecord (0..1 per successful release)
              │
              ├──► ReleaseReport
              └──► ChangelogEntry (0..n)
```

## Design principles

1. **Model-first** — types and validation before integrations
2. **Evidence-based** — candidates require proof, not assertions
3. **Immutable records** — release history is append-only
4. **Separation of concerns** — releases manages identity and history, not execution
5. **Provider-agnostic** — publishing is a future concern via adapters
