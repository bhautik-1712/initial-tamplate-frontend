import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestdailyTargetList,
  responcedailyTargetList,
  errordailyTargetList,
  requestdailyTargetDelete,
  responcedailyTargetDelete,
  errordailyTargetDelete,
  requestdailyTargetStatus,
  responcedailyTargetStatus,
  errordailyTargetStatus,
} from "../../slices/dailyTargetSlice";
import { Dispatch } from "@reduxjs/toolkit";
import { BooleanCallback, Callback, DailyTargetDelete } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

//DailyTarget -List
export const asyncDailyTargetListThunk = (payload:object) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestdailyTargetList());
    const response = await requestApi.post("/daily-target/list", payload);
    if (response) {
      dispatch(responcedailyTargetList(response));
    }
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errordailyTargetList());
  }
};

//Update- DailyTarget
export const asyncDailyTargetUpdateThunk = (payload: FormData, callback: Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestdailyTargetStatus());
    const response:any = await requestApi.post("/daily-target/add-edit", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responcedailyTargetStatus(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errordailyTargetStatus());
  }
};

//DailyTarget-Delete
export const asyncDailyTargetDeleteThunk = (payload:DailyTargetDelete, callback:BooleanCallback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestdailyTargetDelete());
    const response :any= await requestApi.post("/daily-target/delete", payload);
    dispatch(responcedailyTargetDelete(response));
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
    dispatch(errordailyTargetDelete());
  }
};
