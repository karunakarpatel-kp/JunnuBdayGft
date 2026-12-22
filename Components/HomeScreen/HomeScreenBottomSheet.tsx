import BottomSheet from "@gorhom/bottom-sheet";
import { View } from "react-native";
import SearchBusComponent from "./SearchBusComponent";
import { useMemo, useRef } from "react";
import NearByStops from "./NearByStops";
import { SharedValue } from "react-native-reanimated";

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
          <SearchBusComponent />
        </View>
        <NearByStops />
      </View>
    </BottomSheet>
  );
};

export default HomeScreenBottomSheet;
