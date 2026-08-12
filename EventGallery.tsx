import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Colors, Radius, Spacing } from "@/constants/theme";

type EventGalleryProps = {
  images: string[];
};

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const GAP = Spacing.sm;
const COLUMN_COUNT = 3;
const TILE_SIZE = (SCREEN_WIDTH - Spacing.lg * 2 - GAP * (COLUMN_COUNT - 1)) / COLUMN_COUNT;

export function EventGallery({ images }: EventGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images || images.length === 0) {
    return <Text style={styles.empty}>No photos yet.</Text>;
  }

  return (
    <>
      <View style={styles.grid}>
        {images.map((uri, i) => (
          <Pressable key={uri + i} onPress={() => setSelectedIndex(i)}>
            <Image source={{ uri }} style={styles.tile} />
          </Pressable>
        ))}
      </View>

      <Modal
        visible={selectedIndex !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedIndex(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.closeArea} onPress={() => setSelectedIndex(null)} />
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentOffset={{ x: (selectedIndex ?? 0) * SCREEN_WIDTH, y: 0 }}
          >
            {images.map((uri, i) => (
              <View key={uri + i} style={styles.fullImageWrap}>
                <Image source={{ uri }} style={styles.fullImage} resizeMode="contain" />
              </View>
            ))}
          </ScrollView>
          <Pressable style={styles.closeButton} onPress={() => setSelectedIndex(null)}>
            <Text style={styles.closeButtonText}>Close</Text>
          </Pressable>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GAP,
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surfaceMuted,
  },
  empty: {
    color: Colors.textTertiary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.92)",
    justifyContent: "center",
  },
  closeArea: {
    ...StyleSheet.absoluteFillObject,
  },
  fullImageWrap: {
    width: SCREEN_WIDTH,
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: SCREEN_WIDTH,
    height: "80%",
  },
  closeButton: {
    position: "absolute",
    top: 56,
    right: Spacing.lg,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },
  closeButtonText: {
    color: Colors.white,
    fontWeight: "600",
  },
});
