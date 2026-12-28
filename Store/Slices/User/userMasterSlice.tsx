import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface userMasterDataProps {
  userPhoneNumber: string | null;
  userLatitude: number | null;
  userLongitude: number | null;
  userAccuracy: number | null;
  userAltitude: number | null;
  userAltitudeAccuracy: number | null;
  userHeading: number | null;
  userSpeed: number | null;
  userOriginFormattedAddress: string | null;
  userOriginLatitude: number | undefined;
  userOriginLongitude: number | undefined;
  userDestinationFormattedAddress: string | null;
  userDestinationLatitude: number | null;
  userDestinationLongitude: number | null;
}

interface userMasterDataState {
  userMasterData: userMasterDataProps;
}

const initialState: userMasterDataState = {
  userMasterData: {
    userPhoneNumber: null,
    userLatitude: null,
    userLongitude: null,
    userAccuracy: null,
    userAltitude: null,
    userAltitudeAccuracy: null,
    userHeading: null,
    userSpeed: null,
    userOriginFormattedAddress: null,
    userOriginLatitude: undefined,
    userOriginLongitude: undefined,
    userDestinationFormattedAddress: null,
    userDestinationLatitude: null,
    userDestinationLongitude: null,
  },
};

const userMasterData = createSlice({
  name: "userMasterData",
  initialState: initialState,
  reducers: {
    sendUserMasterData: (state: userMasterDataState, action: PayloadAction<Partial<userMasterDataProps>>) => {
      state.userMasterData = {
        ...state.userMasterData,
        ...action.payload,
      };
    },
  },
});

export default userMasterData.reducer;

export const { sendUserMasterData } = userMasterData.actions;
