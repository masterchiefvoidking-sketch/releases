# Non-Goals

Explicit boundaries for the releases engineering machine.

## releases will never

### Build software
- Compile source code
- Bundle assets
- Produce container images or binaries
- Manage build configurations or toolchains

**Belongs to:** `build`

### Test software
- Run unit, integration, or end-to-end tests
- Collect test results or coverage
- Define test suites or frameworks

**Belongs to:** `testing`

### Deploy software
- Push artifacts to environments
- Manage deployment strategies or rollouts
- Configure infrastructure or services

**Belongs to:** `deployment`

### Package software
- Publish to npm, PyPI, or other registries
- Manage package manifests or dependencies
- Resolve version conflicts in dependency trees

**Belongs to:** `packages`

### Author documentation
- Write API documentation
- Host documentation sites
- Generate docs from source code

**Belongs to:** `documentation`

### Define standards
- Enforce coding standards
- Define qualification gate policies
- Set organizational release policies

**Belongs to:** `governance`, `qualification`

### Provide CI/CD
- Run pipelines or workflows
- Manage build agents or runners
- Trigger or orchestrate automation

**Belongs to:** CI providers, `workbench`

### Market or promote releases
- Write marketing copy
- Manage release announcements
- Handle social media or blog posts

**Belongs to:** external communication tools

## releases will never become

- A changelog-only tool (changelog is one output, not the purpose)
- A version bumping CLI (versioning is modeled, not automated)
- A Git tag manager (tagging is a provider concern)
- A monorepo release orchestrator (orchestration belongs to `workbench`)
- A release calendar or scheduling system (scheduling is a planning concern external to this machine)

## What releases does instead

| Instead of... | releases... |
|---------------|-------------|
| Building artifacts | References artifacts built by `build` |
| Running tests | Requires test evidence from `testing` |
| Deploying software | Requires deployment plan/result from `deployment` |
| Publishing packages | Defines provider adapters for future publishing |
| Writing docs | Models release notes as structured data |
| Enforcing policies | Validates readiness requirements, defers policy to `governance` |

## Boundary principle

If an action **produces or modifies running software**, it is not releases.

If an action **records, validates, or communicates release identity and history**, it is releases.
