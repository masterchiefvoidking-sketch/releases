# Baseline Result

Initial baseline for the **releases** engineering machine.

## What was built

### Project scaffolding

- TypeScript library (`@ecosystem/releases` v0.1.0)
- Vitest test runner with 8 test files, 40 tests
- ESLint with typescript-eslint
- ESM module format with NodeNext resolution

### Source modules (`src/`)

| Module | Purpose |
|--------|---------|
| `types.ts` | Core domain types (ReleasePlan, ReleaseCandidate, ReleaseRecord, etc.) |
| `plan.ts` | `createReleasePlan()`, `validateReleasePlan()` |
| `candidate.ts` | `createReleaseCandidate()`, `validateReleaseCandidateReadiness()` |
| `record.ts` | `createReleaseRecord()`, `validateReleaseRecord()`, status transitions |
| `notes.ts` | `createReleaseNotes()`, `formatReleaseNotes()` |
| `approval.ts` | `approveRelease()`, `rejectRelease()` |
| `version.ts` | Semantic version parsing, formatting, comparison, bumping |
| `changelog.ts` | `createChangelogEntry()`, formatting and grouping |
| `provider.ts` | Provider adapter interface and registry (no implementations) |
| `validate.ts` | `validateRelease()`, `summarizeRelease()`, `mergeValidationResults()` |
| `index.ts` | Public API exports |

### Core types implemented

- `ReleasePlan`, `ReleaseCandidate`, `ReleaseRecord`
- `ReleaseNotes`, `ReleaseApproval`, `ReleaseReport`
- `ChangelogEntry`
- `ReleaseStatus` (8 statuses: planned, candidate, approved, released, failed, rolled_back, deprecated, cancelled)
- `ReleaseRisk` (4 levels: low, medium, high, critical)
- Supporting types: `SemanticVersion`, `EvidenceReference`, `ArtifactReference`, `RepositoryReference`, `DeploymentPlan`, `DeploymentResult`, `RollbackPlan`, `NoRollbackReason`

### Functions implemented

| Function | Module |
|----------|--------|
| `createReleasePlan()` | plan.ts |
| `validateReleasePlan()` | plan.ts |
| `createReleaseCandidate()` | candidate.ts |
| `validateReleaseCandidateReadiness()` | candidate.ts |
| `approveRelease()` | approval.ts |
| `rejectRelease()` | approval.ts |
| `createReleaseRecord()` | record.ts |
| `validateReleaseRecord()` | record.ts |
| `createReleaseNotes()` | notes.ts |
| `createChangelogEntry()` | changelog.ts |
| `summarizeRelease()` | validate.ts |
| `validateRelease()` | validate.ts |

### Documentation (`docs/`)

- `RELEASE_MODEL.md` — domain model overview
- `RELEASE_PLAN.md` — release planning
- `RELEASE_CANDIDATE.md` — candidate readiness requirements
- `RELEASE_NOTES.md` — release notes format
- `APPROVALS.md` — approval workflow
- `VERSIONING.md` — semantic versioning
- `CHANGELOG.md` — changelog entries
- `PROVIDER_MODEL.md` — future provider adapters
- `NON_GOALS.md` — explicit exclusions
- `DECISIONS.md` — 10 architecture decision records

### Tests (`tests/`)

8 test files covering all core modules with fixtures for shared test data.

## Verification results

```
$ npm install
added 150 packages, and audited 151 packages in 8s

$ npm test
 Test Files  8 passed (8)
      Tests  40 passed (40)
   Duration  660ms

$ npm run build
> tsc
(exit 0)

$ npm run typecheck
> tsc --noEmit
(exit 0)

$ npm run lint
> eslint src tests
(exit 0)

$ npm audit --audit-level=moderate
5 vulnerabilities (3 moderate, 1 high, 1 critical)
  esbuild <=0.24.2 (moderate) — transitive via vitest/vite
  vite <=6.4.2 — transitive via vitest
  vitest <=3.2.5 — dev dependency
```

All functional quality gates pass. Audit reports 5 vulnerabilities in transitive dev dependencies (vitest/vite/esbuild chain). These are development-only dependencies with no production runtime impact. Upgrading to vitest 4.x would resolve them but introduces breaking changes deferred to a future maintenance pass.

## Known limitations

1. **No persistence** — all state is in-memory
2. **No event emission** — does not integrate with the events machine
3. **No identity verification** — approver/releaser identities are plain strings
4. **No provider implementations** — adapter interface defined, zero providers built
5. **No external publishing** — does not push to GitHub, npm, Docker, or any platform
6. **No CLI or server** — library-only, programmatic API
7. **No governance integration** — readiness rules are hardcoded, not policy-driven
8. **Dev dependency audit findings** — vitest 2.x transitive vulnerabilities (non-production)

## Intentionally excluded

| Exclusion | Rationale |
|-----------|-----------|
| Provider implementations | Separate repositories (provider-github-releases, provider-npm, etc.) |
| Database or file storage | Persistence is a future concern |
| Event publishing | Requires coordination with events machine schemas |
| Identity verification | Requires integration with identity machine |
| UI or HTTP server | releases is consumed by other engineering machines |
| Build/test/deploy execution | Explicit non-goals per mission statement |
| Automated version bumping | Versioning is modeled, not automated |
| Release scheduling | Planning concern external to this machine |
| Monorepo orchestration | Belongs to workbench |

## Next recommended engineering machine

**workbench** — the orchestration layer that composes releases with build, testing, deployment, packages, and other machines into end-to-end release workflows.

workbench would:

1. Create release plans from repository state
2. Collect evidence from build, testing, and qualification
3. Create release candidates when evidence is complete
4. Route candidates through approval workflows
5. Record releases and emit events
6. Optionally trigger provider publishing

releases provides the domain model and validation. workbench provides the workflow.
