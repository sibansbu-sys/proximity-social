import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { getUserById } from "@/data/users";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";

type HostCardProps = {
  hostName: string;
  hostAvatar: string;
};

export function HostCard({ hostName, hostAvatar }: HostCardProps) {
  // In this mock data set, host names map to user ids where a profile exists.
  const hostUser = getUserById(hostName.toLowerCase());

  const content = (
    <View style={styles.container}>
      <Image source={{ uri: hostAvatar }} style={styles.avatar} />
      <View>
        <Text style={styles.label}>Hosted by</Text>
        <Text style={styles.name}>{hostName}</Text>
      </View>
    </View>
  );

  if (!hostUser) {
    return content;
  }

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/user/[id]", params: { id: hostUser.id } })}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceMuted,
    marginRight: Spacing.sm,
  },
  label: {
    ...Typography.tiny,
    color: Colors.textTertiary,
  },
  name: {
    ...Typography.bodyBold,
    color: Colors.textPrimary,
  },
});
