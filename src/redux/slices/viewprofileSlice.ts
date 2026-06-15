import { createSlice } from "@reduxjs/toolkit";
import { ViewProfiletate } from "../../common/redux-interfaces";

const initialState: ViewProfiletate = { isLoading: true, userDetail: null };

const viewprofileSlice = createSlice({
  name: "viewprofile",
  initialState,
  reducers: {
    requestviewprofillist: (state) => {
      return { ...state, isLoading: true };
    },
    responseviewprofillist: (state, action) => {
      return { ...state, isLoading: false, userDetail: action.payload };
    },
    errorviewprofillist: (state) => {
      return { ...state, isLoading: false, userDetail: null };
    },
  },
});

export default viewprofileSlice.reducer;

export const {
  errorviewprofillist,
  requestviewprofillist,
  responseviewprofillist,
} = viewprofileSlice.actions;
