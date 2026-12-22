import { Ionicons } from "@expo/vector-icons";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { View, Text, Pressable } from "react-native";
import NearyByBuses from "./NearyByBuses";

const data = [
  {
    id: 0,
    busStopName: "Narsampet Bus Station",
    busStopRoutes: "Routes: 1, 2, 3,4  ",
  },
  {
    id: 1,
    busStopName: "Warangal Bus Station",
    busStopRoutes: "Routes: 1, 2, 3,4  ",
  },
  // {
  //   id: 2,
  //   busStopName: "Warangal Bus Station",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
  // {
  //   id: 3,
  //   busStopName: "Warangal Bus Station",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
  // {
  //   id: 4,
  //   busStopName: "Warangal Bus Station",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
  // {
  //   id: 5,
  //   busStopName: "Warangal Bus Station",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
  // {
  //   id: 6,
  //   busStopName: "Warangal Bus Station",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
  // {
  //   id: 7,
  //   busStopName: "Warangal Bus Station",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
  // {
  //   id: 8,
  //   busStopName: "Last Bus Stop",
  //   busStopRoutes: "Routes: 1, 2, 3,4  ",
  // },
];

const onStopPrsHandler = (item: (typeof data)[number]) => {
  console.log(item.id);
};

const renderItems = ({ item }: { item: (typeof data)[number] }) => {
  return (
    <Pressable onPress={() => onStopPrsHandler(item)}>
      <View className="flex flex-row mx-2 mb-2 justify-center items-center bg-white border border-[#EEE9f8] rounded-lg">
        <View className="bg-[#EEE9F8] justify-center align-middle p-5 rounded-l-lg">
          <Ionicons name="location-outline" size={28} color="#392475" />
        </View>
        <View className="flex-1 bg-white  pl-8 ">
          <Text className="text-xl font-semibold">{item.busStopName}</Text>
          <Text className="text-base font-semibold text-slate-400">{item.busStopRoutes}</Text>
        </View>
        <View className=" justify-center align-middle p-5 rounded-r-lg">
          <Ionicons name="navigate-circle-outline" size={28} color="#392475" />
        </View>
      </View>
    </Pressable>
  );
};

const NearByStops = () => {
  return (
    <BottomSheetFlatList
      style={{ flex: 0 }}
      data={data}
      renderItem={renderItems}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={
        <View>
          <View className="flex flex-row justify-center items-center border-b border-b-slate-100 my-4">
            <Text className="text-left pl-2 text-2xl font-semibold py-2">
              Nearby buses
              <Text className="text-sm text-gray-500 ">(On This Route)</Text>
            </Text>
            <Text className="flex-1 text-right pr-3 font-bold text-brandColor">See All</Text>
          </View>
          <NearyByBuses />
          <View>
            <View className="flex flex-row justify-center items-center border-b border-b-slate-100 my-4">
              <Text className="text-left pl-2 text-2xl font-semibold py-2">Nearby stops</Text>
              <Text className="flex-1 text-right pr-3 font-bold text-brandColor">See All</Text>
            </View>
          </View>
        </View>
      }
      ListFooterComponent={<View className="pb-11"></View>}
    />
  );
};

export default NearByStops;
