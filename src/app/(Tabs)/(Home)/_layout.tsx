import { Stack } from "expo-router";
import { StatusBar, View } from "react-native";

const HomeScreenLayout = () => {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Bus/index"
          options={{
            title: "Bus Id",
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="Route/index"
          options={{
            title: "Route",
            headerShown: true,
          }}
        />
      </Stack>
    </View>
  );
};

export default HomeScreenLayout;
