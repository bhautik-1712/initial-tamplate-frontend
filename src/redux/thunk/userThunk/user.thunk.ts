import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestuserList,
  responceuserList,
  erroruserList,
  requestuserView,
  responceuserView,
  erroruserView,
  requestuserStatus,
  responceuserStatus,
  erroruserStatus,
} from "../../slices/userSlice";
import { Dispatch } from "@reduxjs/toolkit";
import { Callback, PaginationType } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

//User -List
export const asyncUserListThunk = (payload:PaginationType) => async (dispatch:Dispatch) => {
  try {
    dispatch(requestuserList());
    const response = await requestApi.post("/user/list", payload);
    dispatch(responceuserList(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(erroruserList());
  }
};

// View- User
export const asyncUserViewThunk = (payload:{userId: string}, callback:Callback) => async (dispatch:Dispatch) => {
  try {
    dispatch(requestuserView());
    const response = await requestApi.post("/user/view", payload);
    dispatch(responceuserView(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(erroruserView());
    callback();
  }
};

//Update- User- Status
export const asyncUserStatusUpdateThunk = (payload:{userId:string, status: number}, callback:Callback) => async (dispatch:Dispatch) => {
  try {
    dispatch(requestuserStatus());
    const response :any= await requestApi.post("/user/change-status", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responceuserStatus(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(erroruserStatus());
  }
};

