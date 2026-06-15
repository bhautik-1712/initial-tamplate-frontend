import { useEffect } from "react";
import * as yup from "yup";
import Swal from "sweetalert2";
import { connect } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { AppDispatch, RootState } from "../../redux/store";
import { asyncviewprofile } from "../../redux/thunk/authThunk/viewprofile.thunk";
import { asyncupdateprofile } from "../../redux/thunk/authThunk/updateprofile.thunk";

import MyAccountUserImage from "../../assets/images/signUpUser.png";
import { useTranslation } from "react-i18next";
import { ViewProfiletate } from "../../common/redux-interfaces";

function showImag(imgUrl:string | File[] | null | undefined) {
  if (imgUrl) {
    if (typeof imgUrl === "string") {
      return imgUrl;
    } else {
      return URL.createObjectURL(imgUrl?.[0]);
    }
  }
}

interface EditAccountProps {
  asyncviewprofile: () => void;
  asyncupdateprofile: (params: FormData) => void;
  viewprofile: ViewProfiletate;
}

const EditAccount = (props: EditAccountProps) => {
  const { t } = useTranslation();
  const { userDetail } = props.viewprofile;

  useEffect(() => {
    props.asyncviewprofile();
  }, []);

  const validationSchema = yup.object({
    firstName: yup
      .string()
      .required(t("AuthRoute.Landing.Profile.PersonalDetails.fields.FirstName.Validation.Required"))
      .trim(),
    lastName: yup
      .string()
      .required(t("AuthRoute.Landing.Profile.PersonalDetails.fields.LastName.Validation.Required"))
      .trim(),
    email: yup.string().email(t("AuthRoute.Landing.Profile.PersonalDetails.fields.Email.Validation.url"))
      .required(t("AuthRoute.Landing.Profile.PersonalDetails.fields.Email.Validation.Required")).matches(
      // eslint-disable-next-line
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        , "Please enter correct email").trim(),
    profile: yup.mixed().test("type", "Accepted image formats", (value:any) => {
      if (typeof value === "string") {
        return true;
      }
      return !value || (value && value[0].type.startsWith("image/"));
    }),
  });

  const { register, handleSubmit, formState: { errors }, reset, watch, control } = useForm({
    resolver: yupResolver(validationSchema),
  });

  function onSubmit(data:any) {
    const formdata = new FormData();
    formdata.append("firstName", data?.firstName);
    formdata.append("lastName", data?.lastName);
    formdata.append("email", data?.email);
    formdata.append("mobileNumber", data?.mobileNumber || "9876543210");

    if (typeof data?.profile === "object") {
      formdata.append("profilePicture", data?.profile?.[0]);
    } else {
      formdata.append("profilePicture", data?.profile);
    }
    props.asyncupdateprofile(formdata);
  }

  useEffect(() => {
    if (userDetail) {
      reset({
        firstName: userDetail?.firstName,
        lastName: userDetail?.lastName,
        email: userDetail?.email,
        profile: userDetail?.profilePicture,
      });
    }
  }, [userDetail, reset]);

  return (
    <div className="personal-details-page account-common-details">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="account-title">
          <h2>{t("AuthRoute.Landing.Profile.PersonalDetails.Title")}</h2>

        </div>
        <div className="user-profile flex items-center justify-center flex-col">
          <div className="users-image">
            <img
              onError={(e:any) => {
                e.target.src = MyAccountUserImage;
              }}
              src={showImag(watch("profile") as string | File[] | null | undefined ||"") ?? MyAccountUserImage}
              width={160}
              height={160}
              alt="Profile Image"
            />
            <label className='flex items-center justify-center edit-profile'>
              <Controller
                control={control}
                name="profile"
                render={({ field: { onChange } }) => {
                  return (
                    <input
                      accept="image/png,image/jpg,image/jpeg"
                      type="file"
                      name="profile"
                      id="profilePicture"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const accept = e.target?.accept ?? "";
                        const files = e.target.files;

                        if (files && accept.split(",").includes(files[0]?.type)) {
                          onChange(e.target.files);
                        } else {
                          Swal.fire({
                            text: "Please select valid file type",
                            icon: "warning",
                          });
                        }
                      }}
                    />
                  );
                }}
              />
              <i className="icon-edit"></i>
            </label>
          </div>
          {errors?.profile?.message && <span className="error-msg">
            {errors?.profile?.message}
          </span>}
        </div>
        <div className="form-content mt-32">
          <div className="sm:flex sm:items-center sm:gap-4 2xl:gap-5">
            <div className="input-group w-full">
              <label htmlFor="firstName">{t("AuthRoute.Landing.Profile.PersonalDetails.fields.FirstName.Title")}</label>
              <input
                type="text"
                id="firstName"
                {...register("firstName")}
              />
              {errors?.firstName?.message && (
                <span className="error-msg">
                  {errors?.firstName?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="lastName">{t("AuthRoute.Landing.Profile.PersonalDetails.fields.LastName.Title")}</label>
              <input
                type="text"
                id="lastName"
                {...register("lastName")}
              />
              {errors?.lastName?.message && (
                <span className="error-msg">
                  {errors?.lastName?.message}
                </span>
              )}
            </div>
          </div>
          <div className="input-group w-full">
            <label htmlFor="email">{t("AuthRoute.Landing.Profile.PersonalDetails.fields.Email.Title")}</label>
            <input
              readOnly
              type="email"
              id="email"
              {...register("email")}
            />
            {errors?.email?.message && (
              <span className="error-msg">
                {errors?.email?.message}
              </span>
            )}
          </div>
          <button className="solid-btn dashboard-form-btn">{t("Common.Save")}</button>
        </div>
      </form>
    </div>
  );
};

function mapStateToProps(state: RootState) {
  return { viewprofile: state.viewprofile };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncviewprofile: () => dispatch(asyncviewprofile()),
    asyncupdateprofile: (params: FormData) => dispatch(asyncupdateprofile(params)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(EditAccount);
