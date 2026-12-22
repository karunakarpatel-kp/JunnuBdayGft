import { View, StatusBar, Platform } from "react-native";
import { SplashScreen, Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";

import centralStore from "../../Store/CentralStore";
import "../../global.css";
import { useCallback, useEffect, useState } from "react";
import SplashScreenUI from "@Components/SplashScreen/SplashScreenUI";

if (Platform.OS !== "web") {
  SplashScreen.preventAutoHideAsync().catch(console.warn);
}

const RootLayoutNav = () => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [splashReady, setSplashReady] = useState(false);
  const handleSplashReady = useCallback(() => setSplashReady(true), []);

  useEffect(() => {
    if (!splashReady) return;
    if (Platform.OS !== "web") SplashScreen.hide();
    const timeOut = setTimeout(() => {
      setIsLoaded(true);
    }, 3000);
    return () => clearTimeout(timeOut);
  }, [splashReady]);

  return (
    <SafeAreaProvider>
      <Provider store={centralStore}>
        <View className="flex-1">
          <StatusBar barStyle={isLoaded ? "light-content" : "dark-content"} />
          {!isLoaded ? (
            <SplashScreenUI onReady={handleSplashReady} />
          ) : (
            <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="Login" options={{ headerShown: false }} />
              <Stack.Screen name="Permissions" options={{ headerShown: false }} />
              <Stack.Screen name="(Tabs)" options={{ headerShown: false }} />
            </Stack>
          )}
        </View>
      </Provider>
    </SafeAreaProvider>
  );
};

export default function RootLayout() {
  return <RootLayoutNav />;
}
