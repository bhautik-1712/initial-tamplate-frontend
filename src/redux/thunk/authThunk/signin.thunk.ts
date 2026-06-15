import requestApi from "../../../common/request";
import {
  requestSignin,
  responseSignin,
  errorSignin,
  requestLogout,
  responseLogout,
  errorLogout,
} from "../../slices/signinSlices";
import Swal from "sweetalert2";
import { AppDispatch } from "../../store";
import { Callback } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

export const asyncSignin = (payload:any, callback?: Callback) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestSignin());
    const res = await requestApi.post("/login", payload);
    if (typeof callback==="function") {
      callback();
    }
    dispatch(responseSignin(res));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorSignin());
  }
};

export const asynclogoutUser = (payload:any, callback?: Callback) => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestLogout());
    if (!payload?.noapi) {
      await requestApi.post("/logout");
    }
    if (typeof callback==="function") {
      callback();
    }
    dispatch(responseLogout());

  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorLogout());
  }
  if (typeof callback === "function") {
    callback();
  }
};

