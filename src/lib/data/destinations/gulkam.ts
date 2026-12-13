import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/gulkam-hero.jpg",
  alt: "Water rushing through the narrow Gulkam canyon",
  credit: "German Stimban / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The lower Gulkam canyon.",
};

const narrow = {
  src: "/images/destinations/gulkam-narrow.jpg",
  alt: "A narrow rocky gorge on the Gulkam trail",
  credit: "German Stimban / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The canyon trail above the cabins.",
};

const spring = {
  src: "/images/destinations/gulkam-spring.jpg",
  alt: "A clear spring beneath a rock wall in the Gulkam canyon",
  credit: "Marat Nadjibaev / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The spring on the upper trail.",
};

const advertisedGlass = {
  src: "/images/stays/stay-glasshouse.jpg",
  alt: "Demo listing photo of a modern glass-walled house",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityRoom = {
  src: "/images/stays/reality-living-plain.jpg",
  alt: "Demo visitor photo of a simple cabin living room",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

export const gulkam: Destination = {
  id: "gulkam-canyon-cabins",
  name: "Gulkam Canyon Cabins",
  localName: "Gulkam",
  area: "Gulkam trailhead, above Chimgan",
  zone: "charvak-chimgan",
  coordinates: { lat: 41.5892, lng: 70.0441 },
  tagline: "A trailhead base for canyon mornings — with a cabin-photo caveat.",
  summary:
    "Two guest cabins and a row of tent platforms at the start of the Gulkam canyon trail. Firepit, showers, and trail access are all confirmed. The glass cabin in the lead photo belongs to the owners.",
  description: [
    "Gulkam Canyon Cabins is a small, seasonal base at the start of the Gulkam trail, about fifteen minutes above Chimgan village. There are two guest cabins, four raised tent platforms, a shared outdoor kitchen, and a firepit. The canyon walk begins at the gate.",
    "The owners live in a glass-fronted cabin on the ridge and use it in the listing's lead image. Guests stay in simpler timber cabins with shared bathrooms. The canyon itself is spectacular, and recent guests rate the trail access and firepit highly. This is a place for walkers, not for a design-hotel weekend.",
  ],
  heroImage: hero,
  gallery: [narrow, spring, advertisedGlass, realityRoom],
  tripTypes: ["camping", "mountain", "detox"],
  highlights: [
    {
      icon: "trail",
      title: "Gulkam trail at the gate",
      description:
        "A 7 km out-and-back canyon walk with two waterfall sections and a spring.",
    },
    {
      icon: "firepit",
      title: "Canyon firepit",
      description:
        "A stone firepit with log benches, lit most evenings in season.",
    },
    {
      icon: "tent",
      title: "Cabins and tent platforms",
      description:
        "Two timber cabins plus four raised platforms for tents.",
    },
  ],
  bestFor: "Hikers, small groups, and canyon photographers",
  bestSeason: "May–October. The canyon is icy and unsafe in winter.",
  driveTime: "1 hr 55 min from Tashkent",
  venue: {
    name: "Gulkam Canyon Cabins",
    type: "Trailhead cabin and camp",
    operator: "Gulkam Trail Hosts (demo)",
    description:
      "Two guest cabins and four tent platforms at the Gulkam trailhead, with a shared outdoor kitchen, hot showers, a firepit, and parking for six cars. The owners' glass cabin is private and not offered to guests.",
    priceFrom: 680_000,
    priceUnit: "night",
    checkIn: "14:00",
    checkOut: "11:00",
    contact: {
      phone: "+998 90 000 00 08",
      email: "hello@gulkamcabins.demo",
      telegram: "@gulkamcabins_demo",
      website: "https://example.com/gulkam-cabins",
    },
    policies: [
      "Shared bathrooms for cabin guests",
      "No open fires outside the firepit",
      "Trail guide available for 350,000 UZS",
      "The canyon is closed during heavy rain",
    ],
    claimsUpdatedAt: "2026-08-22",
    responseRate: 79,
  },
  facilities: [
    makeFacility(
      "trailAccess",
      "Direct access to the Gulkam trail",
      "confirmed",
      "2026-09-02",
      "The trail starts at the gate. The first waterfall is 2.5 km in; the upper spring is a further 1 km.",
      ["gulkam-e1"],
    ),
    makeFacility(
      "camping",
      "Tent platforms with canyon view",
      "confirmed",
      "2026-09-02",
      "Four raised platforms hold two-person tents. The ground is rocky, so platforms are better than free pitching.",
      ["gulkam-e2"],
    ),
    makeFacility(
      "firepit",
      "Shared firepit with wood",
      "confirmed",
      "2026-09-02",
      "The firepit is lit most evenings and firewood is included. There is a strict no-fire rule elsewhere.",
      ["gulkam-e3"],
    ),
    makeFacility(
      "wifi",
      "Wi-Fi at the cabins",
      "unknown",
      null,
      "Wi-Fi is mentioned in older guest notes but no recent visitor has confirmed it. Mobile signal disappears in the canyon.",
      [],
    ),
    makeFacility(
      "shower",
      "Hot showers",
      "confirmed",
      "2026-09-02",
      "Two gas showers with hot water and reasonable pressure. They are shared by cabins and campers.",
      ["gulkam-e4"],
    ),
    makeFacility(
      "parking",
      "Secure parking for six cars",
      "outdated",
      "2025-08-18",
      "Parking was confirmed in August 2025. In 2026 a group found space for only four cars, with others parking on the road.",
      ["gulkam-e5"],
    ),
    makeFacility(
      "pets",
      "Dogs welcome",
      "confirmed",
      "2026-09-02",
      "Two guests brought dogs. They were allowed in the cabins but not on the tent platforms.",
      ["gulkam-e6"],
    ),
    makeFacility(
      "kitchen",
      "Fully equipped shared kitchen",
      "contradicted",
      "2026-09-02",
      "The shared kitchen is a covered gas hob and a sink, not a full kitchen. There is no fridge for guest use.",
      ["gulkam-e7"],
    ),
    makeFacility(
      "accessible",
      "Step-free access to cabins",
      "unknown",
      null,
      "The site is on a slope with gravel paths. No recent guest has documented step-free access.",
      [],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "gulkam-e1",
      facilityId: "trailAccess",
      status: "confirmed",
      sourceKind: "inspection",
      sourceLabel: "Field note",
      sourceDetail: "Trail partner · demo inspection",
      date: "2026-09-02",
      note: "The Gulkam trail begins at the gate. The first 2.5 km are clear; the upper section has two steep scrambles and should not be attempted after rain.",
      photo: narrow,
    }),
    makeEvidence({
      id: "gulkam-e2",
      facilityId: "camping",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Iskander P. · group hike",
      date: "2026-09-02",
      note: "The timber platforms are level and have room for a two-person tent. Pegging is impossible in the rocky ground, so bring free-standing poles.",
    }),
    makeEvidence({
      id: "gulkam-e3",
      facilityId: "firepit",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor photo",
      sourceDetail: "Iskander P. · group hike",
      date: "2026-09-02",
      note: "The firepit was lit at dusk with wood included. Log benches seat about ten people.",
      photo: spring,
      confidence: "high",
    }),
    makeEvidence({
      id: "gulkam-e4",
      facilityId: "shower",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Iskander P. · group hike",
      date: "2026-09-02",
      note: "Two hot showers, shared with the campers. Clean and hot at 18:00, cold by 21:00.",
    }),
    makeEvidence({
      id: "gulkam-e5",
      facilityId: "parking",
      status: "outdated",
      sourceKind: "visitor",
      sourceLabel: "Older visitor report + recent note",
      sourceDetail: "Claim last confirmed August 2025",
      date: "2025-08-18",
      note: "Parking was secure in 2025. A 2026 group found space for only four cars and left two on the road. The hosts have not updated the capacity figure.",
      confidence: "low",
    }),
    makeEvidence({
      id: "gulkam-e6",
      facilityId: "pets",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Iskander P. · group hike",
      date: "2026-09-02",
      note: "Two dogs were welcome in the cabins, but not on the tent platforms or near the kitchen. No extra fee.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "gulkam-e7",
      facilityId: "kitchen",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Iskander P. · group hike",
      date: "2026-09-02",
      note: "The 'full kitchen' is a covered gas hob, a sink, and a few pots. There is no guest fridge; the hosts stored our milk in their own.",
      confidence: "high",
    }),
    makeEvidence({
      id: "gulkam-e8",
      facilityId: "trailAccess",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Iskander P. · group hike",
      date: "2026-09-02",
      note: "We walked to the first waterfall in about 90 minutes. The path is rocky and slippery near the water, but well worth it.",
      photo: hero,
      confidence: "high",
    }),
  ],
  comparisons: [
    {
      id: "gulkam-cabin-comparison",
      title: "The glass cabin belongs to the owners",
      summary:
        "The lead image shows a glass-fronted cabin on the ridge. The two guest cabins are simpler timber rooms with shared bathrooms. The owners confirm the glass cabin is private and not part of the rental.",
      advertised: {
        ...advertisedGlass,
        sourceLabel: "Venue listing (demo)",
        date: "2026-07-30",
      },
      reality: {
        ...realityRoom,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-09-02",
      },
      signals: [
        {
          id: "gulkam-signal-1",
          label: "Building type",
          observation:
            "The advertised building has a full glass facade; the recent guest photo shows a solid timber interior with small windows.",
          confidence: "medium",
          caveat:
            "The property has more than one building. The review is about whether the bookable unit is clearly identified.",
        },
        {
          id: "gulkam-signal-2",
          label: "Interior",
          observation:
            "The recent photo shows simple furniture and a shared kitchenette, while the listing implies a more finished cabin.",
          confidence: "low",
          caveat:
            "The owners' cabin may be shown for atmosphere rather than as a room category. That should be labelled as such.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "gulkam-report-1",
      destinationId: "gulkam-canyon-cabins",
      author: "Iskander P.",
      authorInitials: "IP",
      visitedAt: "2026-08-29",
      submittedAt: "2026-09-02",
      rating: 4,
      tripType: "camping",
      notes:
        "Fantastic trail access and a proper campfire. The guest cabin is much simpler than the glass house in the listing — the owners were clear that the glass cabin is their home. The kitchen has a hob but no fridge. Bring a cool bag and a headtorch.",
      photos: [hero, spring],
      facilityUpdates: [
        { facilityId: "trailAccess", status: "confirmed" },
        { facilityId: "kitchen", status: "contradicted", note: "No fridge, basic hob only." },
        { facilityId: "shower", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "gulkam-report-2",
      destinationId: "gulkam-canyon-cabins",
      author: "Zarina K.",
      authorInitials: "ZK",
      visitedAt: "2026-06-12",
      submittedAt: "2026-06-16",
      rating: 5,
      tripType: "mountain",
      notes:
        "The best hiking base we have found near Tashkent. The canyon is dramatic, the firepit is a great way to meet other guests, and the owners know the trail well. The cabin is basic but warm. Parking is tight on busy weekends.",
      photos: [narrow],
      facilityUpdates: [
        { facilityId: "camping", status: "confirmed" },
        { facilityId: "firepit", status: "confirmed" },
        { facilityId: "parking", status: "contradicted", note: "Only four spaces on a busy weekend." },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved to Chimgan, then a rough 4 km track. High clearance recommended." },
    { icon: "signal", label: "Connectivity", value: "No signal in the canyon. Weak signal at the cabins." },
    { icon: "wallet", label: "Extras", value: "Guide 350,000 UZS; firewood included. Cash only." },
    { icon: "calendar", label: "Best season", value: "May–October. Avoid the canyon after heavy rain." },
  ],
  evidenceUpdatedAt: "2026-09-02",
  featured: true,
  accent: "pine",
};
