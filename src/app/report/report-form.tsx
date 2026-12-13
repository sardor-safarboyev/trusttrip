"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { destinations, getDestination } from "@/lib/data";
import { reportFormSchema, type ReportFormValues } from "@/lib/validation";
import { saveContribution } from "@/lib/demo-store";
import { TRIP_TYPES, type Photo, type Contribution } from "@/lib/types";
import { TRIP_TYPE_META, DEMO_DISCLAIMER } from "@/lib/taxonomy";
import { formatDate, cn } from "@/lib/format";
import { StatusDot } from "@/components/ui/status-badge";
import { buttonStyles } from "@/components/ui/button";

type SubmitResult =
  | { ok: true; contribution: Contribution }
  | { ok: false; error: string };

// Stable demo dates keep server and client markup identical. The demo catalogue
// is curated against DEMO_TODAY (1 December 2026).
const TODAY_ISO = "2026-12-01";
const DEFAULT_VISIT_DATE = "2026-11-17";

async function compressImage(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read this image"));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new window.Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error("Could not decode this image"));
    element.src = dataUrl;
  });

  const maxSide = 1100;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const context = canvas.getContext("2d");
  if (!context) return dataUrl;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.78);
}

export function ReportForm() {
  const searchParams = useSearchParams();
  const presetDestinationId = searchParams.get("destination") ?? undefined;
  const presetFacilityId = searchParams.get("facility") ?? undefined;
  const preset = presetDestinationId ? getDestination(presetDestinationId) : undefined;
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: {
      destinationId: preset?.id ?? destinations[0].id,
      authorName: "",
      visitedAt: DEFAULT_VISIT_DATE,
      tripType: preset?.tripTypes[0] ?? "lake",
      facilityUpdates: [],
      rating: 0,
      notes: "",
      consent: false,
    },
  });

  const destinationId = useWatch({ control, name: "destinationId" });
  const updates = useWatch({ control, name: "facilityUpdates" }) ?? [];
  const rating = useWatch({ control, name: "rating" }) ?? 0;
  const consent = useWatch({ control, name: "consent" }) ?? false;
  const destination = getDestination(destinationId) ?? destinations[0];
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [busyPhoto, setBusyPhoto] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const sortedFacilities = useMemo(
    () => [...destination.facilities].sort((a, b) => a.category.localeCompare(b.category)),
    [destination],
  );

  function setFacilityStatus(facilityId: string, status: "confirmed" | "contradicted" | "unknown") {
    const current = updates.find((update) => update.facilityId === facilityId);
    if (current?.status === status) {
      setValue(
        "facilityUpdates",
        updates.filter((update) => update.facilityId !== facilityId),
        { shouldValidate: true },
      );
      return;
    }
    const next = current
      ? updates.map((update) =>
          update.facilityId === facilityId ? { ...update, status } : update,
        )
      : [...updates, { facilityId, status }];
    setValue("facilityUpdates", next, { shouldValidate: true });
  }

  function setFacilityNote(facilityId: string, note: string) {
    setValue(
      "facilityUpdates",
      updates.map((update) =>
        update.facilityId === facilityId ? { ...update, note: note.slice(0, 240) } : update,
      ),
    );
  }

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    setPhotoError(null);
    const room = Math.max(0, 3 - photos.length);
    const incoming = Array.from(files).slice(0, room);
    if (!incoming.length) {
      setPhotoError("You can attach up to three photos.");
      return;
    }
    setBusyPhoto(true);
    try {
      const next: Photo[] = [];
      for (const file of incoming) {
        if (!file.type.startsWith("image/")) {
          setPhotoError("Only image files can be attached.");
          continue;
        }
        if (file.size > 8 * 1024 * 1024) {
          setPhotoError("Each photo must be under 8 MB.");
          continue;
        }
        const compressed = await compressImage(file);
        next.push({
          src: compressed,
          alt: `Visitor photo uploaded with this demo report`,
          caption: file.name.slice(0, 80),
          credit: "Uploaded by you · stored only on this device",
        });
      }
      setPhotos((current) => [...current, ...next].slice(0, 3));
    } catch {
      setPhotoError("That image could not be processed. Try a JPEG or PNG.");
    } finally {
      setBusyPhoto(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function onSubmit(values: ReportFormValues) {
    const saved = saveContribution({
      destinationId: values.destinationId,
      author: values.authorName,
      visitedAt: values.visitedAt,
      rating: values.rating,
      tripType: values.tripType,
      notes: values.notes,
      photos,
      facilityUpdates: values.facilityUpdates,
    });
    setResult(saved);
    if (saved.ok) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (result?.ok) {
    const contribution = result.contribution;
    return (
      <div className="rounded-2xl border border-positive/30 bg-paper-soft p-6 shadow-card sm:p-9">
        <span className="flex size-14 items-center justify-center rounded-full bg-positive-soft text-positive">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <p className="eyebrow mt-5 text-positive">Report saved on this device</p>
        <h2 className="mt-2 font-display text-3xl text-ink">Thank you — the next traveller owes you one.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted">
          Your report for <strong className="text-ink">{destination.name}</strong> is stored
          locally in this browser. It appears on the destination page and in your report
          history immediately. This demo has no server, so it is not shared with anyone.
        </p>

        <div className="mt-5 grid gap-3 rounded-xl border border-line bg-paper p-4 sm:grid-cols-3">
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Visit date</p>
            <p className="mt-1 text-sm font-bold text-ink">{formatDate(contribution.visitedAt)}</p>
          </div>
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Facilities checked</p>
            <p className="mt-1 text-sm font-bold text-ink">{contribution.facilityUpdates.length}</p>
          </div>
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Photos attached</p>
            <p className="mt-1 text-sm font-bold text-ink">{contribution.photos.length}</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-lake/25 bg-lake-soft/60 p-4">
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-lake-deep">
            Demo reward preview · pending moderation
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.74rem] font-extrabold text-paper-soft">
              <Star className="size-3.5 text-sun" aria-hidden="true" />
              +50 TP
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-lake/40 bg-paper px-3 py-1.5 text-[0.74rem] font-bold text-lake-deep">
              -10% on your next trip
            </span>
          </div>
        </div>

        {contribution.facilityUpdates.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {contribution.facilityUpdates.map((update) => (
              <span key={update.facilityId} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1.5 text-[0.68rem] font-semibold text-ink-soft">
                <StatusDot status={update.status} />
                {destination.facilities.find((facility) => facility.id === update.facilityId)?.label ?? update.facilityId}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/destinations/${contribution.destinationId}`} className={buttonStyles({ variant: "primary", size: "lg" })}>
            See it on the destination page
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/contributions" className={buttonStyles({ variant: "outline", size: "lg" })}>
            My reports
          </Link>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setPhotos([]);
            }}
            className={buttonStyles({ variant: "ghost", size: "lg" })}
          >
            Submit another
          </button>
        </div>

        <p className="mt-5 text-[0.66rem] leading-5 text-ink-muted">{DEMO_DISCLAIMER}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
      <div className="rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="eyebrow text-lake">Step 1 · The visit</p>
            <h2 className="mt-1 font-display text-xl text-ink">Where and when</h2>
          </div>
          <span className="text-[0.64rem] font-bold text-ink-muted">1 / 3</span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="destinationId" className="field-label">Destination</label>
            <select
              id="destinationId"
              className="field"
              aria-invalid={Boolean(errors.destinationId)}
              {...register("destinationId")}
              onChange={(event) => {
                setValue("destinationId", event.target.value, { shouldValidate: true });
                setValue("facilityUpdates", []);
              }}
            >
              {destinations.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {item.area}
                </option>
              ))}
            </select>
            {errors.destinationId ? <p className="field-error mt-1">{errors.destinationId.message}</p> : null}
          </div>

          <div>
            <label htmlFor="authorName" className="field-label">Your name</label>
            <input
              id="authorName"
              className="field"
              placeholder="e.g. Dilnoza R."
              aria-invalid={Boolean(errors.authorName)}
              {...register("authorName")}
            />
            {errors.authorName ? <p className="field-error mt-1">{errors.authorName.message}</p> : null}
          </div>

          <div>
            <label htmlFor="visitedAt" className="field-label">Visit date</label>
            <input
              id="visitedAt"
              type="date"
              className="field"
              max={TODAY_ISO}
              aria-invalid={Boolean(errors.visitedAt)}
              {...register("visitedAt")}
            />
            {errors.visitedAt ? <p className="field-error mt-1">{errors.visitedAt.message}</p> : null}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="tripType" className="field-label">Kind of trip</label>
            <select id="tripType" className="field" {...register("tripType")}>
              {TRIP_TYPES.map((trip) => (
                <option key={trip} value={trip}>{TRIP_TYPE_META[trip].label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="eyebrow text-lake">Step 2 · The reality</p>
            <h2 className="mt-1 font-display text-xl text-ink">Facility condition</h2>
            <p className="mt-1 text-[0.74rem] leading-5 text-ink-muted">
              Tap the facilities you personally used. {destination.name} has {destination.facilities.length} tracked claims.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-paper-deep px-2.5 py-1 text-[0.64rem] font-bold text-ink-soft">
            {updates.length} selected
          </span>
        </div>

        {errors.facilityUpdates ? (
          <p className="field-error mt-3">{errors.facilityUpdates.message as string}</p>
        ) : null}

        <div className="mt-4 space-y-2.5">
          {sortedFacilities.map((facility) => {
            const update = updates.find((item) => item.facilityId === facility.id);
            const isPreset = facility.id === presetFacilityId;
            return (
              <div
                key={facility.id}
                className={cn(
                  "rounded-xl border p-3 transition",
                  update ? "border-lake/40 bg-lake-soft/25" : isPreset ? "border-sun/60 bg-sun-soft/30" : "border-line bg-paper",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[0.8rem] font-bold text-ink">{facility.label}</p>
                    <p className="mt-0.5 text-[0.66rem] leading-4 text-ink-muted">
                      Advertised: {facility.advertisedClaim}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <StatusChoice
                      label="Confirmed"
                      active={update?.status === "confirmed"}
                      onClick={() => setFacilityStatus(facility.id, "confirmed")}
                      icon={<CheckCircle2 className="size-3.5" aria-hidden="true" />}
                    />
                    <StatusChoice
                      label="Contradicted"
                      active={update?.status === "contradicted"}
                      onClick={() => setFacilityStatus(facility.id, "contradicted")}
                      icon={<XCircle className="size-3.5" aria-hidden="true" />}
                    />
                    <StatusChoice
                      label="Couldn't tell"
                      active={update?.status === "unknown"}
                      onClick={() => setFacilityStatus(facility.id, "unknown")}
                      icon={<CircleHelp className="size-3.5" aria-hidden="true" />}
                    />
                  </div>
                </div>
                {update ? (
                  <input
                    type="text"
                    value={update.note ?? ""}
                    onChange={(event) => setFacilityNote(facility.id, event.target.value)}
                    placeholder="Optional detail — e.g. indoor pool only, no lake view…"
                    className="field mt-2.5 min-h-9 py-1.5 text-[0.78rem]"
                    aria-label={`Optional note about ${facility.label}`}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="eyebrow text-lake">Step 3 · Your account</p>
            <h2 className="mt-1 font-display text-xl text-ink">The honest version</h2>
          </div>
          <span className="text-[0.64rem] font-bold text-ink-muted">3 / 3</span>
        </div>

        <div className="mt-5">
          <span className="field-label">Overall rating</span>
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Overall rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                aria-label={`${value} out of 5`}
                onClick={() => setValue("rating", value, { shouldValidate: true })}
                className={cn(
                  "flex size-11 items-center justify-center rounded-full border transition",
                  value <= rating
                    ? "border-sun bg-sun-soft text-sun"
                    : "border-line bg-paper text-line hover:border-sun/50 hover:text-sun/60",
                )}
              >
                <Star className={cn("size-5", value <= rating && "fill-sun")} aria-hidden="true" />
              </button>
            ))}
            <span className="ml-2 text-[0.72rem] font-semibold text-ink-muted">
              {rating ? `${rating} / 5` : "Tap to rate"}
            </span>
          </div>
          {errors.rating ? <p className="field-error mt-1">{errors.rating.message}</p> : null}
        </div>

        <div className="mt-5">
          <label htmlFor="notes" className="field-label">What changed? What should the next visitor know?</label>
          <textarea
            id="notes"
            rows={5}
            className="field resize-y"
            placeholder="The pool in the listing is at the beach club next door. The sauna was excellent. Arrive before dark — the last 2 km is rough gravel."
            aria-invalid={Boolean(errors.notes)}
            {...register("notes")}
          />
          <div className="mt-1 flex items-center justify-between gap-3">
            {errors.notes ? <p className="field-error">{errors.notes.message}</p> : <p className="field-hint">Minimum 20 characters. Be specific and fair.</p>}
          </div>
        </div>

        <div className="mt-5">
          <span className="field-label">Visitor photos (optional)</span>
          <div className="rounded-xl border border-dashed border-line bg-paper p-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={busyPhoto || photos.length >= 3}
                className={cn(buttonStyles({ variant: "soft", size: "md" }), "gap-2")}
              >
                {busyPhoto ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ImagePlus className="size-4" aria-hidden="true" />
                )}
                {photos.length >= 3 ? "3 photos attached" : "Add photos"}
              </button>
              <p className="text-[0.68rem] leading-5 text-ink-muted">
                Up to 3 images. Compressed in your browser and stored only on this device.
              </p>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => void addPhotos(event.target.files)}
              aria-label="Upload visitor photos"
            />
            {photoError ? <p className="field-error mt-2">{photoError}</p> : null}
            {photos.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {photos.map((photo, index) => (
                  <li key={index} className="relative size-20 overflow-hidden rounded-lg border border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={photo.alt} className="size-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((current) => current.filter((_, item) => item !== index))}
                      aria-label="Remove photo"
                      className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-ink/80 text-paper-soft"
                    >
                      <Trash2 className="size-3" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-line bg-paper p-3.5">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" className="mt-0.5 size-4 accent-lake" {...register("consent")} />
            <span className="text-[0.74rem] leading-5 text-ink-soft">
              This is my own honest account of a visit, and I understand this is a demo
              stored only in my browser. I have not included anyone’s private information.
            </span>
          </label>
          {errors.consent ? <p className="field-error mt-1">{errors.consent.message}</p> : null}
        </div>

        {result && !result.ok ? (
          <p className="mt-4 rounded-lg border border-negative/25 bg-negative-soft p-3 text-[0.76rem] font-semibold text-negative">
            {result.error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting || busyPhoto || !consent}
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <ShieldCheck className="size-4" aria-hidden="true" />}
            Submit report
          </button>
          <p className="text-[0.66rem] leading-5 text-ink-muted">
            Demo only · no account · saved locally
          </p>
        </div>
      </div>

      <p className="text-[0.66rem] leading-5 text-ink-muted">{DEMO_DISCLAIMER}</p>
    </form>
  );
}

function StatusChoice({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[0.66rem] font-bold transition",
        active
          ? "border-ink bg-ink text-paper-soft"
          : "border-line bg-paper-soft text-ink-muted hover:border-ink/40 hover:text-ink",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
