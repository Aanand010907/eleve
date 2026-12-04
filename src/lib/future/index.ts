/**
 * Planned Future Integration Contracts
 *
 * These interfaces reserve clean architectural seams for later milestones
 * without bundling heavy runtime dependencies (Lenis, Three.js/R3F, OGL,
 * Supabase, Google Business Profile) in Milestone 1.
 */

export interface SmoothScrollAdapter {
  init: () => void;
  destroy: () => void;
}

export interface WebGLAtmosphereConfig {
  enabled: boolean;
  shaderVariant: "champagne-grain" | "silk-gradient";
}

export interface GoogleBusinessReviewSummary {
  placeId: string;
  lastSyncedAt: string | null;
}

export interface AdminModuleRegistry {
  mediaManagerEnabled: boolean;
  offersEditorEnabled: boolean;
  reviewsSyncEnabled: boolean;
}

export const FUTURE_MODULES_STATUS: AdminModuleRegistry = {
  mediaManagerEnabled: false,
  offersEditorEnabled: false,
  reviewsSyncEnabled: false,
};
