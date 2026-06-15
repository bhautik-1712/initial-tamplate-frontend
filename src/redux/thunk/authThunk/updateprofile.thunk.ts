import requestApi from "../../../common/request";
import { responseviewprofile } from "../../slices/signinSlices";
import {
  errorupdateprofil,
  requestupdateprofil,
  responseupdateprofil,
} from "../../slices/updateprofileSlice";
import Swal from "sweetalert2";
import { AppDispatch } from "../../store";
import { Callback } from "../../../common/types";
import { ApiError } from "../../../common/redux-interfaces";

export const asyncupdateprofile = (payload: FormData, callback?: Callback) => async (dispatch: AppDispatch) => {

  try {
    dispatch(requestupdateprofil());
    const res:any = await requestApi.post("/edit-profile", payload);
    Swal.fire({
      text: res?.meta?.message,
      icon: "success",
    });

    dispatch(responseupdateprofil());
    if (typeof payload.get("profilePicture") === "object") {
      const profilePicture = payload.get("profilePicture");

      dispatch(
        responseviewprofile({
          ...res,
          localImg: profilePicture instanceof Blob ? URL.createObjectURL(profilePicture) : "",
        }),
      );
    } else {
      dispatch(responseviewprofile(res));
    }
    if (typeof callback === "function") {
      callback();
    }
  } catch (error) {
    const err = error as ApiError;
    Swal.fire({
      text: err.message,
      icon: "error",
    });
    dispatch(errorupdateprofil());
  }
};
