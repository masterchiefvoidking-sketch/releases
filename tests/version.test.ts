import { describe, it, expect } from "vitest";
import {
  parseVersion,
  formatVersion,
  bumpVersion,
  compareVersions,
  isPrerelease,
  withPrerelease,
  withBuildMetadata,
} from "../src/version.js";

describe("parseVersion", () => {
  it("parses a simple version", () => {
    const { version } = parseVersion("1.2.3");
    expect(version).toEqual({ major: 1, minor: 2, patch: 3 });
  });

  it("parses prerelease and build metadata", () => {
    const { version } = parseVersion("2.0.0-beta.1+build.42");
    expect(version).toEqual({
      major: 2,
      minor: 0,
      patch: 0,
      prerelease: "beta.1",
      build: "build.42",
    });
  });

  it("rejects invalid versions", () => {
    expect(() => parseVersion("not-a-version")).toThrow(/invalid semantic version/i);
  });
});

describe("formatVersion", () => {
  it("formats version components", () => {
    expect(formatVersion({ major: 1, minor: 2, patch: 3 })).toBe("1.2.3");
    expect(
      formatVersion({
        major: 2,
        minor: 0,
        patch: 0,
        prerelease: "rc.1",
        build: "20260701",
      }),
    ).toBe("2.0.0-rc.1+20260701");
  });
});

describe("bumpVersion", () => {
  const version = { major: 1, minor: 2, patch: 3 };

  it("bumps patch", () => {
    expect(bumpVersion(version, "patch")).toEqual({ major: 1, minor: 2, patch: 4 });
  });

  it("bumps minor", () => {
    expect(bumpVersion(version, "minor")).toEqual({ major: 1, minor: 3, patch: 0 });
  });

  it("bumps major", () => {
    expect(bumpVersion(version, "major")).toEqual({ major: 2, minor: 0, patch: 0 });
  });
});

describe("compareVersions", () => {
  it("compares major, minor, patch", () => {
    expect(compareVersions({ major: 1, minor: 0, patch: 0 }, { major: 2, minor: 0, patch: 0 })).toBe(-1);
    expect(compareVersions({ major: 1, minor: 2, patch: 0 }, { major: 1, minor: 1, patch: 9 })).toBe(1);
  });

  it("compares prerelease versions", () => {
    expect(
      compareVersions(
        { major: 1, minor: 0, patch: 0 },
        { major: 1, minor: 0, patch: 0, prerelease: "beta" },
      ),
    ).toBe(1);
    expect(
      compareVersions(
        { major: 1, minor: 0, patch: 0, prerelease: "alpha" },
        { major: 1, minor: 0, patch: 0, prerelease: "beta" },
      ),
    ).toBe(-1);
  });
});

describe("version helpers", () => {
  it("detects prerelease", () => {
    expect(isPrerelease({ major: 1, minor: 0, patch: 0 })).toBe(false);
    expect(isPrerelease({ major: 1, minor: 0, patch: 0, prerelease: "beta" })).toBe(true);
  });

  it("adds prerelease and build metadata", () => {
    const base = { major: 1, minor: 0, patch: 0 };
    expect(withPrerelease(base, "rc.1")).toEqual({ major: 1, minor: 0, patch: 0, prerelease: "rc.1" });
    expect(withBuildMetadata(base, "build.1")).toEqual({ major: 1, minor: 0, patch: 0, build: "build.1" });
  });
});
