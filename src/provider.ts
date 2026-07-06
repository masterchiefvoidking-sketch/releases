/**
 * Provider adapter interface for future publishing integrations.
 * No provider implementations exist yet.
 */

import type { ReleaseRecord, ReleaseNotes } from "./types.js";

export type ProviderType =
  | "github-releases"
  | "npm"
  | "docker-registry"
  | "static-download"
  | "app-store"
  | "custom";

export interface ProviderCapabilities {
  readonly supportsPrerelease: boolean;
  readonly supportsChangelog: boolean;
  readonly supportsArtifacts: boolean;
  readonly supportsRollback: boolean;
}

export interface ProviderPublishInput {
  readonly record: ReleaseRecord;
  readonly notes: ReleaseNotes;
  readonly artifacts?: readonly { uri: string; name: string; contentType?: string }[];
}

export interface ProviderPublishResult {
  readonly provider: ProviderType;
  readonly publishedAt: string;
  readonly externalId: string;
  readonly externalUrl?: string;
  readonly success: boolean;
  readonly message?: string;
}

export interface ReleaseProvider {
  readonly type: ProviderType;
  readonly name: string;
  readonly capabilities: ProviderCapabilities;
  validate(input: ProviderPublishInput): Promise<{ valid: boolean; errors: string[] }>;
  publish(input: ProviderPublishInput): Promise<ProviderPublishResult>;
}

export interface ProviderRegistry {
  register(provider: ReleaseProvider): void;
  get(type: ProviderType): ReleaseProvider | undefined;
  list(): readonly ReleaseProvider[];
}

export function createProviderRegistry(): ProviderRegistry {
  const providers = new Map<ProviderType, ReleaseProvider>();

  return {
    register(provider: ReleaseProvider): void {
      providers.set(provider.type, provider);
    },
    get(type: ProviderType): ReleaseProvider | undefined {
      return providers.get(type);
    },
    list(): readonly ReleaseProvider[] {
      return [...providers.values()];
    },
  };
}

export const PROVIDER_TYPES: readonly ProviderType[] = [
  "github-releases",
  "npm",
  "docker-registry",
  "static-download",
  "app-store",
  "custom",
] as const;

export const DEFAULT_PROVIDER_CAPABILITIES: Record<ProviderType, ProviderCapabilities> = {
  "github-releases": {
    supportsPrerelease: true,
    supportsChangelog: true,
    supportsArtifacts: true,
    supportsRollback: false,
  },
  npm: {
    supportsPrerelease: true,
    supportsChangelog: false,
    supportsArtifacts: false,
    supportsRollback: false,
  },
  "docker-registry": {
    supportsPrerelease: true,
    supportsChangelog: false,
    supportsArtifacts: true,
    supportsRollback: false,
  },
  "static-download": {
    supportsPrerelease: false,
    supportsChangelog: true,
    supportsArtifacts: true,
    supportsRollback: false,
  },
  "app-store": {
    supportsPrerelease: true,
    supportsChangelog: true,
    supportsArtifacts: true,
    supportsRollback: false,
  },
  custom: {
    supportsPrerelease: true,
    supportsChangelog: true,
    supportsArtifacts: true,
    supportsRollback: true,
  },
};
