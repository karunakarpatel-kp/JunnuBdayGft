import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

import * as Location from "expo-location";

interface locationCoordinates {
  accuracy: number | null;
  altitude: number | null;
  altitudeAccuracy: number | null;
  heading: number | null;
  latitude: number | undefined;
  longitude: number | undefined;
  speed: number | null;
}

interface userLocationAccess {
  data: any;
  status: "" | "PENDING" | "FULFILLED" | "REJECTED";
  error: any;
}

interface userLocationState {
  locationCoordinates: locationCoordinates;
  PrsntUserLocation: locationCoordinates;
  userLocationAccess: userLocationAccess;
}

const initialState: userLocationState = {
  locationCoordinates: {
    accuracy: 0,
    altitude: 0,
    altitudeAccuracy: 0,
    heading: 0,
    latitude: undefined,
    longitude: undefined,
    speed: 0,
  },
  PrsntUserLocation: {
    accuracy: 0,
    altitude: 0,
    altitudeAccuracy: 0,
    heading: 0,
    latitude: undefined,
    longitude: undefined,
    speed: 0,
  },
  userLocationAccess: {
    data: null,
    status: "",
    error: null,
  },
};

// Call below service to get user location access.

export const callUserLocationAccessService = createAsyncThunk(
  "getUserLocationAccess",
  async (_, thunkAPI) => {
    try {
      const permissionStatus =
        await Location.requestForegroundPermissionsAsync();

      if (permissionStatus.status != "granted") {
        throw new Error("Permission is not granted");
      }

      const lastSeenLocation = await Location.getLastKnownPositionAsync({
        maxAge: 60000,
        requiredAccuracy: 100,
      });

      if (lastSeenLocation !== null) {
        thunkAPI.dispatch(sendUserLocation(lastSeenLocation?.coords as any));
      }

      if (permissionStatus.status === "granted") {
        const currentLocation = await Location.getCurrentPositionAsync();
        thunkAPI.dispatch(sendUserLocation(currentLocation.coords));
      }
    } catch (error: any) {
      throw new Error("Error with ForeGround Permission Async", error);
    }
  },
);

const userLocationSlice = createSlice({
  name: "userLocationSlice",
  initialState,
  reducers: {
    getLocationCoordinates: (
      state: userLocationState,
      action: PayloadAction<locationCoordinates>,
    ) => {
      state.locationCoordinates = action.payload;
    },
    sendUserLocation: (
      state: userLocationState,
      action: PayloadAction<locationCoordinates>,
    ) => {
      state.PrsntUserLocation = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(callUserLocationAccessService.pending, (state, action) => {
      state.userLocationAccess.status = "PENDING";
    });
    builder.addCase(
      callUserLocationAccessService.fulfilled,
      (state, action) => {
        state.userLocationAccess.status = "FULFILLED";
        state.userLocationAccess.data = action.payload;
      },
    );
    builder.addCase(callUserLocationAccessService.rejected, (state, action) => {
      state.userLocationAccess.error = action.payload;
      state.userLocationAccess.status = "REJECTED";
    });
  },
});

export const { sendUserLocation, getLocationCoordinates } =
  userLocationSlice.actions;

export default userLocationSlice.reducer;
