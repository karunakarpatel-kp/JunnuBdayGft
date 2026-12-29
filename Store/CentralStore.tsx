import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import devToolsEnhancer from "redux-devtools-expo-dev-plugin";

import userLocation from "@Store/Slices/userLocationSlice";
import popularDestinationSlice from "./Slices/popularDestinationSlice";
import nearByBusSlice from "./Slices/Buses/NearByBusSlice";
import userMasterSlice from "./Slices/User/userMasterSlice";
import nearByBusStopSlice from "./Slices/Buses/NearByBusStopSlice";

const centralStore = configureStore({
  reducer: {
    userLocation: userLocation,
    popularDestinatonSlice: popularDestinationSlice,
    nearByBusSlice: nearByBusSlice,
    userMasterSlice: userMasterSlice,
    nearByBusStopSlice: nearByBusStopSlice,
  },
  devTools: false,
  enhancers: (getDefaultEnhancers) => getDefaultEnhancers().concat(devToolsEnhancer()),
});

export default centralStore;

// TypeScript

export type RootState = ReturnType<typeof centralStore.getState>;
export type AppDispatch = typeof centralStore.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
