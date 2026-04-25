import { View, Text } from "react-native";
import FlipbookView from "../components/FlipbookView";
import { Course } from "../types/course";

const courseData = require("../assets/data/torrey-pines-south.json") as Course;

export default function Index() {
  if (!courseData?.holes?.length) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#091a10" }}>
        <Text style={{ color: "#f5f0e8" }}>No course data found.</Text>
      </View>
    );
  }

  return <FlipbookView holes={courseData.holes} />;
}
