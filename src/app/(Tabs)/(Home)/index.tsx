import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import HomeScreenMapUI from "@Components/HomeScreen/HomeScreeMapUI";
import HomeScreenBottomSheet from "@Components/HomeScreen/HomeScreenBottomSheet";

import { AppDispatch } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";
import Animated, { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { callNearByBusService } from "@Store/Slices/Buses/NearByBusSlice";

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const animatedPosition = useSharedValue(-1);

  const mapStyle = useAnimatedStyle(() => {
    return {
      height:
        animatedPosition.value < 0
          ? containerHeight * 0.6
          : Math.max(0, Math.min(containerHeight, animatedPosition.value)),
      overflow: "hidden",
    };
  });

  // When the user login or lands on HomeScreen UI, we need to grab userLocation.
  useEffect(() => {
    dispatch(callUserLocationAccessService());
    dispatch(callNearByBusService());
  }, [dispatch]);

  return (
    <GestureHandlerRootView
      className="flex-1"
      onLayout={(event) => setContainerHeight(event.nativeEvent.layout.height)}
    >
      {containerHeight > 0 && (
        <>
          <Animated.View style={mapStyle}>
            <HomeScreenMapUI />
          </Animated.View>
          <HomeScreenBottomSheet animatedPosition={animatedPosition} />
        </>
      )}
    </GestureHandlerRootView>
  );
};

export default HomeScreen;
