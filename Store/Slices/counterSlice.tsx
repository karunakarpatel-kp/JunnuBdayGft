import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userLocation: {},
};

const counterSlice = createSlice({
  name: "Counter Slice",
  initialState,
  reducers: {
    userLocation: (state, action) => {
      state.userLocation = action.payload;
    },
    // decrement: (state) => {
    //   state.value = -1;
    // },
    // incrementByAmount: (state, action) => {
    //   state.value += action.payload;
    // },
  },
});

export const { userLocation } = counterSlice.actions;

export default counterSlice.reducer;
