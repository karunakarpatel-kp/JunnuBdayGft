import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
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
  route_id?: string;
  distance: number;
}

interface nearByBusService {
  data: nearByBus[];
  status: "IDLE" | "PENDING" | "FULFILLED" | "REJECTED";
  error: string | null;
  requestId?: string;
}

const initialState: nearByBusService = {
  data: [],
  status: "IDLE",
  error: null,
};

export const callNearByBusService = createAsyncThunk(
  "callNearByBusService",
  async ({ latitude: lat, longitude: lon }: { latitude: number; longitude: number }, { signal }) => {
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
      throw new Error("Valid coordinates are required to find nearby buses.");
    }
    const url = "https://api.reclaim.city/transit/v1/buses";
    const params = {
      system: "tgsrtc",
      lat: lat,
      lon: lon,
      radius_m: 5000,
      limit: 100,
    };
    try {
      const { data } = await axios.get(url, { params, signal, timeout: 15000 });
      if (!Array.isArray(data?.buses)) {
        throw new Error("Invalid Nearyby bus response...!");
      }
      return data.buses;
    } catch (error) {
      console.log("Failed to fetch nearby buses:", error);
      throw error;
    }
  },
);

const nearByBusSlice = createSlice({
  name: "NearByBusSlice",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(callNearByBusService.pending, (state, action) => {
      state.status = "PENDING";
      state.requestId = action.meta.requestId;
      state.error = null;
      state.data = [];
    });
    builder.addCase(callNearByBusService.fulfilled, (state, action) => {
      if (state.requestId !== action.meta.requestId) return;
      state.status = "FULFILLED";
      state.data = action.payload;
    });
    builder.addCase(callNearByBusService.rejected, (state, action) => {
      if (state.requestId !== action.meta.requestId) return;
      state.status = action.meta.aborted ? "IDLE" : "REJECTED";
      state.error = action.meta.aborted ? null : (action.error.message ?? "Could not load nearby buses.");
    });
  },
});

export default nearByBusSlice.reducer;
