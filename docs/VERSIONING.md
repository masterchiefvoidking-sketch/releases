# Versioning

releases supports semantic versioning concepts without publishing anything.

## Semantic version structure

```
MAJOR.MINOR.PATCH[-PRERELEASE][+BUILD]
```

| Component | Meaning | Example |
|-----------|---------|---------|
| `major` | Breaking changes | `2` |
| `minor` | New features, backward compatible | `3` |
| `patch` | Bug fixes, backward compatible | `1` |
| `prerelease` | Pre-release identifier | `beta.1`, `rc.2` |
| `build` | Build metadata | `20260701`, `sha.abc123` |

## Parsing and formatting

```typescript
import { parseVersion, formatVersion } from "@ecosystem/releases";

const { version } = parseVersion("2.3.1-beta.1+build.42");
// { major: 2, minor: 3, patch: 1, prerelease: "beta.1", build: "build.42" }

formatVersion(version); // "2.3.1-beta.1+build.42"
```

## Bumping versions

```typescript
import { bumpVersion } from "@ecosystem/releases";

const current = { major: 1, minor: 2, patch: 3 };

bumpVersion(current, "patch"); // { major: 1, minor: 2, patch: 4 }
bumpVersion(current, "minor"); // { major: 1, minor: 3, patch: 0 }
bumpVersion(current, "major"); // { major: 2, minor: 0, patch: 0 }
```

## Comparing versions

```typescript
import { compareVersions } from "@ecosystem/releases";

compareVersions(
  { major: 1, minor: 0, patch: 0 },
  { major: 1, minor: 0, patch: 0, prerelease: "beta" },
); // 1 (stable > prerelease)

compareVersions(
  { major: 1, minor: 0, patch: 0, prerelease: "alpha" },
  { major: 1, minor: 0, patch: 0, prerelease: "beta" },
); // -1 (alpha < beta)
```

## Prerelease handling

```typescript
import { isPrerelease, withPrerelease, withBuildMetadata } from "@ecosystem/releases";

isPrerelease({ major: 1, minor: 0, patch: 0 }); // false
isPrerelease({ major: 1, minor: 0, patch: 0, prerelease: "rc.1" }); // true

withPrerelease({ major: 2, minor: 0, patch: 0 }, "rc.1");
// { major: 2, minor: 0, patch: 0, prerelease: "rc.1" }

withBuildMetadata({ major: 2, minor: 0, patch: 0 }, "sha.abc123");
// { major: 2, minor: 0, patch: 0, build: "sha.abc123" }
```

## Version in release lifecycle

| Stage | Version role |
|-------|-------------|
| Plan | `targetVersion` — intended version |
| Candidate | `version` — exact version being released |
| Record | `version` — immutable released version |
| Notes | `version` — version the notes describe |
| Changelog | `version` — version the change belongs to |

## What versioning does not do

- Does not determine which version to release next (that is a planning decision)
- Does not enforce version policies (that belongs to **governance**)
- Does not publish version tags (that belongs to future **provider** integrations)
- Does not manage package.json or Cargo.toml versions (that belongs to **repositories**)

releases parses, formats, compares, and attaches versions to release entities.
