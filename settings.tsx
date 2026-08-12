import React from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";

export default function SettingsScreen() {
  const [locationEnabled, setLocationEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={Colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowTitle}>Share my location</Text>
            <Text style={styles.rowSubtitle}>
              Lets Proximity Social show you nearby events and people. Your exact coordinates are
              never shown to other users — only an approximate distance.
            </Text>
          </View>
          <Switch value={locationEnabled} onValueChange={setLocationEnabled} trackColor={{ true: Colors.accent }} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { ...Typography.h3, color: Colors.textPrimary },
  section: { paddingHorizontal: Spacing.lg },
  sectionTitle: { ...Typography.caption, color: Colors.textTertiary, marginBottom: Spacing.md },
  row: { flexDirection: "row", alignItems: "flex-start", gap: Spacing.md },
  rowTitle: { ...Typography.bodyBold, color: Colors.textPrimary, marginBottom: 2 },
  rowSubtitle: { ...Typography.caption, color: Colors.textSecondary },
});
