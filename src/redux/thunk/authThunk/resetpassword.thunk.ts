import requestApi from "../../../common/request";
import {
  errorresetpassword,
  requestresetpassword,
  responseresetpassword,
  errorresendotp,
  requestresendotp,
  responseresendotp,
} from "../../slices/resetpasswordSlice";

import Swal from "sweetalert2";
import { AppDispatch } from "../../store";
import { Callback, ResetPasswordParams } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

export const asyncresetpassword = (payload:ResetPasswordParams, callback: Callback) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestresetpassword());
    const res:any = await requestApi.post("/reset-password", payload);
    Swal.fire({
      text: res?.meta?.message,
      icon: "success",
    });
    dispatch(responseresetpassword(res));
    callback();
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorresetpassword());
  }
};

export const asyncresendotp = (payload:{ email: string }, callback: Callback) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestresendotp());
    const res :any= await requestApi.post("/resend-otp", payload);
    Swal.fire({
      text: res?.meta?.message,
      icon: "success",
    });
    if (typeof callback==="function") {
      callback();
    }
    dispatch(responseresendotp(res));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorresendotp());
  }
};
