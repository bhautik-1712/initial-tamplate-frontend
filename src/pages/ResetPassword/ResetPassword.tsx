import React, { useState, useEffect } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { forgotpassword, home } from "../../config/routeConsts";
import BackButton from "../../components/common/BackButton";
import { AppDispatch } from "../../redux/store";
import { connect, useDispatch } from "react-redux";
import { asyncresendotp, asyncresetpassword } from "../../redux/thunk/authThunk/resetpassword.thunk";
import { useTranslation } from "react-i18next";
import { Callback, ResetPasswordParams } from "../../common/types";

// Components
const OtpInputControl = React.lazy(() => import("../../components/OtpInputControl"));

 interface ResetPasswordData {
  newpassword: string;
  confirmpassword: string;
  otp: string;
}

interface ResetPasswordProps {
  asyncresetpassword: (params: ResetPasswordParams, callback: Callback) => void
}

const ResetPassword = (props: ResetPasswordProps) => {

  const { state } = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [otp, setOtp] = useState<string>("");
  const [newpasswordToggle, setNewPasswordToggle] = useState(false);
  const [confirmpasswordToggle, setConfirmPasswordToggle] = useState(false);

  const validationSchema = yup.object({
    otp: yup.string().required(t("AuthRoute.ResetPassword.fields.VerificationCode.Validation.Required")).trim(),
    newpassword: yup
      .string()
      .required(t("AuthRoute.ResetPassword.fields.Password.Validation.Required"))
      .trim()
      .min(6, t("AuthRoute.ResetPassword.fields.Password.Validation.min"))
      .max(21, t("AuthRoute.ResetPassword.fields.Password.Validation.min")),
    confirmpassword: yup
      .string()
      .required(t("AuthRoute.ResetPassword.fields.ConfirmPassword.Validation.Required"))
      .trim()
      .min(6, t("AuthRoute.ResetPassword.fields.ConfirmPassword.Validation.min"))
      .max(21, t("AuthRoute.ResetPassword.fields.ConfirmPassword.Validation.min"))
      .oneOf([yup.ref("newpassword")], t("AuthRoute.ResetPassword.fields.ConfirmPassword.Validation.oneOf")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const toggleNewPassFun = () => {
    setNewPasswordToggle(newpasswordToggle ? false : true);
  };

  const toggleConfirmPassFun = () => {
    setConfirmPasswordToggle(confirmpasswordToggle ? false : true);
  };

  const handleresetForm: SubmitHandler<ResetPasswordData> = (data) => {
    props.asyncresetpassword(
      {
        email: state,
        otp: Number(otp),
        password: data.newpassword,
      },
      () => {
        navigate(home);
      },
    );
  };

  useEffect(() => {
    if (!state) {
      navigate(forgotpassword);
    }
  }, [state, navigate]);

  return (
    <div className="auth-form reset-password md:flex md:justify-start md:flex-col">
      <Link to={forgotpassword}>
        <BackButton />
      </Link>

      <div className="auth-title">
        <h1 className="h-50">{t("AuthRoute.ResetPassword.Heading")}</h1>
        <p>
          {t("AuthRoute.ResetPassword.Title")}
        </p>
      </div>

      <div className="form-wrapper">
        <form onSubmit={handleSubmit(handleresetForm)}>
          <div className="input-group timmer-group w-full">
            <label htmlFor="otp">{t("AuthRoute.ResetPassword.fields.VerificationCode.Title")}</label>
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <OtpInputControl
                  {...field}
                  autoFocus
                  isNumberInput
                  length={4}
                  onChangeOTP={(otp: string) => {
                    field.onChange(otp);
                    setOtp(otp);
                  }}
                />
              )}
            />
            {errors?.otp?.message && (
              <span className="error-msg">
                {errors?.otp?.message}
              </span>
            )}

          </div>
          <div className="input-group w-full">
            <label htmlFor="new-password">{t("AuthRoute.ResetPassword.fields.Password.Title")}</label>
            <div className="pwd-input">
              <input
                type={newpasswordToggle ? "text" : "password"}
                id="new-password"
                {...register("newpassword")}
              />
              {errors?.newpassword?.message && (
                <span className="error-msg">
                  {errors?.newpassword?.message}
                </span>
              )}
              <button
                type="button"
                className="eye-btn"
                onClick={toggleNewPassFun}
              >
                <i
                  className={
                    newpasswordToggle
                      ? "icon-eye-open"
                      : "icon-eye-close"
                  }
                ></i>
              </button>
            </div>
          </div>
          <div className="input-group w-full">
            <label htmlFor="confirm-password">
              {t("AuthRoute.ResetPassword.fields.ConfirmPassword.Title")}
            </label>
            <div className="pwd-input">
              <input
                type={
                  confirmpasswordToggle ? "text" : "password"
                }
                id="confirm-password"
                {...register("confirmpassword")}
              />
              {errors?.confirmpassword?.message && (
                <span className="error-msg">
                  {errors?.confirmpassword?.message}
                </span>
              )}

              <button
                type="button"
                className="eye-btn"
                onClick={toggleConfirmPassFun}
              >
                <i
                  className={
                    confirmpasswordToggle
                      ? "icon-eye-open"
                      : "icon-eye-close"
                  }
                ></i>
              </button>
            </div>
          </div>
          <button className="solid-btn w-full" type="submit">
            {t("AuthRoute.ResetPassword.SubmitButton")}
          </button>
          <Timmer />
        </form>
      </div>
    </div>
  );
};

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncresetpassword: (payload: ResetPasswordParams, callback: Callback) => dispatch(asyncresetpassword(payload, callback)),
  };
};

export default connect(null, mapDispatchToProps)(ResetPassword);

const Timmer = () => {
  const { state } = useLocation();
  const [count, setcount] = useState(59);
  const { t } = useTranslation();
  const useAppDispatch: () => AppDispatch = useDispatch;
  const dispatch = useAppDispatch();

  useEffect(() => {
    const time = setInterval(() => {
      setcount((p) => p - 1);
    }, 1000);
    return () => {
      clearInterval(time);
    };
  }, []);

  return count > 0
    ? (
      <div className="para">
        <span className="link">
          {" "}
          {t("AuthRoute.ResetPassword.ResendCodeSecond")}{" "} : 00:{count < 10 ? `0${count}` : count}
        </span>
      </div>
    )
    : (
      <div className="para">
        <button
          className="link cursor-pointer"
          onClick={() => {
            dispatch(asyncresendotp({ email: state }, () => {
              setcount(59);
            }));
          }}
          type="button"
        >{t("AuthRoute.ResetPassword.ResendCodeSecond")}
        </button>
      </div>
    );
};
