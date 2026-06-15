import { Dispatch } from "@reduxjs/toolkit";
import requestApi from "../../../common/request";
import {
  requestchangepassword,
  responsechangepassword,
  errorchangepassword,
} from "../../slices/changepasswordSlice";
import Swal from "sweetalert2";
import { Callback } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

export interface ChangePasswordPayload {
  oldPassword:string;
  password: string;
}

export interface ApiResponse {
  meta: {
    message: string;
  };
  [key: string]: any; // If you expect other fields in the response
}

export const asyncChangepassword = (payload: ChangePasswordPayload, callback: Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestchangepassword());
    const res:any = await requestApi.post("/change-password", payload);
    Swal.fire({
      text: res?.meta?.message,
      icon: "success",
    });
    dispatch(responsechangepassword(res));
    if (typeof callback ==="function"){
      callback();
    }
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorchangepassword());
  }
};

