import { Ionicons } from "@expo/vector-icons";
import FullWidthBtn from "@Components/Common/BTN/FullWidthBtn";
import { Image, useImage } from "expo-image";
import { router } from "expo-router";
import { useEffect } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from "react-native";
import { useAppDispatch, useAppSelector } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";

const PermissionsScreen = () => {
  const logo = useImage(require("../../assets/BusIcons/loginScreen.png"));
  const dispatch = useAppDispatch();
  const locationAccess = useAppSelector((state) => state.userLocation.userLocationAccess);

  useEffect(() => {
    dispatch(callUserLocationAccessService());
  }, [dispatch]);

  const handleLocationPress = () => {
    dispatch(callUserLocationAccessService());
  };

  const onRejectionAccessPrsHandler = () => {
    router.navigate("/(Tabs)");
  };

  const onFullFilledPrsHandler = () => {
    router.navigate("/(Tabs)");
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <Image source={logo} style={{ width: "100%", height: 460 }} contentFit="cover" />
        <View className="-mt-96 flex-1 items-center justify-center px-6 pb-6">
          <View className="w-full">
            <View className="mb-4">
              <Text className="text-3xl font-bold text-[#392475] text-center">Set up your ride</Text>
              <Text className="text-slate-500 text-center my-2 leading-relaxed">
                A little setup for an easier journey.
              </Text>
            </View>

            <View className="w-full max-w-md mb-4 border border-slate-200 bg-white rounded-3xl p-4 shadow-sm">
              <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center gap-2">
                  <Text className="text-lg font-bold text-[#241B38]">📍 Location</Text>
                  {locationAccess.status === "FULFILLED" ? (
                    <Text className="text-xs font-bold text-green-600 uppercase">Enabled</Text>
                  ) : (
                    <Text className="text-xs font-bold text-slate-500 uppercase">
                      {locationAccess.status === "REJECTED" ? "Not allowed" : "Not enabled"}
                    </Text>
                  )}
                </View>
                {locationAccess.status === "REJECTED" ? (
                  <Text className="text-sm font-medium text-blue-600 underline">Open Settings</Text>
                ) : null}
              </View>
              <View className="h-px bg-slate-100 mb-2" />
              <Text className="text-sm text-slate-600 leading-relaxed">
                Find nearby stops and centre the map on your location. Only while using the app.
              </Text>

              <View className="mt-3">
                {locationAccess.status === "FULFILLED" ? (
                  <View className="w-full py-3 bg-[#E7F7DF] rounded-xl border border-[#B4F34B] flex-row items-center gap-2 px-3">
                    <Text className="text-sm font-medium text-[#1D6F21]">✓ Location is enabled</Text>
                  </View>
                ) : locationAccess.status === "PENDING" ? (
                  <View className="w-full py-3 bg-[#E7F7DF] rounded-xl border border-[#B4F34B] flex-row items-center gap-2 px-3">
                    <Text className="text-sm font-medium text-brandColor ">✓ Fetching your location ...!</Text>
                    <Ionicons name="refresh-circle" className="animate-spin text-right ml-48" size={24} color={"red"} />
                  </View>
                ) : (
                  <FullWidthBtn text="Enable location" onPress={handleLocationPress} />
                )}
              </View>
            </View>

            <View className="w-full mt-3 flex-column items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider py-1">
              <View>
                <Text>You’re in control.</Text>
              </View>
              <View>
                <Text>Change this anytime in your device settings.</Text>
              </View>
            </View>

            {locationAccess.status === "FULFILLED" && (
              <View className="w-full mt-2 mb-2">
                <FullWidthBtn text="Continue " onPress={onFullFilledPrsHandler} />
              </View>
            )}

            {locationAccess.status === "REJECTED" && (
              <View className="w-full mt-2 mb-2">
                <FullWidthBtn text="Continue without location" onPress={onRejectionAccessPrsHandler} />
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default PermissionsScreen;
