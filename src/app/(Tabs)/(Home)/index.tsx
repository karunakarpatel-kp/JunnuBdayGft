import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import HomeScreenMapUI from "@Components/HomeScreen/HomeScreeMapUI";
import HomeScreenBottomSheet from "@Components/HomeScreen/HomeScreenBottomSheet";

import { AppDispatch } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  // When the user login or lands on HomeScreen UI, we need to grab userLocation.
  useEffect(() => {
    dispatch(callUserLocationAccessService());
  }, []);

  return (
    <GestureHandlerRootView className="flex-1">
      <HomeScreenMapUI />
      <HomeScreenBottomSheet />
    </GestureHandlerRootView>
  );
};

export default HomeScreen;
