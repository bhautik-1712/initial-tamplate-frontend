import { createSlice } from "@reduxjs/toolkit";
import { SignInState } from "../../common/redux-interfaces";

const initialState: SignInState = {
  token: localStorage.getItem("adminToken") ? JSON.parse(localStorage.getItem("adminToken")|| "") : null,
  adminDetails: localStorage.getItem("admin") ? JSON.parse(localStorage.getItem("admin")|| "") : {},
  isLoading: false,
};

const signinSlices = createSlice({
  name: "signin",
  initialState,
  reducers: {
    requestSignin: (state) => {
      return { ...state, isLoading: true };
    },
    responseSignin: (state, action) => {
      localStorage.setItem(
        "adminToken",
        JSON.stringify(action.payload?.meta?.token),
      );
      localStorage.setItem("admin", JSON.stringify(action.payload?.data));
      return {
        ...state,
        isLoading: false,
        token: action.payload?.meta?.token,
        adminDetails: action.payload?.data,
      };
    },

    responseviewprofile: (state, action) => {
      localStorage.setItem("admin", JSON.stringify(action.payload?.data));
      return {
        ...state,
        isLoading: false,
        adminDetails: {
          ...action.payload?.data,
          profilePicture: action.payload?.localImg ?? action.payload?.data?.profilePicture,
        },
      };
    },
    errorSignin: (state) => {
      return { ...state, isLoading: false };
    },
    requestLogout: (state) => {
      return { ...state };
    },
    responseLogout: (state) => {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("admin");
      return {
        ...state,
        token: null,
        adminDetails: null,
      };
    },
    errorLogout: (state) => {
      return { ...state };
    },
  },
});

export default signinSlices.reducer;

export const {
  errorSignin,
  requestSignin,
  responseSignin,
  responseviewprofile,
  errorLogout,
  requestLogout,
  responseLogout,
} = signinSlices.actions;
