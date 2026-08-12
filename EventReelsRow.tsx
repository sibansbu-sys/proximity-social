import React, { useCallback, useRef, useState } from "react";
import { FlatList, StyleSheet, View, ViewToken } from "react-native";
import { router } from "expo-router";
import { EventReel } from "@/components/EventReel";
import { Spacing } from "@/constants/theme";
import type { ProximityEvent } from "@/types/event";

type EventReelsRowProps = {
  events: ProximityEvent[];
};

/**
 * Horizontally scrolling row of event preview reels.
 * Only the reel(s) currently visible in the viewport actually play —
 * everything else stays paused so we're not decoding a dozen videos
 * at once (see Phase 3 performance requirements).
 */
export function EventReelsRow({ events }: EventReelsRowProps) {
  const [activeId, setActiveId] = useState<string | null>(events[0]?.id ?? null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const mostVisible = viewableItems.find((v) => v.isViewable);
      if (mostVisible?.item?.id) {
        setActiveId(mostVisible.item.id as string);
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 65,
  }).current;

  const renderItem = useCallback(
    ({ item }: { item: ProximityEvent }) => (
      <EventReel
        event={item}
        isActive={item.id === activeId}
        onPress={() => router.push({ pathname: "/event/[id]", params: { id: item.id } })}
      />
    ),
    [activeId]
  );

  return (
    <FlatList
      data={events}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.container}
      ItemSeparatorComponent={() => <View style={{ width: Spacing.md }} />}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      removeClippedSubviews
      snapToInterval={undefined}
      decelerationRate="fast"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
});
