import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { asyncChangepassword, ChangePasswordPayload } from "../../redux/thunk/authThunk/changepassword.thunk";
import { connect } from "react-redux";
import { AppDispatch } from "../../redux/store";
import { Callback } from "../../common/types";
import { useTranslation } from "react-i18next";

export interface ChangePasswordProps {
  oldPassword:string;
  confirmPassword: string;
  newPassword: string;
}

const ChangePasswordForm = (props: {asyncChangepassword: (data: ChangePasswordPayload, callback: Callback) => void}) => {

  const { t } = useTranslation();
  const [passwordShown, setPasswordShown] = useState<string[]>([]);

  const validationSchema = yup.object({
    oldPassword: yup
      .string()
      .required("Please enter old password")
      .trim(),
    newPassword: yup
      .string()
      .required("Please enter new password")
      .trim()
      .min(6, "New password must be 6 to 21 characters long.")
      .max(21, "New password must be 6 to 21 characters long."),
    confirmPassword: yup
      .string()
      .required("Please enter confirm password")
      .trim()
      .min(6, "Confirm password must be 6 to 21 characters long.")
      .max(21, "Confirm password must be 6 to 21 characters long.")
      .oneOf(
        [yup.ref("newPassword")],
        "Confirm password must match with new password",
      ),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const updatePassword: SubmitHandler<ChangePasswordProps> = (e) => {
    props.asyncChangepassword(
      {
        oldPassword: e.oldPassword,
        password: e.newPassword,
      },
      () => {
        reset();
      },
    );
  };

  const togglePasswordVisiblity = (e: string) => {
    setPasswordShown((ert) => {
      if (ert.includes(e)) {
        return ert.filter((ttt) => {
          return ttt !== e;
        });
      } else {
        return [...ert, e];
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(updatePassword)}>
      <div className="account-title">
        <h2>{t("AuthRoute.Landing.Profile.ChangePassword.Title")}</h2>
      </div>
      <div className="form-content mt-32">
        <div className="input-group w-full">
          <label htmlFor="password">{t("AuthRoute.Landing.Profile.ChangePassword.fields.CurrentPassword.Title")}</label>
          <div className="pwd-input">
            <input
              type={
                passwordShown?.includes("oldPassword") ? "text" : "password"
              }
              id="oldPassword"
              {...register("oldPassword")}
            />
            <button
              type="button"
              className="eye-btn"
              aria-label="Eye"
              onClick={() => {
                togglePasswordVisiblity("oldPassword");
              }}
            >
              {passwordShown?.includes("oldPassword")
                ? (
                  <i className="icon-eye-open"></i>
                )
                : (
                  <i className="icon-eye-close"></i>
                )}
            </button>
          </div>
          {errors?.oldPassword?.message && (
            <span className="error-msg">{errors?.oldPassword?.message}</span>
          )}
        </div>
        <div className="input-group w-full">
          <label htmlFor="password">{t("AuthRoute.Landing.Profile.ChangePassword.fields.NewPassword.Title")}</label>
          <div className="pwd-input">
            <input
              type={passwordShown?.includes("Password") ? "text" : "password"}
              id="password"
              {...register("newPassword")}
            />
            <button
              type="button"
              className="eye-btn"
              aria-label="Eye"
              onClick={() => {
                togglePasswordVisiblity("Password");
              }}
            >
              {passwordShown?.includes("Password")
                ? (
                  <i className="icon-eye-open"></i>
                )
                : (
                  <i className="icon-eye-close"></i>
                )}
            </button>
          </div>
          {errors?.newPassword?.message && (
            <span className="error-msg">{errors?.newPassword?.message}</span>
          )}
        </div>
        <div className="input-group w-full">
          <label htmlFor="password">{t("AuthRoute.Landing.Profile.ChangePassword.fields.ConfirmPassword.Title")}</label>
          <div className="pwd-input">
            <input
              type={
                passwordShown?.includes("confirmPassword") ? "text" : "password"
              }
              id="confirmPassword"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              className="eye-btn"
              aria-label="Eye"
              onClick={() => {
                togglePasswordVisiblity("confirmPassword");
              }}
            >
              {passwordShown?.includes("confirmPassword")
                ? (
                  <i className="icon-eye-open"></i>
                )
                : (
                  <i className="icon-eye-close"></i>
                )}
            </button>
          </div>
          {errors?.confirmPassword?.message && (
            <span className="error-msg">
              {errors?.confirmPassword?.message}
            </span>
          )}
        </div>
        <button type="submit" className="solid-btn dashboard-form-btn">
          {t("AuthRoute.Landing.Profile.ChangePassword.Button.Title")}
        </button>
      </div>
    </form>
  );
};

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncChangepassword: (payload: ChangePasswordPayload, callback: Callback) => dispatch(asyncChangepassword(payload, callback)),
  };
};

export default connect(null, mapDispatchToProps)(ChangePasswordForm);
