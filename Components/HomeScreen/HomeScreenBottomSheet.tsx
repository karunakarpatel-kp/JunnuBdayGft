import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Text, View } from "react-native";
import NearyByBuses from "./NearyByBuses";
import SearchBusComponent from "./SearchBusComponent";
import { useMemo, useRef } from "react";

const HomeScreenBottomSheet = () => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["40%", "65%", "100%"], []);

  return (
    <BottomSheet index={0} ref={bottomSheetRef} snapPoints={snapPoints} enableDynamicSizing={false}>
      <View className="bg-white sticky top-0">
        <View className="">
          <SearchBusComponent />
        </View>
      </View>
      <BottomSheetScrollView style={{ flex: 1 }}>
        <View className="text-center border-0 border-red-500 ">
          <View className="flex flex-row">
            <Text className="flex-1 text-left pl-2 text-lg font-semibold py-2">
              NearByBusses
              <Text className="text-sm text-gray-500 ">(On This Route)</Text>
            </Text>
            <Text className="flex-1 text-right pr-3 font-bold text-brandColor">See All</Text>
          </View>
          <NearyByBuses />
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  );
};

export default HomeScreenBottomSheet;
