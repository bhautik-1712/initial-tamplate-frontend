import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestconfigurationView,
  responceconfigurationView,
  errorconfigurationView,
  requestconfigurationUpdate,
  responceconfigurationUpdate,
  errorconfigurationUpdate,
} from "../../slices/configurationSlice";
import { Dispatch } from "@reduxjs/toolkit";
import { Callback, ConfigurationFormData } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

//configuration-View-user
export const asyncconfigurationViewThunk = () => async (dispatch: Dispatch) => {
  try {
    dispatch(requestconfigurationView());
    const response = await requestApi.post("/config/view", {});
    dispatch(responceconfigurationView(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorconfigurationView());
  }
};

// editconfiguration
export const asyncconfigurationUpdateThunk = (payload:ConfigurationFormData, callback?:Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestconfigurationUpdate());
    const response:any = await requestApi.post("/config/edit", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responceconfigurationUpdate(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorconfigurationUpdate());
  }
};

