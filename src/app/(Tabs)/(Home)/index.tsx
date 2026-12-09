import { Button, Text, View } from "react-native";

import NearyByBuses from "Components/HomeScreen/NearyByBuses";
import SearchBusComponent from "Components/HomeScreen/SearchBusComponent";
import HomeScreenMapUI from "Components/HomeScreen/HomeScreeMapUI";

import { callUserLocationAccessService } from "Store/Slices/userLocationSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "Store/CentralStore";
import { useEffect } from "react";

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();

  // When the user login or lands on HomeScreen UI, we need to grab userLocation.

  useEffect(() => {
    dispatch(callUserLocationAccessService());
  }, []);

  return (
    <View className="">
      <View className="bg-white">
        <View className="">
          <SearchBusComponent />
        </View>
      </View>

      <View className="flex flex-col justify-items-end">
        <View className="border-0 border-black h-[62%] flex-3">
          <HomeScreenMapUI />
        </View>
        {/* NearByBus Componenet */}
        <View className="text-center border-0 border-red-500 ">
          <View className="flex flex-row">
            <Text className="flex-1 text-left pl-2 text-lg font-semibold py-2">
              NearByBusses
              <Text className="text-sm text-gray-500 ">(On This Route)</Text>
            </Text>
            <Text className="flex-1 text-right pr-3 font-bold text-brandColor">
              See All
            </Text>
          </View>
          <NearyByBuses />
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;
