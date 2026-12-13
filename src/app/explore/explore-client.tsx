"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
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
  const [showAllFacilities, setShowAllFacilities] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const results = useMemo(() => filterDestinations(destinations, filters), [filters]);
  const activeCount = activeFilterCount(filters);

  function apply(next: typeof filters) {
    const qs = serializeExploreFilters(next);
    router.replace(qs ? `/explore?${qs}` : "/explore", { scroll: false });
  }

  const facilityList = showAllFacilities ? facilityOptions : facilityOptions.slice(0, 8);

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="eyebrow text-ink-muted">Zone</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => apply({ ...filters, zone: "all" })}
            className="chip"
            data-active={filters.zone === "all"}
          >
            All zones
          </button>
          {ZONES.map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => apply({ ...filters, zone })}
              className="chip"
              data-active={filters.zone === zone}
            >
              {ZONE_META[zone].shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow text-ink-muted">Trip type</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {TRIP_TYPES.map((trip) => (
            <button
              key={trip}
              type="button"
              onClick={() => apply({ ...filters, tripTypes: toggleInList(filters.tripTypes, trip) })}
              className="chip"
              data-active={filters.tripTypes.includes(trip)}
            >
              <DynamicIcon name={TRIP_TYPE_META[trip].icon} className="size-3.5" />
              {TRIP_TYPE_META[trip].shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow text-ink-muted">Price per night</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => apply({ ...filters, price: "all" })}
            className="chip"
            data-active={filters.price === "all"}
          >
            Any
          </button>
          {PRICE_BANDS.map((band) => (
            <button
              key={band}
              type="button"
              onClick={() => apply({ ...filters, price: band })}
              className="chip"
              data-active={filters.price === band}
            >
              {PRICE_BAND_META[band].label.replace(" UZS", "")}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow text-ink-muted">Evidence state</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => apply({ ...filters, status: "all" })}
            className="chip"
            data-active={filters.status === "all"}
          >
            Any state
          </button>
          {FACILITY_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => apply({ ...filters, status })}
              className="chip capitalize"
              data-active={filters.status === status}
            >
              <StatusDot status={status} />
              {status}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="eyebrow text-ink-muted">Facilities</p>
          <button
            type="button"
            onClick={() => setShowAllFacilities((value) => !value)}
            className="text-[0.68rem] font-bold text-lake underline underline-offset-4"
          >
            {showAllFacilities ? "Show less" : `Show all ${facilityOptions.length}`}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {facilityList.map((facility) => (
            <button
              key={facility.id}
              type="button"
              onClick={() =>
                apply({
                  ...filters,
                  facilities: toggleInList(filters.facilities, facility.id),
                })
              }
              className="chip"
              data-active={filters.facilities.includes(facility.id)}
            >
              <DynamicIcon name={facility.icon} className="size-3.5" />
              {facility.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-shell pb-4 pt-10 sm:pt-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow text-lake">Discover</p>
          <h1 className="display-section mt-3">Find your next escape.</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-ink-muted">
            {destinations.length} sample stays across the Tashkent region. Search,
            filter, and read the evidence before you commit.
          </p>
        </div>
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-paper-soft px-3.5 py-2 text-[0.7rem] font-semibold text-ink-muted lg:self-auto">
          <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" />
          Sample catalogue · curated December 2026
        </p>
      </div>

      {/* Search bar */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          apply({ ...filters, q: query });
        }}
        className="mt-8 flex flex-col gap-2 rounded-2xl border border-line bg-paper-soft p-2 shadow-card sm:flex-row sm:items-center"
      >
        <div className="flex flex-1 items-center gap-3 px-3">
          <Search className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
          <label htmlFor="explore-search" className="sr-only">
            Search destinations
          </label>
          <input
            id="explore-search"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by place, facility, or vibe…"
            className="h-12 w-full bg-transparent text-[0.95rem] text-ink placeholder:text-ink-muted/80 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                apply({ ...filters, q: "" });
              }}
              aria-label="Clear search"
              className="text-ink-muted hover:text-ink"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="explore-sort" className="sr-only">
            Sort results
          </label>
          <select
            id="explore-sort"
            value={filters.sort}
            onChange={(event) =>
              apply({ ...filters, sort: event.target.value as typeof filters.sort })
            }
            className="h-11 rounded-full border border-line bg-paper px-4 text-[0.78rem] font-semibold text-ink-soft focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button type="submit" className={buttonStyles({ variant: "primary", size: "md" })}>
            Search
          </button>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((value) => !value)}
            className={cn(buttonStyles({ variant: "outline", size: "md" }), "lg:hidden")}
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            {activeCount > 0 ? `Filters (${activeCount})` : "Filters"}
          </button>
        </div>
      </form>

      <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-line bg-paper-soft p-5">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
              <p className="text-sm font-bold text-ink">Filters</p>
              {hasActiveFilters(filters) ? (
                <Link href="/explore" className="text-[0.68rem] font-bold text-clay underline underline-offset-4">
                  Reset all
                </Link>
              ) : (
                <span className="text-[0.68rem] text-ink-muted">None active</span>
              )}
            </div>
            <div className="mt-5">{filterPanel}</div>
          </div>
        </aside>

        <div>
          {mobileFiltersOpen ? (
            <div className="mb-6 rounded-2xl border border-line bg-paper-soft p-5 lg:hidden">
              <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
                <p className="text-sm font-bold text-ink">Filters</p>
                <div className="flex items-center gap-3">
                  {hasActiveFilters(filters) ? (
                    <Link href="/explore" className="text-[0.68rem] font-bold text-clay underline underline-offset-4">
                      Reset
                    </Link>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="text-ink-muted"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              {filterPanel}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-muted">
              <strong className="font-bold text-ink">{results.length}</strong>{" "}
              {results.length === 1 ? "stay" : "stays"}
              {filters.q ? (
                <>
                  {" "}
                  for <span className="font-semibold text-ink">“{filters.q}”</span>
                </>
              ) : null}
            </p>
            {hasActiveFilters(filters) ? (
              <div className="flex flex-wrap items-center gap-2">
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
                  <FilterPill
                    label={filters.status}
                    onClear={() => apply({ ...filters, status: "all" })}
                  />
                ) : null}
                {filters.facilities.map((facility) => {
                  const option = facilityOptions.find((item) => item.id === facility);
                  return (
                    <FilterPill
                      key={facility}
                      label={option?.label ?? facility}
                      onClear={() =>
                        apply({
                          ...filters,
                          facilities: filters.facilities.filter((item) => item !== facility),
                        })
                      }
                    />
                  );
                })}
                <Link href="/explore" className="text-[0.7rem] font-bold text-clay underline underline-offset-4">
                  Clear all
                </Link>
              </div>
            ) : null}
          </div>

          {results.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  priority={index < 3}
                />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-line bg-paper-soft p-10 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-paper-deep text-ink-muted">
                <Search className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl text-ink">Nothing matches yet</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-muted">
                This demo has a small, curated catalogue. Try removing a facility or
                choosing a wider price band.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link href="/explore" className={buttonStyles({ variant: "primary", size: "md" })}>
                  Reset the search
                </Link>
                <button
                  type="button"
                  onClick={() => apply({ ...DEFAULT_FILTERS, sort: filters.sort })}
                  className={buttonStyles({ variant: "outline", size: "md" })}
                >
                  Start from scratch
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterPill({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-paper-deep px-2.5 py-1 text-[0.68rem] font-semibold capitalize text-ink-soft transition hover:border-clay hover:text-clay"
    >
      {label}
      <X className="size-3" aria-hidden="true" />
    </button>
  );
}
