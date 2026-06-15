import { createSlice } from "@reduxjs/toolkit";

const foodCategorySlice = createSlice({
  name: "foodCategory",
  initialState: {
    foodCategory: null,
    foodCategoryList: [],
    isLoading: true,
    isDeleteLoading: false,
    isUpdateLoading: false,
  },
  reducers: {
    //Listing foodCategorys
    requestfoodCategoryList: (state) => {
      return { ...state, isLoading: true };
    },
    responcefoodCategoryList: (state, action) => {
      return { ...state, isLoading: false, foodCategoryList: action.payload };
    },
    errorfoodCategoryList: (state) => {
      return { ...state, isLoading: false, foodCategoryList: [] };
    },

    //delete foodCategory
    requestfoodCategoryDelete: (state) => {
      return { ...state, isDeleteLoading: true };
    },
    responcefoodCategoryDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },
    errorfoodCategoryDelete: (state) => {
      return { ...state, isDeleteLoading: false };
    },

    //Status Update

    requestfoodCategoryStatus: (state) => {
      return { ...state, isLoading: true };
    },
    responcefoodCategoryStatus: (state) => {
      return { ...state, isLoading: false };
    },
    errorfoodCategoryStatus: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default foodCategorySlice.reducer;

export const {
  requestfoodCategoryList,
  responcefoodCategoryList,
  errorfoodCategoryList,
  requestfoodCategoryDelete,
  responcefoodCategoryDelete,
  errorfoodCategoryDelete,
  requestfoodCategoryStatus,
  responcefoodCategoryStatus,
  errorfoodCategoryStatus,
} = foodCategorySlice.actions;
