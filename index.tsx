import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { EventCard } from "@/components/EventCard";
import { events } from "@/data/events";
import { users } from "@/data/users";
import { Colors, Spacing, Typography } from "@/constants/theme";

/**
 * Home / Discovery screen — a lightweight landing surface.
 * Kept intentionally simple for the first working version (see spec §13).
 */
export default function DiscoverScreen() {
  const trending = events.slice(0, 4);
  const nearbyPeople = users;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.title}>What's happening nearby</Text>
        </View>

        <SectionHeader title="Nearby People" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.peopleRow}>
          {nearbyPeople.map((person) => (
            <View key={person.id} style={styles.personCard}>
              <Image source={{ uri: person.avatar }} style={styles.personAvatar} />
              <Text style={styles.personName} numberOfLines={1}>
                {person.name}
              </Text>
              <Text style={styles.personLocation} numberOfLines={1}>
                {person.location}
              </Text>
            </View>
          ))}
        </ScrollView>

        <SectionHeader title="Trending Events" onSeeAll={() => router.push("/events")} />
        <View style={styles.eventsList}>
          {trending.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {onSeeAll && (
        <Text style={styles.seeAll} onPress={onSeeAll}>
          See all
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingBottom: Spacing.xxl },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.md, paddingBottom: Spacing.lg },
  greeting: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 2 },
  title: { ...Typography.h1, color: Colors.textPrimary },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: { ...Typography.h3, color: Colors.textPrimary },
  seeAll: { ...Typography.caption, color: Colors.accent },
  peopleRow: { paddingHorizontal: Spacing.lg, gap: Spacing.md },
  personCard: { width: 84, alignItems: "center" },
  personAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.surfaceMuted,
    marginBottom: Spacing.xs,
  },
  personName: { ...Typography.caption, color: Colors.textPrimary },
  personLocation: { ...Typography.tiny, color: Colors.textTertiary },
  eventsList: { paddingHorizontal: Spacing.lg },
});
