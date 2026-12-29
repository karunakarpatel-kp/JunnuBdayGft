import { Ionicons } from "@expo/vector-icons";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { View, Text, Pressable } from "react-native";
import NearyByBuses from "./NearyByBuses";
import { useAppSelector } from "@Store/CentralStore";

// const dummyData = [
//   {
//     name: "narsampet",
//     kind: "stop",
//     lat: 17.96579,
//     lon: 78.58314,
//     stop_ids: ["g966201", "g966220"],
//     trips_a_day: 34,
//   },
// ];

const NearByStops = () => {
  const nearByBusStops = useAppSelector((state) => state.nearByBusStopSlice);

  if (nearByBusStops.status === "PENDING") {
    return (
      <View className="border border-slate-200">
        <Text className="text-center text-lg color-black p-5">Loading Neary By Buses</Text>
      </View>
    );
  }
  if (nearByBusStops.status === "REJECTED") {
    return (
      <View className="border border-slate-200">
        <Text className="text-center text-lg color-black p-5">
          Loading Neary By Buses Failed, please try after some time...!
        </Text>
      </View>
    );
  }

  const onStopPrsHandler = (item: any) => {
    console.log(item);
  };

  const renderItems = ({ item }: { item: any }) => {
    return (
      <Pressable onPress={() => onStopPrsHandler(item)}>
        <View className="flex flex-row mx-2 mb-2 justify-center items-center bg-white border border-[#EEE9f8] rounded-lg">
          <View className="bg-[#EEE9F8] justify-center align-middle p-5 rounded-l-lg">
            <Ionicons name="location-outline" size={28} color="#392475" />
          </View>
          <View className="flex-1 bg-white  pl-8 ">
            <Text className="text-xl font-semibold">{item.name}</Text>
            <Text className="text-base font-semibold text-slate-400">
              {/* <Text>{item?.places.walk_min != null ? `${item?.places.walk_min} min walk` : "Bus stop"}</Text> */}
              {item.kind}
            </Text>
          </View>
          <View className=" justify-center align-middle p-5 rounded-r-lg">
            <Ionicons name="navigate-circle-outline" size={28} color="#392475" />
          </View>
        </View>
      </Pressable>
    );
  };
  return (
    <BottomSheetFlatList
      style={{ flex: 1 }}
      data={nearByBusStops.data?.places ?? []}
      renderItem={renderItems}
      keyExtractor={(item, index) =>
        item.id != null ? `stop-${item.id}` : `stop-${item.name}-${item.lat}-${item.lon}-${index}`
      }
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
