import requestApi from "../../../common/request";
import Swal from "sweetalert2";
import {
  requestcmsView,
  responcecmsView,
  errorcmsView,
  requestcmsUpdate,
  responcecmsUpdate,
  errorcmsUpdate,
} from "../../slices/cmsSlice";
import { Dispatch } from "@reduxjs/toolkit";
import { Callback, CMSUpdate } from "../../../common/types";
import { TermsAndConditionData } from "../../../pages/TermsAndCondition/TermsAndConditionView";
import { ApiError } from "../../../common/redux-interfaces";

//cms-View-user
export const asynccmsViewThunk = (payload:TermsAndConditionData) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestcmsView());
    const response:any = await requestApi.post("/cms/view", payload);
    dispatch(responcecmsView(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorcmsView());
  }
};

// editcms
export const asynccmsUpdateThunk = (payload:CMSUpdate, callback?:Callback) => async (dispatch: Dispatch) => {
  try {
    dispatch(requestcmsUpdate());
    const response:any = await requestApi.post("/cms/edit", payload);

    if (typeof callback === "function") {
      callback();
    }
    Swal.fire({
      text: response?.meta?.message,
      icon: "success",
    });
    dispatch(responcecmsUpdate(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorcmsUpdate());
  }
};

