import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/beldersay-hero.jpg",
  alt: "Spring green slopes folded around the Beldersay valley",
  credit: "German Stimban / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "Spring in the Beldersay valley.",
};

const valley = {
  src: "/images/destinations/beldersay-valley.jpg",
  alt: "A high green valley in the Beldersay range",
  credit: "German Stimban / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The upper Beldersay valley.",
};

const forest = {
  src: "/images/stays/mood-forest.jpg",
  alt: "Dense cedar forest at dusk",
  credit: "Unsplash / demo image",
  caption: "Demo cedar forest image.",
};

const advertisedCabin = {
  src: "/images/stays/stay-lakehouse.jpg",
  alt: "Demo listing photo of a cabin beside a mountain lake",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityRoom = {
  src: "/images/stays/reality-living-bright.jpg",
  alt: "Demo visitor photo of a bright, simple living room",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

const advertisedBreakfast = {
  src: "/images/stays/mood-restaurant.jpg",
  alt: "Demo photo of breakfast on a restaurant terrace",
  credit: "Unsplash / demo image",
  caption: "Demo breakfast image.",
};

export const beldersay: Destination = {
  id: "beldersay-cedar-cabins",
  name: "Beldersay Cedar Cabins",
  localName: "Beldersay",
  area: "Beldersay valley, above the ski base",
  zone: "beldersay-amirsoy",
  coordinates: { lat: 41.5234, lng: 69.9821 },
  tagline: "A sauna-and-cedar escape with one big cabin ambiguity.",
  summary:
    "Three cedar cabins at the quiet end of the Beldersay valley. The sauna and trail access are exactly as promised. The listing's lead cabin photo, recent guests say, is not the cabin they slept in.",
  description: [
    "Beldersay Cedar Cabins is a three-unit retreat at the forest edge, above the main ski base. Each cabin has a kitchen, a fireplace, and a small terrace. The shared sauna block is a two-minute walk through the trees, and the valley trail starts at the gate.",
    "The listing's lead photo shows a lake-facing cabin with a wide glass wall. That cabin exists but belongs to the owners and is not rented. The three guest cabins are comfortable, simpler, and face the cedar slope. The description is clear about the sauna and the trail; the lead image is not clear about the room.",
  ],
  heroImage: hero,
  gallery: [valley, forest, advertisedCabin, realityRoom],
  tripTypes: ["mountain", "ski", "wellness", "detox"],
  highlights: [
    {
      icon: "sauna",
      title: "A serious shared sauna",
      description:
        "Wood-fired, 70–90°C, and bookable in two-hour private slots.",
    },
    {
      icon: "trail",
      title: "Valley trail at the gate",
      description:
        "A gentle 4 km walk to the waterfall; a steeper 9 km loop for the ridge.",
    },
    {
      icon: "snow",
      title: "Close to the lifts",
      description:
        "A six-minute drive to the Beldersay chairlift, with gear storage on site.",
    },
  ],
  bestFor: "Couples, sauna lovers, and spring hikers",
  bestSeason: "May–October for walking; December–March for skiing.",
  driveTime: "1 hr 35 min from Tashkent",
  venue: {
    name: "Beldersay Cedar Cabins",
    type: "Cedar cabin retreat",
    operator: "Beldersay Forest Stays (demo)",
    description:
      "Three guest cabins at the forest edge, with a shared wood-fired sauna, a firepit, and direct access to the valley trail. The owners' private lake cabin appears in the listing gallery but is not available to guests.",
    priceFrom: 1_350_000,
    priceUnit: "night",
    checkIn: "14:00",
    checkOut: "12:00",
    contact: {
      phone: "+998 90 000 00 03",
      email: "book@beldersaycedar.demo",
      telegram: "@beldersaycedar_demo",
      website: "https://example.com/beldersay-cedar",
    },
    policies: [
      "Sauna slots are 120,000 UZS for two hours",
      "No shoes indoors",
      "Dogs allowed in cabin 3 only",
      "Two-night minimum in ski season",
    ],
    claimsUpdatedAt: "2026-09-30",
    responseRate: 91,
  },
  facilities: [
    makeFacility(
      "sauna",
      "Private wood-fired cedar sauna",
      "confirmed",
      "2026-10-24",
      "The sauna is excellent but shared between the three cabins. Private two-hour slots can be booked.",
      ["beldersay-e1"],
    ),
    makeFacility(
      "wifi",
      "Wi-Fi throughout the cabins",
      "outdated",
      "2025-06-12",
      "The last useful check was in June 2025. A guest in 2026 had no signal inside cabin 2.",
      ["beldersay-e2"],
    ),
    makeFacility(
      "parking",
      "Private parking beside each cabin",
      "confirmed",
      "2026-10-24",
      "There is room for three cars in a gravel bay. The final 200 m is steep after rain.",
      ["beldersay-e3"],
    ),
    makeFacility(
      "kitchen",
      "Kitchen with stove and fridge",
      "confirmed",
      "2026-10-24",
      "Each cabin has a two-burner stove, fridge, kettle, and basic utensils. No oven.",
      ["beldersay-e4"],
    ),
    makeFacility(
      "fireplace",
      "Indoor fireplace",
      "confirmed",
      "2026-10-24",
      "The fireplace works, but the chimney smokes if the damper is not fully open.",
      ["beldersay-e5"],
    ),
    makeFacility(
      "pets",
      "Pet-friendly cabins",
      "contradicted",
      "2026-10-24",
      "Only cabin 3 accepts dogs, and the venue did not make this clear at booking. Two guests were turned away with pets.",
      ["beldersay-e6"],
    ),
    makeFacility(
      "familyRooms",
      "Family cabin for five",
      "unknown",
      null,
      "The site shows a five-person cabin, but no recent guest has documented it. Availability may be seasonal.",
      [],
    ),
    makeFacility(
      "trailAccess",
      "Direct trail access",
      "confirmed",
      "2026-10-24",
      "The valley trail begins at the gate and is clearly marked. The waterfall walk takes about 90 minutes.",
      ["beldersay-e7"],
    ),
    makeFacility(
      "breakfast",
      "Breakfast basket delivered",
      "conflicted",
      "2026-10-24",
      "One guest received a generous basket; another was told breakfast had been discontinued. The venue has not clarified.",
      ["beldersay-e8", "beldersay-e9"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "beldersay-e1",
      facilityId: "sauna",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Kamola S. · autumn stay",
      date: "2026-10-24",
      note: "The sauna is shared, not private to the cabin. It was hot and clean, and the two-hour slot was enough for five people.",
      confidence: "high",
    }),
    makeEvidence({
      id: "beldersay-e2",
      facilityId: "wifi",
      status: "outdated",
      sourceKind: "visitor",
      sourceLabel: "Older visitor report",
      sourceDetail: "June 2025 · no recent follow-up",
      date: "2025-06-12",
      note: "Wi-Fi worked in the main cabin in 2025. A 2026 guest could not connect inside cabin 2, and the venue did not respond to a follow-up.",
      confidence: "low",
    }),
    makeEvidence({
      id: "beldersay-e3",
      facilityId: "parking",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Kamola S. · autumn stay",
      date: "2026-10-24",
      note: "Three cars fit beside the cabins. A regular sedan managed the final slope in dry weather.",
    }),
    makeEvidence({
      id: "beldersay-e4",
      facilityId: "kitchen",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Kamola S. · cabin 1",
      date: "2026-10-24",
      note: "The kitchen had a two-burner stove, a compact fridge, and enough pans for a simple dinner. No oven.",
      photo: realityRoom,
      confidence: "medium",
    }),
    makeEvidence({
      id: "beldersay-e5",
      facilityId: "fireplace",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Rustam B. · winter stay",
      date: "2026-10-24",
      note: "The fireplace worked well once the damper was open. The cabin filled with smoke on the first attempt.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "beldersay-e6",
      facilityId: "pets",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Two visitor reports",
      sourceDetail: "Booking mismatch · October 2026",
      date: "2026-10-24",
      note: "The listing says 'pet-friendly cabins'. Two guests with dogs were told only cabin 3 accepts pets, and it was already booked. Both were refused.",
      confidence: "high",
    }),
    makeEvidence({
      id: "beldersay-e7",
      facilityId: "trailAccess",
      status: "confirmed",
      sourceKind: "inspection",
      sourceLabel: "Field note",
      sourceDetail: "Trail partner · demo inspection",
      date: "2026-10-24",
      note: "The trail starts at the gate. The waterfall route is 4 km with 240 m of ascent and is well marked.",
      photo: forest,
    }),
    makeEvidence({
      id: "beldersay-e8",
      facilityId: "breakfast",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Kamola S. · autumn stay",
      date: "2026-10-24",
      note: "A breakfast basket arrived at 08:30 with bread, jam, eggs, fruit, and coffee. It was included.",
      photo: advertisedBreakfast,
      confidence: "medium",
    }),
    makeEvidence({
      id: "beldersay-e9",
      facilityId: "breakfast",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Rustam B. · same week",
      date: "2026-10-26",
      note: "We were told the breakfast basket had been discontinued for the season. The listing still says it is included.",
      confidence: "medium",
    }),
  ],
  comparisons: [
    {
      id: "beldersay-cabin-comparison",
      title: "The lead cabin photo is the owners' house",
      summary:
        "The listing's first image shows a lake-facing cabin with a wall of glass. The three rentable cabins sit behind the trees and face the cedar slope. The venue confirms the pictured cabin is private.",
      advertised: {
        ...advertisedCabin,
        sourceLabel: "Venue listing (demo)",
        date: "2026-05-20",
      },
      reality: {
        ...realityRoom,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-10-24",
      },
      signals: [
        {
          id: "beldersay-signal-1",
          label: "Room match",
          observation:
            "The listing image shows a lake-facing glass wall. The recent photo shows a timber-framed room with smaller windows facing trees.",
          confidence: "medium",
          caveat:
            "The retreat has more than one building, and the recent photo may show a different cabin category.",
        },
        {
          id: "beldersay-signal-2",
          label: "View",
          observation:
            "No lake is visible in the recent guest photo.",
          confidence: "low",
          caveat:
            "The lake is a 15-minute walk away; the absence of a lake in one interior photo does not prove the listing is wrong.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "beldersay-report-1",
      destinationId: "beldersay-cedar-cabins",
      author: "Kamola S.",
      authorInitials: "KS",
      visitedAt: "2026-10-20",
      submittedAt: "2026-10-24",
      rating: 4,
      tripType: "wellness",
      notes:
        "The sauna is the reason to come. It is shared but the slot system works, and the trail at the gate is lovely. Our cabin was not the one in the main listing photo — it was simpler and faced the trees. Ask for cabin 3 if you have a dog.",
      photos: [valley, realityRoom],
      facilityUpdates: [
        { facilityId: "sauna", status: "confirmed", note: "Shared, book a private slot." },
        { facilityId: "breakfast", status: "confirmed" },
        { facilityId: "pets", status: "contradicted", note: "Only cabin 3 takes dogs." },
      ],
    }),
    makeReport({
      id: "beldersay-report-2",
      destinationId: "beldersay-cedar-cabins",
      author: "Rustam B.",
      authorInitials: "RB",
      visitedAt: "2026-10-22",
      submittedAt: "2026-10-26",
      rating: 3,
      tripType: "mountain",
      notes:
        "Beautiful setting and a good fireplace, but the communication was frustrating. Breakfast was suddenly not available, and we were told only one cabin accepts dogs even though the listing says pet-friendly. The sauna saved the weekend.",
      photos: [hero],
      facilityUpdates: [
        { facilityId: "breakfast", status: "contradicted", note: "Discontinued for the season." },
        { facilityId: "fireplace", status: "confirmed" },
        { facilityId: "wifi", status: "unknown" },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved until the last 200 m. Low cars should take the upper entrance." },
    { icon: "signal", label: "Connectivity", value: "Weak signal; Wi-Fi is unreliable. Download maps before arriving." },
    { icon: "wallet", label: "Extras", value: "Sauna 120,000 UZS per two-hour slot; firewood included." },
    { icon: "calendar", label: "Best season", value: "Late April–October for trails; December–March for skiing." },
  ],
  evidenceUpdatedAt: "2026-10-26",
  featured: true,
  accent: "pine",
};
