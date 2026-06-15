import { createSlice } from "@reduxjs/toolkit";

const dailyTargetSlice = createSlice({
  name: "dailyTarget",
  initialState: {
    dailyTarget: null,
    dailyTargetList: [],
    isLoading: true,
    isDeleteLoading: false,
    isUpdateLoading: false,
  },
  reducers: {
    //Listing dailyTargets
    requestdailyTargetList: (state) => {
      return { ...state, isLoading: true };
    },
    responcedailyTargetList: (state, action) => {
      return { ...state, isLoading: false, dailyTargetList: action.payload };
    },
    errordailyTargetList: (state) => {
      return { ...state, isLoading: false, dailyTargetList: [] };
    },

    //delete dailyTarget
    requestdailyTargetDelete: (state) => {
      return { ...state, isDeleteLoading: true };
    },
    responcedailyTargetDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },
    errordailyTargetDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },

    //Status Update

    requestdailyTargetStatus: (state) => {
      return { ...state, isLoading: true };
    },
    responcedailyTargetStatus: (state) => {
      return { ...state, isLoading: false };
    },
    errordailyTargetStatus: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default dailyTargetSlice.reducer;

export const {
  requestdailyTargetList,
  responcedailyTargetList,
  errordailyTargetList,
  requestdailyTargetDelete,
  responcedailyTargetDelete,
  errordailyTargetDelete,
  requestdailyTargetStatus,
  responcedailyTargetStatus,
  errordailyTargetStatus,
} = dailyTargetSlice.actions;
