import { useEffect, useState } from "react";
import Animated, { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import HomeScreenMapUI from "@Components/HomeScreen/HomeScreeMapUI";
import HomeScreenBottomSheet from "@Components/HomeScreen/HomeScreenBottomSheet";

import { AppDispatch } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [containerHeight, setContainerHeight] = useState(0);
  const animatedPosition = useSharedValue(-1);
  const mapStyle = useAnimatedStyle(() => ({
    // The sheet's top edge is the map's available height.
    height:
      animatedPosition.value < 0
        ? containerHeight * 0.6
        : Math.max(0, Math.min(containerHeight, animatedPosition.value)),
    overflow: "hidden",
  }));

  // When the user login or lands on HomeScreen UI, we need to grab userLocation.
  useEffect(() => {
    dispatch(callUserLocationAccessService());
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
