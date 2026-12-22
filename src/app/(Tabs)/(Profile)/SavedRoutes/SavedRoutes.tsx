import { View, FlatList, Text } from "react-native";
import Card from "@Components/Profile/Card";
import FullWidthBtn from "@Components/Common/BTN/FullWidthBtn";
import { Ionicons } from "@expo/vector-icons";

const savedRouteData = [
  {
    id: 1,
    routeName: "Lakdikapu -> Mehdipatnam",
    routeSubName: "40M. Weekday commute",
    iconLeft: "location",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 2,
    routeName: "Lakdikapu -> Mehdipatnam",
    routeSubName: "40M. Weekday commute",
    iconLeft: "location",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 3,
    routeName: "Lakdikapu -> Mehdipatnam",
    routeSubName: "40M. Weekday commute",
    iconLeft: "location",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 4,
    routeName: "Lakdikapu -> Mehdipatnam",
    routeSubName: "40M. Weekday commute",
    iconLeft: "location",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 5,
    routeName: "Lakdikapu -> Mehdipatnam",
    routeSubName: "40M. Weekday commute",
    iconLeft: "location",
    iconRight: "chevron-forward-outline",
  },
];

const SavedRoutes = () => {
  const onPress = () => {};

  const renderSavedRoutes = ({ item }: { item: (typeof savedRouteData)[number] }) => {
    return (
      <Card
        onPress={onPress}
        iconLeft={item.iconLeft}
        iconRight={item.iconRight}
        routeName={item.routeName}
        routeSubName={item.routeSubName}
        iconPrsnt={true}
        rightIcon={true}
      />
    );
  };

  return (
    <>
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className="pb-4 "
        style={{ opacity: 0.2 }}
      >
        <FlatList
          data={savedRouteData}
          renderItem={renderSavedRoutes}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View className="h-2" />}
          ListFooterComponent={() => <FullWidthBtn text="Add a route" />}
        />
      </View>
      <View className="absolute inset-0 items-center justify-center px-6">
        <View className="w-full max-w-sm items-center rounded-2xl border border-slate-200 bg-white p-6">
          <View className="bg-[#E8E3EF] rounded-full p-4 mb-4">
            <Ionicons name="notifications-outline" size={32} color="#392475" />
          </View>
          <Text accessibilityRole="header" className="text-brandColor text-2xl font-bold italic">
            Coming soon
          </Text>
          <Text className="text-brandColor text-base font-semibold text-center mt-3">
            Stay in the loop on your journeys
          </Text>
          <Text className="text-slate-600 text-center mt-2">saved routes are planned for a future app update.</Text>
          <Text className="text-slate-500 text-xs text-center mt-4">
            Preview only — saved routes are not active yet.
          </Text>
        </View>
      </View>
    </>
  );
};

export default SavedRoutes;
