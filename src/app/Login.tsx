import { Ionicons } from "@expo/vector-icons";
import FullWidthBtn from "@Components/Common/BTN/FullWidthBtn";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from "react-native";

const loginScreenImage = require("../../assets/BusIcons/loginScreen.png");

const LoginScreen = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const onSendOTPBtnPrsHandler = () => {
    setIsLoading(true);
    const timeOut = setTimeout(() => {
      router.navigate("/Permissions");
    }, 6000);
    return () => clearTimeout(timeOut);
  };

  // Remove it after working on SplashScreen UI...
  // useEffect(() => {
  //   router.navigate("/SplashScreen");
  // }, []);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <Image source={loginScreenImage} style={{ width: "100%", height: 460 }} contentFit="cover" />
        <View className="flex-1 bg-white px-4 py-4 -mt-[150px] border border-slate-200  rounded-t-3xl ">
          <View className="my-2 mt-2">
            <Text className="text-4xl font-bold text-brandColor">Sign in</Text>
            <Text className="text-base text-slate-500 font-semibold my-2">
              Track TGSRTC buses and get live arrival times.
            </Text>
          </View>
          <View className="my-3">
            <Text className="text-lg font-semibold py-2 pl-1">Mobile Number</Text>
            <View className="flex-row mb-2 bg-slate-100 rounded-lg items-center px-2">
              <View className="justify-center py-4 pr-3 border-r border-slate-300">
                <Text className="text-lg font-semibold px-2">+91</Text>
              </View>
              <View className="flex-1">
                <TextInput
                  className="text-lg px-3 py-4 text-black"
                  placeholder="Enter mobile number"
                  placeholderTextColor="#666"
                  keyboardType="number-pad"
                  maxLength={10}
                />
              </View>
              <View className="justify-center pl-2 pr-1">
                <Ionicons name="checkmark-circle" size={24} color="green" />
              </View>
            </View>
          </View>
          <View className="mt-4 mb-8">
            <FullWidthBtn text="Send OTP" onPress={onSendOTPBtnPrsHandler} isLoading={isLoading} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
