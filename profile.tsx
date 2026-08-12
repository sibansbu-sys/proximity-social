import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable } from "react-native";
import { events } from "@/data/events";
import { users } from "@/data/users";
import { EventCard } from "@/components/EventCard";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";

// The signed-in user — swap for real auth state in Phase 4.
const currentUser = users[0];

export default function ProfileScreen() {
  const hostedEvents = events.filter((e) => currentUser.eventsHostedIds.includes(e.id));
  const attendedEvents = events.filter((e) => currentUser.eventsAttendedIds.includes(e.id));

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Pressable onPress={() => router.push("/settings")}>
            <Ionicons name="settings-outline" size={22} color={Colors.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.profileCard}>
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{currentUser.name}</Text>
          <Text style={styles.username}>{currentUser.username}</Text>
          <Text style={styles.bio}>{currentUser.bio}</Text>

          <View style={styles.interestsRow}>
            {currentUser.interests.map((interest) => (
              <View key={interest} style={styles.interestChip}>
                <Text style={styles.interestText}>{interest}</Text>
              </View>
            ))}
          </View>

          <View style={styles.statsRow}>
            <Stat label="Hosted" value={hostedEvents.length} />
            <Stat label="Attended" value={attendedEvents.length} />
            <Stat label="Location" value={currentUser.location} />
          </View>
        </View>

        {hostedEvents.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Events you're hosting</Text>
            <View style={styles.eventsList}>
              {hostedEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </View>
          </>
        )}

        {attendedEvents.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Events you're attending</Text>
            <View style={styles.eventsList}>
              {attendedEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue} numberOfLines={1}>
        {value}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingBottom: Spacing.xxl },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerTitle: { ...Typography.h1, color: Colors.textPrimary },
  profileCard: {
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: Colors.surfaceMuted, marginBottom: Spacing.md },
  name: { ...Typography.h2, color: Colors.textPrimary },
  username: { ...Typography.caption, color: Colors.textTertiary, marginBottom: Spacing.sm },
  bio: { ...Typography.body, color: Colors.textSecondary, textAlign: "center", marginBottom: Spacing.md },
  interestsRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: Spacing.xs, marginBottom: Spacing.lg },
  interestChip: {
    backgroundColor: Colors.accentMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  interestText: { ...Typography.tiny, color: Colors.accent },
  statsRow: { flexDirection: "row", width: "100%", justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statValue: { ...Typography.h3, color: Colors.textPrimary },
  statLabel: { ...Typography.tiny, color: Colors.textTertiary },
  sectionTitle: { ...Typography.h3, color: Colors.textPrimary, paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  eventsList: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
});
