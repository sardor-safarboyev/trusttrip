import type { Destination } from "@/lib/types";
import { cn, formatDate } from "@/lib/format";

const BOUNDS = { minLat: 41.27, maxLat: 41.67, minLng: 69.72, maxLng: 70.09 };

function project(lat: number, lng: number) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 100;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100;
  return { x: Math.min(94, Math.max(6, x)), y: Math.min(92, Math.max(8, y)) };
}

export function RegionMap({
  destinations,
  activeId,
  className,
  showLabels = true,
}: {
  destinations: Destination[];
  activeId?: string;
  className?: string;
  showLabels?: boolean;
}) {
  const active = destinations.find((destination) => destination.id === activeId);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-[#e9e4d4]",
        className,
      )}
    >
      <svg
        viewBox="0 0 100 76"
        role="img"
        aria-label="Illustrative map of demo stays in the Tashkent region"
        className="h-full w-full"
      >
        <defs>
          <pattern id="map-grid" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#7d8a7e" strokeWidth="0.18" opacity="0.28" />
          </pattern>
          <linearGradient id="map-water" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4f8f8b" />
            <stop offset="100%" stopColor="#9dc7c0" />
          </linearGradient>
          <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0.7" stdDeviation="0.7" floodColor="#17251f" floodOpacity="0.28" />
          </filter>
        </defs>

        <rect width="100" height="76" fill="#e9e4d4" />
        <rect width="100" height="76" fill="url(#map-grid)" />

        <path
          d="M-2 62 C12 54 20 58 29 49 C38 40 48 45 56 37 C64 29 72 33 82 24 C89 18 96 22 102 16 L102 80 L-2 80 Z"
          fill="#d8d3c0"
          stroke="#b7b29f"
          strokeWidth="0.25"
        />
        <path
          d="M-2 58 C12 51 21 54 30 44 C39 34 48 39 58 30 C68 21 78 26 88 16"
          fill="none"
          stroke="#b7b29f"
          strokeWidth="0.3"
          strokeDasharray="1.2 1.2"
        />
        <path
          d="M-2 66 C14 60 26 64 38 56 C50 48 62 52 76 44 C86 38 94 40 102 34"
          fill="none"
          stroke="#c7c1ae"
          strokeWidth="0.4"
        />

        <path
          d="M52 26 C56 20 66 20 70 25 C75 31 72 39 66 42 C61 45 55 43 53 38 C51 34 50 30 52 26 Z"
          fill="url(#map-water)"
          stroke="#5e9992"
          strokeWidth="0.3"
        />
        <path
          d="M58 25 C61 23 66 24 68 28 C70 32 68 37 64 40 C61 42 58 39 57 35 C56 31 56 28 58 25 Z"
          fill="#b9dad4"
          opacity="0.55"
        />
        <path
          d="M74 44 C78 43 81 45 82 48 C83 51 81 53 78 53 C75 53 72 51 72 48 C72 46 73 45 74 44 Z"
          fill="#9dc7c0"
          opacity="0.7"
        />

        <path
          d="M45 63 C50 57 55 55 60 48 C64 42 69 40 73 35"
          fill="none"
          stroke="#b5804b"
          strokeWidth="0.45"
          strokeDasharray="1.4 1.1"
          opacity="0.8"
        />
        <path
          d="M65 42 C68 48 72 53 77 59 C82 65 86 69 94 72"
          fill="none"
          stroke="#b5804b"
          strokeWidth="0.4"
          strokeDasharray="1.4 1.1"
          opacity="0.75"
        />

        <text x="4" y="8" fill="#5f6e64" fontSize="2.1" fontWeight="700" letterSpacing="0.35">
          TASHKENT REGION
        </text>
        <text x="4" y="11.4" fill="#7c897f" fontSize="1.5" letterSpacing="0.2">
          Chimgan–Charvak recreation area
        </text>
        <text x="59" y="21" fill="#4d7f79" fontSize="1.6" fontWeight="700" letterSpacing="0.15">
          CHARVAK
        </text>
        <text x="81" y="43" fill="#4d7f79" fontSize="1.4" fontWeight="600" letterSpacing="0.1">
          BELDERSAY
        </text>

        {destinations.map((destination) => {
          const point = project(destination.coordinates.lat, destination.coordinates.lng);
          const selected = destination.id === activeId;
          return (
            <g key={destination.id} filter={selected ? "url(#pin-shadow)" : undefined}>
              {selected ? (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4.8"
                  fill="#0d6b62"
                  opacity="0.16"
                />
              ) : null}
              <circle
                cx={point.x}
                cy={point.y}
                r={selected ? 2.2 : 1.25}
                fill={selected ? "#0d6b62" : "#5b685f"}
                stroke="#f7f3e9"
                strokeWidth={selected ? 0.8 : 0.5}
              />
              {selected || showLabels ? (
                <text
                  x={point.x + (point.x > 80 ? -2.6 : 3.1)}
                  y={point.y + 0.8}
                  fontSize={selected ? 2.1 : 1.55}
                  fontWeight={selected ? 800 : 600}
                  textAnchor={point.x > 80 ? "end" : "start"}
                  fill={selected ? "#17251f" : "#59675e"}
                >
                  {selected ? destination.localName : destination.localName}
                </text>
              ) : null}
            </g>
          );
        })}

        <g opacity="0.6">
          <path d="M7 68 L10 64 L13 68" fill="none" stroke="#7c897f" strokeWidth="0.4" />
          <text x="15" y="68.4" fill="#7c897f" fontSize="1.35">
            Chimgan ridge
          </text>
        </g>
      </svg>

      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
        <span className="rounded-full border border-ink/10 bg-paper/85 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-ink-soft backdrop-blur">
          Illustrative map · not to scale
        </span>
        {active ? (
          <span className="rounded-full border border-ink/10 bg-paper/85 px-2.5 py-1 text-[0.58rem] font-semibold text-ink-soft backdrop-blur">
            {active.coordinates.lat.toFixed(4)}° N, {active.coordinates.lng.toFixed(4)}° E
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function MapFact({ destination }: { destination: Destination }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[0.68rem] text-ink-muted">
      <span>Map preview</span>
      <span>Evidence updated {formatDate(destination.evidenceUpdatedAt)}</span>
    </div>
  );
}
