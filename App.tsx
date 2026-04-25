import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { DMSans_500Medium, DMSans_700Bold } from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";
import { useState } from "react";
import { ActivityIndicator, Animated, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import OnboardingScreen from "./components/onboarding/OnboardingScreen";
import Index from "./app/index";

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    DMSans_700Bold,
    DMSans_500Medium,
  });

  const [onboardingDone, setOnboardingDone] = useState(false);

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#061412",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator color="#4ade80" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      {onboardingDone ? (
        <Index />
      ) : (
        <OnboardingScreen onComplete={() => setOnboardingDone(true)} />
      )}
    </SafeAreaProvider>
  );
}
