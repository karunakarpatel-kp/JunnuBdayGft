import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "@Store/CentralStore";
import axios from "axios";

interface nearByBus {
  id: string;
  bus: string;
  lat: number;
  lon: number;
  bearing: number;
  speed_kmh: number;
  fix_age_s: number;
  map: string;
  route: string;
  distance: number;
}

interface nearByBusService {
  data: nearByBus[];
  status: "IDLE" | "PENDING" | "FULFILLED" | "REJECTED";
  error: string | null;
}

const initialState: nearByBusService = {
  data: [],
  status: "IDLE",
  error: null,
};

export const callNearByBusService = createAsyncThunk("callNearByBusService", async (_, thunkAPI) => {
  const currentState = thunkAPI.getState() as RootState;
  const lat = currentState.userLocation.coordinates.latitude;
  const lon = currentState.userLocation.coordinates.longitude;
  const url = "https://api.reclaim.city/transit/v1/buses";
  const params = {
    system: "tgsrtc",
    lat: lat,
    lon: lon,
  };

  try {
    const resP = await axios.get(url, { params: params });
    const data = await resP.data;
    return data.buses;
  } catch (e) {
    console.log(e);
  }
});

const nearByBusSlice = createSlice({
  name: "NearByBusSlice",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(callNearByBusService.pending, (state, action) => {
      state.status = "PENDING";
    });
    builder.addCase(callNearByBusService.fulfilled, (state, action) => {
      state.status = "FULFILLED";
      state.data = action.payload;
    });
    builder.addCase(callNearByBusService.rejected, (state, action: any) => {
      state.status = "REJECTED";
      state.error = action.payload;
    });
  },
});

export default nearByBusSlice.reducer;
