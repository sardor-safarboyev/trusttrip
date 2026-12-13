import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const charvakLake = {
  src: "/images/destinations/charvak-lake.jpg",
  alt: "Turquoise water and green slopes at the Charvak reservoir",
  credit: "LBM1948 / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The Charvak shoreline near Yusufhona.",
};

const charvakHero = {
  src: "/images/destinations/charvak-hero.jpg",
  alt: "Wide sky and calm water at Charvak reservoir",
  credit: "26D / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "Open water and the Pskem range beyond.",
};

const charvakShore = {
  src: "/images/destinations/charvak-shore.jpg",
  alt: "A quiet shoreline below dry hills at Charvak",
  credit: "Muzaffar Murodovich / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The shared beach path below the lodge.",
};

const demoAdvertisedPool = {
  src: "/images/stays/stay-pool-villa.jpg",
  alt: "Demo listing photo of a villa with an infinity pool",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const demoRealityPool = {
  src: "/images/stays/reality-pool-hotel.jpg",
  alt: "Demo visitor photo of a hotel courtyard pool",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

const demoDining = {
  src: "/images/stays/mood-dining.jpg",
  alt: "Breakfast served at a mountain guesthouse",
  credit: "Unsplash / demo image",
  caption: "Demo guest photo.",
};

export const charvak: Destination = {
  id: "charvak-panorama-lodge",
  name: "Charvak Panorama Lodge",
  localName: "Charvak (Chorvoq)",
  area: "Yusufhona shoreline, Charvak",
  zone: "charvak-chimgan",
  coordinates: { lat: 41.6205, lng: 69.9652 },
  tagline: "The lake view is real. The infinity pool is next door.",
  summary:
    "A low-rise lodge above the Charvak shoreline, made for slow lake mornings and long family dinners. Guests consistently confirm the view and the sauna. The pool is the claim to read carefully.",
  description: [
    "Charvak Panorama Lodge sits on a terraced slope above the Yusufhona shoreline, with six rooms, a shared kitchen, and a cedar sauna. The lake is a two-minute walk down a concrete path. Mornings are quiet, the water is close, and the nearest village shop is a ten-minute drive.",
    "The listing's headline is an infinity pool at the water's edge. Recent guests found an indoor pool at the lodge, and a separately operated beach club with an infinity pool about 400 metres along the shore. The venue says the day club is not part of the stay. We show the claim, the recent photos, and the dates side by side rather than calling the listing misleading.",
  ],
  heroImage: charvakLake,
  gallery: [charvakHero, charvakShore, demoDining, demoRealityPool],
  tripTypes: ["lake", "family", "wellness"],
  highlights: [
    {
      icon: "waves",
      title: "Two minutes to the water",
      description:
        "A paved path leads to a shared beach. Water shoes help in late summer.",
    },
    {
      icon: "family",
      title: "Easy for four",
      description:
        "Two-room family units, a shared kitchen, and a lawn that parents can see from the terrace.",
    },
    {
      icon: "sauna",
      title: "A sauna worth the trip",
      description:
        "Recent guests agree the cedar sauna is hot, clean, and seats six.",
    },
  ],
  bestFor: "Families and lake-first weekends",
  bestSeason: "May–September for swimming; October for quiet shoreline walks.",
  driveTime: "1 hr 20 min from Tashkent",
  venue: {
    name: "Charvak Panorama Lodge",
    type: "Lake-view lodge",
    operator: "Panorama Hospitality (demo)",
    description:
      "Six rooms and two family units on a terraced slope above the Yusufhona shoreline. Shared kitchen, indoor pool, cedar sauna, and a shoreline path. The infinity pool shown in older listing images belongs to a separate beach club.",
    priceFrom: 890_000,
    priceUnit: "night",
    checkIn: "14:00",
    checkOut: "12:00",
    contact: {
      phone: "+998 90 000 00 01",
      email: "stay@charvakpanorama.demo",
      telegram: "@charvakpanorama_demo",
      website: "https://example.com/charvak-panorama",
    },
    policies: [
      "Children under 6 stay free in existing bedding",
      "No parties after 23:00",
      "A 30% deposit holds the booking",
      "Shoreline access is shared with two neighbouring stays",
    ],
    claimsUpdatedAt: "2026-11-04",
    responseRate: 86,
  },
  facilities: [
    makeFacility(
      "lakeAccess",
      "Direct path to a private lake beach",
      "confirmed",
      "2026-11-12",
      "Guests reached the shoreline in under two minutes. The beach is shared with two neighbouring stays, not private.",
      ["charvak-e1"],
    ),
    makeFacility(
      "pool",
      "Lake-edge infinity pool",
      "contradicted",
      "2026-11-12",
      "The lodge has an indoor pool. The infinity pool in the listing belongs to a day club 400 m away and is not included.",
      ["charvak-e2", "charvak-e9"],
    ),
    makeFacility(
      "wifi",
      "Fibre Wi-Fi in every room",
      "confirmed",
      "2026-10-28",
      "Video calls worked in rooms and the lobby. One guest lost signal on the lower lawn.",
      ["charvak-e3"],
    ),
    makeFacility(
      "parking",
      "Free secure parking",
      "confirmed",
      "2026-10-28",
      "A gated lot fits six cars. The final 80 m is steep and unpaved.",
      ["charvak-e4"],
    ),
    makeFacility(
      "breakfast",
      "Daily breakfast included",
      "confirmed",
      "2026-09-22",
      "The included breakfast is simple but fresh: eggs, bread, jam, tea, and seasonal fruit.",
      ["charvak-e5"],
    ),
    makeFacility(
      "sauna",
      "Cedar sauna with lake view",
      "confirmed",
      "2026-09-21",
      "The sauna is real and seats six. Its window faces the hillside, not the lake.",
      ["charvak-e6"],
    ),
    makeFacility(
      "familyRooms",
      "Two-room family units",
      "confirmed",
      "2026-10-28",
      "Two-room units fit four. An extra bed costs 90,000 UZS and should be requested ahead.",
      ["charvak-e7"],
    ),
    makeFacility(
      "pets",
      "Pets welcome on request",
      "conflicted",
      "2026-11-02",
      "One guest was allowed a small dog; another was refused the same week. Confirm directly with the venue.",
      ["charvak-e8"],
    ),
    makeFacility(
      "restaurant",
      "On-site restaurant open year-round",
      "outdated",
      "2024-11-02",
      "The last usable listing evidence is from 2024. Recent guests mention a seasonal café, not a full restaurant.",
      ["charvak-e10"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "charvak-e1",
      facilityId: "lakeAccess",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Dilnoza R. · stayed 2 nights",
      date: "2026-11-12",
      note: "The shoreline path is short and easy. The beach is shared, with two other guesthouses using the same access.",
      photo: charvakShore,
    }),
    makeEvidence({
      id: "charvak-e2",
      facilityId: "pool",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Dilnoza R. · submitted 2 photos",
      date: "2026-11-12",
      note: "The pool at the lodge is indoors, warm, and about 8 metres long. Staff said the infinity pool belongs to the beach club next door.",
      photo: demoRealityPool,
    }),
    makeEvidence({
      id: "charvak-e3",
      facilityId: "wifi",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Aziz K. · family stay",
      date: "2026-10-28",
      note: "Wi-Fi was stable enough for a video call in room 4. The lower lawn is the only weak spot.",
    }),
    makeEvidence({
      id: "charvak-e4",
      facilityId: "parking",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Aziz K. · family stay",
      date: "2026-10-28",
      note: "Six cars fit behind the gate. Low-clearance cars should take the final slope slowly.",
    }),
    makeEvidence({
      id: "charvak-e5",
      facilityId: "breakfast",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Aziz K. · family stay",
      date: "2026-09-22",
      note: "Breakfast was included and served from 08:30. Simple, fresh, and enough for two children.",
      photo: demoDining,
      confidence: "medium",
    }),
    makeEvidence({
      id: "charvak-e6",
      facilityId: "sauna",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Malika T. · weekend stay",
      date: "2026-09-21",
      note: "The cedar sauna was hot and clean, with space for six. Book a slot at reception.",
      confidence: "high",
    }),
    makeEvidence({
      id: "charvak-e7",
      facilityId: "familyRooms",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Aziz K. · family stay",
      date: "2026-10-28",
      note: "The two-room unit worked well for two adults and two children. The extra bed arrived as requested.",
    }),
    makeEvidence({
      id: "charvak-e8",
      facilityId: "pets",
      status: "conflicted",
      sourceKind: "visitor",
      sourceLabel: "Two visitor reports",
      sourceDetail: "Opposite outcomes · same week",
      date: "2026-11-02",
      note: "One visitor was allowed a 7 kg dog for 120,000 UZS. Another visitor was told pets were not accepted. The venue has not published a written policy.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "charvak-e9",
      facilityId: "pool",
      status: "contradicted",
      sourceKind: "venue",
      sourceLabel: "Venue reply",
      sourceDetail: "Panorama Hospitality · email",
      date: "2026-12-02",
      note: "The venue confirms the infinity pool is operated by the beach club and is not included in a lodge booking. It says the listing will be updated for the 2027 season.",
      confidence: "high",
    }),
    makeEvidence({
      id: "charvak-e10",
      facilityId: "restaurant",
      status: "outdated",
      sourceKind: "venue",
      sourceLabel: "Archived listing",
      sourceDetail: "Listing snapshot · 2 years old",
      date: "2024-11-02",
      note: "An older listing promised a year-round restaurant. No recent visitor has documented a full restaurant; a small café appears to open seasonally.",
      confidence: "low",
    }),
  ],
  comparisons: [
    {
      id: "charvak-pool-comparison",
      title: "The pool in the photos is next door",
      summary:
        "The listing leads with an infinity pool at the lake edge. Recent guests found a warm indoor pool at the lodge and a separately operated beach club nearby.",
      advertised: {
        ...demoAdvertisedPool,
        sourceLabel: "Venue listing (demo)",
        date: "2026-06-10",
      },
      reality: {
        ...demoRealityPool,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-11-12",
      },
      signals: [
        {
          id: "charvak-signal-1",
          label: "Setting",
          observation:
            "The advertised pool appears to open directly onto the water. The recent guest photo shows an enclosed courtyard.",
          confidence: "medium",
          caveat:
            "A different camera angle, or an attached day-club area, could explain part of this difference.",
        },
        {
          id: "charvak-signal-2",
          label: "Pool edge",
          observation:
            "The infinity edge and the loungers shown in the listing do not appear in the recent photo.",
          confidence: "low",
          caveat:
            "Furniture and finishes can change between seasons, and this photo may show a different pool.",
        },
        {
          id: "charvak-signal-3",
          label: "View",
          observation:
            "No lake horizon is visible from the pool in the recent image.",
          confidence: "medium",
          caveat:
            "Weather, crop, and the direction of the camera can hide a distant view.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "charvak-report-1",
      destinationId: "charvak-panorama-lodge",
      author: "Dilnoza R.",
      authorInitials: "DR",
      visitedAt: "2026-11-08",
      submittedAt: "2026-11-12",
      rating: 4,
      tripType: "lake",
      notes:
        "The lake path and the sauna were the best part. The pool in the listing is not the one at the lodge — staff said the infinity pool belongs to the beach club. If the pool matters, ask before booking. Everything else felt calm and well kept.",
      photos: [demoRealityPool, charvakShore],
      facilityUpdates: [
        {
          facilityId: "pool",
          status: "contradicted",
          note: "Indoor pool at the lodge; infinity pool is at the beach club.",
        },
        { facilityId: "lakeAccess", status: "confirmed" },
        { facilityId: "wifi", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "charvak-report-2",
      destinationId: "charvak-panorama-lodge",
      author: "Aziz K.",
      authorInitials: "AK",
      visitedAt: "2026-09-19",
      submittedAt: "2026-09-22",
      rating: 4,
      tripType: "family",
      notes:
        "Quiet, clean, and good for our two kids. The family room fit all four of us and the kitchen had the basics. Breakfast was included and simple. The last kilometre of road is rough, so arrive before dark.",
      photos: [demoDining],
      facilityUpdates: [
        { facilityId: "familyRooms", status: "confirmed" },
        { facilityId: "breakfast", status: "confirmed" },
        { facilityId: "parking", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "charvak-report-3",
      destinationId: "charvak-panorama-lodge",
      author: "Malika T.",
      authorInitials: "MT",
      visitedAt: "2026-08-30",
      submittedAt: "2026-09-02",
      rating: 5,
      tripType: "wellness",
      notes:
        "We came for a quiet weekend and got one. The lake was low but swimmable. The sauna is a gem and the terrace at sunset is worth the drive. Our 'lake view' room looked mostly at trees, which we liked.",
      photos: [charvakHero],
      facilityUpdates: [
        { facilityId: "sauna", status: "confirmed" },
        { facilityId: "lakeAccess", status: "confirmed" },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Final 2 km is rough gravel; a standard car is fine in dry weather." },
    { icon: "wallet", label: "Extras", value: "Sauna and extra beds are paid in cash or by local transfer." },
    { icon: "signal", label: "Connectivity", value: "Beeline signal is strongest; Wi-Fi is best in the main building." },
    { icon: "calendar", label: "Best season", value: "May–September for the lake; late October for empty trails." },
  ],
  evidenceUpdatedAt: "2026-12-02",
  featured: true,
  accent: "lake",
};
