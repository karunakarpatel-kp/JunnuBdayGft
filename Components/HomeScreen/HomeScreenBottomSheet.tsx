import BottomSheet from "@gorhom/bottom-sheet";
import { Keyboard, View } from "react-native";
import { useCallback, useEffect, useMemo, useRef } from "react";
import NearByStops from "@Components/HomeScreen/NearByStops";
import { SharedValue } from "react-native-reanimated";
import PlacesTextField from "@Components/Common/InputFields/PlacesTextField";
import { useAppDispatch } from "@Store/CentralStore";
import { sendUserMasterData } from "@Store/Slices/User/userMasterSlice";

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
  const snapPoints = useMemo(() => ["50%", "80%"], []);
  const dispatch = useAppDispatch();

  const onInputFocus = useCallback(() => {
    bottomSheetRef.current?.snapToIndex(1);
  }, []);

  const onInputComplete = useCallback(() => {
    Keyboard.dismiss();
    bottomSheetRef.current?.snapToIndex(0);
  }, []);

  useEffect(() => {
    const subscription = Keyboard.addListener("keyboardDidHide", () => {
      bottomSheetRef.current?.snapToIndex(0);
    });
    return () => subscription.remove();
  }, []);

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
      keyboardBehavior="extend"
      keyboardBlurBehavior="none"
      android_keyboardInputMode="adjustResize"
      animatedPosition={props.animatedPosition}
    >
      <View className="bg-white flex-1">
        <View className="pb-0">
          <PlacesTextField onPress={onOriginPressHandler} onFocus={onInputFocus} onComplete={onInputComplete} />
          <PlacesTextField onPress={onDestinationPressHandler} onFocus={onInputFocus} onComplete={onInputComplete} />
        </View>
        <NearByStops />
      </View>
    </BottomSheet>
  );
};

export default HomeScreenBottomSheet;
