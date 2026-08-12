import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Colors, Radius, Shadow, Spacing, Typography } from "@/constants/theme";
import type { ProximityEvent } from "@/types/event";

type EventCardProps = {
  event: ProximityEvent;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: "/event/[id]", params: { id: event.id } })}
    >
      <Image source={{ uri: event.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {event.emoji} {event.title}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          Hosted by {event.host}
        </Text>
        <View style={styles.row}>
          <Text style={styles.metaMuted}>📍 {event.distanceLabel}</Text>
          <View style={styles.dot} />
          <Text style={styles.metaMuted}>
            {event.attendees.length} {event.attendees.length === 1 ? "person" : "people"} attending
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    overflow: "hidden",
    marginBottom: Spacing.md,
    ...Shadow.card,
  },
  image: {
    width: 96,
    height: 96,
    backgroundColor: Colors.surfaceMuted,
  },
  body: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    justifyContent: "center",
  },
  title: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  meta: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaMuted: {
    ...Typography.tiny,
    color: Colors.textTertiary,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.textTertiary,
    marginHorizontal: Spacing.xs,
  },
});
