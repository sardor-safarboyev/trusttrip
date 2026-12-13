"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, X } from "lucide-react";
import type { Photo } from "@/lib/types";
import { cn } from "@/lib/format";

export function DestinationGallery({
  photos,
  name,
}: {
  photos: Photo[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-paper-deep">
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="group relative block aspect-[4/3] w-full sm:aspect-[16/10]"
          aria-label={`Open photo ${active + 1} of ${photos.length} full size`}
        >
          <Image
            src={photos[active].src}
            alt={photos[active].alt}
            fill
            priority={active === 0}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.015]"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1.5 text-[0.65rem] font-bold text-paper-soft backdrop-blur">
            <Camera className="size-3.5" aria-hidden="true" />
            {active + 1} / {photos.length}
          </span>
          {photos[active].caption ? (
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 pb-3 pt-12 text-left text-[0.7rem] text-paper/80">
              {photos[active].caption}
            </span>
          ) : null}
        </button>
      </div>

      <div className="mt-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {photos.map((photo, index) => (
          <button
            key={`${photo.src}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1}: ${photo.alt}`}
            aria-current={active === index}
            className={cn(
              "relative size-16 shrink-0 overflow-hidden rounded-lg border-2 transition sm:size-20",
              active === index
                ? "border-lake"
                : "border-transparent opacity-75 hover:opacity-100",
            )}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      {expanded ? (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-4 backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} photo gallery`}
        >
          <div className="flex items-center justify-between gap-4 text-paper-soft">
            <p className="text-sm font-semibold">
              {name} · {active + 1} of {photos.length}
            </p>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close gallery"
              className="flex size-10 items-center justify-center rounded-full border border-paper/20 text-paper-soft transition hover:bg-paper/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="relative mt-4 flex-1 overflow-hidden rounded-xl">
            <Image
              src={photos[active].src}
              alt={photos[active].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
            {photos.map((photo, index) => (
              <button
                key={`${photo.src}-large-${index}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show photo ${index + 1}`}
                className={cn(
                  "relative size-14 shrink-0 overflow-hidden rounded-lg border-2",
                  active === index ? "border-sun" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Image src={photo.src} alt="" fill sizes="56px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
