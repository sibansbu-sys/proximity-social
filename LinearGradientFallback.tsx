import React from "react";
import { View, ViewStyle } from "react-native";

/**
 * Lightweight dark overlay used behind text on top of video/images.
 * Implemented with stacked semi-transparent Views instead of
 * `expo-linear-gradient` so this project has zero extra native
 * dependencies to install/link. Swap in `expo-linear-gradient` later
 * if a true gradient is desired.
 */
export function LinearGradientFallback({ style }: { style?: ViewStyle }) {
  return (
    <View style={style} pointerEvents="none">
      <View style={{ flex: 1 }} />
      <View style={{ height: "55%", backgroundColor: "rgba(10,10,12,0.05)" }} />
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "45%",
          backgroundColor: "rgba(10,10,12,0.55)",
        }}
      />
    </View>
  );
}
