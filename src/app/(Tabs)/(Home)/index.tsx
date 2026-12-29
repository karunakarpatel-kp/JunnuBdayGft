import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import HomeScreenMapUI from "@Components/HomeScreen/HomeScreeMapUI";
import HomeScreenBottomSheet from "@Components/HomeScreen/HomeScreenBottomSheet";

import { AppDispatch, useAppSelector } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";
import Animated, { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { callNearByBusService } from "@Store/Slices/Buses/NearByBusSlice";
import { callNearbyBusStopService } from "@Store/Slices/Buses/NearByBusStopSlice";

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { latitude, longitude } = useAppSelector((state) => state.userLocation.coordinates);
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

  // When the user login or lands on HomeScreen UI, we need to grab userLocation and after getting it we need to get nearbybusess list...
  useEffect(() => {
    dispatch(callUserLocationAccessService());
  }, [dispatch]);

  useEffect(() => {
    if (
      typeof latitude !== "number" ||
      typeof longitude !== "number" ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      Math.abs(latitude) > 90 ||
      Math.abs(longitude) > 180
    )
      return;
    const request = dispatch(callNearByBusService({ latitude, longitude }));
    // Calling out NearBybusStopService in here
    dispatch(callNearbyBusStopService());
    return () => request.abort();
  }, [dispatch, latitude, longitude]);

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
