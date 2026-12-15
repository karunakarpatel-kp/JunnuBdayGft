import { View, StatusBar } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";

import centralStore from "../../Store/CentralStore";
import "../../global.css";

const RootLayoutNav = () => {
  return (
    <SafeAreaProvider>
      <Provider store={centralStore}>
        <View className="flex-1">
          <StatusBar barStyle="light-content" />
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="Login" options={{ headerShown: false }} />
            <Stack.Screen name="Permissions" options={{ headerShown: false }} />
            <Stack.Screen name="(Tabs)" options={{ headerShown: false }} />
          </Stack>
        </View>
      </Provider>
    </SafeAreaProvider>
  );
};

export default function RootLayout() {
  return <RootLayoutNav />;
}
