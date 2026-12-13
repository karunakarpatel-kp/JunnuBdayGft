import { router, Stack } from "expo-router";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

const ProfileScreenRootLayout = () => {
  const ProfileTitleComponent = () => {
    return (
      <View className="flex flex-row gap-2 border-0 border-white ">
        <Text className="text-brandColor font-bold text-2xl">Profile</Text>
      </View>
    );
  };

  const onStackHeaderRightClickHandler = (incomingTxt?: string) => {
    if (incomingTxt === "savedRoute") {
      console.log("savedRouteRightHandler");
    }
    console.log(incomingTxt, "INCOMING");
  };

  const HeaderRightComponent = (props: {
    name: string | undefined | any;
    onPress: () => void;
    headerProps?: any;
    showIcon: boolean;
    showTitle: boolean;
    title?: string;
  }) => {
    const { name, onPress, showIcon, showTitle, title } = props;
    return (
      <Pressable onPress={onPress}>
        <View className=" border border-slate-200  mr-4 p-2 rounded-full bg-[#E8E3EF]">
          {showIcon && <Ionicons name={name} size={20} color={"#392475"} />}
          {showTitle && <Text className="font-semibold text-lg px-3">{title}</Text>}
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <StatusBar style="dark" animated />
      <View style={styles.rootContainer}>
        <Stack
          screenOptions={{
            // Header is Hidden In Here...!
            headerShown: true,
            headerStyle: {
              backgroundColor: "#FFFFFF",
            },
            headerTintColor: "#392475",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            headerLeft: ({ tintColor, canGoBack }: any) =>
              canGoBack ? (
                <Pressable
                  onPress={() => router.back()}
                  accessibilityRole="button"
                  accessibilityLabel="Go back"
                  className="bg-[#E8E3EF] rounded-full p-2 mr-4"
                >
                  <Ionicons name="arrow-back" size={20} color={tintColor ? "#392475" : undefined} />
                </Pressable>
              ) : null,
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              headerTitle: () => <ProfileTitleComponent />,
              headerRight: () => (
                <HeaderRightComponent
                  name="person-circle-outline"
                  onPress={onStackHeaderRightClickHandler}
                  title="Edit Profile"
                  showIcon={false}
                  showTitle={true}
                />
              ),
            }}
          />
          <Stack.Screen
            name="SavedRoutes/SavedRoutes"
            options={{
              title: "Saved Routes",
              headerShown: true,
              headerRight: () => (
                <HeaderRightComponent
                  name="add-circle-outline"
                  onPress={() => onStackHeaderRightClickHandler("savedRoute")}
                  showIcon={true}
                  showTitle={false}
                />
              ),
            }}
          />
          <Stack.Screen
            name="RideHistory/RideHistory"
            options={{
              title: "Ride History",
              headerRight: (props: any) => (
                <HeaderRightComponent
                  name="calendar-outline"
                  onPress={() => onStackHeaderRightClickHandler("rideHistory")}
                  showIcon={true}
                  showTitle={false}
                />
              ),
            }}
          />
          <Stack.Screen
            name="RideUpdates/RideUpdates"
            options={{
              title: "Ride Updates",
              headerRight: (props: any) => (
                <HeaderRightComponent
                  name="filter-outline"
                  onPress={() => onStackHeaderRightClickHandler("rideUpdates")}
                  showIcon={true}
                  showTitle={false}
                />
              ),
            }}
          />
          <Stack.Screen name="PersonalDetails/PersonalDetails" options={{ title: "Personal Details" }} />

          <Stack.Screen
            name="Notifications/Notifications"
            options={{
              title: "Notifications",
              headerRight: (props: any) => (
                <HeaderRightComponent
                  name="checkmark-dont-outline"
                  onPress={() => onStackHeaderRightClickHandler("notifications")}
                  showTitle={false}
                  showIcon={true}
                />
              ),
            }}
          />
          <Stack.Screen name="HelpAndSupport/HelpAndSupport" options={{ title: "Help & Support" }} />
        </Stack>
      </View>
    </SafeAreaProvider>
  );
};

export default ProfileScreenRootLayout;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
});
