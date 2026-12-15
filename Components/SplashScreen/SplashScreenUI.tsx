import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { View, Text } from "react-native";
import { useEffect, useState } from "react";

const brandImage = require("../../assets/Designs/BrandLogo.png");
const splashBus = require("../../assets/Designs/SplashBus.png");

const SplashScreenUI = ({ onReady }: { onReady: () => void }) => {
  const [laidOut, setLaidOut] = useState(false);
  const [brandReady, setBrandReady] = useState(false);
  const [busReady, setBusReady] = useState(false);

  useEffect(() => {
    if (laidOut && brandReady && busReady) onReady();
  }, [laidOut, brandReady, busReady, onReady]);

  useEffect(() => {
    if (!laidOut) return;
    // Allow startup to continue even if an image never finishes loading.
    const timeout = setTimeout(onReady, 5000);
    return () => clearTimeout(timeout);
  }, [laidOut, onReady]);

  return (
    <View className="flex-1 border border-red-400 bg-white" onLayout={() => setLaidOut(true)}>
      <StatusBar style="dark" />
      <View className="flex-1  mt-8 p-10 ">
        <Image
          source={brandImage}
          style={{ width: "100%", height: "100%" }}
          contentFit="contain"
          onDisplay={() => setBrandReady(true)}
          onError={() => setBrandReady(true)}
        />
      </View>
      <View className="flex-1 p-10 -mt-8">
        <Image
          source={splashBus}
          style={{ width: "100%", height: "100%" }}
          contentFit="contain"
          onDisplay={() => setBusReady(true)}
          onError={() => setBusReady(true)}
        />
      </View>
      <View className="flex-1 pt-8">
        <View className="">
          <Text className="text-brandColor text-4xl font-semibold text-center">Ride with confidence.</Text>
        </View>
        <View className="pt-3 pb-5">
          <Text className="text-xl font-semibold text-center text-slate-400">
            Follow live buses, nearby stops and local updates.
          </Text>
        </View>
        <View className="pt-10">
          <Text className="text-base font-semibold text-center text-green-600">
            LIVE LOCATION | NEARBY STOPS | RIDER UPDATES
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SplashScreenUI;
