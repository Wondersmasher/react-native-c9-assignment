import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

// export const unstable_settings = {
//   anchor: "(tabs)",
// };

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen
          name='index'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='login'
          options={{
            headerShown: true,
            headerTitleStyle: { color: "white" },
            headerTitle: "Welcome Back",
            headerStyle: {
              backgroundColor: "black",
            },
          }}
        />
        <Stack.Screen
          name='about'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='dashboard'
          options={{
            headerShown: true,
            headerTitleStyle: { color: "white" },
            headerTitle: "Dashboard",
            headerStyle: {
              backgroundColor: "black",
            },
            headerRight: () => <Text>Logout</Text>,
            headerBackVisible: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name='profile'
          options={{
            headerShown: true,
            headerTitleStyle: { color: "black" },
            headerTitle: "Profile",
            headerStyle: {
              backgroundColor: "white",
            },
          }}
        />
        <Stack.Screen
          name='settings'
          options={{
            headerShown: true,
            headerTitle: "Settings",
          }}
        />
        <Stack.Screen
          name='about'
          options={{
            headerShown: true,
            headerBackVisible:false,
            headerTitleStyle: { color: "black" },
            headerTitle: "Profile",
            headerStyle: {
              backgroundColor: "white",
            },
          }}
        />
      </Stack>
      <StatusBar style='auto' />
    </ThemeProvider>
  );
}
