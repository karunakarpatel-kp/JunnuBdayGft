import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const TabsRootLayout = () => {
  return (
    <>
      {/* <StatusBar animated style="dark" /> */}
      <Tabs>
        <Tabs.Screen
          name="(Home)"
          options={{
            title: "Home",
            headerShown: false,
            //          headerTitle: () => <HeaderTitleComponent />,
            //         headerRight: (props: any) => <HeaderRightComponent tintColor={props.tintColor} />,
            headerStatusBarHeight: 5,
            headerStyle: {
              backgroundColor: "#FFFFFF",
            },
            headerTintColor: "#ffff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            tabBarIcon: ({ color, size }: any) => <Ionicons name="home-outline" color={color} size={size} />,
          }}
        />

        <Tabs.Screen
          name="(Explore)/ExploreScreen"
          options={{
            title: "Explore",
            // Header is Hidden In Here...!
            headerShown: false,
            //        headerTitle: () => <HeaderTitleComponent />,
            //       headerRight: (props: any) => <HeaderRightComponent tintColor={props.tintColor} />,
            headerStyle: {
              backgroundColor: "#392474",
            },
            headerTintColor: "#ffff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            tabBarIcon: ({ color, size }: any) => <Ionicons name="compass-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="(Profile)"
          options={{
            title: "Profile",
            // Header is Hidden In Here...!
            headerShown: false,
            //      headerTitle: () => <ProfileTitleComponent />,
            //     headerRight: (props: any) => <HeaderRightComponent tintColor={props.tintColor} />,
            headerStyle: {
              backgroundColor: "#FFFFFF",
            },
            headerTintColor: "#392475",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            tabBarIcon: ({ color, size }: any) => <Ionicons name="person-circle-outline" color={color} size={size} />,
          }}
        />
      </Tabs>
    </>
  );
};

export default TabsRootLayout;
