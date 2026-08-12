import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { LinearGradientFallback } from "@/components/LinearGradientFallback";
import { Colors, Radius, ReelSize, Spacing, Typography } from "@/constants/theme";
import type { ProximityEvent } from "@/types/event";

type EventReelProps = {
  event: ProximityEvent;
  /** Controlled by the parent's viewability tracking — only the visible reel(s) should play. */
  isActive: boolean;
  onPress: () => void;
};

/**
 * A single autoplaying, muted, looping horizontal event preview.
 * Playback is fully controlled by `isActive` so the parent list can pause
 * offscreen reels and avoid running many decoders at once.
 */
export function EventReel({ event, isActive, onPress }: EventReelProps) {
  const player = useVideoPlayer(event.video, (p) => {
    p.loop = true;
    p.muted = true;
  });

  useEffect(() => {
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        nativeControls={false}
        contentFit="cover"
        allowsPictureInPicture={false}
      />
      <LinearGradientFallback style={StyleSheet.absoluteFill} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {event.emoji} {event.title}
        </Text>
        {!!event.location && (
          <Text style={styles.subtitle} numberOfLines={1}>
            📍 {event.distanceLabel}
          </Text>
        )}
        {!!event.host && (
          <Text style={styles.subtitle} numberOfLines={1}>
            Hosted by {event.host}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: ReelSize.width,
    height: ReelSize.height,
    borderRadius: Radius.lg,
    overflow: "hidden",
    backgroundColor: Colors.surfaceMuted,
  },
  content: {
    position: "absolute",
    left: Spacing.md,
    right: Spacing.md,
    bottom: Spacing.md,
  },
  title: {
    ...Typography.bodyBold,
    color: Colors.white,
    marginBottom: 2,
  },
  subtitle: {
    ...Typography.tiny,
    color: Colors.white,
    opacity: 0.9,
  },
});
