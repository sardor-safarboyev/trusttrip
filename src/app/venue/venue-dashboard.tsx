"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  Copy,
  MessageSquareReply,
  RotateCcw,
  Save,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { Destination, VenueOverride } from "@/lib/types";
import { destinations, getDestination } from "@/lib/data";
import {
  clearVenueOverride,
  resetDemoStore,
  saveVenueOverride,
  useVenueOverrides,
} from "@/lib/demo-store";
import { venueProfileSchema } from "@/lib/validation";
import { formatDate, formatUzs } from "@/lib/format";
import { STATUS_META, ZONE_META } from "@/lib/taxonomy";
import { getStatusCounts, getOpenIssues } from "@/lib/evidence";
import { StatusBadge } from "@/components/ui/status-badge";
import { DemoTag } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/format";

type Tab = "profile" | "claims" | "responses";
type ClaimStatus = "provided" | "seasonal" | "removed";
type ReplyKind = "acknowledged" | "disputed";

interface ProfileDraft {
  description: string;
  priceFrom: string;
  checkIn: string;
  checkOut: string;
  phone: string;
  email: string;
  telegram: string;
  website: string;
}

const claimMeta: Record<ClaimStatus, { label: string; hint: string }> = {
  provided: { label: "Currently provided", hint: "The claim is still offered as described." },
  seasonal: { label: "Seasonal / limited", hint: "Only available in some months or conditions." },
  removed: { label: "No longer offered", hint: "The facility has been removed from the offer." },
};

function makeProfileDraft(destination: Destination, override?: VenueOverride): ProfileDraft {
  return {
    description: override?.description ?? destination.venue.description,
    priceFrom: String(override?.priceFrom ?? destination.venue.priceFrom),
    checkIn: override?.checkIn ?? destination.venue.checkIn,
    checkOut: override?.checkOut ?? destination.venue.checkOut,
    phone: override?.contact?.phone ?? destination.venue.contact.phone,
    email: override?.contact?.email ?? destination.venue.contact.email,
    telegram: override?.contact?.telegram ?? destination.venue.contact.telegram,
    website: override?.contact?.website ?? destination.venue.contact.website,
  };
}

function baseOverride(destination: Destination, current: VenueOverride | undefined): VenueOverride {
  return {
    venueId: destination.id,
    description: current?.description ?? destination.venue.description,
    priceFrom: current?.priceFrom ?? destination.venue.priceFrom,
    checkIn: current?.checkIn ?? destination.venue.checkIn,
    checkOut: current?.checkOut ?? destination.venue.checkOut,
    contact: current?.contact ?? { ...destination.venue.contact },
    claims: current?.claims ?? {},
    responses: current?.responses ?? {},
    updatedAt: current?.updatedAt ?? "",
  };
}

