import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable, StatusBar } from "react-native";

const TabsRootLayout = () => {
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
        <Pressable onPress={onProfilePressHandler} style={{ marginRight: 9 }}>
          <Ionicons name="person-circle-outline" size={28} color={tintColor} />
        </Pressable>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#392474",
        margin: 0,
        padding: 0,
        gap: 0,
      }}
    >
      <StatusBar barStyle="light-content" />
      <Tabs>
        <Tabs.Screen
          name="(Home)"
          options={{
            title: "Home",
            headerShown: true,
            headerTitle: () => <HeaderTitleComponent />,
            headerRight: (props: any) => (
              <HeaderRightComponent tintColor={props.tintColor} />
            ),
            headerStatusBarHeight: 5,
            headerStyle: {
              backgroundColor: "#392474",
            },
            headerTintColor: "#ffff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            tabBarIcon: ({ color, size }: any) => (
              <Ionicons name="home-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="(Explore)/ExploreScreen"
          options={{
            title: "Explore",
            // Header is Hidden In Here...!
            headerShown: false,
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
            tabBarIcon: ({ color, size }: any) => (
              <Ionicons name="compass-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="(Profile)/Profile"
          options={{
            title: "Profile",
            // Header is Hidden In Here...!
            headerShown: true,
            // headerTitle: () => <HeaderTitleComponent />,
            // headerRight: (props: any) => (
            //   <HeaderRightComponent tintColor={props.tintColor} />
            // ),
            headerStyle: {
              backgroundColor: "#392474",
            },
            headerTintColor: "#ffff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            tabBarIcon: ({ color, size }: any) => (
              <Ionicons
                name="person-circle-outline"
                color={color}
                size={size}
              />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
};

export default TabsRootLayout;
