import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestfoodCategoryList,
  responcefoodCategoryList,
  errorfoodCategoryList,
  requestfoodCategoryDelete,
  responcefoodCategoryDelete,
  errorfoodCategoryDelete,
  requestfoodCategoryStatus,
  responcefoodCategoryStatus,
  errorfoodCategoryStatus,
} from "../../slices/foodCategorySlice";
import { Dispatch } from "@reduxjs/toolkit";
import { BooleanCallback, Callback, FoodCategoryDelete } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

//FoodCategory -List
export const asyncFoodCategoryListThunk = (payload:object) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestfoodCategoryList());
    const response = await requestApi.post("/food-category/list", payload);
    if (response) {
      dispatch(responcefoodCategoryList(response));
    }
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorfoodCategoryList());
  }
};

//Update- FoodCategory
export const asyncFoodCategoryUpdateThunk = (payload: FormData, callback: Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestfoodCategoryStatus());
    const response:any = await requestApi.post("/food-category/add-edit", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responcefoodCategoryStatus(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorfoodCategoryStatus());
  }
};

//FoodCategory-Delete
export const asyncFoodCategoryDeleteThunk = (payload:FoodCategoryDelete, callback:BooleanCallback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestfoodCategoryDelete());
    const response :any= await requestApi.post("/food-category/delete", payload);
    dispatch(responcefoodCategoryDelete(response));
    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    if (typeof callback === "function") {
      callback(true);
    }
    dispatch(errorfoodCategoryDelete());
  }
};