export function VenueDashboard() {
  const searchParams = useSearchParams();
  const overrides = useVenueOverrides();
  const preset = searchParams.get("destination");
  const [destinationId, setDestinationId] = useState(
    preset && getDestination(preset) ? preset : destinations[0].id,
  );
  const destination = getDestination(destinationId) ?? destinations[0];
  const override = overrides[destination.id];

  const [tab, setTab] = useState<Tab>("profile");
  const [profile, setProfile] = useState<ProfileDraft>(() =>
    makeProfileDraft(destination, override),
  );
  const [claims, setClaims] = useState<Record<string, { status: ClaimStatus; note: string }>>(
    () =>
      Object.fromEntries(
        destination.facilities.map((facility) => [
          facility.id,
          {
            status: override?.claims?.[facility.id]?.status ?? "provided",
            note: override?.claims?.[facility.id]?.note ?? "",
          },
        ]),
      ),
  );
  const [responses, setResponses] = useState<
    Record<string, { reply: ReplyKind; note: string }>
  >(() =>
    Object.fromEntries(
      destination.evidence.map((item) => [
        item.id,
        {
          reply: override?.responses?.[item.id]?.reply ?? "acknowledged",
          note: override?.responses?.[item.id]?.note ?? "",
        },
      ]),
    ),
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<
    { kind: "success" | "error"; text: string } | null
  >(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const lastDestinationRef = useRef(destination.id);
  const draftsInitialisedRef = useRef(false);

  useEffect(() => {
    const destinationChanged = lastDestinationRef.current !== destination.id;
    if (draftsInitialisedRef.current && !destinationChanged) return;
    lastDestinationRef.current = destination.id;
    draftsInitialisedRef.current = true;

    const nextOverride = overrides[destination.id];
    setProfile(makeProfileDraft(destination, nextOverride));
    setClaims(
      Object.fromEntries(
        destination.facilities.map((facility) => [
          facility.id,
          {
            status: nextOverride?.claims?.[facility.id]?.status ?? "provided",
            note: nextOverride?.claims?.[facility.id]?.note ?? "",
          },
        ]),
      ),
    );
    setResponses(
      Object.fromEntries(
        destination.evidence.map((item) => [
          item.id,
          {
            reply: nextOverride?.responses?.[item.id]?.reply ?? "acknowledged",
            note: nextOverride?.responses?.[item.id]?.note ?? "",
          },
        ]),
      ),
    );
    setFieldErrors({});
    setNotice(null);
    setConfirmReset(false);
  }, [destination, overrides]);

  const counts = getStatusCounts(destination.facilities);
  const openIssues = getOpenIssues(destination);
  const answered = override ? Object.keys(override.responses ?? {}).length : 0;
  const claimChanges = override ? Object.keys(override.claims ?? {}).length : 0;
  const latestEvidence = useMemo(
    () => [...destination.evidence].sort((a, b) => b.date.localeCompare(a.date)),
    [destination.evidence],
  );

  function saveProfile() {
    const parsed = venueProfileSchema.safeParse(profile);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      setNotice({ kind: "error", text: "Check the highlighted fields before saving." });
      return;
    }

    const base = baseOverride(destination, override);
    const saved = saveVenueOverride({
      ...base,
      description: parsed.data.description,
      priceFrom: parsed.data.priceFrom,
      checkIn: parsed.data.checkIn,
      checkOut: parsed.data.checkOut,
      contact: {
        phone: parsed.data.phone,
        email: parsed.data.email,
        telegram: parsed.data.telegram ?? "",
        website: parsed.data.website ?? "",
      },
      claims: Object.fromEntries(
        Object.entries(claims)
          .filter(([, value]) => value.status !== "provided" || value.note.trim())
          .map(([id, value]) => [
            id,
            { status: value.status, note: value.note.trim() || undefined },
          ]),
      ),
      responses: override?.responses ?? {},
      updatedAt: new Date().toISOString(),
    });
    setFieldErrors({});
    setNotice(
      saved.ok
        ? { kind: "success", text: "Profile saved on this device. The public demo stays unchanged." }
        : { kind: "error", text: saved.error ?? "The profile could not be saved." },
    );
  }

  function saveClaims() {
    const base = baseOverride(destination, override);
    const saved = saveVenueOverride({
      ...base,
      claims: Object.fromEntries(
        Object.entries(claims)
          .filter(([, value]) => value.status !== "provided" || value.note.trim())
          .map(([id, value]) => [
            id,
            { status: value.status, note: value.note.trim() || undefined },
          ]),
      ),
      updatedAt: new Date().toISOString(),
    });
    setNotice(
      saved.ok
        ? { kind: "success", text: "Claim notes saved. A field check is still needed to change public evidence." }
        : { kind: "error", text: saved.error ?? "Claims could not be saved." },
    );
  }

  function saveResponse(evidenceId: string) {
    const base = baseOverride(destination, override);
    const current = responses[evidenceId];
    if (!current) return;
    const saved = saveVenueOverride({
      ...base,
      responses: {
        ...(override?.responses ?? {}),
        [evidenceId]: {
          reply: current.reply,
          note: current.note.trim() || undefined,
          at: new Date().toISOString(),
        },
      },
      updatedAt: new Date().toISOString(),
    });
    setNotice(
      saved.ok
        ? { kind: "success", text: "Response saved locally. In a live product this would be reviewed before publishing." }
        : { kind: "error", text: saved.error ?? "The response could not be saved." },
    );
  }

  function switchDestination(nextId: string) {
    setDestinationId(nextId);
    setTab("profile");
  }

  return (
    <div className="page-shell pb-6 pt-10 sm:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-lake">Venue desk · demo</p>
          <h1 className="display-section mt-3 max-w-2xl">
            Keep your claims <em className="text-lake">current.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-muted">
            Update your profile, annotate facility claims, and respond to recent visitor
            evidence. In this demo every edit is saved only in your browser.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/destinations/${destination.id}`}
            className={buttonStyles({ variant: "outline", size: "md" })}
          >
            <Building2 className="size-4" aria-hidden="true" />
            View public listing
          </Link>
          <DemoTag label="Local demo" className="self-center" />
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10">
        <div className="min-w-0">
          <div className="rounded-2xl border border-line bg-paper-soft p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <label htmlFor="venue-switcher" className="field-label">
                  Demo venue
                </label>
                <select
                  id="venue-switcher"
                  value={destination.id}
                  onChange={(event) => switchDestination(event.target.value)}
                  className="field min-w-[16rem] font-semibold"
                >
                  {destinations.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {ZONE_META[item.zone].shortLabel}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[0.68rem] font-semibold text-ink-muted">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1">
                  <ShieldCheck className="size-3.5 text-lake" aria-hidden="true" />
                  {counts.confirmed} confirmed
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1">
                  <CircleAlert className="size-3.5 text-clay" aria-hidden="true" />
                  {openIssues.length} open
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1">
                  <MessageSquareReply className="size-3.5 text-ink-muted" aria-hidden="true" />
                  {answered} replies
                </span>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Venue dashboard sections"
              className="mt-5 flex flex-wrap gap-1 rounded-full border border-line bg-paper p-1"
            >
              {(
                [
                  { id: "profile" as const, label: "Profile", icon: Building2 },
                  { id: "claims" as const, label: "Facility claims", icon: ClipboardCheck },
                  { id: "responses" as const, label: "Evidence replies", icon: MessageSquareReply },
                ]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`venue-tab-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls={`venue-panel-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.72rem] font-bold transition",
                    tab === item.id
                      ? "bg-ink text-paper-soft"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <item.icon className="size-3.5" aria-hidden="true" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {notice ? (
            <div
              role="status"
              className={cn(
                "mt-4 flex items-start gap-2 rounded-xl border p-3 text-[0.74rem] leading-5",
                notice.kind === "success"
                  ? "border-positive/25 bg-positive-soft text-positive"
                  : "border-negative/25 bg-negative-soft text-negative",
              )}
            >
              {notice.kind === "success" ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              ) : (
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              )}
              {notice.text}
            </div>
          ) : null}

          {tab === "profile" ? (
            <section
              role="tabpanel"
              id="venue-panel-profile"
              aria-labelledby="venue-tab-profile"
              className="mt-4 rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                <div>
                  <p className="eyebrow text-lake">Public profile</p>
                  <h2 className="mt-1 font-display text-2xl text-ink">What travellers see</h2>
                  <p className="mt-1 text-[0.76rem] leading-5 text-ink-muted">
                    Keep the description factual. Claims are shown next to dated evidence,
                    not taken on trust.
                  </p>
                </div>
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[0.62rem] font-bold text-ink-muted">
                  {destination.venue.type}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="venue-description" className="field-label">
                    Description
                  </label>
                  <textarea
                    id="venue-description"
                    rows={5}
                    className="field resize-y"
                    value={profile.description}
                    onChange={(event) =>
                      setProfile((current) => ({ ...current, description: event.target.value }))
                    }
                    aria-invalid={Boolean(fieldErrors.description)}
                    aria-describedby="venue-description-help"
                  />
                  <p id="venue-description-help" className="field-hint mt-1">
                    {profile.description.trim().length} characters · 60 minimum
                  </p>
                  {fieldErrors.description ? (
                    <p className="field-error mt-1">{fieldErrors.description}</p>
                  ) : null}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="venue-price" className="field-label">
                      From price (UZS)
                    </label>
                    <input
                      id="venue-price"
                      inputMode="numeric"
                      className="field"
                      value={profile.priceFrom}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, priceFrom: event.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.priceFrom)}
                    />
                    {fieldErrors.priceFrom ? (
                      <p className="field-error mt-1">{fieldErrors.priceFrom}</p>
                    ) : (
                      <p className="field-hint mt-1">Per {destination.venue.priceUnit}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="venue-checkin" className="field-label">
                      Check-in
                    </label>
                    <input
                      id="venue-checkin"
                      type="time"
                      className="field"
                      value={profile.checkIn}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, checkIn: event.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.checkIn)}
                    />
                    {fieldErrors.checkIn ? (
                      <p className="field-error mt-1">{fieldErrors.checkIn}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="venue-checkout" className="field-label">
                      Check-out
                    </label>
                    <input
                      id="venue-checkout"
                      type="time"
                      className="field"
                      value={profile.checkOut}
                      onChange={(event) =>
                        setProfile((current) => ({ ...current, checkOut: event.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.checkOut)}
                    />
                    {fieldErrors.checkOut ? (
                      <p className="field-error mt-1">{fieldErrors.checkOut}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {(
                    [
                      { key: "phone" as const, label: "Phone", type: "tel", placeholder: "+998 …" },
                      { key: "email" as const, label: "Email", type: "email", placeholder: "stay@example.com" },
                      { key: "telegram" as const, label: "Telegram", type: "text", placeholder: "@demo_venue" },
                      { key: "website" as const, label: "Website", type: "url", placeholder: "https://example.com" },
                    ]
                  ).map((field) => (
                    <div key={field.key}>
                      <label htmlFor={`venue-${field.key}`} className="field-label">
                        {field.label}
                      </label>
                      <input
                        id={`venue-${field.key}`}
                        type={field.type}
                        placeholder={field.placeholder}
                        className="field"
                        value={profile[field.key]}
                        onChange={(event) =>
                          setProfile((current) => ({
                            ...current,
                            [field.key]: event.target.value,
                          }))
                        }
                        aria-invalid={Boolean(fieldErrors[field.key])}
                      />
                      {fieldErrors[field.key] ? (
                        <p className="field-error mt-1">{fieldErrors[field.key]}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                <button type="button" onClick={saveProfile} className={buttonStyles({ variant: "primary", size: "md" })}>
                  <Save className="size-4" aria-hidden="true" />
                  Save profile
                </button>
                <p className="text-[0.66rem] leading-5 text-ink-muted">
                  Demo only · stored on this device · no live venue sync
                </p>
              </div>
            </section>
          ) : null}

          {tab === "claims" ? (
            <section
              role="tabpanel"
              id="venue-panel-claims"
              aria-labelledby="venue-tab-claims"
              className="mt-4 rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                <div>
                  <p className="eyebrow text-lake">Claim register</p>
                  <h2 className="mt-1 font-display text-2xl text-ink">Facility claims</h2>
                  <p className="mt-1 max-w-xl text-[0.76rem] leading-5 text-ink-muted">
                    Flag what is seasonal or removed and add context. This does not change
                    the public evidence status; a new visitor or field check does that.
                  </p>
                </div>
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[0.62rem] font-bold text-ink-muted">
                  {claimChanges} saved change{claimChanges === 1 ? "" : "s"}
                </span>
              </div>

              <ul className="mt-4 divide-y divide-line/80">
                {destination.facilities.map((facility) => {
                  const current = claims[facility.id] ?? { status: "provided" as const, note: "" };
                  return (
                    <li key={facility.id} className="py-4 first:pt-2 last:pb-0">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[0.82rem] font-bold text-ink">{facility.label}</p>
                            <StatusBadge status={facility.status} size="sm" />
                          </div>
                          <p className="mt-0.5 text-[0.68rem] leading-5 text-ink-muted">
                            Advertised: {facility.advertisedClaim}
                          </p>
                        </div>
                        <select
                          aria-label={`Claim status for ${facility.label}`}
                          value={current.status}
                          onChange={(event) =>
                            setClaims((state) => ({
                              ...state,
                              [facility.id]: {
                                ...current,
                                status: event.target.value as ClaimStatus,
                              },
                            }))
                          }
                          className="field min-h-9 w-auto rounded-full py-1.5 pl-3 pr-8 text-[0.7rem] font-semibold"
                        >
                          {Object.entries(claimMeta).map(([value, meta]) => (
                            <option key={value} value={value}>
                              {meta.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <p className="mt-1.5 text-[0.64rem] leading-5 text-ink-muted">
                        {claimMeta[current.status].hint}
                      </p>
                      <input
                        type="text"
                        value={current.note}
                        onChange={(event) =>
                          setClaims((state) => ({
                            ...state,
                            [facility.id]: { ...current, note: event.target.value.slice(0, 240) },
                          }))
                        }
                        placeholder="Optional note for the evidence team (e.g. winter only)"
                        className="field mt-2 min-h-9 py-1.5 text-[0.78rem]"
                        aria-label={`Claim note for ${facility.label}`}
                      />
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                <button type="button" onClick={saveClaims} className={buttonStyles({ variant: "primary", size: "md" })}>
                  <Save className="size-4" aria-hidden="true" />
                  Save claim notes
                </button>
                <p className="text-[0.66rem] leading-5 text-ink-muted">
                  Public statuses remain unchanged in demo mode.
                </p>
              </div>
            </section>
          ) : null}

          {tab === "responses" ? (
            <section
              role="tabpanel"
              id="venue-panel-responses"
              aria-labelledby="venue-tab-responses"
              className="mt-4 rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                <div>
                  <p className="eyebrow text-lake">Right of reply</p>
                  <h2 className="mt-1 font-display text-2xl text-ink">Respond to evidence</h2>
                  <p className="mt-1 max-w-xl text-[0.76rem] leading-5 text-ink-muted">
                    Acknowledge a finding or explain context. Replies are stored locally in
                    this demo and would be reviewed before publishing in a live product.
                  </p>
                </div>
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[0.62rem] font-bold text-ink-muted">
                  {answered} saved repl{answered === 1 ? "y" : "ies"}
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {latestEvidence.slice(0, 7).map((item) => {
                  const facility = destination.facilities.find(
                    (entry) => entry.id === item.facilityId,
                  );
                  const saved = override?.responses?.[item.id];
                  const current = responses[item.id] ?? {
                    reply: saved?.reply ?? "acknowledged",
                    note: saved?.note ?? "",
                  };
                  return (
                    <li key={item.id} className="rounded-xl border border-line bg-paper p-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={item.status} size="sm" />
                        <span className="text-[0.66rem] font-bold text-ink-soft">
                          {facility?.label ?? item.facilityId}
                        </span>
                        <span className="ml-auto text-[0.62rem] font-semibold text-ink-muted">
                          {formatDate(item.date)}
                        </span>
                      </div>
                      <p className="mt-2 text-[0.78rem] leading-5 text-ink-soft">{item.note}</p>
                      <p className="mt-1 text-[0.62rem] text-ink-muted">
                        {item.sourceLabel} · {item.sourceDetail}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setResponses((state) => ({
                              ...state,
                              [item.id]: { ...current, reply: "acknowledged" },
                            }))
                          }
                          aria-pressed={current.reply === "acknowledged"}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[0.66rem] font-bold transition",
                            current.reply === "acknowledged"
                              ? "border-positive bg-positive-soft text-positive"
                              : "border-line bg-paper-soft text-ink-muted hover:text-ink",
                          )}
                        >
                          <BadgeCheck className="size-3.5" aria-hidden="true" />
                          Acknowledge
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setResponses((state) => ({
                              ...state,
                              [item.id]: { ...current, reply: "disputed" },
                            }))
                          }
                          aria-pressed={current.reply === "disputed"}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[0.66rem] font-bold transition",
                            current.reply === "disputed"
                              ? "border-caution bg-caution-soft text-caution"
                              : "border-line bg-paper-soft text-ink-muted hover:text-ink",
                          )}
                        >
                          <CircleAlert className="size-3.5" aria-hidden="true" />
                          Add context
                        </button>
                        {saved ? (
                          <span className="inline-flex items-center gap-1 text-[0.62rem] font-semibold text-positive">
                            <CheckCircle2 className="size-3" aria-hidden="true" />
                            Saved {formatDate(saved.at.slice(0, 10))}
                          </span>
                        ) : null}
                      </div>

                      <input
                        type="text"
                        value={current.note}
                        onChange={(event) =>
                          setResponses((state) => ({
                            ...state,
                            [item.id]: { ...current, note: event.target.value.slice(0, 240) },
                          }))
                        }
                        placeholder={
                          current.reply === "disputed"
                            ? "Explain the context — dates, renovations, seasonal closures…"
                            : "Optional note to accompany your acknowledgement"
                        }
                        className="field mt-2.5 min-h-9 py-1.5 text-[0.78rem]"
                        aria-label={`Reply note for ${facility?.label ?? item.facilityId}`}
                      />
                      <button
                        type="button"
                        onClick={() => saveResponse(item.id)}
                        className={cn(buttonStyles({ variant: "soft", size: "sm" }), "mt-2")}
                      >
                        <Save className="size-3.5" aria-hidden="true" />
                        Save reply
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-lake-soft text-lake">
                <Building2 className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-lg text-ink">{destination.venue.name}</p>
                <p className="text-[0.64rem] text-ink-muted">
                  {destination.venue.type} · {ZONE_META[destination.zone].shortLabel}
                </p>
              </div>
            </div>
            <p className="mt-3 text-[0.74rem] leading-5 text-ink-muted">
              {override?.description ?? destination.venue.description}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[0.7rem]">
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">From</dt>
                <dd className="mt-0.5 font-bold text-ink">
                  {formatUzs(override?.priceFrom ?? destination.venue.priceFrom)}
                </dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Reply rate</dt>
                <dd className="mt-0.5 font-bold text-ink">{destination.venue.responseRate}%</dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Last saved</dt>
                <dd className="mt-0.5 font-bold text-ink">
                  {override?.updatedAt ? formatDate(override.updatedAt.slice(0, 10)) : "Not yet"}
                </dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Open issues</dt>
                <dd className="mt-0.5 font-bold text-ink">{openIssues.length}</dd>
              </div>
            </dl>
            <Link
              href={`/report?destination=${destination.id}`}
              className={cn(buttonStyles({ variant: "outline", size: "sm" }), "mt-4 w-full")}
            >
              Preview traveller form
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-lake">
              <Clock3 className="size-3.5" aria-hidden="true" />
              Current status mix
            </p>
            <ul className="mt-3 space-y-1.5 text-[0.7rem]">
              {(Object.keys(STATUS_META) as Array<keyof typeof STATUS_META>).map((status) => (
                <li key={status} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-ink-muted">
                    <span className={cn("size-1.5 rounded-full", STATUS_META[status].dot)} aria-hidden="true" />
                    {STATUS_META[status].label}
                  </span>
                  <span className="font-bold text-ink">{counts[status]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-line pt-3 text-[0.64rem] leading-5 text-ink-muted">
              Status is set by evidence, not by the venue. You can respond, but you cannot
              mark your own claim confirmed.
            </p>
          </div>

          <div className="rounded-2xl border border-sun/25 bg-sun-soft/40 p-5">
            <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-[#7d5312]">
              <Star className="size-3.5" aria-hidden="true" />
              Demo desk
            </p>
            <p className="mt-2 text-[0.72rem] leading-5 text-ink-soft">
              This dashboard is a product preview. Changes never reach a real venue profile
              or a public evidence record.
            </p>
            {override ? (
              <button
                type="button"
                onClick={() => {
                  clearVenueOverride(destination.id);
                  setProfile(makeProfileDraft(destination, undefined));
                  setClaims(
                    Object.fromEntries(
                      destination.facilities.map((facility) => [
                        facility.id,
                        { status: "provided" as const, note: "" },
                      ]),
                    ),
                  );
                  setResponses(
                    Object.fromEntries(
                      destination.evidence.map((item) => [
                        item.id,
                        { reply: "acknowledged" as const, note: "" },
                      ]),
                    ),
                  );
                  setNotice({ kind: "success", text: "Demo changes for this venue were cleared." });
                }}
                className={cn(buttonStyles({ variant: "outline", size: "sm" }), "mt-3 w-full")}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Clear this venue&apos;s edits
              </button>
            ) : null}
          </div>

          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
              <Copy className="size-3.5" aria-hidden="true" />
              Demo toggles
            </p>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="mt-2 text-[0.7rem] font-bold text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              Reset all demo data
            </button>
            {confirmReset ? (
              <div className="mt-2 rounded-lg border border-negative/25 bg-negative-soft p-2.5 text-[0.66rem] leading-5 text-negative">
                This clears reports and venue edits.{" "}
                <button
                  type="button"
                  onClick={() => {
                    resetDemoStore();
                    setProfile(makeProfileDraft(destination, undefined));
                    setClaims(
                      Object.fromEntries(
                        destination.facilities.map((facility) => [
                          facility.id,
                          { status: "provided" as const, note: "" },
                        ]),
                      ),
                    );
                    setResponses(
                      Object.fromEntries(
                        destination.evidence.map((item) => [
                          item.id,
                          { reply: "acknowledged" as const, note: "" },
                        ]),
                      ),
                    );
                    setConfirmReset(false);
                    setNotice({
                      kind: "success",
                      text: "All demo reports and venue edits were cleared on this device.",
                    });
                  }}
                  className="font-bold underline"
                >
                  Clear this venue
                </button>{" "}
                ·{" "}
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="font-bold underline"
                >
                  Cancel
                </button>
              </div>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}
