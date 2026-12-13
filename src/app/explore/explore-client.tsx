"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  DEFAULT_FILTERS,
  activeFilterCount,
  filterDestinations,
  hasActiveFilters,
  parseExploreFilters,
  serializeExploreFilters,
  toggleInList,
} from "@/lib/filters";
import { destinations, facilityOptions } from "@/lib/data";
import { PRICE_BAND_META, SORT_OPTIONS, TRIP_TYPE_META, ZONE_META } from "@/lib/taxonomy";
import { FACILITY_STATUSES, PRICE_BANDS, TRIP_TYPES, ZONES } from "@/lib/types";
import { cn } from "@/lib/format";
import { DestinationCard } from "@/components/destination/destination-card";
import { DynamicIcon } from "@/components/ui/icons";
import { StatusDot } from "@/components/ui/status-badge";
import { buttonStyles } from "@/components/ui/button";

export function ExploreClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = useMemo(
    () => parseExploreFilters(Object.fromEntries(searchParams.entries())),
    [searchParams],
  );
  const [query, setQuery] = useState(filters.q);
  const [syncedQuery, setSyncedQuery] = useState(filters.q);
  const [showAllFacilities, setShowAllFacilities] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => filterDestinations(destinations, filters), [filters]);
  const activeCount = activeFilterCount(filters);

  // Keep the input in sync when the URL changes (back/forward, shared links)
  // without an effect that would trigger a second render pass.
  if (filters.q !== syncedQuery) {
    setSyncedQuery(filters.q);
    setQuery(filters.q);
  }

  useEffect(() => {
    if (!filtersOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button, a, input, select")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setFiltersOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [filtersOpen]);

  function apply(next: typeof filters, nextQuery: string = query) {
    // Keep whatever is typed in the search field when a chip or sort is applied.
    const merged = { ...next, q: nextQuery };
    const qs = serializeExploreFilters(merged);
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  }

  const facilityList = showAllFacilities ? facilityOptions : facilityOptions.slice(0, 8);
  const quickTrips = TRIP_TYPES.filter((trip) => trip !== "detox");

  const filterGroups = (
    <div className="space-y-6">
      <FilterSection title="Zone">
        <Chip active={filters.zone === "all"} onClick={() => apply({ ...filters, zone: "all" })}>
          All zones
        </Chip>
        {ZONES.map((zone) => (
          <Chip key={zone} active={filters.zone === zone} onClick={() => apply({ ...filters, zone })}>
            {ZONE_META[zone].shortLabel}
          </Chip>
        ))}
      </FilterSection>

      <FilterSection title="Trip type">
        {TRIP_TYPES.map((trip) => (
          <Chip
            key={trip}
            active={filters.tripTypes.includes(trip)}
            onClick={() => apply({ ...filters, tripTypes: toggleInList(filters.tripTypes, trip) })}
          >
            <DynamicIcon name={TRIP_TYPE_META[trip].icon} className="size-3.5" />
            {TRIP_TYPE_META[trip].shortLabel}
          </Chip>
        ))}
      </FilterSection>

      <FilterSection title="Price per night">
        <Chip active={filters.price === "all"} onClick={() => apply({ ...filters, price: "all" })}>
          Any price
        </Chip>
        {PRICE_BANDS.map((band) => (
          <Chip
            key={band}
            active={filters.price === band}
            onClick={() => apply({ ...filters, price: band })}
          >
            {PRICE_BAND_META[band].label.replace(" UZS", "")}
          </Chip>
        ))}
      </FilterSection>

      <FilterSection title="Evidence">
        <Chip active={filters.status === "all"} onClick={() => apply({ ...filters, status: "all" })}>
          Any state
        </Chip>
        {FACILITY_STATUSES.map((status) => (
          <Chip
            key={status}
            active={filters.status === status}
            onClick={() => apply({ ...filters, status })}
          >
            <StatusDot status={status} />
            <span className="capitalize">{status}</span>
          </Chip>
        ))}
      </FilterSection>

      <FilterSection
        title="Facilities"
        action={
          <button
            type="button"
            onClick={() => setShowAllFacilities((value) => !value)}
            className="text-[0.67rem] font-semibold text-lake underline underline-offset-4"
          >
            {showAllFacilities ? "Less" : "More"}
          </button>
        }
      >
        {facilityList.map((facility) => (
          <Chip
            key={facility.id}
            active={filters.facilities.includes(facility.id)}
            onClick={() =>
              apply({ ...filters, facilities: toggleInList(filters.facilities, facility.id) })
            }
          >
            <DynamicIcon name={facility.icon} className="size-3.5" />
            {facility.label}
          </Chip>
        ))}
      </FilterSection>
    </div>
  );

  return (
    <>
      <section className="border-b border-line bg-paper-soft/70">
        <div className="page-shell py-7 sm:py-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow text-lake">Tashkent region · sample atlas</p>
            <p className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium text-ink-muted">
              <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" />
              Demo evidence · updated Dec 2026
            </p>
          </div>
          <h1 className="mt-2.5 max-w-3xl font-display text-[2rem] leading-[1.1] text-ink sm:text-[2.65rem]">
            Find a stay you can <em className="text-lake">trust.</em>
          </h1>
          <p className="mt-2 max-w-2xl text-[0.88rem] leading-6 text-ink-muted">
            {destinations.length} escapes, checked against dated visitor evidence — not
            just the brochure.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              apply(filters);
            }}
            className="mt-5 flex flex-col gap-2 rounded-2xl border border-line bg-paper p-2 shadow-card sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-2.5">
              <Search className="size-4.5 shrink-0 text-ink-muted" aria-hidden="true" />
              <label htmlFor="explore-search" className="sr-only">
                Search destinations
              </label>
              <input
                id="explore-search"
                name="q"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Charvak, sauna, family stay…"
                className="h-11 w-full bg-transparent text-[0.92rem] text-ink placeholder:text-ink-muted/75 focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    apply(filters, "");
                  }}
                  aria-label="Clear search"
                  className="text-ink-muted hover:text-ink"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className={cn(
                  buttonStyles({ variant: "outline", size: "md" }),
                  "flex-1 sm:flex-none",
                )}
                aria-haspopup="dialog"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                Filters
                {activeCount > 0 ? (
                  <span className="flex size-5 items-center justify-center rounded-full bg-ink text-[0.6rem] font-bold text-paper-soft">
                    {activeCount}
                  </span>
                ) : null}
              </button>
              <button type="submit" className={buttonStyles({ variant: "primary", size: "md" })}>
                Search
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => apply({ ...filters, tripTypes: [] })}
              className="chip shrink-0"
              data-active={filters.tripTypes.length === 0}
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              All stays
            </button>
            {quickTrips.map((trip) => (
              <button
                key={trip}
                type="button"
                onClick={() => apply({ ...filters, tripTypes: toggleInList(filters.tripTypes, trip) })}
                className="chip shrink-0"
                data-active={filters.tripTypes.includes(trip)}
              >
                <DynamicIcon name={TRIP_TYPE_META[trip].icon} className="size-3.5" />
                {TRIP_TYPE_META[trip].shortLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell pb-2 pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <h2 className="text-[0.95rem] font-semibold text-ink">
              {results.length} {results.length === 1 ? "stay" : "stays"}
            </h2>
            {filters.q ? (
              <p className="text-[0.78rem] text-ink-muted">
                for <span className="font-medium text-ink">“{filters.q}”</span>
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters(filters) ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  apply(DEFAULT_FILTERS, "");
                }}
                className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-clay hover:underline"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset
              </button>
            ) : null}
            <label htmlFor="explore-sort" className="sr-only">
              Sort results
            </label>
            <select
              id="explore-sort"
              value={filters.sort}
              onChange={(event) =>
                apply({ ...filters, sort: event.target.value as typeof filters.sort })
              }
              className="h-9 rounded-full border border-line bg-paper-soft px-3 text-[0.74rem] font-medium text-ink-soft focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasActiveFilters(filters) ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {filters.zone !== "all" ? (
              <FilterPill
                label={ZONE_META[filters.zone].shortLabel}
                onClear={() => apply({ ...filters, zone: "all" })}
              />
            ) : null}
            {filters.tripTypes.map((trip) => (
              <FilterPill
                key={trip}
                label={TRIP_TYPE_META[trip].shortLabel}
                onClear={() => apply({ ...filters, tripTypes: toggleInList(filters.tripTypes, trip) })}
              />
            ))}
            {filters.price !== "all" ? (
              <FilterPill
                label={PRICE_BAND_META[filters.price].label.replace(" UZS", "")}
                onClear={() => apply({ ...filters, price: "all" })}
              />
            ) : null}
            {filters.status !== "all" ? (
              <FilterPill label={filters.status} onClear={() => apply({ ...filters, status: "all" })} />
            ) : null}
            {filters.facilities.map((facility) => (
              <FilterPill
                key={facility}
                label={facilityOptions.find((item) => item.id === facility)?.label ?? facility}
                onClear={() =>
                  apply({
                    ...filters,
                    facilities: filters.facilities.filter((item) => item !== facility),
                  })
                }
              />
            ))}
          </div>
        ) : null}

        {results.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                priority={index < 3}
                highlight={index === 0}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-line bg-paper-soft px-6 py-12 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-paper-deep text-ink-muted">
              <Search className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 font-display text-xl text-ink">No stays match those filters</h3>
            <p className="mx-auto mt-1.5 max-w-sm text-[0.82rem] leading-6 text-ink-muted">
              The demo has a small curated catalogue. Remove a filter and try again.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                apply(DEFAULT_FILTERS, "");
              }}
              className={cn(buttonStyles({ variant: "primary", size: "md" }), "mt-4")}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {filtersOpen ? (
        <div className="fixed inset-0 z-[70]">
          <button
            type="button"
            aria-label="Close filters"
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filter stays"
            className="absolute inset-y-0 right-0 flex w-[min(92vw,26rem)] flex-col bg-paper-soft shadow-float"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-ink">Filters</p>
                <p className="text-[0.68rem] text-ink-muted">
                  {activeCount > 0 ? `${activeCount} active` : "Refine the catalogue"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {hasActiveFilters(filters) ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      apply(DEFAULT_FILTERS, "");
                    }}
                    className="text-[0.7rem] font-semibold text-clay hover:underline"
                  >
                    Reset
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="flex size-9 items-center justify-center rounded-full border border-line bg-paper text-ink"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{filterGroups}</div>
            <div className="border-t border-line p-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className={cn(buttonStyles({ variant: "primary", size: "lg" }), "w-full")}
              >
                Show {results.length} {results.length === 1 ? "stay" : "stays"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function FilterSection({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          {title}
        </p>
        {action}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className="chip" data-active={active} aria-pressed={active}>
      {children}
    </button>
  );
}

function FilterPill({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="inline-flex items-center gap-1 rounded-full border border-ink/12 bg-paper-deep px-2.5 py-1 text-[0.67rem] font-medium capitalize text-ink-soft transition hover:border-clay hover:text-clay"
    >
      {label}
      <X className="size-3" aria-hidden="true" />
    </button>
  );
}
