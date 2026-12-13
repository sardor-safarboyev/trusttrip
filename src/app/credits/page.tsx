import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Camera, Database, ExternalLink, ImageIcon, Type } from "lucide-react";
import type { Photo } from "@/lib/types";
import { destinations, exampleContributions } from "@/lib/data";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Credits & licences",
  description:
    "Photography, font, icon, and data credits for the TRUSTTRIP demo, including Wikimedia Commons and Unsplash attribution.",
};

interface CreditEntry {
  src: string;
  alt: string;
  credit: string;
  usedFor: string;
}

function collectCredits(): CreditEntry[] {
  const entries = new Map<string, CreditEntry>();
  const add = (photo: Photo, usedFor: string) => {
    if (!photo?.src || entries.has(photo.src)) return;
    entries.set(photo.src, {
      src: photo.src,
      alt: photo.alt,
      credit: photo.credit ?? "Credit not recorded",
      usedFor,
    });
  };

  for (const destination of destinations) {
    add(destination.heroImage, destination.name);
    destination.gallery.forEach((photo) => add(photo, `${destination.name} gallery`));
    destination.evidence.forEach((item) => {
      if (item.photo) add(item.photo, `${destination.name} evidence`);
    });
    destination.comparisons.forEach((comparison) => {
      add(comparison.advertised, `${destination.name} comparison`);
      add(comparison.reality, `${destination.name} comparison`);
    });
    destination.reports.forEach((report) => {
      report.photos.forEach((photo) => add(photo, `${destination.name} visitor report`));
    });
  }

  for (const contribution of exampleContributions) {
    contribution.photos.forEach((photo) => add(photo, "Example contribution"));
  }

  return [...entries.values()].sort((a, b) => a.credit.localeCompare(b.credit));
}

