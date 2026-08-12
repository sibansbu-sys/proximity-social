# Proximity Social

A proximity-based social/event discovery app built with **Expo Router + TypeScript + expo-video**.

This is Phase 1–3 of the build (see "Roadmap" below): a stable, navigable app with mock event data,
autoplaying event reels, event detail pages, a create-event form, and profile screens — ready to have
a real backend (Supabase/Firebase) wired in next.

## Getting started

Requires Node.js 20+ and either a physical device with **Expo Go** installed, or a simulator.

```bash
npm install
npx expo install --fix   # aligns exact dependency versions with your installed Expo SDK
npx expo start
```

Then scan the QR code with the Expo Go app (Android) or the Camera app (iOS), or press `a` / `i` in
the terminal to launch an Android/iOS simulator.

> This project was generated without network access to `npm`, so dependency versions in
> `package.json` are close-but-not-pinned. Running `npx expo install --fix` immediately after
> `npm install` will correct any version mismatches against your installed Expo SDK — do this before
> your first `expo start`.

## What's implemented

- **Navigation** — Expo Router, file-based. Bottom tabs: Discover, Events, Reels, Messages, Profile.
  Stack routes: `/event/[id]`, `/user/[id]`, `/create-event` (modal), `/settings`.
- **Events tab** — horizontally scrolling, autoplaying/muted/looping video reels (small format,
  ~168×232) above a filterable list of event cards.
- **Event detail page** — hero video/image, host (tap to view host profile), location, description,
  attendee avatars + names, join/leave toggle, photo gallery with a full-screen lightbox.
- **Reels tab** — full-size, swipeable, one-event-per-screen video viewer with join/view/share actions.
- **Create Event** — validated form (title, description, location, host, date/time, max attendees,
  category). Currently saves nothing (no backend yet) — shows a confirmation and architecture is
  ready for a real API call.
- **Profile / user profile** — current user's bio, interests, hosted/attended events; tapping a host
  anywhere routes to their profile.
- **Video playback** — `expo-video`'s `useVideoPlayer` + `VideoView` throughout (no `expo-av`).
  Reels use viewability tracking so only the on-screen video actually plays — everything else is
  paused, keeping the list smooth.
- **Error handling** — event/user detail pages fall back to an "unavailable" screen instead of
  crashing if given a bad/missing id; navigation always passes an `id` param rather than serialized
  JSON, to avoid `JSON.parse` crashes.

## Project structure

```
app/
  _layout.tsx          root stack
  (tabs)/               bottom-tab group (URLs stay clean: /, /events, /reels, /messages, /profile)
  event/[id].tsx
  user/[id].tsx
  create-event.tsx
  settings.tsx
components/             EventReel, EventReelsRow, EventCard, HostCard, AttendeeList, EventGallery
data/                   events.ts, users.ts — single source of truth for mock data & media URLs
constants/theme.ts      colors, spacing, radius, typography, shadows
types/event.ts          shared TypeScript types
```

## Roadmap (not yet built)

- **Phase 4 — Backend**: no backend is connected yet. Recommend **Supabase** (Postgres + row-level
  security maps cleanly onto "events / attendees / galleries", and storage handles event
  images/videos without extra infra). Firebase is a reasonable alternative if you prefer
  Firestore + Firebase Auth. Whichever is chosen, `data/events.ts` and `data/users.ts` are designed
  to become thin data-access functions (`fetchEvents()`, `fetchEventById()`) with the same shapes,
  so screens won't need to change.
- **Phase 5 — Social**: real messaging, likes, comments, sharing, notifications, follow/connect.
- **Phase 6 — Proximity**: `expo-location` is installed and permission text is configured in
  `app.json`, but distance is currently a hardcoded `distanceLabel` per event. Next step is
  requesting the user's coordinates and computing real distances (haversine) against event
  lat/lng, without ever exposing another user's exact coordinates.

## Known placeholders

- Demo videos are a handful of public-domain sample clips (Google's `gtv-videos-bucket`), reused
  across events — swap real per-event video URLs into `data/events.ts`.
- Images/avatars come from `picsum.photos` / `pravatar.cc` placeholder services.
- "Join Event" toggles local component state only; it doesn't persist between app restarts yet.
