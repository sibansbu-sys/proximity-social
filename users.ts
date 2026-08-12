import { UserProfile } from "@/types/event";

const avatar = (seed: string) => `https://i.pravatar.cc/150?u=${seed}`;

/**
 * Central user data store (mock, until Phase 4 backend integration).
 */
export const users: UserProfile[] = [
  {
    id: "ntsikelelo",
    name: "Ntsikelelo",
    username: "@ntsi",
    avatar: avatar("ntsikelelo"),
    bio: "Coffee enthusiast and community organizer. Always down for a good chat.",
    interests: ["Coffee", "Community", "Music"],
    location: "Rosebank",
    eventsHostedIds: ["coffee-meetup"],
    eventsAttendedIds: ["youth-night", "live-jazz-night"],
  },
  {
    id: "amara",
    name: "Amara",
    username: "@amara.flow",
    avatar: avatar("amara"),
    bio: "Yoga instructor. Sunrise sessions are my favorite kind of therapy.",
    interests: ["Yoga", "Wellness", "Outdoors"],
    location: "Parkview",
    eventsHostedIds: ["outdoor-yoga"],
    eventsAttendedIds: ["sunset-run"],
  },
  {
    id: "bongani",
    name: "Bongani",
    username: "@bongz",
    avatar: avatar("bongani"),
    bio: "Event promoter. If it's loud and fun, I'm probably running it.",
    interests: ["Music", "Nightlife", "DJing"],
    location: "Maboneng",
    eventsHostedIds: ["youth-night"],
    eventsAttendedIds: [],
  },
  {
    id: "tumi",
    name: "Tumi",
    username: "@tumi.builds",
    avatar: avatar("tumi"),
    bio: "Founder. Building in public and always happy to talk shop.",
    interests: ["Startups", "Product", "Coffee"],
    location: "Sandton",
    eventsHostedIds: ["tech-startup-meetup"],
    eventsAttendedIds: ["business-networking-night"],
  },
];

export function getUserById(id: string | undefined | null): UserProfile | undefined {
  if (!id) return undefined;
  return users.find((u) => u.id === id);
}
