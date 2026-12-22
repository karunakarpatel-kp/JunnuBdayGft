import { createAsyncThunk, createSlice, GetState, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "@Store/CentralStore";

interface Destination {
  id: number;
  name: string;
  latitude: number | undefined;
  longitude: number | undefined;
}
interface DestinationService {
  data: null;
  status: "" | "PENDING" | "FULFILLED" | "REJECTED";
  error: null;
}

interface PopularDestinationState {
  Destinations: Destination[];
  DestinationService: DestinationService;
}

const initialState: PopularDestinationState = {
  Destinations: [],
  DestinationService: {
    data: null,
    error: null,
    status: "",
  },
};

// Below is the service to pull nearby Services

export const callPopularDestinationService = createAsyncThunk("callPopularDestinationService", async (_, thunkAPI) => {
  const currentState = thunkAPI.getState() as RootState;
  const lat = currentState.userLocation.PrsntUserLocation.latitude;
  const long = currentState.userLocation.PrsntUserLocation.longitude;
  const url = `https://places.googleapis.com/v1/places:searchNearby`;
  const reqBody = {
    includedTypes: ["bus_station", "bus_stop", "train_station", "district"],
    maxResultCount: 10,
    rankPreference: "POPULARITY",
    locationRestriction: {
      circle: {
        center: {
          latitude: lat,
          longitude: long,
        },
        radius: 5000,
      },
    },
  };

  try {
    const response = await axios.post(url, reqBody, {
      headers: {
        "Content-Type": "application/json",
        // "X-Goog-Api-Key": "abcdef",
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location",
      },
    });
    console.log(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return thunkAPI.rejectWithValue(error.response?.data?.error?.message ?? error.message);
    }
    return thunkAPI.rejectWithValue("Unable to fetch places");
  }
});

const popularDestinationSlice = createSlice({
  name: "PopularDestinationSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(callPopularDestinationService.pending, (state, action) => {
      state.DestinationService.status = "PENDING";
      state.DestinationService.error = null;
    });
    builder.addCase(callPopularDestinationService.fulfilled, (state, action: PayloadAction<any>) => {
      state.DestinationService.status = "FULFILLED";
      state.DestinationService.data = action.payload;
    });
    builder.addCase(callPopularDestinationService.rejected, (state, action: PayloadAction<any>) => {
      state.DestinationService.status = "REJECTED";
      state.DestinationService.error = action.payload;
    });
  },
});

export default popularDestinationSlice.reducer;
