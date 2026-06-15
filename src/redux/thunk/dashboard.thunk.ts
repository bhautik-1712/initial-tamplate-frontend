import requestApi from "../../common/request";
import Swal from "sweetalert2";
import {
  requestdashboardView,
  responcedashboardView,
  errordashboardView,
} from "../slices/dashboardSlice";
import { AppDispatch } from "../store";
import { ApiError } from "../../common/redux-interfaces";

export const asyncdashboardViewThunk = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(requestdashboardView());
    const response = await requestApi.post("/dashboard", {});
    dispatch(responcedashboardView(response));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errordashboardView());
  }
};
