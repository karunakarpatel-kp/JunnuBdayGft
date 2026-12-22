import { View, Text, FlatList } from "react-native";
import Card from "@Components/Profile/Card";
import { Ionicons } from "@expo/vector-icons";
import FullWidthBtn from "@Components/Common/BTN/FullWidthBtn";

const savedRouteData = [
  {
    id: 1,
    routeName: "Finding a bus",
    routeSubName: "Search routes, stops and destinations",
    iconLeft: "bus",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 2,
    routeName: "Tracking your ride",
    routeSubName: "Follow a bus on the live map",
    iconLeft: "search",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 3,
    routeName: "Saved routes",
    routeSubName: "Save a journey for quick access",
    iconLeft: "bookmark-outline",
    iconRight: "chevron-forward-outline",
  },
  {
    id: 4,
    routeName: "Sharing an update",
    routeSubName: "Help other riders with a live report",
    iconLeft: "chatbox-outline",
    iconRight: "chevron-forward-outline",
  },
];

const HelpAndSupport = () => {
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
      <View className="py-4 ">
        <View className=" mx-2  bg-white p-5 rounded-md">
          <View className="flex flex-row justify-center items-center mb-3">
            <View className="flex-4 p-4 bg-[#EEE9F8] rounded-2xl ml-3 ">
              <Ionicons name="chatbox-outline" size={24} color={"#392475"} />
            </View>
            <View className="flex-1 pl-4 text-left ">
              <Text className="text-2xl  font-semibold ">Need a hand?</Text>
              <Text>Send us a question and we will help you get moving</Text>
            </View>
          </View>
          <View>
            <FullWidthBtn text="Contact Support" />
          </View>
        </View>
        <View>
          <Text className="text-2xl pl-3 py-2 font-semibold text-brandColor ">Popular topics</Text>
        </View>
        <FlatList
          data={savedRouteData}
          renderItem={renderSavedRoutes}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View className="h-2" />}
          ListFooterComponent={() => (
            <View>
              <Text className="text-center py-4 text-slate-600">For Telangana - Powered by people.</Text>
            </View>
          )}
        />
      </View>
    </>
  );
};

export default HelpAndSupport;
