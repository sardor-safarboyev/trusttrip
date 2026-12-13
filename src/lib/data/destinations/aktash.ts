import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/aktash-hero.jpg",
  alt: "The Aktash peak rising above a dry mountain foreground",
  credit: "26D / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "Aktash peak in late February.",
};

const lake = {
  src: "/images/stays/mood-lake-turquoise.jpg",
  alt: "A turquoise mountain lake with a small boat",
  credit: "Unsplash / demo image",
  caption: "Demo lake image.",
};

const boat = {
  src: "/images/stays/mood-lake-boat.jpg",
  alt: "A wooden boat on a clear alpine lake",
  credit: "Unsplash / demo image",
  caption: "Demo boat image.",
};

const advertisedDeck = {
  src: "/images/stays/stay-lake-deck.jpg",
  alt: "Demo listing photo of a resort deck beside the water",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityCottage = {
  src: "/images/stays/reality-living-bright.jpg",
  alt: "Demo visitor photo of a simple cottage living area",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

export const aktash: Destination = {
  id: "aktash-riverside-cottages",
  name: "Aktash Riverside Cottages",
  localName: "Aktash",
  area: "Aktash river valley, Charvak road",
  zone: "yangiabad-aktash",
  coordinates: { lat: 41.4213, lng: 69.8427 },
  tagline: "River access and kayaks without the resort gloss.",
  summary:
    "Four simple cottages by the Aktash river, with kayaks, a BBQ shelter, and easy water access. The welcome is genuine and the setting is lovely. The 'private deck' in the listing is shared, and the Wi-Fi is long gone.",
  description: [
    "Aktash Riverside Cottages is a small family-run property on the road to Charvak, set back from the river behind a line of poplars. Four cottages share a lawn, a BBQ shelter, and a wooden deck over the water. Kayaks are included for guests in summer.",
    "This is a good base for a relaxed family weekend, not a polished resort. The river access is real and the kayaks are in decent condition. The listing's 'private deck' is actually shared between the cottages, and the Wi-Fi has not worked since 2024. The current hosts are upfront about both when asked.",
  ],
  heroImage: hero,
  gallery: [lake, boat, advertisedDeck, realityCottage],
  tripTypes: ["lake", "family", "camping", "detox"],
  highlights: [
    {
      icon: "kayak",
      title: "Kayaks included",
      description:
        "Four sit-on-top kayaks and life jackets for guests, first come, first served.",
    },
    {
      icon: "bbq",
      title: "Riverside BBQ shelter",
      description:
        "A covered grill and picnic tables, with firewood available from the hosts.",
    },
    {
      icon: "family",
      title: "Shallow river edge",
      description:
        "A gentle entry on the cottage side; the main channel is faster after rain.",
    },
  ],
  bestFor: "Families, kayakers, and low-key weekend groups",
  bestSeason: "May–September for kayaking; October for quiet river walks.",
  driveTime: "1 hr 15 min from Tashkent",
  venue: {
    name: "Aktash Riverside Cottages",
    type: "Riverside cottages",
    operator: "Aktash River Hosts (demo)",
    description:
      "Four two-bedroom cottages with a shared lawn, BBQ shelter, riverside deck, and four kayaks. Wi-Fi is no longer offered. The deck is shared by all cottages.",
    priceFrom: 620_000,
    priceUnit: "night",
    checkIn: "13:00",
    checkOut: "11:00",
    contact: {
      phone: "+998 90 000 00 07",
      email: "hello@aktashriver.demo",
      telegram: "@aktashriver_demo",
      website: "https://example.com/aktash-riverside",
    },
    policies: [
      "Kayaks included for guests; life jackets required",
      "No lifeguard on the river",
      "BBQ cleaning fee 50,000 UZS if left dirty",
      "Quiet after 22:00",
    ],
    claimsUpdatedAt: "2026-09-12",
    responseRate: 88,
  },
  facilities: [
    makeFacility(
      "lakeAccess",
      "Direct river and lake access",
      "confirmed",
      "2026-09-18",
      "The river is at the end of the lawn. The wider Charvak shoreline is a five-minute drive, not walking distance.",
      ["aktash-e1"],
    ),
    makeFacility(
      "kayaks",
      "Kayaks and life jackets included",
      "confirmed",
      "2026-09-18",
      "Four sit-on-top kayaks and eight life jackets were available. Two paddles had minor wear but worked.",
      ["aktash-e2"],
    ),
    makeFacility(
      "bbq",
      "Covered BBQ shelter",
      "confirmed",
      "2026-09-18",
      "The BBQ shelter has a grill, two picnic tables, and a sink. Guests share it.",
      ["aktash-e3"],
    ),
    makeFacility(
      "wifi",
      "Wi-Fi in the cottages",
      "outdated",
      "2024-08-11",
      "The last usable evidence is from 2024. The hosts now say there is no Wi-Fi and recommend a local SIM.",
      ["aktash-e4"],
    ),
    makeFacility(
      "kitchen",
      "Full kitchen in each cottage",
      "confirmed",
      "2026-09-18",
      "Each cottage has a stove, fridge, sink, and basic utensils. There is no oven.",
      ["aktash-e5"],
    ),
    makeFacility(
      "pets",
      "Pets welcome",
      "contradicted",
      "2026-09-18",
      "The listing says pets are welcome, but the hosts refused a guest's dog in August because other guests had allergies.",
      ["aktash-e6"],
    ),
    makeFacility(
      "familyRooms",
      "Two-bedroom family cottages",
      "confirmed",
      "2026-09-18",
      "The cottages have two small bedrooms and a sofa bed in the living area. Four people fit comfortably; six is tight.",
      ["aktash-e7"],
    ),
    makeFacility(
      "parking",
      "Private parking",
      "unknown",
      null,
      "No recent guest has documented parking. There is a gravel area beside the cottages, but its availability is unclear.",
      [],
    ),
    makeFacility(
      "garden",
      "Shared riverside lawn",
      "confirmed",
      "2026-09-18",
      "The lawn is shared by all four cottages and has shade in the afternoon. It is the main social space.",
      ["aktash-e8"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "aktash-e1",
      facilityId: "lakeAccess",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "The river is right at the lawn. Charvak lake is a five-minute drive, not a walk. The current made swimming with children tricky after rain.",
    }),
    makeEvidence({
      id: "aktash-e2",
      facilityId: "kayaks",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "Four kayaks and enough life jackets for our group. One paddle was taped, but all the boats stayed afloat.",
      photo: boat,
      confidence: "high",
    }),
    makeEvidence({
      id: "aktash-e3",
      facilityId: "bbq",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "The BBQ shelter is shared but well equipped. We cleaned it after use as requested.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "aktash-e4",
      facilityId: "wifi",
      status: "outdated",
      sourceKind: "venue",
      sourceLabel: "Host statement + archived listing",
      sourceDetail: "Last useful evidence August 2024",
      date: "2024-08-11",
      note: "Wi-Fi was listed in 2024. The hosts now say it was disconnected and recommend a local SIM; no recent guest has used it.",
      confidence: "low",
    }),
    makeEvidence({
      id: "aktash-e5",
      facilityId: "kitchen",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "The kitchen had a stove, fridge, and enough utensils for six. No oven, so plan simple meals.",
    }),
    makeEvidence({
      id: "aktash-e6",
      facilityId: "pets",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "The hosts refused our dog because another guest had allergies. The listing still says pets are welcome.",
      confidence: "high",
    }),
    makeEvidence({
      id: "aktash-e7",
      facilityId: "familyRooms",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "Two small bedrooms plus a sofa bed worked for four. Six would be crowded.",
    }),
    makeEvidence({
      id: "aktash-e8",
      facilityId: "garden",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Otabek R. · family stay",
      date: "2026-09-18",
      note: "The shared lawn has good afternoon shade and enough space for two families without feeling crowded.",
      confidence: "medium",
    }),
  ],
  comparisons: [
    {
      id: "aktash-deck-comparison",
      title: "The 'private deck' is shared",
      summary:
        "The listing's first photo shows a wide lakeside deck with loungers. The deck at the cottages is smaller, shared between four units, and sits over the river rather than the lake.",
      advertised: {
        ...advertisedDeck,
        sourceLabel: "Venue listing (demo)",
        date: "2026-07-19",
      },
      reality: {
        ...realityCottage,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-09-18",
      },
      signals: [
        {
          id: "aktash-signal-1",
          label: "Setting",
          observation:
            "The advertised deck appears to be on a lake; the recent cottage photo suggests a simpler riverside property.",
          confidence: "medium",
          caveat:
            "The lake is a short drive away, and the host may use a nearby lake image in marketing. That should be labelled clearly.",
        },
        {
          id: "aktash-signal-2",
          label: "Privacy",
          observation:
            "The listing implies a private deck; guests describe a shared deck used by all four cottages.",
          confidence: "medium",
          caveat:
            "The recent photo does not show the deck itself. This difference is supported mainly by the visitor's written report, not the image.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "aktash-report-1",
      destinationId: "aktash-riverside-cottages",
      author: "Otabek R.",
      authorInitials: "OR",
      visitedAt: "2026-09-14",
      submittedAt: "2026-09-18",
      rating: 4,
      tripType: "family",
      notes:
        "A lovely low-key weekend. The kayaks were a hit and the BBQ shelter made dinners easy. The deck is shared by all four cottages, not private. No Wi-Fi — download what you need before arriving. The river was fast after rain.",
      photos: [boat, lake],
      facilityUpdates: [
        { facilityId: "kayaks", status: "confirmed" },
        { facilityId: "pets", status: "contradicted", note: "Dog refused at check-in." },
        { facilityId: "wifi", status: "contradicted", note: "No Wi-Fi." },
      ],
    }),
    makeReport({
      id: "aktash-report-2",
      destinationId: "aktash-riverside-cottages",
      author: "Madina Y.",
      authorInitials: "MY",
      visitedAt: "2026-06-21",
      submittedAt: "2026-06-25",
      rating: 5,
      tripType: "camping",
      notes:
        "We had a great time with two families. The kitchen is basic but workable, and the hosts brought extra chairs when we asked. The lawn is shared, so expect to meet your neighbours. We would come back for the kayaks.",
      photos: [hero],
      facilityUpdates: [
        { facilityId: "familyRooms", status: "confirmed" },
        { facilityId: "kitchen", status: "confirmed" },
        { facilityId: "garden", status: "confirmed" },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved to the gate. The final lane is narrow but passable for a standard car." },
    { icon: "signal", label: "Connectivity", value: "Weak mobile signal. No Wi-Fi; download maps and entertainment in advance." },
    { icon: "wallet", label: "Extras", value: "BBQ cleaning fee 50,000 UZS if left dirty; kayaks included." },
    { icon: "calendar", label: "Best season", value: "May–September for river swimming and kayaking." },
  ],
  evidenceUpdatedAt: "2026-09-18",
  featured: false,
  accent: "clay",
};
