import { createSlice } from "@reduxjs/toolkit";

const goalSlice = createSlice({
  name: "goal",
  initialState: {
    goal: null,
    goalList: [],
    isLoading: true,
    isDeleteLoading: false,
    isUpdateLoading: false,
  },
  reducers: {
    //Listing goals
    requestgoalList: (state) => {
      return { ...state, isLoading: true };
    },
    responcegoalList: (state, action) => {
      return { ...state, isLoading: false, goalList: action.payload };
    },
    errorgoalList: (state) => {
      return { ...state, isLoading: false, goalList: [] };
    },

    //delete goal
    requestgoalDelete: (state) => {
      return { ...state, isDeleteLoading: true };
    },
    responcegoalDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },
    errorgoalDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },

    //Status Update

    requestgoalStatus: (state) => {
      return { ...state, isLoading: true };
    },
    responcegoalStatus: (state) => {
      return { ...state, isLoading: false };
    },
    errorgoalStatus: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default goalSlice.reducer;

export const {
  requestgoalList,
  responcegoalList,
  errorgoalList,
  requestgoalDelete,
  responcegoalDelete,
  errorgoalDelete,
  requestgoalStatus,
  responcegoalStatus,
  errorgoalStatus,
} = goalSlice.actions;
