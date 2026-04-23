import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from "react-native";
import { COURSES } from "../data/courses";
import { Course } from "../types/course";

interface Props {
  onSelectCourse: (course: Course) => void;
}

function CourseCard({
  course,
  onPress,
}: {
  course: Course;
  onPress: () => void;
}) {
  const holesCount = course.holes.length;

  return (
    <Pressable
      onPress={onPress}
      className="mx-4 mb-4 rounded-2xl overflow-hidden active:opacity-80"
    >
      <LinearGradient
        colors={["#1a3a2a", "#2d5a3d"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-5"
      >
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1 mr-3">
            <Text className="text-white text-xl font-bold leading-tight">
              {course.course}
            </Text>
            <Text className="text-green-300 text-sm mt-1">
              {course.location}
            </Text>
          </View>
          <View className="bg-white/20 rounded-xl px-3 py-2 items-center">
            <Text className="text-white text-xs font-medium">PAR</Text>
            <Text className="text-white text-2xl font-bold leading-tight">
              {course.par}
            </Text>
          </View>
        </View>

        <View className="h-px bg-white/20 mb-3" />

        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center gap-4">
            <View>
              <Text className="text-green-300 text-xs">Holes</Text>
              <Text className="text-white text-base font-semibold">
                {holesCount}
              </Text>
            </View>
            <View>
              <Text className="text-green-300 text-xs">Designer</Text>
              <Text
                className="text-white text-base font-semibold"
                numberOfLines={1}
              >
                {course.designer.split(",")[0]}
              </Text>
            </View>
          </View>
          <View className="bg-white/15 rounded-full px-4 py-2">
            <Text className="text-white text-sm font-semibold">
              Start Round →
            </Text>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

export default function CourseSelectionScreen({ onSelectCourse }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="dark" />

      <View className="px-4 pt-6 pb-4">
        <Text className="text-3xl font-bold text-gray-900">Caddy AI</Text>
        <Text className="text-gray-500 mt-1 text-base">
          Select a course to begin your round
        </Text>
      </View>

      <Text className="px-4 mb-3 text-xs font-semibold text-gray-400 uppercase tracking-widest">
        Available Courses
      </Text>

      <FlatList
        data={COURSES}
        keyExtractor={(item) => item.course}
        renderItem={({ item }) => (
          <CourseCard course={item} onPress={() => onSelectCourse(item)} />
        )}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
