import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from "react-native";
import { useCallback, useRef, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Hole } from "../types/course";
import HoleCard from "./HoleCard";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface Props {
  holes: Hole[];
}

export default function FlipbookView({ holes }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const insets = useSafeAreaInsets();

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setActiveIndex(viewableItems[0].index ?? 0);
      }
    },
    []
  );

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 50 });

  return (
    <View style={styles.container}>
      <FlatList
        data={holes}
        keyExtractor={(h) => String(h.hole)}
        renderItem={({ item, index }) => (
          <View style={{ width: SCREEN_WIDTH, flex: 1 }}>
            <HoleCard hole={item} isActive={index === activeIndex} />
          </View>
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig.current}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
        initialNumToRender={2}
        maxToRenderPerBatch={3}
        windowSize={5}
      />

      {/* Hole counter */}
      <View style={[styles.counter, { top: insets.top + 12 }]} pointerEvents="none">
        <Text style={styles.counterText}>
          {activeIndex + 1} / {holes.length}
        </Text>
      </View>

      {/* Progress dots */}
      <View
        style={[styles.dotsContainer, { bottom: insets.bottom + 8 }]}
        pointerEvents="none"
      >
        {holes.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === activeIndex ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#091a10" },
  counter: {
    position: "absolute",
    right: 20,
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  counterText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
  },
  dotsContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  dot: {
    height: 3,
    borderRadius: 2,
  },
  dotActive: {
    width: 16,
    backgroundColor: "#4ade80",
  },
  dotInactive: {
    width: 4,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
});
