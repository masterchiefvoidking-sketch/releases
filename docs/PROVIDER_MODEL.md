# Provider Model

Future publishing integrations are defined as provider adapters. No implementations exist yet.

## Purpose

When releases needs to publish to GitHub Releases, npm, Docker Registry, or other platforms, it will do so through a uniform provider interface. This document defines that interface without implementing it.

## Provider types

| Type | Platform |
|------|----------|
| `github-releases` | GitHub Releases |
| `npm` | npm registry |
| `docker-registry` | Docker/OCI registries |
| `static-download` | Static file hosting |
| `app-store` | Mobile/desktop app stores |
| `custom` | User-defined providers |

## Provider interface

```typescript
interface ReleaseProvider {
  readonly type: ProviderType;
  readonly name: string;
  readonly capabilities: ProviderCapabilities;
  validate(input: ProviderPublishInput): Promise<{ valid: boolean; errors: string[] }>;
  publish(input: ProviderPublishInput): Promise<ProviderPublishResult>;
}
```

## Capabilities

Each provider type declares what it supports:

| Capability | Meaning |
|------------|---------|
| `supportsPrerelease` | Can publish prerelease versions |
| `supportsChangelog` | Can include changelog content |
| `supportsArtifacts` | Can attach binary artifacts |
| `supportsRollback` | Can unpublish or mark as withdrawn |

### Default capabilities by type

| Provider | Prerelease | Changelog | Artifacts | Rollback |
|----------|-----------|-----------|-----------|----------|
| GitHub Releases | yes | yes | yes | no |
| npm | yes | no | no | no |
| Docker Registry | yes | no | yes | no |
| Static Download | no | yes | yes | no |
| App Store | yes | yes | yes | no |
| Custom | yes | yes | yes | yes |

## Publish input

```typescript
interface ProviderPublishInput {
  readonly record: ReleaseRecord;
  readonly notes: ReleaseNotes;
  readonly artifacts?: readonly { uri: string; name: string; contentType?: string }[];
}
```

Providers receive the release record and notes. They do not re-validate readiness — that happened at candidate creation.

## Publish result

```typescript
interface ProviderPublishResult {
  readonly provider: ProviderType;
  readonly publishedAt: string;
  readonly externalId: string;
  readonly externalUrl?: string;
  readonly success: boolean;
  readonly message?: string;
}
```

## Provider registry

```typescript
import { createProviderRegistry } from "@ecosystem/releases";

const registry = createProviderRegistry();
// registry.register(myGitHubProvider);
// registry.get("github-releases");
// registry.list();
```

## Future provider repositories

| Repository | Provider type |
|------------|--------------|
| `provider-github-releases` | `github-releases` |
| `provider-npm` | `npm` |
| `provider-docker` | `docker-registry` |
| `provider-vercel` | `custom` |

Each provider repository will implement `ReleaseProvider` and register itself with the releases machine.

## Design constraints

1. Providers receive already-validated release records
2. Providers do not modify release state — they publish and report
3. Publishing failures do not change release record status
4. Multiple providers can publish the same release to different platforms
5. Provider selection is a deployment/distribution decision, not a release decision

## What providers are not

- Not part of this repository
- Not required for release planning, approval, or recording
- Not responsible for version determination or readiness validation

Providers are optional publishing adapters for already-recorded releases.
