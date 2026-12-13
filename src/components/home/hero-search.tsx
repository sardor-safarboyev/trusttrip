"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Search, Sparkles } from "lucide-react";
import type { Destination, TripType, ZoneId } from "@/lib/types";
import { TRIP_TYPE_META, ZONE_META } from "@/lib/taxonomy";
import { cn } from "@/lib/format";

export function HeroSearch({ destinations }: { destinations: Destination[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState<ZoneId | "all">("all");
  const [trip, setTrip] = useState<TripType | "all">("all");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = "hero-destination-suggestions";

  const matches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return destinations.slice(0, 4);
    return destinations
      .filter((destination) =>
        [destination.name, destination.localName, destination.area]
          .join(" ")
          .toLowerCase()
          .includes(normalized),
      )
      .slice(0, 5);
  }, [destinations, query]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function navigateToExplore() {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (zone !== "all") params.set("zone", zone);
    if (trip !== "all") params.set("trip", trip);
    router.push(`/explore${params.size ? `?${params.toString()}` : ""}`);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, matches.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, -1));
    } else if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    } else if (event.key === "Enter" && activeIndex >= 0 && matches[activeIndex]) {
      event.preventDefault();
      router.push(`/destinations/${matches[activeIndex].id}`);
    }
  }

  const chips = [
    { label: "Charvak", href: "/explore?zone=charvak-chimgan" },
    { label: "Chimgan", href: "/explore?q=chimgan" },
    { label: "Beldersay", href: "/explore?q=beldersay" },
    { label: "Under 500k", href: "/explore?price=under-500k" },
    { label: "Ski & snow", href: "/explore?trip=ski" },
  ];

  return (
    <div ref={rootRef} className="relative w-full">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (activeIndex >= 0 && matches[activeIndex]) {
            router.push(`/destinations/${matches[activeIndex].id}`);
            return;
          }
          navigateToExplore();
        }}
        className="relative rounded-2xl border border-white/40 bg-paper-soft/97 p-2 shadow-float backdrop-blur-xl sm:rounded-full"
        role="search"
        aria-label="Search Tashkent-region stays"
      >
        <div className="grid gap-1 md:grid-cols-[1.5fr_1fr_1fr_auto] md:items-center">
          <div className="relative px-3 py-2 md:border-r md:border-line/80">
            <label htmlFor="hero-search" className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-lake">
              Where to?
            </label>
            <div className="mt-0.5 flex items-center gap-2">
              <Search className="size-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                id="hero-search"
                name="q"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpen(true);
                  setActiveIndex(-1);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                placeholder="Charvak, Chimgan, a cedar cabin…"
                autoComplete="off"
                className="w-full bg-transparent py-1 text-[0.88rem] font-semibold text-ink placeholder:font-normal placeholder:text-ink-muted/80 focus:outline-none"
                role="combobox"
                aria-expanded={open}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={
                  activeIndex >= 0 ? `hero-suggestion-${activeIndex}` : undefined
                }
              />
            </div>
          </div>

          <div className="px-3 py-2 md:border-r md:border-line/80">
            <label htmlFor="hero-zone" className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-lake">
              Region
            </label>
            <select
              id="hero-zone"
              name="zone"
              value={zone}
              onChange={(event) => setZone(event.target.value as ZoneId | "all")}
              className="mt-0.5 w-full appearance-none bg-transparent py-1 text-[0.8rem] font-semibold text-ink focus:outline-none"
            >
              <option value="all">All Tashkent region</option>
              {Object.entries(ZONE_META).map(([value, meta]) => (
                <option key={value} value={value}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          <div className="px-3 py-2">
            <label htmlFor="hero-trip" className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-lake">
              Trip type
            </label>
            <select
              id="hero-trip"
              name="trip"
              value={trip}
              onChange={(event) => setTrip(event.target.value as TripType | "all")}
              className="mt-0.5 w-full appearance-none bg-transparent py-1 text-[0.8rem] font-semibold text-ink focus:outline-none"
            >
              <option value="all">Any kind of escape</option>
              {Object.entries(TRIP_TYPE_META).map(([value, meta]) => (
                <option key={value} value={value}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-[0.8rem] font-bold text-paper-soft transition hover:bg-lake-deep md:rounded-full"
          >
            Find stays
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        {open ? (
          <div
            id={listId}
            role="listbox"
            aria-label="Destination suggestions"
            className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-2xl border border-line bg-paper-soft p-2 shadow-float"
          >
            <div className="flex items-center gap-1.5 px-2 pb-2 pt-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
              <Sparkles className="size-3 text-sun" aria-hidden="true" />
              {query.trim() ? "Matching demo stays" : "A few places to start"}
            </div>
            {matches.length ? (
              matches.map((destination, index) => (
                <button
                  key={destination.id}
                  id={`hero-suggestion-${index}`}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => router.push(`/destinations/${destination.id}`)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition",
                    activeIndex === index ? "bg-paper-deep" : "hover:bg-paper",
                  )}
                >
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={destination.heroImage.src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.8rem] font-bold text-ink">
                      {destination.name}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-[0.65rem] text-ink-muted">
                      <MapPin className="size-2.5" aria-hidden="true" />
                      {destination.area}
                    </span>
                  </span>
                  <span className="text-[0.6rem] font-bold text-lake">View</span>
                </button>
              ))
            ) : (
              <p className="px-3 py-4 text-center text-xs text-ink-muted">
                No demo stay matches “{query}”. Try a shorter place name.
              </p>
            )}
            <div className="mt-1 flex items-center justify-between border-t border-line/70 px-2 pt-2">
              <span className="text-[0.58rem] text-ink-muted">Sample data · Tashkent region</span>
              <span className="text-[0.58rem] font-bold text-ink-muted">Esc to close</span>
            </div>
          </div>
        ) : null}
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/55">
          Popular
        </span>
        {chips.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => router.push(chip.href)}
            className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[0.68rem] font-semibold text-white/85 backdrop-blur-sm transition hover:border-white/50 hover:bg-white/20"
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  );
}
