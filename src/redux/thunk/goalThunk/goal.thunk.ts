import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestgoalList,
  responcegoalList,
  errorgoalList,
  requestgoalDelete,
  responcegoalDelete,
  errorgoalDelete,
  requestgoalStatus,
  responcegoalStatus,
  errorgoalStatus,
} from "../../slices/goalSlice";
import { ApiError, GoalState } from "../../../common/redux-interfaces";
import { Dispatch } from "@reduxjs/toolkit";
import { BooleanCallback, Callback, GoalDelete, PaginationType } from "../../../common/types";

//Goal -List
export const asyncGoalListThunk = (payload:PaginationType) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestgoalList());
    const response = await requestApi.post("/goal/list", payload);
    dispatch(responcegoalList(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorgoalList());
  }
};

//Update- Goal
export const asyncGoalUpdateThunk = (payload: GoalState, callback: Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestgoalStatus());
    const response:any = await requestApi.post("/goal/add-edit", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responcegoalStatus(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorgoalStatus());
  }
};

//Goal-Delete
export const asyncGoalDeleteThunk = (payload:GoalDelete, callback: BooleanCallback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestgoalDelete());
    const response:any = await requestApi.post("/goal/delete", payload);
    dispatch(responcegoalDelete(response));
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
    dispatch(errorgoalDelete());
  }
};
