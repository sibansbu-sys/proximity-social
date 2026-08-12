import React, { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { EventCard } from "@/components/EventCard";
import { EventReelsRow } from "@/components/EventReelsRow";
import { events, EVENT_CATEGORIES } from "@/data/events";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import type { ProximityEvent } from "@/types/event";

export default function EventsScreen() {
  const [activeCategory, setActiveCategory] = useState<ProximityEvent["category"] | "all">("all");

  const filteredEvents = useMemo(() => {
    if (activeCategory === "all") return events;
    return events.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nearby Events</Text>
        <Pressable style={styles.createButton} onPress={() => router.push("/create-event")}>
          <Ionicons name="add" size={24} color={Colors.white} />
        </Pressable>
      </View>

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <EventReelsRow events={events} />
            <CategoryFilterRow active={activeCategory} onChange={setActiveCategory} />
          </>
        }
        renderItem={({ item }) => <EventCard event={item} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No events in this category yet.</Text>
        }
      />
    </SafeAreaView>
  );
}

function CategoryFilterRow({
  active,
  onChange,
}: {
  active: ProximityEvent["category"] | "all";
  onChange: (c: ProximityEvent["category"] | "all") => void;
}) {
  const chips: { key: ProximityEvent["category"] | "all"; label: string }[] = [
    { key: "all", label: "All" },
    ...EVENT_CATEGORIES,
  ];

  return (
    <FlatList
      data={chips}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(c) => c.key}
      contentContainerStyle={styles.chipsRow}
      renderItem={({ item }) => {
        const isActive = item.key === active;
        return (
          <Pressable
            onPress={() => onChange(item.key)}
            style={[styles.chip, isActive && styles.chipActive]}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{item.label}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerTitle: { ...Typography.h1, color: Colors.textPrimary },
  createButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    backgroundColor: Colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: { paddingBottom: Spacing.xxl },
  chipsRow: { paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginVertical: Spacing.lg },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceMuted,
  },
  chipActive: { backgroundColor: Colors.accent },
  chipText: { ...Typography.caption, color: Colors.textSecondary },
  chipTextActive: { color: Colors.white },
  emptyText: {
    ...Typography.body,
    color: Colors.textTertiary,
    textAlign: "center",
    marginTop: Spacing.xxl,
  },
});
