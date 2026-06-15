import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestactiviyStatusList,
  responceactiviyStatusList,
  erroractiviyStatusList,
  requestactiviyStatusDelete,
  responceactiviyStatusDelete,
  erroractiviyStatusDelete,
  requestactiviyStatusStatus,
  responceactiviyStatusStatus,
  erroractiviyStatusStatus,
} from "../../slices/activityStatusSlice";
import { ActivityStatusState, ApiError } from "../../../common/redux-interfaces";
import { Dispatch } from "@reduxjs/toolkit";
import { ActivityStatusDelete, BooleanCallback, Callback, PaginationType } from "../../../common/types";

//ActivityStatus -List
export const asyncActivityStatusListThunk = (payload:PaginationType) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestactiviyStatusList());
    const response = await requestApi.post("/activity-status/list", payload);
    dispatch(responceactiviyStatusList(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(erroractiviyStatusList());
  }
};

//Update- ActivityStatus
export const asyncActivityStatusUpdateThunk = (payload: ActivityStatusState, callback: Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestactiviyStatusStatus());
    const response :any= await requestApi.post("/activity-status/add-edit", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responceactiviyStatusStatus(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(erroractiviyStatusStatus());
  }
};

//ActivityStatus-Delete
export const asyncActivityStatusDeleteThunk = (payload:ActivityStatusDelete, callback:BooleanCallback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestactiviyStatusDelete());
    const response:any = await requestApi.post("/activity-status/delete", payload);
    dispatch(responceactiviyStatusDelete(response));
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
    dispatch(erroractiviyStatusDelete());
  }
};
