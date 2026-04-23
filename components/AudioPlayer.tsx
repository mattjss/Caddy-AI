import * as Speech from "expo-speech";
import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, Text, View } from "react-native";

interface Props {
  teeShot: string;
  approach: string;
  caddieSecret: string;
  holeKey: number;
}

export default function AudioPlayer({ teeShot, approach, caddieSecret, holeKey }: Props) {
  const [playing, setPlaying] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    Speech.stop();
    setPlaying(false);
    scaleAnim.setValue(1);
    loopRef.current?.stop();
  }, [holeKey]);

  const startPulse = () => {
    loopRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.12, duration: 700, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    );
    loopRef.current.start();
  };

  const stopPulse = () => {
    loopRef.current?.stop();
    Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }).start();
  };

  const toggle = () => {
    if (playing) {
      Speech.stop();
      setPlaying(false);
      stopPulse();
    } else {
      const text = `Tee shot. ${teeShot}. Approach. ${approach}. Caddie secret. ${caddieSecret}`;
      Speech.speak(text, {
        rate: 0.88,
        pitch: 0.95,
        onDone: () => { setPlaying(false); stopPulse(); },
        onStopped: () => { setPlaying(false); stopPulse(); },
      });
      setPlaying(true);
      startPulse();
    }
  };

  return (
    <Pressable onPress={toggle} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
      <Animated.View
        style={{
          width: 42,
          height: 42,
          borderRadius: 21,
          backgroundColor: playing ? "#4ade80" : "rgba(255,255,255,0.15)",
          alignItems: "center",
          justifyContent: "center",
          transform: [{ scale: scaleAnim }],
        }}
      >
        <Text style={{ fontSize: 16 }}>{playing ? "⏸" : "▶"}</Text>
      </Animated.View>
      <View>
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 13,
            color: playing ? "#4ade80" : "#f5f0e8",
          }}
        >
          {playing ? "Playing..." : "Hear Your Caddie"}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 11,
            color: "#a3a89e",
            marginTop: 1,
          }}
        >
          Tee shot · Approach · Secret
        </Text>
      </View>
    </Pressable>
  );
}
