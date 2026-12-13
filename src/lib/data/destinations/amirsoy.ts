import type { Destination } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { makeEvidence, makeFacility, makeReport } from "@/lib/data/shared";

const hero = {
  src: "/images/destinations/amirsoy-hero.jpg",
  alt: "Snow-covered peaks above the Amirsoy ski area",
  credit: "Iplossusvulpes19 / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "The view from the Amirsoy slopes.",
};

const chalets = {
  src: "/images/destinations/amirsoy-chalets.jpg",
  alt: "Snow-covered chalets at the Amirsoy resort",
  credit: "Stephanieadams99 / CC BY-SA 4.0 via Wikimedia Commons",
  caption: "Chalets below the main lodge.",
};

const winter = {
  src: "/images/destinations/chimgan-winter.jpg",
  alt: "A snow-covered ridge in winter sunlight",
  credit: "Jabez / public domain via Wikimedia Commons",
  caption: "Winter conditions in the Chimgan-Amirsoy area.",
};

const advertisedSuite = {
  src: "/images/stays/stay-suite.jpg",
  alt: "Demo listing photo of a plush hotel suite",
  credit: "Unsplash / demo image",
  caption: "Illustrative listing image — not the actual property.",
};

const realityRoom = {
  src: "/images/stays/reality-room-plain.jpg",
  alt: "Demo visitor photo of a standard hotel room",
  credit: "Unsplash / demo image",
  caption: "Illustrative visitor image — sample evidence only.",
};

const demoResort = {
  src: "/images/stays/mood-resort.jpg",
  alt: "A resort pool and lounge at dusk",
  credit: "Unsplash / demo image",
  caption: "Demo resort image.",
};

