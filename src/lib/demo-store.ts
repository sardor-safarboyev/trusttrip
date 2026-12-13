"use client";

import { useSyncExternalStore } from "react";
import type {
  Contribution,
  FacilityUpdate,
  TripType,
  VenueOverride,
} from "@/lib/types";

const CONTRIBUTIONS_KEY = "trusttrip.contributions.v1";
const VENUE_KEY = "trusttrip.venue-overrides.v1";
const EMPTY_CONTRIBUTIONS: Contribution[] = [];
const EMPTY_OVERRIDES: Record<string, VenueOverride> = {};

const listeners = new Set<() => void>();
let contributionsLoaded = false;
let contributionsCache: Contribution[] = EMPTY_CONTRIBUTIONS;
let overridesLoaded = false;
let overridesCache: Record<string, VenueOverride> = EMPTY_OVERRIDES;

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function isContribution(value: unknown): value is Contribution {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.destinationId === "string" &&
    typeof item.notes === "string" &&
    Array.isArray(item.facilityUpdates)
  );
}

function loadContributions(): Contribution[] {
  const stored = readStorage<unknown>(CONTRIBUTIONS_KEY, []);
  if (!Array.isArray(stored)) return EMPTY_CONTRIBUTIONS;
  const valid = stored.filter(isContribution).map((contribution) => ({
    ...contribution,
    source: "local" as const,
  }));
  return valid;
}

function loadOverrides(): Record<string, VenueOverride> {
  const stored = readStorage<unknown>(VENUE_KEY, {});
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
    return EMPTY_OVERRIDES;
  }
  return stored as Record<string, VenueOverride>;
}

export function getContributionsSnapshot(): Contribution[] {
  if (!contributionsLoaded) {
    contributionsCache = loadContributions();
    contributionsLoaded = true;
  }
  return contributionsCache;
}

export function getVenueOverridesSnapshot(): Record<string, VenueOverride> {
  if (!overridesLoaded) {
    overridesCache = loadOverrides();
    overridesLoaded = true;
  }
  return overridesCache;
}

export function getServerContributionsSnapshot(): Contribution[] {
  return EMPTY_CONTRIBUTIONS;
}

export function getServerVenueOverridesSnapshot(): Record<string, VenueOverride> {
  return EMPTY_OVERRIDES;
}

export function useDemoContributions(): Contribution[] {
  return useSyncExternalStore(
    subscribe,
    getContributionsSnapshot,
    getServerContributionsSnapshot,
  );
}

export function useVenueOverrides(): Record<string, VenueOverride> {
  return useSyncExternalStore(
    subscribe,
    getVenueOverridesSnapshot,
    getServerVenueOverridesSnapshot,
  );
}

export function saveContribution(input: {
  destinationId: string;
  author?: string;
  visitedAt: string;
  rating: number;
  tripType: TripType;
  notes: string;
  photos: Contribution["photos"];
  facilityUpdates: FacilityUpdate[];
}): { ok: true; contribution: Contribution } | { ok: false; error: string } {
  const contribution: Contribution = {
    id: `local-${Date.now().toString(36)}`,
    destinationId: input.destinationId,
    author: input.author?.trim() || undefined,
    visitedAt: input.visitedAt,
    submittedAt: new Date().toISOString().slice(0, 10),
    rating: input.rating,
    tripType: input.tripType,
    notes: input.notes,
    photos: input.photos,
    facilityUpdates: input.facilityUpdates,
    source: "local",
  };

  const next = [contribution, ...getContributionsSnapshot()].slice(0, 20);
  try {
    window.localStorage.setItem(CONTRIBUTIONS_KEY, JSON.stringify(next));
    contributionsCache = next;
    contributionsLoaded = true;
    notify();
    return { ok: true, contribution };
  } catch {
    return {
      ok: false,
      error:
        "Your report could not be saved on this device. Photos may be too large — try fewer photos or smaller files.",
    };
  }
}

export function saveVenueOverride(override: VenueOverride): { ok: boolean; error?: string } {
  const current = getVenueOverridesSnapshot();
  const next = { ...current, [override.venueId]: override };
  try {
    window.localStorage.setItem(VENUE_KEY, JSON.stringify(next));
    overridesCache = next;
    overridesLoaded = true;
    notify();
    return { ok: true };
  } catch {
    return { ok: false, error: "The venue update could not be saved on this device." };
  }
}

export function clearVenueOverride(venueId: string): { ok: boolean; error?: string } {
  const current = getVenueOverridesSnapshot();
  const next = { ...current };
  delete next[venueId];
  try {
    window.localStorage.setItem(VENUE_KEY, JSON.stringify(next));
    overridesCache = next;
    overridesLoaded = true;
    notify();
    return { ok: true };
  } catch {
    return { ok: false, error: "The venue changes could not be cleared on this device." };
  }
}

export function resetDemoStore(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONTRIBUTIONS_KEY);
    window.localStorage.removeItem(VENUE_KEY);
  } catch {
    // Ignore storage failures in demo mode.
  }
  contributionsCache = EMPTY_CONTRIBUTIONS;
  overridesCache = EMPTY_OVERRIDES;
  contributionsLoaded = true;
  overridesLoaded = true;
  notify();
}

export function makeContributionFromReport(input: {
  destinationId: string;
  visitedAt: string;
  submittedAt: string;
  rating: number;
  tripType: TripType;
  notes: string;
  photos: Contribution["photos"];
  facilityUpdates: FacilityUpdate[];
}): Contribution {
  return {
    ...input,
    id: `local-${Date.now().toString(36)}`,
    source: "local",
  };
}
