# Architecture Decisions

Key decisions made during the initial implementation of the releases machine.

## ADR-001: Model-first, no integrations

**Decision:** Implement complete type definitions and validation before any external integrations.

**Rationale:** releases is consumed by other engineering machines. A stable domain model must exist before providers, events, or persistence are added.

**Consequence:** All functions operate on in-memory objects. No database, no file storage, no network calls.

## ADR-002: Evidence references, not evidence storage

**Decision:** Candidates reference evidence via `EvidenceReference` (id, source, uri) rather than embedding evidence content.

**Rationale:** Evidence is produced and stored by build, testing, and qualification machines. releases validates that evidence exists, not what it contains.

**Consequence:** Readiness validation checks for presence of references, not evidence quality.

## ADR-003: Immutable release records

**Decision:** `ReleaseRecord` is append-only. Status changes (rolled back, deprecated) create modified copies, not in-place mutations.

**Rationale:** Release history must be auditable. A release that happened cannot be un-happened — only marked as rolled back or deprecated.

**Consequence:** `markReleaseRolledBack()` and `markReleaseDeprecated()` return new record objects.

## ADR-004: Throw on readiness failure

**Decision:** `createReleaseCandidate()` throws when readiness requirements are not met, rather than returning a result with errors.

**Rationale:** A candidate without complete evidence is not a candidate. Allowing partial candidates would violate the readiness contract.

**Consequence:** Callers must ensure all evidence is available before calling `createReleaseCandidate()`.

## ADR-005: Provider interface without implementations

**Decision:** Define `ReleaseProvider` interface and registry, but implement zero providers.

**Rationale:** Publishing is a separate concern with separate repositories (provider-github-releases, provider-npm, etc.). The interface ensures future compatibility.

**Consequence:** `createProviderRegistry()` returns an empty registry. `PROVIDER_TYPES` and `DEFAULT_PROVIDER_CAPABILITIES` document expected provider behavior.

## ADR-006: Semantic versioning as structured data

**Decision:** Represent versions as `SemanticVersion` objects, not strings.

**Rationale:** Structured versions enable comparison, bumping, and prerelease detection without repeated parsing.

**Consequence:** `parseVersion()` and `formatVersion()` bridge between strings and objects. All release entities use `SemanticVersion`.

## ADR-007: Approval as separate entity

**Decision:** Approvals are their own entity type, not a field on candidates.

**Rationale:** Multiple approvals may occur per candidate (re-approval, conditional approval). Approvals are independently auditable.

**Consequence:** `createReleaseRecord()` requires both a candidate and an approval object.

## ADR-008: No event emission

**Decision:** Do not emit events to the events machine in this baseline.

**Rationale:** Event schemas for release lifecycle need coordination with the events machine. Model stability comes first.

**Consequence:** Future integration will emit events for plan creation, candidate approval, and release recording.

## ADR-009: Plain string identities

**Decision:** Approver, releaser, and contributor identities are plain strings.

**Rationale:** Identity verification belongs to the identity machine. This baseline focuses on the release model.

**Consequence:** Future integration will validate identities against the identity machine.

## ADR-010: Library-only, no server

**Decision:** releases is a TypeScript library with no HTTP server, CLI, or UI.

**Rationale:** releases is an engineering machine consumed by workbench, CI tools, and other machines — not used directly by humans.

**Consequence:** All interaction is via programmatic API (`import from "@ecosystem/releases"`).
