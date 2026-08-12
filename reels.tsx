import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useVideoPlayer, VideoView } from "expo-video";
import { LinearGradientFallback } from "@/components/LinearGradientFallback";
import { events } from "@/data/events";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import type { ProximityEvent } from "@/types/event";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const REEL_HEIGHT = SCREEN_HEIGHT - 140; // leaves room for the tab bar + safe areas

/**
 * Larger-format reel viewer — one event video per screen, swipe up/down
 * to move between events. Distinct from the small horizontal preview
 * strip on the Events tab (see spec §14).
 */
export default function ReelsScreen() {
  const [activeId, setActiveId] = useState<string | null>(events[0]?.id ?? null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const mostVisible = viewableItems.find((v) => v.isViewable);
      if (mostVisible?.item?.id) setActiveId(mostVisible.item.id as string);
    }
  ).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 70 }).current;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={REEL_HEIGHT}
        decelerationRate="fast"
        getItemLayout={(_, index) => ({ length: REEL_HEIGHT, offset: REEL_HEIGHT * index, index })}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        renderItem={({ item }) => <ReelPage event={item} isActive={item.id === activeId} />}
      />
    </SafeAreaView>
  );
}

function ReelPage({ event, isActive }: { event: ProximityEvent; isActive: boolean }) {
  const [muted, setMuted] = useState(true);
  const player = useVideoPlayer(event.video, (p) => {
    p.loop = true;
    p.muted = true;
  });

  useEffect(() => {
    if (isActive) player.play();
    else player.pause();
  }, [isActive, player]);

  useEffect(() => {
    player.muted = muted;
  }, [muted, player]);

  const isJoined = false; // wire up to real join state in Phase 4/5

  return (
    <View style={[styles.page, { height: REEL_HEIGHT }]}>
      <VideoView style={StyleSheet.absoluteFill} player={player} nativeControls={false} contentFit="cover" />
      <LinearGradientFallback style={StyleSheet.absoluteFill} />

      <Pressable style={styles.muteButton} onPress={() => setMuted((m) => !m)}>
        <Ionicons name={muted ? "volume-mute" : "volume-high"} size={20} color={Colors.white} />
      </Pressable>

      <View style={styles.info}>
        <Text style={styles.title}>
          {event.emoji} {event.title}
        </Text>
        <Text style={styles.subtitle}>Hosted by {event.host}</Text>
        <Text style={styles.subtitle}>📍 {event.distanceLabel}</Text>

        <View style={styles.actionsRow}>
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push({ pathname: "/event/[id]", params: { id: event.id } })}
          >
            <Text style={styles.primaryButtonText}>{isJoined ? "Joined ✓" : "Join Event"}</Text>
          </Pressable>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => router.push({ pathname: "/event/[id]", params: { id: event.id } })}
          >
            <Text style={styles.secondaryButtonText}>View Event</Text>
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="share-outline" size={20} color={Colors.white} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.black },
  page: {
    width: "100%",
    borderRadius: Radius.lg,
    overflow: "hidden",
    backgroundColor: Colors.surfaceMuted,
  },
  muteButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
    width: 36,
    height: 36,
    borderRadius: Radius.pill,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: Spacing.xl,
  },
  title: { ...Typography.h2, color: Colors.white, marginBottom: 4 },
  subtitle: { ...Typography.caption, color: Colors.white, opacity: 0.9, marginBottom: 2 },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  primaryButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  primaryButtonText: { ...Typography.bodyBold, color: Colors.white },
  secondaryButton: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  secondaryButtonText: { ...Typography.bodyBold, color: Colors.white },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
});
