import type { NativeStackNavigationOptions } from "expo-router/native-stack";
import { Platform } from "react-native";

import { platformStackOptions } from "@/components/native";

import { useThemeColors } from "./theme";

/** Options for the Stack inside a tab: the native header with a large title on the app's ground. */
export function useTabStackOptions(): NativeStackNavigationOptions {
  const colors = useThemeColors();
  return {
    ...platformStackOptions,
    headerShown: true,
    headerLargeTitleEnabled: true,
    headerShadowVisible: false,
    headerTintColor: colors.primary,
    headerTitleStyle: { color: colors.foreground },
    headerLargeTitleStyle: { color: colors.foreground },
    headerStyle: Platform.OS === "web" ? { backgroundColor: colors.background } : undefined,
    contentStyle: { backgroundColor: colors.background },
  };
}
