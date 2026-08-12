import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { EVENT_CATEGORIES } from "@/data/events";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import type { EventCategory } from "@/types/event";

type FormState = {
  title: string;
  description: string;
  location: string;
  host: string;
  date: string;
  time: string;
  maxAttendees: string;
  category: EventCategory | null;
};

const initialState: FormState = {
  title: "",
  description: "",
  location: "",
  host: "",
  date: "",
  time: "",
  maxAttendees: "",
  category: null,
};

/**
 * Create Event form. No backend yet (Phase 4), so this validates and
 * shows a confirmation — architecture is ready to swap in a real
 * create-event API call without changing the UI.
 */
export default function CreateEventScreen() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.title.trim()) nextErrors.title = "Give your event a title.";
    if (!form.description.trim()) nextErrors.description = "Add a short description.";
    if (!form.location.trim()) nextErrors.location = "Where is this happening?";
    if (!form.host.trim()) nextErrors.host = "Who's hosting?";
    if (!form.category) nextErrors.category = "Pick a category.";
    if (form.maxAttendees && Number.isNaN(Number(form.maxAttendees))) {
      nextErrors.maxAttendees = "Max attendees must be a number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    // TODO(Phase 4): replace with a real create-event API call
    // (e.g. Supabase insert into `events`) once the backend is wired up.
    Alert.alert("Event created", `"${form.title}" is ready. (Not yet saved to a backend.)`, [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()}>
          <Ionicons name="close" size={22} color={Colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Create Event</Text>
        <View style={{ width: 36 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <Field
            label="Event title"
            value={form.title}
            onChangeText={(v) => update("title", v)}
            placeholder="e.g. Sunset Run"
            error={errors.title}
          />
          <Field
            label="Description"
            value={form.description}
            onChangeText={(v) => update("description", v)}
            placeholder="What should people expect?"
            error={errors.description}
            multiline
          />
          <Field
            label="Location"
            value={form.location}
            onChangeText={(v) => update("location", v)}
            placeholder="e.g. Zoo Lake Park"
            error={errors.location}
          />
          <Field
            label="Host"
            value={form.host}
            onChangeText={(v) => update("host", v)}
            placeholder="Your name"
            error={errors.host}
          />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: Spacing.sm }}>
              <Field label="Date" value={form.date} onChangeText={(v) => update("date", v)} placeholder="Sat, 16 Aug" />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Time" value={form.time} onChangeText={(v) => update("time", v)} placeholder="18:00" />
            </View>
          </View>

          <Field
            label="Max attendees (optional)"
            value={form.maxAttendees}
            onChangeText={(v) => update("maxAttendees", v)}
            placeholder="e.g. 50"
            keyboardType="number-pad"
            error={errors.maxAttendees}
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryGrid}>
            {EVENT_CATEGORIES.map((c) => {
              const active = form.category === c.key;
              return (
                <Pressable
                  key={c.key}
                  onPress={() => update("category", c.key)}
                  style={[styles.categoryChip, active && styles.categoryChipActive]}
                >
                  <Text style={[styles.categoryChipText, active && styles.categoryChipTextActive]}>
                    {c.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {!!errors.category && <Text style={styles.errorText}>{errors.category}</Text>}

          <Text style={styles.helperNote}>
            Image, video, and gallery uploads will be added once media picking is wired up — for now,
            events are created with placeholder media.
          </Text>

          <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Create Event</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label,
  error,
  ...inputProps
}: {
  label: string;
  error?: string;
} & React.ComponentProps<typeof TextInput>) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        style={[styles.input, inputProps.multiline && styles.inputMultiline, !!error && styles.inputError]}
        placeholderTextColor={Colors.textTertiary}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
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
  form: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
  field: { marginBottom: Spacing.lg },
  row: { flexDirection: "row" },
  label: { ...Typography.caption, color: Colors.textSecondary, marginBottom: Spacing.xs },
  input: {
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Typography.body,
    color: Colors.textPrimary,
  },
  inputMultiline: { minHeight: 88, textAlignVertical: "top" },
  inputError: { borderWidth: 1, borderColor: Colors.accent },
  errorText: { ...Typography.tiny, color: Colors.accent, marginTop: Spacing.xs },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm, marginBottom: Spacing.xs },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceMuted,
  },
  categoryChipActive: { backgroundColor: Colors.accent },
  categoryChipText: { ...Typography.caption, color: Colors.textSecondary },
  categoryChipTextActive: { color: Colors.white },
  helperNote: { ...Typography.tiny, color: Colors.textTertiary, marginTop: Spacing.lg, marginBottom: Spacing.lg },
  submitButton: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    alignItems: "center",
  },
  submitButtonText: { ...Typography.bodyBold, color: Colors.white },
});
