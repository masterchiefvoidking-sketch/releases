# releases

The canonical release management machine for the personal digital ecosystem.

**releases** models, validates, records, and communicates software releases. It is the single source of truth for release identity, readiness, notes, versions, approvals, and history.

## What releases is

A focused engineering machine that future tools can use to:

- **Plan** upcoming releases with target versions, scope, and risk assessment
- **Validate** release readiness against evidence from build, testing, and qualification
- **Approve** or reject release candidates with documented rationale
- **Record** immutable release history with artifacts, approvals, and timestamps
- **Document** release notes and changelog entries
- **Report** on release outcomes and status

## What releases is not

| System | releases is NOT |
|--------|-----------------|
| **build** | Does not compile, bundle, or produce artifacts |
| **testing** | Does not run tests or collect test results |
| **deployment** | Does not deploy software to environments |
| **packages** | Does not publish to npm, Docker, or registries |
| **documentation** | Does not author or host documentation sites |
| **CI provider** | Does not run pipelines or workflows |
| **Publishing platform** | Does not push releases to GitHub, Vercel, or app stores |

releases **consumes evidence** from these systems and **produces release records** that describe what was released, when, by whom, and with what approval.

## How releases relates to other machines

```
build ──────────► artifact reference
testing ────────► test evidence
qualification ──► qualification evidence
deployment ─────► deployment plan / result
repositories ───► repository reference
                    │
                    ▼
              ┌───────────┐
              │  releases  │
              └───────────┘
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
  ReleaseRecord  ReleaseNotes  ChangelogEntry
```

## Example usage

```typescript
import {
  createReleasePlan,
  validateReleasePlan,
  createReleaseNotes,
  createReleaseCandidate,
  approveRelease,
  createReleaseRecord,
  createChangelogEntry,
  summarizeRelease,
  parseVersion,
} from "@ecosystem/releases";

// 1. Plan a release
const plan = createReleasePlan({
  id: "plan-2026-07",
  name: "July Feature Release",
  description: "Monthly feature release for example-app",
  targetVersion: parseVersion("1.3.0").version,
  repository: { id: "repo-1", name: "example-app" },
  scope: ["feature-auth", "bugfix-cache"],
  risks: ["medium"],
});

validateReleasePlan(plan); // { valid: true, errors: [], warnings: [] }

// 2. Create release notes
const notes = createReleaseNotes({
  id: "notes-1.3.0",
  version: parseVersion("1.3.0").version,
  title: "Release 1.3.0",
  summary: "Authentication improvements and cache fixes",
  highlights: ["OAuth2 support", "50% faster cache lookups"],
});

// 3. Create a release candidate (requires evidence from other machines)
const candidate = createReleaseCandidate({
  id: "candidate-1.3.0",
  planId: plan.id,
  version: parseVersion("1.3.0").version,
  repository: { id: "repo-1", name: "example-app" },
  artifact: { id: "art-1", type: "container", uri: "registry.example/app:1.3.0" },
  testEvidence: { id: "test-1", source: "testing", uri: "evidence://test/run-1", recordedAt: "..." },
  buildEvidence: { id: "build-1", source: "build", uri: "evidence://build/run-1", recordedAt: "..." },
  qualificationEvidence: { id: "qual-1", source: "qualification", uri: "evidence://qual/run-1", recordedAt: "..." },
  deploymentPlan: { id: "deploy-1", targetEnvironment: "production", strategy: "rolling", steps: ["deploy", "verify"] },
  knownRisks: ["medium"],
  rollbackPlan: { id: "rb-1", strategy: "redeploy-previous", steps: ["redeploy 1.2.0"] },
  releaseNotesId: notes.id,
});

// 4. Approve the release
const { approval, candidate: approved } = approveRelease({
  id: "approval-1",
  candidate,
  approver: "release-manager",
  rationale: "All gates passed, staging verified",
});

// 5. Record the release
const record = createReleaseRecord({
  id: "record-1.3.0",
  candidate: approved,
  approval,
  releasedBy: "release-manager",
  changelogEntryIds: ["changelog-1"],
});

// 6. Generate a report
const report = summarizeRelease({ record, notes, approvals: [approval] });
```

## Release readiness

No release candidate can be created without:

- Version
- Repository reference
- Artifact reference
- Test evidence
- Build evidence
- Qualification evidence
- Deployment plan **or** deployment result
- Known risks
- Rollback plan **or** no-rollback reason
- Release notes reference

## Current limitations

- **No provider integrations** — GitHub Releases, npm, Docker, and other publishing adapters are defined but not implemented
- **No persistence** — all state is in-memory; no database or file storage
- **No event emission** — does not publish to the events machine yet
- **No identity integration** — approver identity is a plain string, not verified against the identity machine
- **No UI or server** — library-only, consumed by other engineering tools

## Documentation

| Document | Description |
|----------|-------------|
| [RELEASE_MODEL.md](docs/RELEASE_MODEL.md) | Core domain model overview |
| [RELEASE_PLAN.md](docs/RELEASE_PLAN.md) | Release planning |
| [RELEASE_CANDIDATE.md](docs/RELEASE_CANDIDATE.md) | Candidate readiness |
| [RELEASE_NOTES.md](docs/RELEASE_NOTES.md) | Release notes format |
| [APPROVALS.md](docs/APPROVALS.md) | Approval workflow |
| [VERSIONING.md](docs/VERSIONING.md) | Semantic versioning |
| [CHANGELOG.md](docs/CHANGELOG.md) | Changelog entries |
| [PROVIDER_MODEL.md](docs/PROVIDER_MODEL.md) | Future provider adapters |
| [NON_GOALS.md](docs/NON_GOALS.md) | Explicit exclusions |
| [DECISIONS.md](docs/DECISIONS.md) | Architecture decisions |

## Development

```bash
npm install
npm test
npm run build
npm run typecheck
npm run lint
npm audit
```

## License

MIT
