import { ProximityEvent } from "@/types/event";

/**
 * Central event data store.
 *
 * IMPORTANT: All demo media URLs live here and nowhere else.
 * When we wire up a real backend (Phase 4), this file becomes a thin
 * data-access layer (fetchEvents / fetchEventById) instead of a static array.
 */

// Public domain sample videos, reused across a few events for the demo.
const DEMO_VIDEOS = {
  bigBuckBunny:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  elephantsDream:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  forBiggerBlazes:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  forBiggerJoyrides:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  forBiggerFun:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
};

const avatar = (seed: string) => `https://i.pravatar.cc/150?u=${seed}`;
const photo = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

const sampleAttendees = (seed: string, count: number) =>
  Array.from({ length: count }).map((_, i) => ({
    id: `${seed}-attendee-${i}`,
    name: ATTENDEE_NAMES[(i + seed.length) % ATTENDEE_NAMES.length],
    avatar: avatar(`${seed}-${i}`),
  }));

const ATTENDEE_NAMES = [
  "Sarah",
  "James",
  "Lerato",
  "Thabo",
  "Aisha",
  "Michael",
  "Zanele",
  "Kagiso",
  "Priya",
  "David",
  "Naledi",
  "Sipho",
];

export const events: ProximityEvent[] = [
  {
    id: "coffee-meetup",
    title: "Coffee Meetup",
    emoji: "☕",
    location: "Bean There Café, Rosebank",
    distanceLabel: "120m away",
    image: photo("coffee-meetup"),
    video: DEMO_VIDEOS.forBiggerFun,
    description:
      "A relaxed morning meetup for anyone who wants to talk over good coffee. New in the area? Working remotely nearby? Come say hi — no agenda, just conversation.",
    host: "Ntsikelelo",
    hostAvatar: avatar("ntsikelelo"),
    latitude: -26.1467,
    longitude: 28.0436,
    attendees: sampleAttendees("coffee-meetup", 3),
    gallery: [photo("coffee-1", 900, 900), photo("coffee-2", 900, 900), photo("coffee-3", 900, 900)],
    category: "social",
    date: "Sat, 16 Aug",
    time: "09:00",
    maxAttendees: 20,
  },
  {
    id: "outdoor-yoga",
    title: "Outdoor Yoga",
    emoji: "🧘‍♀️",
    location: "Zoo Lake Park",
    distanceLabel: "450m away",
    image: photo("outdoor-yoga"),
    video: DEMO_VIDEOS.forBiggerBlazes,
    description:
      "Sunrise vinyasa flow on the lawn. Bring your own mat and water bottle — all levels welcome, from first-timers to seasoned yogis.",
    host: "Amara",
    hostAvatar: avatar("amara"),
    latitude: -26.1614,
    longitude: 28.0396,
    attendees: sampleAttendees("outdoor-yoga", 8),
    gallery: [photo("yoga-1", 900, 900), photo("yoga-2", 900, 900)],
    category: "fitness",
    date: "Sun, 17 Aug",
    time: "06:30",
    maxAttendees: 25,
  },
  {
    id: "youth-night",
    title: "Youth Night",
    emoji: "🔥",
    location: "The Warehouse, Maboneng",
    distanceLabel: "1.2km away",
    image: photo("youth-night"),
    video: DEMO_VIDEOS.forBiggerJoyrides,
    description:
      "Music, games, and good energy for young creatives in the area. DJ sets start at 8, doors open at 7.",
    host: "Bongani",
    hostAvatar: avatar("bongani"),
    latitude: -26.2023,
    longitude: 28.0567,
    attendees: sampleAttendees("youth-night", 42),
    gallery: [photo("youth-1", 900, 900), photo("youth-2", 900, 900), photo("youth-3", 900, 900), photo("youth-4", 900, 900)],
    category: "music",
    date: "Fri, 15 Aug",
    time: "19:00",
    maxAttendees: 150,
  },
  {
    id: "street-food-festival",
    title: "Street Food Festival",
    emoji: "🍔",
    location: "Neighbourgoods Market",
    distanceLabel: "800m away",
    image: photo("street-food"),
    video: DEMO_VIDEOS.forBiggerFun,
    description:
      "A full block of local food trucks and vendors. Come hungry — over 30 stalls covering everything from tacos to soul food.",
    host: "Refilwe",
    hostAvatar: avatar("refilwe"),
    latitude: -26.1719,
    longitude: 28.0459,
    attendees: sampleAttendees("street-food-festival", 67),
    gallery: [photo("food-1", 900, 900), photo("food-2", 900, 900), photo("food-3", 900, 900)],
    category: "food",
    date: "Sat, 16 Aug",
    time: "11:00",
    maxAttendees: 300,
  },
  {
    id: "sunset-run",
    title: "Sunset Run",
    emoji: "🏃",
    location: "Melville Koppies Trail",
    distanceLabel: "2.1km away",
    image: photo("sunset-run"),
    video: DEMO_VIDEOS.forBiggerBlazes,
    description:
      "A relaxed 5km group run finishing right as the sun goes down over the ridge. Social pace, all fitness levels.",
    host: "Karabo",
    hostAvatar: avatar("karabo"),
    latitude: -26.1747,
    longitude: 27.9989,
    attendees: sampleAttendees("sunset-run", 14),
    gallery: [photo("run-1", 900, 900), photo("run-2", 900, 900)],
    category: "outdoors",
    date: "Wed, 20 Aug",
    time: "17:15",
    maxAttendees: 40,
  },
  {
    id: "art-paint-night",
    title: "Art & Paint Night",
    emoji: "🎨",
    location: "Studio 44, Braamfontein",
    distanceLabel: "1.8km away",
    image: photo("art-paint"),
    video: DEMO_VIDEOS.elephantsDream,
    description:
      "Guided canvas painting session with wine and music. Materials included — just bring yourself and a friend.",
    host: "Lindiwe",
    hostAvatar: avatar("lindiwe"),
    latitude: -26.1929,
    longitude: 28.0339,
    attendees: sampleAttendees("art-paint-night", 11),
    gallery: [photo("art-1", 900, 900), photo("art-2", 900, 900), photo("art-3", 900, 900)],
    category: "art",
    date: "Thu, 21 Aug",
    time: "18:30",
    maxAttendees: 30,
  },
  {
    id: "live-jazz-night",
    title: "Live Jazz Night",
    emoji: "🎷",
    location: "The Blue Room",
    distanceLabel: "650m away",
    image: photo("jazz-night"),
    video: DEMO_VIDEOS.bigBuckBunny,
    description:
      "An intimate evening of live jazz from a rotating lineup of local musicians. Seating is limited, arrive early.",
    host: "Mpho",
    hostAvatar: avatar("mpho"),
    latitude: -26.1502,
    longitude: 28.0402,
    attendees: sampleAttendees("live-jazz-night", 22),
    gallery: [photo("jazz-1", 900, 900), photo("jazz-2", 900, 900)],
    category: "music",
    date: "Fri, 22 Aug",
    time: "20:00",
    maxAttendees: 60,
  },
  {
    id: "tech-startup-meetup",
    title: "Tech Startup Meetup",
    emoji: "💻",
    location: "Workshop17, Sandton",
    distanceLabel: "3.4km away",
    image: photo("tech-meetup"),
    video: DEMO_VIDEOS.forBiggerJoyrides,
    description:
      "Lightning talks from three local founders, followed by open networking. Great for builders, designers, and early-stage folks.",
    host: "Tumi",
    hostAvatar: avatar("tumi"),
    latitude: -26.1076,
    longitude: 28.0567,
    attendees: sampleAttendees("tech-startup-meetup", 55),
    gallery: [photo("tech-1", 900, 900), photo("tech-2", 900, 900), photo("tech-3", 900, 900)],
    category: "tech",
    date: "Tue, 19 Aug",
    time: "18:00",
    maxAttendees: 120,
  },
  {
    id: "car-meet",
    title: "Car Meet",
    emoji: "🚗",
    location: "Montecasino Parking Deck",
    distanceLabel: "5.0km away",
    image: photo("car-meet"),
    video: DEMO_VIDEOS.forBiggerBlazes,
    description:
      "Monthly car meet for enthusiasts — bring your ride, browse the lineup, and swap stories. All makes welcome.",
    host: "Riaan",
    hostAvatar: avatar("riaan"),
    latitude: -26.0219,
    longitude: 28.0011,
    attendees: sampleAttendees("car-meet", 38),
    gallery: [photo("car-1", 900, 900), photo("car-2", 900, 900)],
    category: "social",
    date: "Sun, 24 Aug",
    time: "14:00",
    maxAttendees: 100,
  },
  {
    id: "photography-walk",
    title: "Photography Walk",
    emoji: "📸",
    location: "Newtown Cultural Precinct",
    distanceLabel: "1.5km away",
    image: photo("photo-walk"),
    video: DEMO_VIDEOS.elephantsDream,
    description:
      "A guided walk through Newtown's murals and market streets. Bring any camera — phones welcome. Beginner-friendly.",
    host: "Zodwa",
    hostAvatar: avatar("zodwa"),
    latitude: -26.2011,
    longitude: 28.0378,
    attendees: sampleAttendees("photography-walk", 9),
    gallery: [photo("walk-1", 900, 900), photo("walk-2", 900, 900), photo("walk-3", 900, 900)],
    category: "art",
    date: "Sat, 23 Aug",
    time: "08:00",
    maxAttendees: 25,
  },
  {
    id: "business-networking-night",
    title: "Business Networking Night",
    emoji: "💼",
    location: "The Venue, Rosebank",
    distanceLabel: "980m away",
    image: photo("biz-networking"),
    video: DEMO_VIDEOS.bigBuckBunny,
    description:
      "Cross-industry networking for local business owners and professionals. Structured intros followed by open mingling.",
    host: "Palesa",
    hostAvatar: avatar("palesa"),
    latitude: -26.1454,
    longitude: 28.0424,
    attendees: sampleAttendees("business-networking-night", 31),
    gallery: [photo("biz-1", 900, 900), photo("biz-2", 900, 900)],
    category: "networking",
    date: "Wed, 27 Aug",
    time: "18:00",
    maxAttendees: 80,
  },
  {
    id: "gaming-night",
    title: "Gaming Night",
    emoji: "🎮",
    location: "Loop Lounge",
    distanceLabel: "700m away",
    image: photo("gaming-night"),
    video: DEMO_VIDEOS.forBiggerFun,
    description:
      "Console tournaments, retro cabinets, and pizza. Come solo or bring a squad — brackets posted at the door.",
    host: "Kabelo",
    hostAvatar: avatar("kabelo"),
    latitude: -26.1488,
    longitude: 28.0389,
    attendees: sampleAttendees("gaming-night", 19),
    gallery: [photo("gaming-1", 900, 900), photo("gaming-2", 900, 900)],
    category: "gaming",
    date: "Fri, 29 Aug",
    time: "19:30",
    maxAttendees: 50,
  },
];

export function getEventById(id: string | undefined | null): ProximityEvent | undefined {
  if (!id) return undefined;
  return events.find((e) => e.id === id);
}

export const EVENT_CATEGORIES: { key: ProximityEvent["category"]; label: string }[] = [
  { key: "social", label: "Social" },
  { key: "fitness", label: "Fitness" },
  { key: "food", label: "Food" },
  { key: "music", label: "Music" },
  { key: "tech", label: "Tech" },
  { key: "art", label: "Art" },
  { key: "networking", label: "Networking" },
  { key: "gaming", label: "Gaming" },
  { key: "outdoors", label: "Outdoors" },
];
