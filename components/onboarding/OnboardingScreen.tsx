import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DroneView from "./DroneView";

const { width: W } = Dimensions.get("window");

interface Props {
  onComplete: () => void;
}

// ─── Slide 1: The Course ────────────────────────────────────────────────────

function SlideOne() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        delay: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.slide}>
      <DroneView />

      {/* Coordinate badge */}
      <Animated.View
        style={[
          styles.coordBadge,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.coordText}>32.8901° N  117.2521° W</Text>
        <View style={styles.coordDot} />
        <Text style={styles.coordText}>La Jolla, California</Text>
      </Animated.View>

      {/* Bottom text block */}
      <Animated.View
        style={[
          styles.slideTextBlock,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.eyebrow}>TORREY PINES SOUTH</Text>
        <Text style={styles.headline}>Caddy AI</Text>
        <Text style={styles.tagline}>
          18 holes. Expert strategy.{"\n"}Voice of a PGA Tour looper.
        </Text>
      </Animated.View>
    </View>
  );
}

// ─── Slide 2: The Experience ─────────────────────────────────────────────────

const FEATURES = [
  {
    icon: "⛳",
    label: "Hole-by-hole strategy",
    detail: "Tee shot, approach, green reads — the full picture.",
  },
  {
    icon: "🤫",
    label: "Caddie secrets",
    detail: "What only the loopers know. The stuff not in any yardage book.",
  },
  {
    icon: "🎙",
    label: "Voice briefings",
    detail: "Tap play. Your caddie talks. Eyes stay on the course.",
  },
  {
    icon: "🎯",
    label: "Miss zones & safe zones",
    detail: "Colour-coded strategy. Know exactly where not to miss.",
  },
];

