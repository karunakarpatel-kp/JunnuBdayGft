import BottomSheet from "@gorhom/bottom-sheet";
import { View } from "react-native";
import { useEffect, useMemo, useRef } from "react";
import NearByStops from "@Components/HomeScreen/NearByStops";
import { SharedValue } from "react-native-reanimated";
import PlacesTextField from "@Components/Common/InputFields/PlacesTextField";
import { useAppDispatch } from "@Store/CentralStore";
import { sendUserMasterData } from "@Store/Slices/User/userMasterSlice";
import { callNearByBusService } from "@Store/Slices/Buses/NearByBusSlice";

interface HomeScreenBottomSheetProps {
  animatedPosition: SharedValue<number>;
}

interface incomingDataProps {
  coordinates: {
    latitude: number;
    longitude: number;
  };
  formattedAddress: string;
}

const HomeScreenBottomSheet = (props: HomeScreenBottomSheetProps) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["40%", "55%", "85%"], []);
  const dispatch = useAppDispatch();

  const onOriginPressHandler = (incomingData: incomingDataProps) => {
    dispatch(
      sendUserMasterData({
        userOriginFormattedAddress: incomingData.formattedAddress,
        userOriginLatitude: incomingData.coordinates.latitude,
        userOriginLongitude: incomingData.coordinates.longitude,
      }),
    );
  };

  const onDestinationPressHandler = (incomingData: incomingDataProps) => {
    dispatch(
      sendUserMasterData({
        userDestinationFormattedAddress: incomingData.formattedAddress,
        userDestinationLatitude: incomingData.coordinates.latitude,
        userDestinationLongitude: incomingData.coordinates.longitude,
      }),
    );
  };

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
          <PlacesTextField onPress={onOriginPressHandler} />
          <PlacesTextField onPress={onDestinationPressHandler} />
        </View>
        <NearByStops />
      </View>
    </BottomSheet>
  );
};

export default HomeScreenBottomSheet;
