import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getUserById } from "@/data/users";
import { events } from "@/data/events";
import { EventCard } from "@/components/EventCard";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = getUserById(id);

  if (!user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFound}>
          <Ionicons name="person-remove-outline" size={40} color={Colors.textTertiary} />
          <Text style={styles.notFoundTitle}>Profile unavailable</Text>
          <Pressable style={styles.backButtonAlt} onPress={() => router.back()}>
            <Text style={styles.backButtonAltText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const hostedEvents = events.filter((e) => user.eventsHostedIds.includes(e.id));

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={Colors.textPrimary} />
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>{user.username}</Text>
          <Text style={styles.bio}>{user.bio}</Text>
          <View style={styles.interestsRow}>
            {user.interests.map((interest) => (
              <View key={interest} style={styles.interestChip}>
                <Text style={styles.interestText}>{interest}</Text>
              </View>
            ))}
          </View>
        </View>

        {hostedEvents.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Hosting</Text>
            <View style={styles.eventsList}>
              {hostedEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  profileCard: { alignItems: "center", paddingHorizontal: Spacing.lg, paddingTop: Spacing.md, marginBottom: Spacing.xl },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: Colors.surfaceMuted, marginBottom: Spacing.md },
  name: { ...Typography.h2, color: Colors.textPrimary },
  username: { ...Typography.caption, color: Colors.textTertiary, marginBottom: Spacing.sm },
  bio: { ...Typography.body, color: Colors.textSecondary, textAlign: "center", marginBottom: Spacing.md },
  interestsRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: Spacing.xs },
  interestChip: { backgroundColor: Colors.accentMuted, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radius.pill },
  interestText: { ...Typography.tiny, color: Colors.accent },
  sectionTitle: { ...Typography.h3, color: Colors.textPrimary, paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  eventsList: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: Spacing.xxl },
  notFoundTitle: { ...Typography.h3, color: Colors.textPrimary, marginTop: Spacing.md, marginBottom: Spacing.lg },
  backButtonAlt: { backgroundColor: Colors.surfaceMuted, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: Radius.pill },
  backButtonAltText: { ...Typography.bodyBold, color: Colors.textPrimary },
});
