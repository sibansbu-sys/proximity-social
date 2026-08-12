export type EventCategory =
  | "social"
  | "fitness"
  | "food"
  | "music"
  | "tech"
  | "art"
  | "networking"
  | "gaming"
  | "outdoors";

export type ProximityEvent = {
  id: string;
  title: string;
  emoji: string;
  location: string;
  distanceLabel: string; // e.g. "120m away" — never expose exact coordinates
  image: string;
  video: string;
  description: string;
  host: string;
  hostAvatar: string;
  latitude: number;
  longitude: number;
  attendees: Attendee[];
  gallery: string[];
  category: EventCategory;
  date: string;
  time: string;
  maxAttendees?: number;
};

export type Attendee = {
  id: string;
  name: string;
  avatar: string;
};

export type UserProfile = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  interests: string[];
  location: string;
  eventsHostedIds: string[];
  eventsAttendedIds: string[];
};
