import BottomSheet from "@gorhom/bottom-sheet";
import { View } from "react-native";
import { useMemo, useRef } from "react";
import NearByStops from "@Components/HomeScreen/NearByStops";
import SearchBusComponent from "@Components/HomeScreen/SearchBusComponent";
import { SharedValue } from "react-native-reanimated";
import OriginTextField from "@Components/Common/InputFields/OriginTextField";

interface HomeScreenBottomSheetProps {
  animatedPosition: SharedValue<number>;
}

const HomeScreenBottomSheet = (props: HomeScreenBottomSheetProps) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["40%", "55%", "85%"], []);

  return (
    <BottomSheet
      index={0}
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      animatedPosition={props.animatedPosition}
    >
      <View className="bg-white sticky top-0">
        <View className="pb-0">
          {/* <SearchBusComponent /> */}
          <OriginTextField />
        </View>
        <NearByStops />
      </View>
    </BottomSheet>
  );
};

export default HomeScreenBottomSheet;
