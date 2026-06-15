import requestApi from "../../../common/request";
import {
  errorforgotpassword,
  requestforgotpassword,
  responseforgotpassword,
} from "../../slices/forgotpasswordSlice";
import Swal from "sweetalert2";
import { AppDispatch } from "../../store";
import { Callback, ForgotPasswordFormData } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

export const asyncforgotpassword = (payload:ForgotPasswordFormData, callback: Callback) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestforgotpassword());
    const res:any = await requestApi.post("/forgot-password", payload);
    dispatch(responseforgotpassword(res));
    callback();
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorforgotpassword());
  }
};
