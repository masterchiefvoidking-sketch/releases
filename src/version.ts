import type { SemanticVersion } from "./types.js";

export interface ParseVersionResult {
  readonly version: SemanticVersion;
  readonly raw: string;
}

const VERSION_PATTERN =
  /^v?(?<major>0|[1-9]\d*)\.(?<minor>0|[1-9]\d*)\.(?<patch>0|[1-9]\d*)(?:-(?<prerelease>[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+(?<build>[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/;

export function parseVersion(raw: string): ParseVersionResult {
  const match = VERSION_PATTERN.exec(raw.trim());
  if (!match?.groups) {
    throw new Error(`Invalid semantic version: ${raw}`);
  }

  const version: SemanticVersion = {
    major: Number(match.groups.major),
    minor: Number(match.groups.minor),
    patch: Number(match.groups.patch),
    ...(match.groups.prerelease !== undefined
      ? { prerelease: match.groups.prerelease }
      : {}),
    ...(match.groups.build !== undefined ? { build: match.groups.build } : {}),
  };

  return { version, raw: raw.trim() };
}

export function formatVersion(version: SemanticVersion): string {
  let formatted = `${version.major}.${version.minor}.${version.patch}`;
  if (version.prerelease !== undefined) {
    formatted += `-${version.prerelease}`;
  }
  if (version.build !== undefined) {
    formatted += `+${version.build}`;
  }
  return formatted;
}

export function bumpVersion(
  version: SemanticVersion,
  level: "major" | "minor" | "patch",
): SemanticVersion {
  switch (level) {
    case "major":
      return {
        major: version.major + 1,
        minor: 0,
        patch: 0,
      };
    case "minor":
      return {
        major: version.major,
        minor: version.minor + 1,
        patch: 0,
      };
    case "patch":
      return {
        major: version.major,
        minor: version.minor,
        patch: version.patch + 1,
      };
  }
}

export function compareVersions(a: SemanticVersion, b: SemanticVersion): number {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;

  const aPre = a.prerelease;
  const bPre = b.prerelease;

  if (aPre === undefined && bPre === undefined) return 0;
  if (aPre === undefined) return 1;
  if (bPre === undefined) return -1;

  const aParts = aPre.split(".");
  const bParts = bPre.split(".");
  const length = Math.max(aParts.length, bParts.length);

  for (let i = 0; i < length; i++) {
    const aPart = aParts[i];
    const bPart = bParts[i];

    if (aPart === undefined) return -1;
    if (bPart === undefined) return 1;

    const aNum = Number(aPart);
    const bNum = Number(bPart);
    const aIsNum = !Number.isNaN(aNum);
    const bIsNum = !Number.isNaN(bNum);

    if (aIsNum && bIsNum) {
      if (aNum !== bNum) return aNum - bNum;
      continue;
    }
    if (aIsNum) return -1;
    if (bIsNum) return 1;
    if (aPart !== bPart) return aPart < bPart ? -1 : 1;
  }

  return 0;
}

export function isPrerelease(version: SemanticVersion): boolean {
  return version.prerelease !== undefined;
}

export function withPrerelease(
  version: SemanticVersion,
  prerelease: string,
): SemanticVersion {
  return { ...version, prerelease };
}

export function withBuildMetadata(
  version: SemanticVersion,
  build: string,
): SemanticVersion {
  return { ...version, build };
}
