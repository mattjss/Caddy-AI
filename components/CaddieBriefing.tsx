import { useEffect, useRef } from "react";
import { Animated, ScrollView, Text, View } from "react-native";
import { Hole } from "../types/course";
import AudioPlayer from "./AudioPlayer";
import ZoneBadges from "./ZoneBadges";

interface Props {
  hole: Hole;
  isActive: boolean;
}

function Label({ children }: { children: string }) {
  return (
    <Text
      style={{
        fontFamily: "DMSans_700Bold",
        fontSize: 10,
        color: "#4ade80",
        letterSpacing: 2.5,
        marginBottom: 6,
      }}
    >
      {children}
    </Text>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Label>{label}</Label>
      {children}
    </View>
  );
}

function BodyText({ children }: { children: string }) {
  return (
    <Text
      style={{
        fontFamily: "Inter_400Regular",
        fontSize: 14,
        color: "#f5f0e8",
        lineHeight: 22,
      }}
    >
      {children}
    </Text>
  );
}

function Divider() {
  return (
    <View
      style={{
        height: 1,
        backgroundColor: "rgba(255,255,255,0.08)",
        marginBottom: 20,
      }}
    />
  );
}

export default function CaddieBriefing({ hole, isActive }: Props) {
  const slideAnim = useRef(new Animated.Value(40)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isActive) {
      slideAnim.setValue(40);
      fadeAnim.setValue(0);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          delay: 150,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          delay: 150,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(40);
      fadeAnim.setValue(0);
    }
  }, [isActive, hole.hole]);

  return (
    <Animated.View
      style={{
        flex: 1,
        backgroundColor: "rgba(10,20,12,0.92)",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: "hidden",
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
    >
      {/* Handle bar */}
      <View style={{ alignItems: "center", paddingTop: 10, paddingBottom: 4 }}>
        <View
          style={{
            width: 36,
            height: 4,
            borderRadius: 2,
            backgroundColor: "rgba(255,255,255,0.2)",
          }}
        />
      </View>

      {/* Caddie header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 24,
          paddingTop: 8,
          paddingBottom: 14,
          gap: 12,
        }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: "rgba(74,222,128,0.2)",
            borderWidth: 1,
            borderColor: "rgba(74,222,128,0.4)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 18 }}>⛳</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: "DMSans_700Bold",
              fontSize: 10,
              color: "#a3a89e",
              letterSpacing: 2,
            }}
          >
            YOUR CADDIE
          </Text>
          <Text
            style={{
              fontFamily: "DMSans_700Bold",
              fontSize: 13,
              color: "#f5f0e8",
            }}
          >
            Torrey Pines South
          </Text>
        </View>
        <AudioPlayer
          teeShot={hole.tee_shot}
          approach={hole.approach}
          caddieSecret={hole.caddie_secret}
          holeKey={hole.hole}
        />
      </View>

      <Divider />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
      >
        <Section label="TEE SHOT">
          <BodyText>{hole.tee_shot}</BodyText>
        </Section>

        <Section label="APPROACH">
          <BodyText>{hole.approach}</BodyText>
        </Section>

        <Section label="THE GREEN">
          <BodyText>{hole.green}</BodyText>
        </Section>

        {hole.wind_note ? (
          <Section label="WIND">
            <BodyText>{hole.wind_note}</BodyText>
          </Section>
        ) : null}

        <Divider />

        {/* Caddie Secret */}
        <View
          style={{
            backgroundColor: "rgba(74,222,128,0.06)",
            borderLeftWidth: 2,
            borderLeftColor: "#4ade80",
            borderRadius: 4,
            paddingLeft: 14,
            paddingVertical: 12,
            paddingRight: 12,
            marginBottom: 20,
          }}
        >
          <Label>CADDIE SECRET</Label>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: "#f5f0e8",
              lineHeight: 22,
              fontStyle: "italic",
            }}
          >
            {hole.caddie_secret}
          </Text>
        </View>

        <Section label="ZONES">
          <ZoneBadges safeZones={hole.safe_zones} missZones={hole.miss_zones} />
        </Section>

        {hole.amateur_mistake ? (
          <Section label="AMATEUR MISTAKE">
            <BodyText>{hole.amateur_mistake}</BodyText>
          </Section>
        ) : null}
      </ScrollView>
    </Animated.View>
  );
}
