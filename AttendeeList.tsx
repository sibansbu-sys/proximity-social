import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import type { Attendee } from "@/types/event";

type AttendeeListProps = {
  attendees: Attendee[];
};

const MAX_AVATARS = 6;

export function AttendeeList({ attendees }: AttendeeListProps) {
  const shown = attendees.slice(0, MAX_AVATARS);
  const extra = attendees.length - shown.length;

  if (attendees.length === 0) {
    return <Text style={styles.empty}>Be the first to join this event.</Text>;
  }

  return (
    <View>
      <View style={styles.avatarRow}>
        {shown.map((a, i) => (
          <Image
            key={a.id}
            source={{ uri: a.avatar }}
            style={[styles.avatar, i > 0 && { marginLeft: -12 }]}
          />
        ))}
        {extra > 0 && (
          <View style={[styles.avatar, styles.extraBubble, { marginLeft: -12 }]}>
            <Text style={styles.extraText}>+{extra}</Text>
          </View>
        )}
      </View>
      <Text style={styles.names} numberOfLines={2}>
        {attendees
          .slice(0, 3)
          .map((a) => a.name)
          .join(", ")}
        {attendees.length > 3 ? ` and ${attendees.length - 3} more` : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarRow: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  extraBubble: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.accentMuted,
  },
  extraText: {
    ...Typography.tiny,
    color: Colors.accent,
  },
  names: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  empty: {
    ...Typography.caption,
    color: Colors.textTertiary,
  },
});
