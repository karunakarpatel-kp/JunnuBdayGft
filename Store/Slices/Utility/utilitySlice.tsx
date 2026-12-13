import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface userInputProps {
  destnInputTxt: string;
}

const initialState: userInputProps = {
  destnInputTxt: "",
};

const utilitySlice = createSlice({
  name: "userInputSlice",
  initialState: initialState,
  reducers: {
    sendDestnInputTxt: (state: userInputProps, action: PayloadAction<string>) => {
      state.destnInputTxt = action.payload;
    },
  },
});

export const { sendDestnInputTxt } = utilitySlice.actions;

export default utilitySlice.reducer;
