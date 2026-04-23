import { useEffect, useRef } from "react";
import { Animated } from "react-native";

interface Props {
  hole: number;
}

export default function HoleNumber({ hole }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    opacity.setValue(0);
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [hole]);

  return (
    <Animated.Text
      style={{
        position: "absolute",
        fontSize: 220,
        fontFamily: "DMSans_700Bold",
        color: "rgba(255,255,255,0.06)",
        bottom: -30,
        right: -15,
        lineHeight: 220,
        opacity,
      }}
    >
      {hole}
    </Animated.Text>
  );
}
