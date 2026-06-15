import {
  requestviewprofillist,
  responseviewprofillist,
  errorviewprofillist,
} from "../../slices/viewprofileSlice";
import requestApi from "../../../common/request";
import { responseviewprofile } from "../../slices/signinSlices";
import Swal from "sweetalert2";
import { AppDispatch } from "../../store";
import { ApiError } from "../../../common/redux-interfaces";

export const asyncviewprofile = () => async(dispatch: AppDispatch) => {

  try {
    dispatch(requestviewprofillist());
    const res = await requestApi.post("/view-profile");
    dispatch(responseviewprofillist(res?.data));
    dispatch(responseviewprofile(res));
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorviewprofillist());
  }
};