function SlideTwo() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      delay: 200,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={[styles.slide, { backgroundColor: "#061412" }]}>
      <LinearGradient
        colors={["#061412", "#091e14"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Large background watermark */}
      <Text style={styles.watermark}>18</Text>

      <Animated.View style={[styles.slideTwoContent, { opacity: fadeAnim }]}>
        <Text style={styles.eyebrow}>THE EXPERIENCE</Text>
        <Text style={[styles.headline, { fontSize: 36, marginBottom: 32 }]}>
          Your caddie,{"\n"}every hole.
        </Text>

        {FEATURES.map((f) => (
          <View key={f.label} style={styles.featureRow}>
            <View style={styles.featureIconWrap}>
              <Text style={{ fontSize: 20 }}>{f.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.featureLabel}>{f.label}</Text>
              <Text style={styles.featureDetail}>{f.detail}</Text>
            </View>
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

// ─── Slide 3: Begin Round ────────────────────────────────────────────────────

function SlideThree({ onComplete }: { onComplete: () => void }) {
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 60,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={[styles.slide, { backgroundColor: "#061412" }]}>
      <LinearGradient
        colors={["#061412", "#0a2218", "#061412"]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        style={[
          styles.slideThreeContent,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        {/* Course badge */}
        <View style={styles.courseBadge}>
          <Text style={styles.courseBadgeText}>PAR 72  ·  18 HOLES  ·  7,500+ YDS</Text>
        </View>

        <Text style={[styles.eyebrow, { marginTop: 24 }]}>READY TO PLAY</Text>
        <Text style={[styles.headline, { fontSize: 40, marginBottom: 8 }]}>
          Torrey Pines{"\n"}South Course
        </Text>
        <Text style={[styles.tagline, { marginBottom: 48 }]}>
          La Jolla, California
        </Text>

        {/* Swipe hint */}
        <View style={styles.hintRow}>
          <View style={styles.hintPill}>
            <Text style={styles.hintText}>← → Swipe holes</Text>
          </View>
          <View style={styles.hintPill}>
            <Text style={styles.hintText}>▶ Hear caddie</Text>
          </View>
        </View>

        {/* CTA */}
        <Pressable onPress={onComplete} style={({ pressed }) => [
          styles.ctaButton,
          pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
        ]}>
          <LinearGradient
            colors={["#4ade80", "#22c55e"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ctaGradient}
          >
            <Text style={styles.ctaText}>Begin Round  →</Text>
          </LinearGradient>
        </Pressable>

        <Text style={styles.ctaSubtext}>Hole 1 · Par 4 · 452 yards</Text>
      </Animated.View>
    </View>
  );
}

// ─── Main Onboarding Shell ────────────────────────────────────────────────────

export default function OnboardingScreen({ onComplete }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setActiveIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const goNext = () => {
    if (activeIndex < 2) {
      listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    }
  };

  const slides = [
    <SlideOne key="one" />,
    <SlideTwo key="two" />,
    <SlideThree key="three" onComplete={onComplete} />,
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#061412" }}>
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => <View style={{ width: W, flex: 1 }}>{item}</View>}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        getItemLayout={(_, index) => ({ length: W, offset: W * index, index })}
        scrollEnabled
      />

      {/* Bottom nav row */}
      <View style={[styles.navRow, { paddingBottom: insets.bottom + 20 }]}>
        {/* Dots */}
        <View style={styles.dots}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === activeIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        {/* Next button — hidden on last slide */}
        {activeIndex < 2 ? (
          <Pressable onPress={goNext} style={styles.nextBtn}>
            <Text style={styles.nextBtnText}>Next  →</Text>
          </Pressable>
        ) : (
          <View style={{ width: 80 }} />
        )}
      </View>

      {/* Skip — top right, slides 0 & 1 only */}
      {activeIndex < 2 && (
        <Pressable
          onPress={onComplete}
          style={[styles.skipBtn, { top: insets.top + 16 }]}
        >
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      )}
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  slide: {
    width: W,
    flex: 1,
  },

  // Slide 1
  coordBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 8,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.2)",
    backgroundColor: "rgba(74,222,128,0.05)",
  },
  coordDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#4ade80",
  },
  coordText: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "#a3a89e",
    letterSpacing: 0.5,
  },
  slideTextBlock: {
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 8,
  },

  // Slide 2
  slideTwoContent: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 60,
    justifyContent: "center",
  },
  watermark: {
    position: "absolute",
    fontSize: 280,
    fontFamily: "DMSans_700Bold",
    color: "rgba(255,255,255,0.03)",
    right: -30,
    bottom: -40,
    lineHeight: 280,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    marginBottom: 24,
  },
  featureIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(74,222,128,0.1)",
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  featureLabel: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    color: "#f5f0e8",
    marginBottom: 2,
  },
  featureDetail: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: "#a3a89e",
    lineHeight: 19,
  },

  // Slide 3
  slideThreeContent: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "center",
    paddingBottom: 40,
  },
  courseBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "rgba(74,222,128,0.1)",
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.25)",
  },
  courseBadgeText: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "#4ade80",
    letterSpacing: 1.5,
  },
  hintRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 36,
  },
  hintPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  hintText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: "#a3a89e",
  },
  ctaButton: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
  },
  ctaGradient: {
    paddingVertical: 18,
    alignItems: "center",
  },
  ctaText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 18,
    color: "#061412",
    letterSpacing: 0.3,
  },
  ctaSubtext: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: "#a3a89e",
    textAlign: "center",
    letterSpacing: 0.5,
  },

  // Common
  eyebrow: {
    fontFamily: "DMSans_700Bold",
    fontSize: 11,
    color: "#4ade80",
    letterSpacing: 3,
    marginBottom: 8,
  },
  headline: {
    fontFamily: "DMSans_700Bold",
    fontSize: 44,
    color: "#f5f0e8",
    lineHeight: 50,
    marginBottom: 12,
  },
  tagline: {
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    color: "#a3a89e",
    lineHeight: 24,
  },

  // Nav
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 28,
    paddingTop: 12,
    backgroundColor: "#061412",
  },
  dots: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  dot: {
    height: 3,
    borderRadius: 2,
  },
  dotActive: {
    width: 20,
    backgroundColor: "#4ade80",
  },
  dotInactive: {
    width: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  nextBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  nextBtnText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 14,
    color: "#f5f0e8",
  },
  skipBtn: {
    position: "absolute",
    right: 24,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  skipText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: "#a3a89e",
  },
});
