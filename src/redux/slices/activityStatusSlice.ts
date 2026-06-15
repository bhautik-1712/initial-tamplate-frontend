import { createSlice } from "@reduxjs/toolkit";

const activiyStatusSlice = createSlice({
  name: "activityStatus",
  initialState: {
    activityStatus: null,
    activiyStatusList: [],
    isLoading: true,
    isDeleteLoading: false,
    isUpdateLoading: false,
  },
  reducers: {
    //Listing activiyStatuss
    requestactiviyStatusList: (state) => {
      return { ...state, isLoading: true };
    },
    responceactiviyStatusList: (state, action) => {
      return { ...state, isLoading: false, activiyStatusList: action.payload };
    },
    erroractiviyStatusList: (state) => {
      return { ...state, isLoading: false, activiyStatusList: [] };
    },

    //View activityStatus
    requestactiviyStatusView: (state) => {
      return { ...state, isLoading: true };
    },
    responceactiviyStatusView: (state, action) => {
      return { ...state, isLoading: false, activityStatus: action.payload };
    },
    erroractiviyStatusView: (state) => {
      return { ...state, isLoading: false, activityStatus: null };
    },

    //delete activityStatus
    requestactiviyStatusDelete: (state) => {
      return { ...state, isDeleteLoading: true };
    },
    responceactiviyStatusDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },
    erroractiviyStatusDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },

    //Status Update

    requestactiviyStatusStatus: (state) => {
      return { ...state, isLoading: true };
    },
    responceactiviyStatusStatus: (state) => {
      return { ...state, isLoading: false };
    },
    erroractiviyStatusStatus: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default activiyStatusSlice.reducer;

export const {
  requestactiviyStatusList,
  responceactiviyStatusList,
  erroractiviyStatusList,
  requestactiviyStatusView,
  responceactiviyStatusView,
  erroractiviyStatusView,
  requestactiviyStatusDelete,
  responceactiviyStatusDelete,
  erroractiviyStatusDelete,
  requestactiviyStatusStatus,
  responceactiviyStatusStatus,
  erroractiviyStatusStatus,
} = activiyStatusSlice.actions;
