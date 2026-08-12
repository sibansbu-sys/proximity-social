import React, { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEventListener } from "expo";
import { getEventById } from "@/data/events";
import { HostCard } from "@/components/HostCard";
import { AttendeeList } from "@/components/AttendeeList";
import { EventGallery } from "@/components/EventGallery";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";

const HERO_HEIGHT = 320;

export default function EventDetailScreen() {
  // Only ever navigate here with an event id (see EventCard / EventReel) —
  // never rely on parsing complex JSON params. If the id is missing or
  // doesn't match anything, show a graceful fallback instead of crashing.
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = getEventById(id);
  const [joined, setJoined] = useState(false);

  if (!event) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFound}>
          <Ionicons name="alert-circle-outline" size={40} color={Colors.textTertiary} />
          <Text style={styles.notFoundTitle}>Event unavailable</Text>
          <Text style={styles.notFoundBody}>
            This event couldn't be found. It may have been removed or the link is invalid.
          </Text>
          <Pressable style={styles.backButtonAlt} onPress={() => router.back()}>
            <Text style={styles.backButtonAltText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <Hero video={event.video} image={event.image} />

        <SafeAreaView edges={["top"]} style={styles.heroControls} pointerEvents="box-none">
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color={Colors.white} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="share-outline" size={20} color={Colors.white} />
          </Pressable>
        </SafeAreaView>

        <View style={styles.body}>
          <Text style={styles.title}>
            {event.emoji} {event.title}
          </Text>

          <HostCard hostName={event.host} hostAvatar={event.hostAvatar} />

          <View style={styles.divider} />

          <Row icon="location-outline" text={`${event.location} · ${event.distanceLabel}`} />
          <Row icon="calendar-outline" text={`${event.date} at ${event.time}`} />

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{event.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            People attending {event.maxAttendees ? `(${event.attendees.length}/${event.maxAttendees})` : ""}
          </Text>
          <AttendeeList attendees={event.attendees} />

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Gallery</Text>
          <EventGallery images={event.gallery} />

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      <SafeAreaView edges={["bottom"]} style={styles.footer}>
        <Pressable
          style={[styles.joinButton, joined && styles.joinButtonJoined]}
          onPress={() => setJoined((j) => !j)}
        >
          <Text style={[styles.joinButtonText, joined && styles.joinButtonTextJoined]}>
            {joined ? "Joined ✓" : "Join Event"}
          </Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

function Hero({ video, image }: { video?: string; image: string }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const player = useVideoPlayer(video ?? "", (p) => {
    p.loop = true;
    p.muted = true;
    if (video) p.play();
  });

  useEventListener(player, "statusChange", ({ status, error }) => {
    if (status === "error" || error) setVideoFailed(true);
  });

  if (!video || videoFailed) {
    return <Image source={{ uri: image }} style={styles.hero} />;
  }

  return (
    <VideoView
      style={styles.hero}
      player={player}
      nativeControls={false}
      contentFit="cover"
      onFullscreenExit={() => {}}
    />
  );
}

function Row({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={18} color={Colors.textSecondary} style={{ marginRight: Spacing.sm }} />
      <Text style={styles.rowText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  hero: { width: "100%", height: HERO_HEIGHT, backgroundColor: Colors.surfaceMuted },
  heroControls: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: Radius.pill,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg },
  title: { ...Typography.h1, color: Colors.textPrimary, marginBottom: Spacing.sm },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.lg },
  row: { flexDirection: "row", alignItems: "center", marginBottom: Spacing.sm },
  rowText: { ...Typography.body, color: Colors.textPrimary },
  sectionTitle: { ...Typography.h3, color: Colors.textPrimary, marginBottom: Spacing.sm },
  description: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  joinButton: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    alignItems: "center",
  },
  joinButtonJoined: { backgroundColor: Colors.accentMuted },
  joinButtonText: { ...Typography.bodyBold, color: Colors.white },
  joinButtonTextJoined: { color: Colors.accent },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: Spacing.xxl },
  notFoundTitle: { ...Typography.h3, color: Colors.textPrimary, marginTop: Spacing.md, marginBottom: Spacing.xs },
  notFoundBody: { ...Typography.body, color: Colors.textSecondary, textAlign: "center", marginBottom: Spacing.lg },
  backButtonAlt: {
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  backButtonAltText: { ...Typography.bodyBold, color: Colors.textPrimary },
});
