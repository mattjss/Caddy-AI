import { ScrollView, Text, View } from "react-native";

interface Props {
  safeZones: string[];
  missZones: string[];
}

function Badge({ label, type }: { label: string; type: "safe" | "miss" }) {
  const isSafe = type === "safe";
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: isSafe
          ? "rgba(74,222,128,0.15)"
          : "rgba(248,113,113,0.15)",
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
        marginRight: 6,
        marginBottom: 6,
        borderWidth: 1,
        borderColor: isSafe ? "rgba(74,222,128,0.3)" : "rgba(248,113,113,0.3)",
      }}
    >
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: 3,
          backgroundColor: isSafe ? "#4ade80" : "#f87171",
          marginRight: 5,
        }}
      />
      <Text
        style={{
          fontFamily: "Inter_400Regular",
          fontSize: 11,
          color: isSafe ? "#4ade80" : "#f87171",
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function ZoneBadges({ safeZones, missZones }: Props) {
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 4 }}
      >
        {safeZones.map((z, i) => (
          <Badge key={`safe-${i}`} label={z} type="safe" />
        ))}
        {missZones.map((z, i) => (
          <Badge key={`miss-${i}`} label={z} type="miss" />
        ))}
      </ScrollView>
    </View>
  );
}
