import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";

const { width: W, height: H } = Dimensions.get("window");
const MAP_H = H * 0.62;

// 18 holes laid out as an aerial course map.
// Each entry: [left%, top%, fairwayW, fairwayH, rotateDeg, par]
const HOLES: [number, number, number, number, number, number][] = [
  [0.03, 0.03, 42, 118, 7, 4],
  [0.17, 0.01, 36, 104, -8, 4],
  [0.33, 0.05, 30, 72, 14, 3],
  [0.50, 0.03, 40, 116, -4, 4],
  [0.65, 0.06, 38, 110, 11, 4],
  [0.72, 0.23, 48, 138, -11, 5],
  [0.54, 0.32, 38, 112, 6, 4],
  [0.36, 0.35, 30, 68, -10, 3],
  [0.18, 0.37, 42, 120, 3, 4],
  [0.03, 0.43, 40, 110, -5, 4],
  [0.17, 0.57, 38, 106, 9, 4],
  [0.34, 0.59, 28, 66, -13, 3],
  [0.50, 0.55, 48, 136, 5, 5],
  [0.66, 0.59, 40, 112, -7, 4],
  [0.74, 0.71, 38, 108, 13, 4],
  [0.55, 0.77, 38, 106, -3, 4],
  [0.35, 0.77, 30, 70, 11, 4],
  [0.17, 0.73, 48, 136, -6, 5],
];

// Cliff edge / ocean on the right side
function OceanEdge() {
  return (
    <>
      <View
        style={{
          position: "absolute",
          right: -20,
          top: 0,
          bottom: 0,
          width: W * 0.14,
          backgroundColor: "rgba(8, 28, 60, 0.55)",
          borderTopLeftRadius: 40,
          borderBottomLeftRadius: 60,
        }}
      />
      {/* Cliff line */}
      <View
        style={{
          position: "absolute",
          right: W * 0.12,
          top: 0,
          bottom: 0,
          width: 1.5,
          backgroundColor: "rgba(74, 222, 128, 0.15)",
        }}
      />
    </>
  );
}

// Water hazard (pond/creek area)
function WaterHazard() {
  return (
    <View
      style={{
        position: "absolute",
        left: W * 0.42,
        top: MAP_H * 0.45,
        width: 52,
        height: 32,
        borderRadius: 16,
        backgroundColor: "rgba(20, 60, 120, 0.45)",
        transform: [{ rotate: "-20deg" }],
      }}
    />
  );
}

// Sand bunkers
const BUNKERS: [number, number, number][] = [
  [0.28, 0.12, 14],
  [0.46, 0.18, 12],
  [0.61, 0.4, 16],
  [0.22, 0.52, 13],
  [0.7, 0.65, 14],
  [0.42, 0.72, 12],
];

function Bunkers() {
  return (
    <>
      {BUNKERS.map(([lp, tp, size], i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            left: W * lp,
            top: MAP_H * tp,
            width: size,
            height: size * 0.7,
            borderRadius: size,
            backgroundColor: "rgba(194, 165, 90, 0.28)",
          }}
        />
      ))}
    </>
  );
}

function Hole({
  left,
  top,
  fw,
  fh,
  rot,
  par,
}: {
  left: number;
  top: number;
  fw: number;
  fh: number;
  rot: number;
  par: number;
}) {
  const isPar3 = par === 3;
  const isPar5 = par === 5;
  const greenW = isPar3 ? fw * 0.88 : fw * 0.78;
  const greenH = greenW * 0.65;
  const greenOpacity = isPar3 ? 0.55 : isPar5 ? 0.38 : 0.42;

  return (
    <View
      style={{
        position: "absolute",
        left,
        top,
        width: fw,
        height: fh,
        transform: [{ rotate: `${rot}deg` }],
        alignItems: "center",
      }}
    >
      {/* Green */}
      <View
        style={{
          width: greenW,
          height: greenH,
          borderRadius: greenH / 2,
          backgroundColor: `rgba(74,222,128,${greenOpacity})`,
          shadowColor: "#4ade80",
          shadowOpacity: 0.5,
          shadowRadius: 6,
          elevation: 4,
          marginBottom: -3,
        }}
      />
      {/* Fairway */}
      <View
        style={{
          width: isPar3 ? fw * 0.52 : fw * 0.62,
          flex: 1,
          borderRadius: 6,
          backgroundColor: isPar5
            ? "rgba(20,72,40,0.8)"
            : isPar3
            ? "rgba(16,65,36,0.75)"
            : "rgba(22,78,44,0.78)",
        }}
      />
      {/* Tee box */}
      <View
        style={{
          width: fw * 0.48,
          height: 9,
          borderRadius: 3,
          backgroundColor: "rgba(255,255,255,0.1)",
          marginTop: -2,
        }}
      />
    </View>
  );
}

// Grid lines (subtle yardage grid feel)
function GridOverlay() {
  const cols = 6;
  const rows = 8;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: cols }).map((_, i) => (
        <View
          key={`c${i}`}
          style={{
            position: "absolute",
            left: (W / cols) * i,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: "rgba(255,255,255,0.03)",
          }}
        />
      ))}
      {Array.from({ length: rows }).map((_, i) => (
        <View
          key={`r${i}`}
          style={{
            position: "absolute",
            top: (MAP_H / rows) * i,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: "rgba(255,255,255,0.03)",
          }}
        />
      ))}
    </View>
  );
}

export default function DroneView() {
  const scaleAnim = useRef(new Animated.Value(1.18)).current;
  const breatheAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(-1.5)).current;

  useEffect(() => {
    // Pull-back entrance
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 2400,
      useNativeDriver: true,
    }).start();

    // Slow rotation stabilise
    Animated.timing(rotateAnim, {
      toValue: 0,
      duration: 3000,
      useNativeDriver: true,
    }).start();

    // Gentle hover breathe
    Animated.loop(
      Animated.sequence([
        Animated.timing(breatheAnim, {
          toValue: 1.025,
          duration: 3500,
          useNativeDriver: true,
        }),
        Animated.timing(breatheAnim, {
          toValue: 1,
          duration: 3500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [-1.5, 0],
    outputRange: ["-1.5deg", "0deg"],
  });

  return (
    <View style={{ width: W, height: MAP_H, overflow: "hidden" }}>
      <LinearGradient
        colors={["#061412", "#0a2218", "#081a10"]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        style={{
          ...StyleSheet.absoluteFillObject,
          transform: [
            { scale: Animated.multiply(scaleAnim, breatheAnim) },
            { rotate },
          ],
        }}
      >
        <OceanEdge />
        <WaterHazard />
        <Bunkers />
        {HOLES.map(([lp, tp, fw, fh, rot, par], i) => (
          <Hole
            key={i}
            left={W * lp}
            top={MAP_H * tp}
            fw={fw}
            fh={fh}
            rot={rot}
            par={par}
          />
        ))}
        <GridOverlay />
      </Animated.View>

      {/* Vignette overlay */}
      <LinearGradient
        colors={[
          "rgba(6,20,18,0.6)",
          "transparent",
          "transparent",
          "rgba(6,20,18,0.85)",
        ]}
        locations={[0, 0.2, 0.7, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      {/* Left vignette */}
      <LinearGradient
        colors={["rgba(6,20,18,0.5)", "transparent"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 0.2, y: 0.5 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
    </View>
  );
}
