# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`caddy-ai` is an AI-powered golf caddie app built with Expo (SDK 54) and React Native. Course data lives in `assets/data/` as JSON files (e.g. `Torrey Pines South Jason.json`), each containing hole-by-hole strategy, caddie secrets, miss zones, and image prompts for up to 18 holes.

## Commands

```bash
npx expo start          # Start dev server (opens Expo Go / simulator)
npx expo start --ios    # Run directly in iOS simulator
npx expo start --android
```

There are no tests or a linter configured yet.

## Stack & Configuration

- **Expo SDK 54**, React Native 0.81, React 19, **New Architecture enabled** (`newArchEnabled: true`)
- **NativeWind v4** for styling — use Tailwind class names via the `className` prop. Global CSS entry point is `global.css` (imported in `index.ts`). Config in `tailwind.config.js`.
- **react-native-reanimated v4** — Babel plugin is already wired in `babel.config.js`. Import from `react-native-reanimated`.
- **react-native-gesture-handler** — wrap the root with `GestureHandlerRootView` when using gestures.
- **expo-linear-gradient**, **expo-font**, **expo-speech** available.
- **@expo-google-fonts/inter** and **@expo-google-fonts/dm-sans** for typography.

## NativeWind Usage

```tsx
// className works on all RN core components
<View className="flex-1 bg-white items-center" />
<Text className="text-lg font-bold text-green-800" />
```

Do not mix NativeWind `className` with `StyleSheet.create` on the same component — pick one.

## Course Data Schema

Each file in `assets/data/` follows this shape:

```ts
{
  course: string;
  location: string;
  designer: string;
  par: number;
  holes: Array<{
    hole: number;
    par: number;
    yardage_championship: number;
    yardage_regular: number;
    name: string | null;
    tee_shot: string;
    approach: string;
    green: string;
    miss_zones: string[];
    safe_zones: string[];
    wind_note: string;
    amateur_mistake: string;
    caddie_secret: string;
    image_prompt: string;
  }>;
}
```
