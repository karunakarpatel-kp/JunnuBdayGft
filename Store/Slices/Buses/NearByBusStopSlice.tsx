import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "@Store/CentralStore";
import axios from "axios";

interface busStop {
  system: string | null;
  map: string | null;
  query: string | null;
  places: {
    id: string | null;
    name: string | null;
    lat: number | undefined;
    lon: number | undefined;
    walk_m: number | null;
    walk_min: number | null;
    routes: string[];
    routes_count: number | null;
    map: string | null;
  }[];
  next: string | null;
}

interface nearByBusStopService {
  data: busStop | null;
  status: "IDLE" | "PENDING" | "FULFILLED" | "REJECTED";
  error: string | null;
  requestId?: string;
}

const initialState: nearByBusStopService = {
  data: null,
  status: "IDLE",
  error: null,
};

export const callNearbyBusStopService = createAsyncThunk("callNearbyBusStops", async (_, thunkAPI) => {
  const centralState = thunkAPI.getState() as RootState;
  const userCentralData = centralState.userMasterSlice.userMasterData;

  const url = "https://api.reclaim.city/transit/v1/stops";
  const params = {
    system: "tgsrtc",
    lat: userCentralData.userLatitude,
    lon: userCentralData.userLongitude,
    radius_m: 5000,
    // we have to pass the user location fromatted address in below.
    q: userCentralData.userOriginFormattedAddress ?? "narsampet",
  };

  try {
    const resP = await axios.get(url, {
      params: params,
    });
    const resPData = await resP.data;
    return resPData;
  } catch (error) {
    console.log("Error while fetching nearbybusstops data", error);
    throw new Error(`Errow while fetching NearByBusStops Data: ${error}`);
  }
});

const nearByBusStopSlice = createSlice({
  name: "NearByBusStops",
  initialState: initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(callNearbyBusStopService.pending, (state, action) => {
      state.status = "PENDING";
      state.error = null;
    });
    builder.addCase(callNearbyBusStopService.fulfilled, (state, action) => {
      state.status = "FULFILLED";
      state.data = action.payload;
    });
    builder.addCase(callNearbyBusStopService.rejected, (state, action: any) => {
      state.status = "REJECTED";
      state.error = action.payload;
    });
  },
});

export default nearByBusStopSlice.reducer;
