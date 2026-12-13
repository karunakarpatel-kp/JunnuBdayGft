import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { BlurTargetView, BlurView } from "expo-blur";
import { useRef, type ComponentRef } from "react";
import { useRouter } from "expo-router";
import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";

const image = require("../../../../assets/BusIcons/deluxeBus.png");

const firstHalfdata = [
  {
    id: 1,
    routeName: "Saved Route",
    routeSubName: "Save your favourite routes",
    comingSoon: true,
    iconLeft: "bookmark",
    iconRight: "chevron-forward-outline",
    link: "/(Tabs)/(Profile)/SavedRoutes/SavedRoutes/",
  },
  {
    id: 2,
    routeName: "Ride History",
    routeSubName: "18 Trips",
    iconLeft: "timer",
    iconRight: "chevron-forward-outline",
    link: "/(Tabs)/(Profile)/RideHistory/RideHistory/",
  },
  {
    id: 3,
    routeName: "Ride Updates",
    routeSubName: "24 updates shared with other riders",
    iconLeft: "bicycle",
    iconRight: "chevron-forward-outline",
    link: "/(Tabs)/(Profile)/RideUpdates/RideUpdates/",
  },
];
const secondHalfData = [
  {
    id: 1,
    routeName: "Personal Details",
    routeSubName: "Name, photo and contact information",
    iconLeft: "person",
    iconRight: "chevron-forward-outline",
    link: "/(Tabs)/(Profile)/PersonalDetails/PersonalDetails/",
  },
  {
    id: 2,
    routeName: "Notifications",
    routeSubName: "Bus arrivals adn service alerts",
    iconLeft: "notifications",
    iconRight: "chevron-forward-outline",
    link: "/(Tabs)/(Profile)/Notifications/Notifications/",
  },
  {
    id: 3,
    routeName: "Help & Support",
    routeSubName: "Report a problem or get help",
    iconLeft: "information-circle",
    iconRight: "chevron-forward-outline",
    link: "/(Tabs)/(Profile)/HelpAndSupport/HelpAndSupport/",
  },
];

const ProfileScreen = () => {
  const router = useRouter();
  const savedRoutesPreviewRef = useRef<ComponentRef<typeof BlurTargetView> | null>(null);
  const renderItem = ({ item }: any) => {
    if (item.comingSoon) {
      return (
        <Pressable
          disabled
          accessible
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          accessibilityLabel="Saved Routes. Coming soon."
          className="mx-2 rounded-lg overflow-hidden border border-slate-200 bg-white"
        >
          <BlurTargetView ref={savedRoutesPreviewRef}>
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className="flex-row items-center gap-2"
              style={{ opacity: 0.45 }}
            >
              <View className="p-5">
                <Ionicons name="bookmark" size={24} color="#392475" />
              </View>
              <View className="flex-1 pl-5 py-3 pr-4">
                <Text className="text-brandColor text-xl font-semibold">Saved Routes</Text>
                <Text className="text-[#605a74] text-base">{item.routeSubName}</Text>
              </View>
            </View>
          </BlurTargetView>
          <BlurView
            pointerEvents="none"
            blurTarget={savedRoutesPreviewRef}
            blurMethod="none"
            intensity={800}
            tint="light"
            style={StyleSheet.absoluteFill}
          />
          <View pointerEvents="none" style={StyleSheet.absoluteFill} className="justify-center items-end pr-4">
            <View className="bg-[#E8E3EF] rounded-md px-4 py-2">
              <Text className="text-brandColor font-semibold italic">Coming soon</Text>
            </View>
          </View>
        </Pressable>
      );
    }
    const onRenderItemClickHandler = () => {
      router.push(item.link);
    };
    return (
      <Pressable
        className="border border-slate-100 bg-white flex flex-row items-center justify-center gap-2 mx-2 rounded-lg"
        onPress={onRenderItemClickHandler}
      >
        <View className="flex-0 p-5">
          <Ionicons name={item.iconLeft} size={24} color={"#392475"} />
        </View>
        <View className="flex-1 pl-5 py-3">
          <Text className="text-brandColor text-xl font-semibold">{item.routeName}</Text>
          <Text className="text-[#605a74] text-base">{item.routeSubName}</Text>
        </View>
        <View className="flex-0  p-5">
          <Ionicons name={item.iconRight} size={24} color={"#716A7E"} />
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.rootContainer}>
      <View className="border border-slate-100 bg-white flex flex-row items-center justify-center gap-2 mx-2 my-3 rounded-lg">
        <View className="flex-0 p-5 ">
          <Image source={image} style={{ width: 60, height: 60, borderRadius: 100 }} />
        </View>
        <View className="flex-1 pl-2 py-3">
          <Text className="text-brandColor text-2xl font-semibold">Karunakar Patel</Text>
          <Text className="text-[#605a74] text-xl mt-1">Narsampet, Telangana</Text>
        </View>
        <View className="flex-0  p-5 pr-8">
          <Ionicons name="flash" size={24} color={"#392475"} />
        </View>
      </View>

      <View className="pb-4">
        <Text className="text-2xl pl-3 py-2 font-semibold text-brandColor ">Your Travel</Text>

        <FlatList
          data={firstHalfdata}
          renderItem={renderItem}
          keyExtractor={(item: any) => String(item.id)}
          ItemSeparatorComponent={() => <View className="p-1"></View>}
        />
      </View>

      <View className="py-5">
        <Text className="text-2xl pl-3 pb-5 font-semibold text-brandColor ">Account & Support</Text>

        <FlatList
          data={secondHalfData}
          renderItem={renderItem}
          keyExtractor={(item: any) => String(item.id)}
          ItemSeparatorComponent={() => <View className="p-1"></View>}
        />
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
});
