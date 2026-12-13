import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/chimgan-hero.jpg",
  alt: "The Chimgan ridge above a blue reservoir",
  credit: "Dan Lundberg / CC BY-SA 2.0 via Wikimedia Commons",
  caption: "The Chimgan ridge from the reservoir road.",
};

const ridge = {
  src: "/images/destinations/chimgan-ridge.jpg",
  alt: "Green ridges and snow above Chimgan",
  credit: "Jabez / public domain via Wikimedia Commons",
  caption: "Upper Chimgan, where the cabins sit.",
};

const winter = {
  src: "/images/destinations/chimgan-winter.jpg",
  alt: "Snow-covered Chimgan peak in winter",
  credit: "Jabez / public domain via Wikimedia Commons",
  caption: "Chimgan in February.",
};

const night = {
  src: "/images/stays/mood-mountain-night.jpg",
  alt: "A starry mountain sky above a dark ridge",
  credit: "Unsplash / demo image",
  caption: "Demo night-sky image.",
};

const advertisedCabin = {
  src: "/images/stays/stay-timber-cabin.jpg",
  alt: "Demo listing photo of a timber cabin beside a snowy river",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityRoom = {
  src: "/images/stays/reality-apartment.jpg",
  alt: "Demo visitor photo of a simple apartment interior",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

const demoForest = {
  src: "/images/stays/mood-forest.jpg",
  alt: "A tall forest of cedar and spruce",
  credit: "Unsplash / demo image",
  caption: "Demo trail photo.",
};

export const chimgan: Destination = {
  id: "chimgan-ridge-retreat",
  name: "Chimgan Ridge Retreat",
  localName: "Chimgan",
  area: "Upper Chimgan road, Tashkent region",
  zone: "charvak-chimgan",
  coordinates: { lat: 41.5507, lng: 70.0212 },
  tagline: "Wood-fired warmth and big ridge air — with a Wi-Fi caveat.",
  summary:
    "Six timber cabins on the upper Chimgan road, ten minutes below the chairlift. Heating, fireplaces, and trail access are consistently confirmed. Wi-Fi and airport transfers are not.",
  description: [
    "Chimgan Ridge Retreat is a cluster of six cabins built from local pine, set back from the road in a stand of old cedars. Each cabin has a wood stove, a small kitchen, and a porch facing the ridge. The chairlift is a ten-minute walk uphill; the nearest shop is a fifteen-minute drive.",
    "This is a place for cool nights and early starts, not remote work. Guests agree that the cabins are warm, the kitchen has the basics, and the trail access is excellent. The Wi-Fi claim is contradicted by recent visitors, and the airport transfer service appears to have stopped. We keep those claims visible rather than quietly removing them.",
  ],
  heroImage: hero,
  gallery: [ridge, winter, night, demoForest],
  tripTypes: ["mountain", "ski", "family", "detox"],
  highlights: [
    {
      icon: "heating",
      title: "Warm when it matters",
      description:
        "Wood stoves and backup electric heaters keep cabins warm below −10°C.",
    },
    {
      icon: "trail",
      title: "Trailhead out back",
      description:
        "A marked path to the ridge begins behind cabin 4. Sturdy shoes are essential.",
    },
    {
      icon: "moon",
      title: "Dark-sky nights",
      description:
        "No streetlights, no light pollution, and a very good view of the Milky Way.",
    },
  ],
  bestFor: "Hikers, winter weekends, and families who unplug",
  bestSeason: "June–September for hiking; January–March for snow.",
  driveTime: "1 hr 45 min from Tashkent",
  venue: {
    name: "Chimgan Ridge Retreat",
    type: "Timber cabin retreat",
    operator: "Ridge & Cedar (demo)",
    description:
      "Six one- and two-bedroom timber cabins with wood stoves, small kitchens, and porches facing the Chimgan ridge. Trail access is direct. Wi-Fi is advertised but unreliable; there is no year-round transfer service.",
    priceFrom: 1_150_000,
    priceUnit: "night",
    checkIn: "15:00",
    checkOut: "11:00",
    contact: {
      phone: "+998 90 000 00 02",
      email: "hello@chimganridge.demo",
      telegram: "@chimganridge_demo",
      website: "https://example.com/chimgan-ridge",
    },
    policies: [
      "Two-night minimum on winter weekends",
      "Firewood is included; extra bundles are 40,000 UZS",
      "Quiet hours after 22:00",
      "Four-wheel drive advised after heavy snow",
    ],
    claimsUpdatedAt: "2026-10-19",
    responseRate: 72,
  },
  facilities: [
    makeFacility(
      "heating",
      "Wood stove and backup electric heating",
      "confirmed",
      "2026-11-05",
      "Cabins stayed warm at −8°C. One guest needed help lighting the stove and the caretaker came within 20 minutes.",
      ["chimgan-e1"],
    ),
    makeFacility(
      "fireplace",
      "Private fireplace in every cabin",
      "confirmed",
      "2026-11-05",
      "All six cabins have a wood stove in the main room. Firewood is included for the first night.",
      ["chimgan-e2"],
    ),
    makeFacility(
      "wifi",
      "High-speed Wi-Fi for remote work",
      "contradicted",
      "2026-11-05",
      "There is a weak shared connection in the main cabin. Video calls drop; downloads are slow.",
      ["chimgan-e3"],
    ),
    makeFacility(
      "skiStorage",
      "Heated ski and boot storage",
      "confirmed",
      "2026-02-18",
      "A heated room beside the caretaker's cabin holds skis and boots for all six units.",
      ["chimgan-e4"],
    ),
    makeFacility(
      "shuttle",
      "Airport transfer included",
      "outdated",
      "2025-01-14",
      "The last usable evidence is from January 2025. Guests now arrange their own transfer; the venue has not confirmed a replacement.",
      ["chimgan-e5"],
    ),
    makeFacility(
      "kitchen",
      "Fully equipped kitchen",
      "confirmed",
      "2026-10-12",
      "Two-burner stove, fridge, kettle, pots, and basic utensils. No oven in the one-bedroom cabins.",
      ["chimgan-e6"],
    ),
    makeFacility(
      "pets",
      "Pets welcome",
      "confirmed",
      "2026-10-12",
      "A guest stayed with a medium-sized dog for no extra charge. Pets should stay off the beds.",
      ["chimgan-e7"],
    ),
    makeFacility(
      "hotWater",
      "24-hour hot water",
      "unknown",
      null,
      "No recent guest has reported on hot water. The boiler setup is seasonal and worth confirming directly.",
      [],
    ),
    makeFacility(
      "trailAccess",
      "Marked trail from the property",
      "confirmed",
      "2026-10-12",
      "The ridge trail starts behind cabin 4. It takes about 2.5 hours to the first viewpoint.",
      ["chimgan-e8"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "chimgan-e1",
      facilityId: "heating",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Timur S. · winter stay",
      date: "2026-11-05",
      note: "The wood stove kept the cabin warm overnight. The caretaker brought extra wood and showed us how to damp the stove.",
    }),
    makeEvidence({
      id: "chimgan-e2",
      facilityId: "fireplace",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Timur S. · cabin 2",
      date: "2026-11-05",
      note: "A cast-iron wood stove sits in the main room. Firewood for the first evening was stacked on the porch.",
      photo: night,
      confidence: "medium",
    }),
    makeEvidence({
      id: "chimgan-e3",
      facilityId: "wifi",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Two visitor reports",
      sourceDetail: "Remote-work attempt · October 2026",
      date: "2026-10-12",
      note: "Two guests measured 1–2 Mbps in the cabins and a weak signal in the main cabin. Video calls were not reliable.",
      confidence: "high",
    }),
    makeEvidence({
      id: "chimgan-e4",
      facilityId: "skiStorage",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nodira A. · ski weekend",
      date: "2026-02-18",
      note: "The heated storage room was dry and had racks for eight pairs of skis. Boots were warm the next morning.",
    }),
    makeEvidence({
      id: "chimgan-e5",
      facilityId: "shuttle",
      status: "outdated",
      sourceKind: "venue",
      sourceLabel: "Archived listing",
      sourceDetail: "Listing snapshot · 23 months old",
      date: "2025-01-14",
      note: "An older listing promised a free airport transfer. The current confirmation email does not mention it. Confirm before relying on it.",
      confidence: "low",
    }),
    makeEvidence({
      id: "chimgan-e6",
      facilityId: "kitchen",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nodira A. · ski weekend",
      date: "2026-10-12",
      note: "The kitchen had a two-burner stove, a small fridge, and enough pots for four people. No oven in our cabin.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "chimgan-e7",
      facilityId: "pets",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Timur S. · winter stay",
      date: "2026-10-12",
      note: "The venue welcomed a medium dog without an extra fee. The cabin has no fenced yard.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "chimgan-e8",
      facilityId: "trailAccess",
      status: "confirmed",
      sourceKind: "inspection",
      sourceLabel: "Field note",
      sourceDetail: "Local trail partner · demo inspection",
      date: "2026-10-12",
      note: "The trail begins behind cabin 4 and is marked with red paint. The first 40 minutes are steep and exposed.",
      photo: demoForest,
      confidence: "high",
    }),
  ],
  comparisons: [
    {
      id: "chimgan-cabin-comparison",
      title: "Same retreat, different room category",
      summary:
        "The listing features a double-height cabin with timber walls. A recent guest photo shows a low-ceilinged room with laminate floors and simpler furniture. The venue offers both categories but did not make the difference clear at booking.",
      advertised: {
        ...advertisedCabin,
        sourceLabel: "Venue listing (demo)",
        date: "2026-07-02",
      },
      reality: {
        ...realityRoom,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-10-12",
      },
      signals: [
        {
          id: "chimgan-signal-1",
          label: "Interior finish",
          observation:
            "The advertised room shows exposed timber walls and a double-height ceiling. The recent photo shows painted walls and a standard ceiling.",
          confidence: "medium",
          caveat:
            "The retreat has more than one cabin category; this may be a lower-tier room rather than a change to the pictured one.",
        },
        {
          id: "chimgan-signal-2",
          label: "Furniture",
          observation:
            "The sofa, rug, and bedside furniture differ from the listing image.",
          confidence: "low",
          caveat:
            "Furniture is sometimes replaced between seasons and photos can be several years old.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "chimgan-report-1",
      destinationId: "chimgan-ridge-retreat",
      author: "Timur S.",
      authorInitials: "TS",
      visitedAt: "2026-11-01",
      submittedAt: "2026-11-05",
      rating: 4,
      tripType: "mountain",
      notes:
        "Warm cabin, huge sky, and a proper wood stove. Do not plan to work from here: the Wi-Fi barely loads a map. The trail behind the cabins is steep but well marked. Bring cash for extra firewood.",
      photos: [ridge, night],
      facilityUpdates: [
        { facilityId: "heating", status: "confirmed" },
        { facilityId: "wifi", status: "contradicted", note: "1–2 Mbps in the cabin." },
        { facilityId: "trailAccess", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "chimgan-report-2",
      destinationId: "chimgan-ridge-retreat",
      author: "Nodira A.",
      authorInitials: "NA",
      visitedAt: "2026-02-14",
      submittedAt: "2026-02-18",
      rating: 5,
      tripType: "ski",
      notes:
        "Perfect for a ski weekend. The heated gear room made a real difference and the kitchen had everything we needed. We drove ourselves because the transfer never replied. Ask for cabin 2 if you want the best ridge view.",
      photos: [winter],
      facilityUpdates: [
        { facilityId: "skiStorage", status: "confirmed" },
        { facilityId: "kitchen", status: "confirmed" },
        { facilityId: "shuttle", status: "contradicted" },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved to the village, then 3 km of maintained dirt road. Snow chains in winter." },
    { icon: "signal", label: "Connectivity", value: "Patchy mobile signal. Treat the retreat as offline." },
    { icon: "wallet", label: "Extras", value: "Extra firewood and late checkout are cash-only." },
    { icon: "calendar", label: "Best season", value: "June–September for hiking; January–March for snow." },
  ],
  evidenceUpdatedAt: "2026-11-05",
  featured: true,
  accent: "pine",
};