export default function CreditsPage() {
  const credits = collectCredits();
  const wikimedia = credits.filter((entry) => entry.credit.includes("Wikimedia"));
  const unsplash = credits.filter((entry) => entry.credit.includes("Unsplash"));

  return (
    <div className="page-shell pb-6 pt-10 sm:pt-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[0.72rem] font-bold text-ink-muted transition hover:text-ink"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back home
      </Link>

      <div className="mt-6 max-w-3xl">
        <p className="eyebrow text-lake">Credits & licences</p>
        <h1 className="display-section mt-3">
          Built with other people&apos;s <em className="text-lake">work.</em>
        </h1>
        <p className="mt-4 text-sm leading-7 text-ink-muted">
          The destination photography in this demo comes from Wikimedia Commons
          contributors under Creative Commons licences. Stay interiors and illustrative
          visitor photos come from Unsplash. Images illustrate the region and the product
          idea; they are not photographs of the fictional venues described on this site.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-[0.68rem] font-semibold text-ink-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-soft px-2.5 py-1">
            <Camera className="size-3.5 text-lake" aria-hidden="true" />
            {credits.length} images credited
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-soft px-2.5 py-1">
            <ImageIcon className="size-3.5 text-lake" aria-hidden="true" />
            {wikimedia.length} Wikimedia · {unsplash.length} Unsplash
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-soft px-2.5 py-1">
            <Type className="size-3.5 text-lake" aria-hidden="true" />
            Open fonts & icons
          </span>
        </div>
      </div>

      <section className="mt-12" aria-labelledby="wikimedia">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="eyebrow text-ink-muted">Destination photography</p>
            <h2 id="wikimedia" className="mt-2 font-display text-2xl text-ink">
              Wikimedia Commons
            </h2>
          </div>
          <a
            href="https://commons.wikimedia.org/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[0.7rem] font-bold text-lake underline underline-offset-4"
          >
            commons.wikimedia.org
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-3 max-w-2xl text-[0.76rem] leading-6 text-ink-muted">
          Licensed under Creative Commons Attribution-ShareAlike 4.0 International
          (CC BY-SA 4.0). Each image is attributed to its author as recorded below.
          Licence text:{" "}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-lake underline underline-offset-4"
          >
            creativecommons.org/licenses/by-sa/4.0
          </a>
          .
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {wikimedia.map((entry) => (
            <li key={entry.src} className="overflow-hidden rounded-xl border border-line bg-paper-soft">
              <div className="relative aspect-[16/10] bg-paper-deep">
                <Image
                  src={entry.src}
                  alt={entry.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-[0.72rem] font-bold text-ink">{entry.credit.split(" via ")[0]}</p>
                <p className="mt-0.5 text-[0.62rem] leading-4 text-ink-muted">
                  CC BY-SA 4.0 · via Wikimedia Commons
                </p>
                <p className="mt-1 text-[0.6rem] leading-4 text-ink-muted/80">
                  Used for {entry.usedFor}. Illustrative only.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="unsplash">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="eyebrow text-ink-muted">Illustrative stay & visitor images</p>
            <h2 id="unsplash" className="mt-2 font-display text-2xl text-ink">
              Unsplash
            </h2>
          </div>
          <a
            href="https://unsplash.com/license"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[0.7rem] font-bold text-lake underline underline-offset-4"
          >
            Unsplash licence
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-3 max-w-2xl text-[0.76rem] leading-6 text-ink-muted">
          Used under the Unsplash licence for demo purposes. These images are illustrative
          listing and visitor photos. They are not evidence of the condition of any real or
          fictional venue, and some may have been cropped or resized.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {unsplash.map((entry) => (
            <li key={entry.src} className="overflow-hidden rounded-xl border border-line bg-paper-soft">
              <div className="relative aspect-[4/3] bg-paper-deep">
                <Image
                  src={entry.src}
                  alt={entry.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-[0.72rem] font-bold text-ink">Unsplash contributor</p>
                <p className="mt-0.5 text-[0.62rem] leading-4 text-ink-muted">
                  Unsplash licence · demo image
                </p>
                <p className="mt-1 text-[0.6rem] leading-4 text-ink-muted/80">
                  Used for {entry.usedFor}. Illustrative only.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 grid gap-4 lg:grid-cols-3" aria-label="Other credits">
        <div className="rounded-2xl border border-line bg-paper-soft p-5">
          <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-lake">
            <Type className="size-3.5" aria-hidden="true" />
            Fonts
          </p>
          <ul className="mt-3 space-y-2 text-[0.74rem] leading-5 text-ink-soft">
            <li>
              <strong className="text-ink">Newsreader</strong> — Production Type /
              Google Fonts, SIL Open Font License 1.1.
            </li>
            <li>
              <strong className="text-ink">Plus Jakarta Sans</strong> — Tokotype /
              Google Fonts, SIL Open Font License 1.1.
            </li>
          </ul>
          <p className="mt-3 text-[0.62rem] leading-4 text-ink-muted">
            Self-hosted via next/font/local so the demo works without a third-party font
            request.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-paper-soft p-5">
          <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-lake">
            <ImageIcon className="size-3.5" aria-hidden="true" />
            Icons
          </p>
          <p className="mt-3 text-[0.74rem] leading-5 text-ink-soft">
            <strong className="text-ink">Lucide</strong> — a community icon set, ISC
            licence. Icons are used through the{" "}
            <span className="font-mono text-[0.68rem]">lucide-react</span> package.
          </p>
          <a
            href="https://lucide.dev/license"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-[0.68rem] font-bold text-lake underline underline-offset-4"
          >
            Lucide licence
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
        <div className="rounded-2xl border border-line bg-paper-soft p-5">
          <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-lake">
            <Database className="size-3.5" aria-hidden="true" />
            Data & venues
          </p>
          <p className="mt-3 text-[0.74rem] leading-5 text-ink-soft">
            All venue names, operators, contacts, prices, evidence records, and visitor
            reports are fictional demo content. Real place names are used only to describe
            the Tashkent region. Demo contacts use reserved{" "}
            <span className="font-mono text-[0.68rem]">example.com</span> and{" "}
            <span className="font-mono text-[0.68rem]">.demo</span> domains.
          </p>
          <Link
            href="/trust"
            className="mt-3 inline-flex items-center gap-1 text-[0.68rem] font-bold text-lake underline underline-offset-4"
          >
            Read the trust method
          </Link>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper-deep/40 p-4 text-[0.7rem] leading-5 text-ink-muted">
        <p>
          Spotted an attribution error? This is a demo, but credits still matter.
        </p>
        <a href="mailto:credits@trusttrip.example" className={buttonStyles({ variant: "outline", size: "sm" })}>
          credits@trusttrip.example
        </a>
      </div>
    </div>
  );
}
