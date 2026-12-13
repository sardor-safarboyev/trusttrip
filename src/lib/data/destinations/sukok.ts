import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/ugam-waterfall.jpg",
  alt: "A green canyon with a rushing stream in the Ugam mountains",
  credit: "Panpanchik / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The Ugam-Chotqol foothills near Sukok.",
};

const winter = {
  src: "/images/destinations/sukok-hero.jpg",
  alt: "A quiet snow-covered hillside near Sukok",
  credit: "Marat Nadjibaev / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "Winter above Sukok village.",
};

const valley = {
  src: "/images/destinations/sukok-valley.jpg",
  alt: "Snowy orchards and hills in the Sukok valley",
  credit: "Marat Nadjibaev / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The upper Sukok valley in winter.",
};

const advertisedSpa = {
  src: "/images/stays/stay-spa.jpg",
  alt: "Demo listing photo of a spa treatment room",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityPool = {
  src: "/images/stays/reality-pool-terrace.jpg",
  alt: "Demo visitor photo of a small outdoor pool terrace",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

const demoBreakfast = {
  src: "/images/stays/mood-dining.jpg",
  alt: "A simple breakfast spread at a guesthouse",
  credit: "Unsplash / demo image",
  caption: "Demo breakfast image.",
};

export const sukok: Destination = {
  id: "sukok-springs-guesthouse",
  name: "Sukok Springs Guesthouse",
  localName: "Sukok",
  area: "Sukok village, Chimgan foothills",
  zone: "ugam-sukok",
  coordinates: { lat: 41.3157, lng: 69.8912 },
  tagline: "Spring water, orchard mornings, and a much smaller spa than advertised.",
  summary:
    "A five-room guesthouse in Sukok village, known for its spring, orchard, and home-cooked breakfast. The welcome is warm and the trail access is excellent. The 'spa' is a small sauna and plunge pool, not a treatment centre.",
  description: [
    "Sukok Springs Guesthouse is a family-run property at the edge of Sukok village. There are five rooms around a small orchard, a communal table where breakfast is served, and a covered terrace looking toward the Chimgan ridge. A spring-fed water tap sits at the gate.",
    "The listing describes a 'mountain spa'. In practice, there is a wood-fired sauna and a cold plunge pool, both small and shared. There is no treatment menu and no masseuse on site. Guests who expected a hotel spa were disappointed; guests who wanted a quiet orchard and a hot sauna loved it.",
  ],
  heroImage: hero,
  gallery: [valley, winter, demoBreakfast, realityPool],
  tripTypes: ["wellness", "family", "mountain", "detox"],
  highlights: [
    {
      icon: "springWater",
      title: "Spring water at the gate",
      description:
        "Villagers fill bottles at the spring. Guests can refill for free.",
    },
    {
      icon: "breakfast",
      title: "Breakfast at the family table",
      description:
        "Fresh bread, eggs, jam, and tea served with the other guests at 08:30.",
    },
    {
      icon: "trail",
      title: "Quiet village trails",
      description:
        "A 3 km orchard loop and a steeper path to the ridge, both from the gate.",
    },
  ],
  bestFor: "Slow weekends, small families, and spring-water walks",
  bestSeason: "April–June and September–October for mild walking weather.",
  driveTime: "1 hr 40 min from Tashkent",
  venue: {
    name: "Sukok Springs Guesthouse",
    type: "Family-run guesthouse",
    operator: "Sukok Family Hospitality (demo)",
    description:
      "Five rooms around an orchard, with a communal breakfast table, a small wood-fired sauna, a cold plunge pool, and direct access to village trails. The spring at the gate is free for guests and villagers.",
    priceFrom: 450_000,
    priceUnit: "night",
    checkIn: "14:00",
    checkOut: "11:00",
    contact: {
      phone: "+998 90 000 00 06",
      email: "stay@sukoksprings.demo",
      telegram: "@sukoksprings_demo",
      website: "https://example.com/sukok-springs",
    },
    policies: [
      "Breakfast included in all rooms",
      "Sauna is shared and booked in 90-minute slots",
      "Children under 5 stay free",
      "No smoking indoors or in the orchard",
    ],
    claimsUpdatedAt: "2026-06-18",
    responseRate: 100,
  },
  facilities: [
    makeFacility(
      "springWater",
      "Natural spring at the property",
      "confirmed",
      "2026-10-05",
      "The spring tap is at the gate and is used by villagers. It runs year-round and the water is cold and clear.",
      ["sukok-e1"],
    ),
    makeFacility(
      "breakfast",
      "Home-cooked breakfast included",
      "confirmed",
      "2026-10-05",
      "Breakfast is served at 08:30 at the family table. Fresh bread, eggs, jam, and tea; no menu choice.",
      ["sukok-e2"],
    ),
    makeFacility(
      "wifi",
      "Wi-Fi in all rooms",
      "unknown",
      null,
      "The guesthouse advertises Wi-Fi but no recent guest has confirmed it. Mobile signal is weak in the village.",
      [],
    ),
    makeFacility(
      "parking",
      "Free parking on site",
      "confirmed",
      "2026-10-05",
      "Two cars fit inside the gate and four more on the lane. The lane is narrow but paved.",
      ["sukok-e3"],
    ),
    makeFacility(
      "familyRooms",
      "Family room for four",
      "outdated",
      "2025-04-09",
      "The family room was confirmed in April 2025. The guesthouse now lists only doubles and a triple, and no recent guest has reported a four-person room.",
      ["sukok-e4"],
    ),
    makeFacility(
      "pets",
      "Small pets welcome",
      "confirmed",
      "2026-10-05",
      "A guest brought a small dog and was asked to keep it out of the breakfast room. No extra fee.",
      ["sukok-e5"],
    ),
    makeFacility(
      "trailAccess",
      "Village trail access",
      "confirmed",
      "2026-10-05",
      "The orchard loop starts at the gate. The ridge path is steeper and loses markers near the top.",
      ["sukok-e6"],
    ),
    makeFacility(
      "hotWater",
      "Hot water all day",
      "conflicted",
      "2026-10-05",
      "One guest had hot water throughout the stay; another had cold showers for two mornings. It appears to depend on the solar tank and weather.",
      ["sukok-e7", "sukok-e8"],
    ),
    makeFacility(
      "garden",
      "Orchard and garden",
      "confirmed",
      "2026-10-05",
      "The orchard has apricot and apple trees, a few benches, and a covered terrace. It is shared by all guests.",
      ["sukok-e9"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "sukok-e1",
      facilityId: "springWater",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nilufar A. · autumn stay",
      date: "2026-10-05",
      note: "The spring is at the gate and clearly signed. Villagers fill containers there in the morning. The water is very cold and drinkable.",
    }),
    makeEvidence({
      id: "sukok-e2",
      facilityId: "breakfast",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Nilufar A. · autumn stay",
      date: "2026-10-05",
      note: "Breakfast was at 08:30 with the family and other guests. Simple, fresh, and included in the room price.",
      photo: demoBreakfast,
      confidence: "high",
    }),
    makeEvidence({
      id: "sukok-e3",
      facilityId: "parking",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nilufar A. · autumn stay",
      date: "2026-10-05",
      note: "Two cars fit inside the gate. The lane is narrow, but a standard car had no trouble.",
    }),
    makeEvidence({
      id: "sukok-e4",
      facilityId: "familyRooms",
      status: "outdated",
      sourceKind: "venue",
      sourceLabel: "Archived listing",
      sourceDetail: "Listing snapshot · 20 months old",
      date: "2025-04-09",
      note: "An older listing promised a family room for four. The current booking page lists doubles and a triple only.",
      confidence: "low",
    }),
    makeEvidence({
      id: "sukok-e5",
      facilityId: "pets",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nilufar A. · autumn stay",
      date: "2026-10-05",
      note: "The family accepted a small dog with no fee, but asked that it stay out of the breakfast room.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "sukok-e6",
      facilityId: "trailAccess",
      status: "confirmed",
      sourceKind: "inspection",
      sourceLabel: "Field note",
      sourceDetail: "Trail partner · demo inspection",
      date: "2026-10-05",
      note: "The orchard loop is easy and marked. The upper ridge path is steep, with two confusing junctions and no recent trail maintenance.",
      photo: valley,
    }),
    makeEvidence({
      id: "sukok-e7",
      facilityId: "hotWater",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nilufar A. · autumn stay",
      date: "2026-10-05",
      note: "Hot water was available every morning and evening. The solar tank was full during our stay.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "sukok-e8",
      facilityId: "hotWater",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Ravshan D. · same week",
      date: "2026-10-07",
      note: "We had cold showers on two mornings. The family said the solar heater needed a sunny day to recover.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "sukok-e9",
      facilityId: "garden",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Ravshan D. · family stay",
      date: "2026-10-07",
      note: "The orchard is lovely and shared by all guests. There are four benches and a covered terrace for rainy days.",
      confidence: "medium",
    }),
  ],
  comparisons: [
    {
      id: "sukok-spa-comparison",
      title: "The 'spa' is a sauna and a plunge pool",
      summary:
        "The listing uses a spa treatment photo and the phrase 'mountain spa'. At the guesthouse, guests found a small shared sauna, a cold plunge pool, and no treatment service.",
      advertised: {
        ...advertisedSpa,
        sourceLabel: "Venue listing (demo)",
        date: "2026-06-01",
      },
      reality: {
        ...realityPool,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-10-05",
      },
      signals: [
        {
          id: "sukok-signal-1",
          label: "Service type",
          observation:
            "The advertised image shows a treatment room with a massage table. The recent guest photo shows a small pool terrace with no treatment facilities.",
          confidence: "medium",
          caveat:
            "The guesthouse may offer treatments seasonally or by arrangement. The listing should say so if that is the case.",
        },
        {
          id: "sukok-signal-2",
          label: "Scale",
          observation:
            "The pool and terrace in the recent photo are much smaller than the spa setting implied by the listing.",
          confidence: "low",
          caveat:
            "A single photo cannot show the full property. The sauna and plunge pool may still be enjoyable at this price point.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "sukok-report-1",
      destinationId: "sukok-springs-guesthouse",
      author: "Nilufar A.",
      authorInitials: "NA",
      visitedAt: "2026-10-01",
      submittedAt: "2026-10-05",
      rating: 5,
      tripType: "wellness",
      notes:
        "A lovely, honest family stay. The spring, orchard, and breakfast were the highlights. The 'spa' is really a small sauna and cold plunge pool, not a treatment spa — go for the quiet, not for a massage. Hot water was fine during our stay.",
      photos: [demoBreakfast, valley],
      facilityUpdates: [
        { facilityId: "springWater", status: "confirmed" },
        { facilityId: "breakfast", status: "confirmed" },
        { facilityId: "hotWater", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "sukok-report-2",
      destinationId: "sukok-springs-guesthouse",
      author: "Ravshan D.",
      authorInitials: "RD",
      visitedAt: "2026-10-03",
      submittedAt: "2026-10-07",
      rating: 4,
      tripType: "family",
      notes:
        "The orchard is beautiful and the family is kind. We had cold showers on two mornings, which was a minor annoyance. The dog was welcome. The ridge trail is steeper than it looks — take a local guide.",
      photos: [realityPool],
      facilityUpdates: [
        { facilityId: "hotWater", status: "contradicted", note: "Solar tank ran out." },
        { facilityId: "garden", status: "confirmed" },
        { facilityId: "pets", status: "confirmed" },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved all the way to the village; the last lane is narrow." },
    { icon: "signal", label: "Connectivity", value: "Weak mobile signal. Wi-Fi is advertised but unconfirmed." },
    { icon: "wallet", label: "Extras", value: "Sauna 80,000 UZS per 90-minute slot; cash preferred." },
    { icon: "calendar", label: "Best season", value: "April–June and September–October for walking." },
  ],
  evidenceUpdatedAt: "2026-10-07",
  featured: false,
  accent: "lake",
};
