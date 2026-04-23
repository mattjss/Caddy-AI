import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import { Animated, View, Text } from "react-native";
import HoleNumber from "./HoleNumber";

function getGradient(par: number): [string, string, string] {
  if (par === 3) return ["#0a3535", "#0d4a2e", "#091a10"];
  if (par === 5) return ["#112e1a", "#1a3a28", "#0a1525"];
  return ["#162810", "#1e3820", "#101010"];
}

function FairwaySketch({ par }: { par: number }) {
  const isLeftDog = par === 4;
  return (
    <View
      style={{
        position: "absolute",
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: "center",
        opacity: 0.18,
      }}
    >
      <View
        style={{
          width: 52,
          height: 36,
          borderRadius: 26,
          backgroundColor: "rgba(74,222,128,0.6)",
          marginBottom: -6,
          alignSelf: isLeftDog ? "flex-start" : "center",
          marginLeft: isLeftDog ? "28%" : 0,
        }}
      />
      <View
        style={{
          width: par === 5 ? 72 : 60,
          height: par === 5 ? 160 : 120,
          borderRadius: 30,
          backgroundColor: "rgba(255,255,255,0.5)",
          transform: [{ rotate: isLeftDog ? "-8deg" : "0deg" }],
        }}
      />
      <View
        style={{
          width: 28,
          height: 14,
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.6)",
          marginTop: -6,
        }}
      />
    </View>
  );
}

interface Props {
  hole: number;
  par: number;
  yardageChampionship: number;
  yardageRegular: number;
  isActive: boolean;
}

export default function HoleVisual({
  hole,
  par,
  yardageChampionship,
  yardageRegular,
  isActive,
}: Props) {
  const colors = getGradient(par);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    if (isActive) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(16);
    }
  }, [isActive, hole]);

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={colors} style={{ flex: 1, overflow: "hidden" }}>
        <HoleNumber hole={hole} />
        <FairwaySketch par={par} />

        {/* Top-left: Hole label */}
        <Animated.View
          style={{
            position: "absolute",
            top: 56,
            left: 24,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text
            style={{
              fontFamily: "DMSans_700Bold",
              fontSize: 12,
              color: "#a3a89e",
              letterSpacing: 3,
            }}
          >
            HOLE
          </Text>
          <Text
            style={{
              fontFamily: "DMSans_700Bold",
              fontSize: 80,
              color: "#f5f0e8",
              lineHeight: 82,
              marginTop: -4,
            }}
          >
            {hole}
          </Text>
        </Animated.View>

        {/* Top-right: Par + yardage */}
        <Animated.View
          style={{
            position: "absolute",
            top: 56,
            right: 24,
            alignItems: "flex-end",
            opacity: fadeAnim,
          }}
        >
          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.12)",
              borderRadius: 14,
              paddingHorizontal: 16,
              paddingVertical: 10,
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                fontFamily: "DMSans_700Bold",
                fontSize: 11,
                color: "#a3a89e",
                letterSpacing: 1,
              }}
            >
              PAR
            </Text>
            <Text
              style={{
                fontFamily: "DMSans_700Bold",
                fontSize: 40,
                color: "#f5f0e8",
                lineHeight: 44,
              }}
            >
              {par}
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#a3a89e",
            }}
          >
            {yardageChampionship} yds
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 11,
              color: "rgba(163,168,158,0.6)",
            }}
          >
            {yardageRegular} reg
          </Text>
        </Animated.View>

        {/* Bottom gradient fade */}
        <LinearGradient
          colors={["transparent", "rgba(10,20,12,0.6)"]}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 60,
          }}
        />
      </LinearGradient>
    </View>
  );
}
