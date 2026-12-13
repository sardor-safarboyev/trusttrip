import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/yangiabad-hero.jpg",
  alt: "Snow-dusted ridges at sunset near Yangiabad",
  credit: "Галиев Ярослав / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The Yangiabad ridge at sunset.",
};

const river = {
  src: "/images/destinations/yangiabad-forest.jpg",
  alt: "A green river valley near Yangiabad",
  credit: "German Stimban / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The Kattasay river valley.",
};

const forest = {
  src: "/images/stays/mood-forest.jpg",
  alt: "A quiet forest campsite",
  credit: "Unsplash / demo image",
  caption: "Demo forest camp image.",
};

const advertisedGlamping = {
  src: "/images/stays/stay-glamping.jpg",
  alt: "Demo listing photo of a safari-style glamping tent",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityCamper = {
  src: "/images/stays/reality-camper.jpg",
  alt: "Demo visitor photo of a small camper trailer",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

export const yangiabad: Destination = {
  id: "yangiabad-forest-camp",
  name: "Yangiabad Forest Camp",
  localName: "Yangiabad",
  area: "Kattasay valley, above Yangiabad town",
  zone: "yangiabad-aktash",
  coordinates: { lat: 41.3542, lng: 69.9475 },
  tagline: "A cheap, cheerful forest base — if you pack for the signal gaps.",
  summary:
    "A simple forest camp in the Kattasay valley with tent pitches, a firepit, hot showers, and direct trail access. Great value. The Wi-Fi is a rumour, and the 'glamping dome' is not always a dome.",
  description: [
    "Yangiabad Forest Camp is a seasonal camp in the Kattasay valley, 90 minutes from Tashkent. There are six tent pitches, three basic cabins, a shared outdoor kitchen, a firepit, and two hot showers. The river is a five-minute walk; the nearest shop is in Yangiabad town.",
    "This is the most affordable stay in our Tashkent-region sample, and recent guests agree it delivers on the basics. The listing's glamping photos show a large dome tent; two of the three 'glamping' units are converted camper trailers. The camp says both are in the same category. Pack warm layers and download your maps.",
  ],
  heroImage: hero,
  gallery: [river, forest, advertisedGlamping, realityCamper],
  tripTypes: ["camping", "detox", "mountain", "family"],
  highlights: [
    {
      icon: "tent",
      title: "Real campfire evenings",
      description:
        "A shared firepit with wood for sale on site and a strict quiet-after-midnight rule.",
    },
    {
      icon: "shower",
      title: "Hot showers in the forest",
      description:
        "Two gas-heated showers with good pressure, cleaned twice daily.",
    },
    {
      icon: "trail",
      title: "River and ridge trails",
      description:
        "A five-minute walk to the river and a 2.5-hour loop to the ridge.",
    },
  ],
  bestFor: "Budget weekends, groups, and first-time campers",
  bestSeason: "May–September. Closed under snow from November to March.",
  driveTime: "1 hr 30 min from Tashkent",
  venue: {
    name: "Yangiabad Forest Camp",
    type: "Seasonal forest camp",
    operator: "Kattasay Outdoor (demo)",
    description:
      "A seasonal camp with six tent pitches, three simple cabins, two glamping units, hot showers, a shared kitchen, and a firepit in the Kattasay valley. Glamping units include both dome tents and converted campers.",
    priceFrom: 320_000,
    priceUnit: "night",
    checkIn: "13:00",
    checkOut: "11:00",
    contact: {
      phone: "+998 90 000 00 05",
      email: "camp@yangiabadforest.demo",
      telegram: "@yangiabadforest_demo",
      website: "https://example.com/yangiabad-forest",
    },
    policies: [
      "Quiet after midnight",
      "Bring your own sleeping bag or rent one for 60,000 UZS",
      "No cars beyond the parking bay",
      "Open May–September only",
    ],
    claimsUpdatedAt: "2026-07-11",
    responseRate: 64,
  },
  facilities: [
    makeFacility(
      "camping",
      "Six shaded tent pitches",
      "confirmed",
      "2026-08-14",
      "Pitches are level, shaded, and close to the showers. The ground holds a peg well.",
      ["yangiabad-e1"],
    ),
    makeFacility(
      "firepit",
      "Shared firepit with firewood",
      "confirmed",
      "2026-08-14",
      "The firepit is central and well used. Firewood is available for 30,000 UZS per bundle.",
      ["yangiabad-e2"],
    ),
    makeFacility(
      "wifi",
      "Wi-Fi in the camp",
      "contradicted",
      "2026-08-14",
      "There is no usable Wi-Fi. Mobile data works on the ridge but not in the valley.",
      ["yangiabad-e3"],
    ),
    makeFacility(
      "hotWater",
      "24-hour hot water",
      "unknown",
      null,
      "No recent guest has reported on hot water outside the shower block. The showers are heated on demand.",
      [],
    ),
    makeFacility(
      "parking",
      "Free parking at the camp",
      "confirmed",
      "2026-08-14",
      "A gravel bay holds eight cars, a five-minute walk from the pitches.",
      ["yangiabad-e4"],
    ),
    makeFacility(
      "pets",
      "Dogs welcome",
      "confirmed",
      "2026-08-14",
      "Two guests brought dogs without issue. Dogs must stay on a lead around the firepit.",
      ["yangiabad-e5"],
    ),
    makeFacility(
      "bbq",
      "Shared BBQ and outdoor kitchen",
      "confirmed",
      "2026-08-14",
      "Two gas hobs, a sink, and a basic grill were working. Bring your own oil and spices.",
      ["yangiabad-e6"],
    ),
    makeFacility(
      "trailAccess",
      "Marked forest trails",
      "confirmed",
      "2026-08-14",
      "The river trail starts at the camp gate. The ridge loop takes about 2.5 hours and is partly unmarked.",
      ["yangiabad-e7"],
    ),
    makeFacility(
      "kitchen",
      "Indoor kitchen for guests",
      "outdated",
      "2025-05-17",
      "The indoor kitchen was usable in 2025. Recent guests mention only the outdoor kitchen, and the indoor space was locked.",
      ["yangiabad-e8"],
    ),
    makeFacility(
      "shower",
      "Hot showers",
      "confirmed",
      "2026-08-14",
      "Two gas showers were hot and clean, with good pressure. A short queue at 08:00.",
      ["yangiabad-e9"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "yangiabad-e1",
      facilityId: "camping",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Bekzod T. · group camp",
      date: "2026-08-14",
      note: "Pitches were flat and shaded. Six tents fit comfortably and the ground was soft enough for pegs.",
    }),
    makeEvidence({
      id: "yangiabad-e2",
      facilityId: "firepit",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Bekzod T. · group camp",
      date: "2026-08-14",
      note: "A stone firepit with benches. Firewood was 30,000 UZS per bundle and burned well.",
      photo: forest,
      confidence: "high",
    }),
    makeEvidence({
      id: "yangiabad-e3",
      facilityId: "wifi",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Three visitor reports",
      sourceDetail: "Signal checks · summer 2026",
      date: "2026-08-14",
      note: "All three guests reported no usable Wi-Fi. One had a weak mobile signal only on the upper ridge.",
      confidence: "high",
    }),
    makeEvidence({
      id: "yangiabad-e4",
      facilityId: "parking",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Bekzod T. · group camp",
      date: "2026-08-14",
      note: "The gravel car park fit eight cars and felt safe. The walk to the pitches took five minutes.",
    }),
    makeEvidence({
      id: "yangiabad-e5",
      facilityId: "pets",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Bekzod T. · group camp",
      date: "2026-08-14",
      note: "Two dogs stayed without an extra fee. The camp asked for leads near the firepit and kitchen.",
    }),
    makeEvidence({
      id: "yangiabad-e6",
      facilityId: "bbq",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Bekzod T. · group camp",
      date: "2026-08-14",
      note: "The outdoor kitchen had two working hobs, a sink, and a grill. It gets busy around 19:00.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "yangiabad-e7",
      facilityId: "trailAccess",
      status: "confirmed",
      sourceKind: "inspection",
      sourceLabel: "Field note",
      sourceDetail: "Trail partner · demo inspection",
      date: "2026-08-14",
      note: "The river trail is clear and marked. The ridge loop is more informal and should be walked with a local guide.",
      photo: river,
    }),
    makeEvidence({
      id: "yangiabad-e8",
      facilityId: "kitchen",
      status: "outdated",
      sourceKind: "visitor",
      sourceLabel: "Older visitor report",
      sourceDetail: "May 2025 · no recent confirmation",
      date: "2025-05-17",
      note: "An indoor kitchen was available in 2025. In 2026, two guests found it locked and used the outdoor kitchen instead.",
      confidence: "low",
    }),
    makeEvidence({
      id: "yangiabad-e9",
      facilityId: "shower",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Bekzod T. · group camp",
      date: "2026-08-14",
      note: "Two showers with good pressure and hot water. A short queue at 08:00, but clean throughout the weekend.",
    }),
  ],
  comparisons: [
    {
      id: "yangiabad-glamping-comparison",
      title: "Some 'glamping' units are camper trailers",
      summary:
        "The listing shows a large safari-style dome tent. Two of the three glamping units at the camp are converted camper trailers with similar beds but a very different feel.",
      advertised: {
        ...advertisedGlamping,
        sourceLabel: "Venue listing (demo)",
        date: "2026-06-28",
      },
      reality: {
        ...realityCamper,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-08-14",
      },
      signals: [
        {
          id: "yangiabad-signal-1",
          label: "Unit type",
          observation:
            "The advertised unit is a canvas dome tent. The recent guest photo shows a compact hard-sided camper trailer.",
          confidence: "medium",
          caveat:
            "The camp may use both unit types within one booking category. The experience can still be comfortable, but the photos do not set the expectation.",
        },
        {
          id: "yangiabad-signal-2",
          label: "Space",
          observation:
            "The camper appears significantly smaller than the tent shown in the listing.",
          confidence: "low",
          caveat:
            "Wide-angle listing photography can make any interior look larger.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "yangiabad-report-1",
      destinationId: "yangiabad-forest-camp",
      author: "Bekzod T.",
      authorInitials: "BT",
      visitedAt: "2026-08-10",
      submittedAt: "2026-08-14",
      rating: 4,
      tripType: "camping",
      notes:
        "Excellent value for a group. The firepit, showers, and river trail were all as described. We booked 'glamping' and got a camper trailer rather than the dome in the photos — still comfortable, just different. There is no Wi-Fi at all, which was fine for us.",
      photos: [river, realityCamper],
      facilityUpdates: [
        { facilityId: "camping", status: "confirmed" },
        { facilityId: "wifi", status: "contradicted", note: "No usable Wi-Fi." },
        { facilityId: "shower", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "yangiabad-report-2",
      destinationId: "yangiabad-forest-camp",
      author: "Sevara N.",
      authorInitials: "SN",
      visitedAt: "2026-07-03",
      submittedAt: "2026-07-07",
      rating: 4,
      tripType: "detox",
      notes:
        "A genuinely peaceful weekend. The camp is basic but thoughtful: hot showers, a tidy kitchen, and a firepit that brings everyone together. Bring cash for firewood and extra blankets. The indoor kitchen was closed.",
      photos: [forest],
      facilityUpdates: [
        { facilityId: "firepit", status: "confirmed" },
        { facilityId: "bbq", status: "confirmed" },
        { facilityId: "kitchen", status: "contradicted", note: "Indoor kitchen was locked." },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved to Yangiabad, then 6 km of rough forest track. High clearance helps." },
    { icon: "signal", label: "Connectivity", value: "No camp Wi-Fi. Patchy mobile signal, best on the ridge." },
    { icon: "wallet", label: "Extras", value: "Firewood 30,000 UZS; sleeping bag rental 60,000 UZS. Cash only." },
    { icon: "calendar", label: "Best season", value: "May–September. The camp closes under snow." },
  ],
  evidenceUpdatedAt: "2026-08-14",
  featured: false,
  accent: "pine",
};
