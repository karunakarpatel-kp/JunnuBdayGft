import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";

import { Pressable, StatusBar, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

const HeaderTitleComponent = () => {
  return (
    <View className="flex flex-row gap-2 border-0 border-white ">
      <View className="">
        <Text className="text-white text-center pl-0 pr-2">
          <Ionicons name="train-outline" size={43} color="white" />
        </Text>
      </View>
      <View className="">
        <Text className="text-white font-semibold text-xl">
          Where Is My Bus
        </Text>
        <Text className="text-white text-sm">This is custom app</Text>
      </View>
    </View>
  );
};

const onNotificationPressHandler = () => {
  alert("Clicked On Notification Icon");
};
const onProfilePressHandler = () => {
  alert("Clicked on Profile Icon");
};

const HeaderRightComponent = (props: any) => {
  const { tintColor } = props;
  return (
    <View className="flex-row gap-6">
      <Pressable onPress={onNotificationPressHandler}>
        <Ionicons
          name="notifications-circle-outline"
          size={28}
          color={tintColor}
        />
      </Pressable>
      <Pressable onPress={onProfilePressHandler}>
        <Ionicons name="person-circle-outline" size={28} color={tintColor} />
      </Pressable>
    </View>
  );
};

const HomeScreenLayout = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="default" />
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: true,
            headerTitle: () => <HeaderTitleComponent />,
            headerRight: (props: any) => (
              <HeaderRightComponent tintColor={props.tintColor} />
            ),
            headerStyle: {
              backgroundColor: "#392474",
            },
            headerTintColor: "#ffff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        />
        <Stack.Screen
          name="Bus/busId"
          options={{
            title: "Bus Id",
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="Route/route"
          options={{
            title: "Route",
            headerShown: true,
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
};

export default HomeScreenLayout;