export const amirsoy: Destination = {
  id: "amirsoy-summit-hotel",
  name: "Amirsoy Summit Hotel",
  localName: "Amirsoy",
  area: "Amirsoy resort, Tashkent region",
  zone: "beldersay-amirsoy",
  coordinates: { lat: 41.4736, lng: 69.9524 },
  tagline: "The most polished stay on the ridge — with a room-category catch.",
  summary:
    "A full-service hotel at the Amirsoy resort, with a pool, sauna, restaurant, and ski storage. Most promised facilities are confirmed. The lead room photo may not match the entry-level category.",
  description: [
    "Amirsoy Summit Hotel is the most conventional luxury option in the Tashkent region: a 48-room hotel at the base of the Amirsoy ski area, with a heated indoor pool, a small spa, a restaurant, and ski storage. It is a fifteen-minute drive from Beldersay and a short walk from the main lift.",
    "This is the safest choice for travellers who want reliable facilities rather than a cabin adventure. Recent guests confirm the pool, sauna, restaurant, and Wi-Fi. The caveat is the room: the listing leads with a large suite, while the entry-level category is smaller and plainer. The hotel says both categories are bookable; the photography does not make the difference obvious.",
  ],
  heroImage: hero,
  gallery: [chalets, winter, demoResort, realityRoom],
  tripTypes: ["ski", "mountain", "wellness", "family"],
  highlights: [
    {
      icon: "snow",
      title: "Ski-in, ski-out convenience",
      description:
        "Heated storage and a shuttle to the main lift every 20 minutes in season.",
    },
    {
      icon: "pool",
      title: "Warm indoor pool",
      description:
        "A 15-metre heated pool with a view of the slopes; towels provided.",
    },
    {
      icon: "restaurant",
      title: "Dinner without driving",
      description:
        "A reliable restaurant with Uzbek and European menus, open until 22:00.",
    },
  ],
  bestFor: "Ski weekends and travellers who want full-service comfort",
  bestSeason: "December–March for skiing; June–September for ridge walks.",
  driveTime: "1 hr 50 min from Tashkent",
  venue: {
    name: "Amirsoy Summit Hotel",
    type: "Mountain resort hotel",
    operator: "Summit Ridge Hospitality (demo)",
    description:
      "A 48-room hotel at the Amirsoy resort with a heated indoor pool, spa, restaurant, ski storage, and a seasonal lift shuttle. Entry-level rooms are compact; suites are significantly larger.",
    priceFrom: 1_900_000,
    priceUnit: "night",
    checkIn: "15:00",
    checkOut: "12:00",
    contact: {
      phone: "+998 90 000 00 04",
      email: "reservations@amirsoysummit.demo",
      telegram: "@amirsoysummit_demo",
      website: "https://example.com/amirsoy-summit",
    },
    policies: [
      "Breakfast is not included in entry-level rooms",
      "Spa access is included; treatments cost extra",
      "Ski storage is free for guests",
      "Cancellation is free up to 7 days before arrival",
    ],
    claimsUpdatedAt: "2026-11-18",
    responseRate: 96,
  },
  facilities: [
    makeFacility(
      "pool",
      "Heated indoor pool",
      "confirmed",
      "2026-11-20",
      "The pool is heated to 29°C, 15 metres long, and open from 07:00 to 22:00. Towels are provided.",
      ["amirsoy-e1"],
    ),
    makeFacility(
      "sauna",
      "Finnish sauna and hammam",
      "confirmed",
      "2026-11-20",
      "Both the sauna and hammam were working and clean. Spa access is included for guests.",
      ["amirsoy-e2"],
    ),
    makeFacility(
      "restaurant",
      "On-site restaurant",
      "confirmed",
      "2026-11-20",
      "The restaurant was open for dinner until 22:00. Vegetarian options are limited but available.",
      ["amirsoy-e3"],
    ),
    makeFacility(
      "wifi",
      "Wi-Fi in all rooms and public areas",
      "confirmed",
      "2026-11-20",
      "Wi-Fi was stable in the room and lobby. The pool area has a weaker signal.",
      ["amirsoy-e4"],
    ),
    makeFacility(
      "skiStorage",
      "Heated ski storage",
      "confirmed",
      "2026-02-10",
      "A heated storage room with racks and boot dryers is included for guests.",
      ["amirsoy-e5"],
    ),
    makeFacility(
      "parking",
      "Free on-site parking",
      "confirmed",
      "2026-11-20",
      "The underground car park was free for guests and had spaces even on a busy weekend.",
      ["amirsoy-e6"],
    ),
    makeFacility(
      "accessible",
      "Step-free rooms and facilities",
      "unknown",
      null,
      "The hotel says it has step-free access, but no recent guest has documented which rooms or facilities are accessible.",
      [],
    ),
    makeFacility(
      "shuttle",
      "Complimentary airport transfer",
      "contradicted",
      "2026-11-20",
      "There is no airport transfer. The hotel runs a ski-lift shuttle only, and staff said airport pickups are arranged by taxi.",
      ["amirsoy-e7"],
    ),
    makeFacility(
      "breakfast",
      "Breakfast included in all rooms",
      "outdated",
      "2025-03-08",
      "The last confirmation is from March 2025. The current rate sheet says breakfast is included only in suite categories.",
      ["amirsoy-e8"],
    ),
  ],
  evidence: [
    makeEvidence({
      id: "amirsoy-e1",
      facilityId: "pool",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Jasur M. · ski weekend",
      date: "2026-11-20",
      note: "The pool was warm, clean, and never crowded before 10:00. It is indoors with windows facing the slope.",
      photo: demoResort,
      confidence: "high",
    }),
    makeEvidence({
      id: "amirsoy-e2",
      facilityId: "sauna",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Jasur M. · ski weekend",
      date: "2026-11-20",
      note: "Sauna and hammam were both open. Guests can use them without a treatment booking.",
    }),
    makeEvidence({
      id: "amirsoy-e3",
      facilityId: "restaurant",
      status: "confirmed",
      sourceKind: "inspection",
      sourceLabel: "Field note",
      sourceDetail: "Partner visit · demo inspection",
      date: "2026-11-20",
      note: "The restaurant served dinner until 22:00. Vegetarian options were limited to two mains but clearly marked.",
      confidence: "medium",
    }),
    makeEvidence({
      id: "amirsoy-e4",
      facilityId: "wifi",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Jasur M. · ski weekend",
      date: "2026-11-20",
      note: "Wi-Fi handled a video call from the room. The pool and sauna areas were weaker.",
    }),
    makeEvidence({
      id: "amirsoy-e5",
      facilityId: "skiStorage",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Nodira A. · February stay",
      date: "2026-02-10",
      note: "Heated racks and boot dryers were available at no charge. The room is next to the lift shuttle stop.",
    }),
    makeEvidence({
      id: "amirsoy-e6",
      facilityId: "parking",
      status: "confirmed",
      sourceKind: "visitor",
      sourceLabel: "Visitor report",
      sourceDetail: "Jasur M. · ski weekend",
      date: "2026-11-20",
      note: "The underground car park was free and easy to use, even on Saturday.",
    }),
    makeEvidence({
      id: "amirsoy-e7",
      facilityId: "shuttle",
      status: "contradicted",
      sourceKind: "visitor",
      sourceLabel: "Visitor report + front desk",
      sourceDetail: "Jasur M. · asked at check-in",
      date: "2026-11-20",
      note: "The hotel does not offer airport transfers. The shuttle goes only to the ski lift, every 20 minutes in season.",
      confidence: "high",
    }),
    makeEvidence({
      id: "amirsoy-e8",
      facilityId: "breakfast",
      status: "outdated",
      sourceKind: "venue",
      sourceLabel: "Rate sheet + archived listing",
      sourceDetail: "Claim last confirmed March 2025",
      date: "2025-03-08",
      note: "An older listing said breakfast was included in every room. The 2026 rate sheet includes breakfast only for suites.",
      confidence: "low",
    }),
  ],
  comparisons: [
    {
      id: "amirsoy-room-comparison",
      title: "The suite photo leads the room gallery",
      summary:
        "The listing opens with a large suite and a slope-facing window. The entry-level room a recent guest paid for was smaller, with a courtyard view and simpler furnishings.",
      advertised: {
        ...advertisedSuite,
        sourceLabel: "Venue listing (demo)",
        date: "2026-08-14",
      },
      reality: {
        ...realityRoom,
        sourceLabel: "Recent visitor (demo)",
        date: "2026-11-20",
      },
      signals: [
        {
          id: "amirsoy-signal-1",
          label: "Room size",
          observation:
            "The advertised suite has a separate seating area. The recent room photo shows a single compact room.",
          confidence: "medium",
          caveat:
            "Hotels often lead with their best category. The check may reflect an entry-level room rather than a changed suite.",
        },
        {
          id: "amirsoy-signal-2",
          label: "Window view",
          observation:
            "The listing shows a wide slope view; the recent photo shows a smaller window facing what appears to be an interior courtyard.",
          confidence: "low",
          caveat:
            "Room position and floor level vary. Weather and the camera direction can also disguise the view.",
        },
        {
          id: "amirsoy-signal-3",
          label: "Furnishings",
          observation:
            "The armchair, rug, and lighting in the recent photo differ from the listing suite.",
          confidence: "low",
          caveat:
            "Different room categories normally have different furnishings. This is a booking-clarity issue, not a safety issue.",
        },
      ],
      method: "demo-heuristic",
      disclaimer: VISUAL_DISCLAIMER,
    },
  ],
  reports: [
    makeReport({
      id: "amirsoy-report-1",
      destinationId: "amirsoy-summit-hotel",
      author: "Jasur M.",
      authorInitials: "JM",
      visitedAt: "2026-11-16",
      submittedAt: "2026-11-20",
      rating: 4,
      tripType: "ski",
      notes:
        "Highlights: warm pool, clean sauna, reliable Wi-Fi, and a genuinely convenient lift shuttle. The entry-level room was smaller than the photos suggested and faced the car park. There is no airport transfer, despite what the booking page implied.",
      photos: [demoResort, realityRoom],
      facilityUpdates: [
        { facilityId: "pool", status: "confirmed" },
        { facilityId: "shuttle", status: "contradicted", note: "Lift shuttle only." },
        { facilityId: "wifi", status: "confirmed" },
      ],
    }),
    makeReport({
      id: "amirsoy-report-2",
      destinationId: "amirsoy-summit-hotel",
      author: "Nodira A.",
      authorInitials: "NA",
      visitedAt: "2026-02-06",
      submittedAt: "2026-02-10",
      rating: 5,
      tripType: "family",
      notes:
        "Very easy winter stay with children. The ski storage is heated, the pool is warm, and the restaurant handled a fussy eater without drama. Book a suite if you want the space shown in the photos.",
      photos: [chalets],
      facilityUpdates: [
        { facilityId: "skiStorage", status: "confirmed" },
        { facilityId: "restaurant", status: "confirmed" },
        { facilityId: "pool", status: "confirmed" },
      ],
    }),
  ],
  practical: [
    { icon: "road", label: "Road access", value: "Paved all the way. The resort road is cleared early after snow." },
    { icon: "signal", label: "Connectivity", value: "Strong mobile signal and reliable hotel Wi-Fi." },
    { icon: "wallet", label: "Extras", value: "Breakfast is included only in suites; spa treatments cost extra." },
    { icon: "calendar", label: "Best season", value: "December–March for skiing; July–September for hiking." },
  ],
  evidenceUpdatedAt: "2026-11-20",
  featured: false,
  accent: "sun",
};
