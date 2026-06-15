import { useState } from "react";
import * as yup from "yup";
import { connect } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, SubmitHandler } from "react-hook-form";

import { AppDispatch } from "../../redux/store";
import LoaderBtn from "../../components/common/LoaderBtn";
import { forgotpassword, home } from "../../config/routeConsts";
import { asyncSignin } from "../../redux/thunk/authThunk/signin.thunk";
import { useTranslation } from "react-i18next";
import { Callback } from "../../common/types";

interface IFormInput {
  email: string;
  password: string;
}

const Login = (props: {asyncSignin: (data: IFormInput, callback: Callback) => void}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const validationSchema = yup.object().shape({
    email: yup.string().email(t("AuthRoute.SignIn.fields.Email.Validation.url")).required(t("AuthRoute.SignIn.fields.Email.Validation.Required"))
    // eslint-disable-next-line
      .matches(/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})|([0-9]{10})+$/,
        { message: t("AuthRoute.SignIn.fields.Email.Validation.url") }),
    password: yup.string().required(t("AuthRoute.SignIn.fields.Password.Validation.Required"))
      .min(6, t("AuthRoute.SignIn.fields.Password.Validation.min")).max(21, t("AuthRoute.SignIn.fields.Password.Validation.min")),
  });

  const isLoading = false;
  const [passwordToggle, setPasswordToggle] = useState<boolean>(false);

  const { handleSubmit, register, formState: { errors } } = useForm<IFormInput>({ resolver: yupResolver(validationSchema), mode: "onChange" });

  const handleLogin: SubmitHandler<IFormInput> = (data:IFormInput) => {
    props.asyncSignin({ ...data }, () => {
      navigate(home);
    });
  };

  return (
    <>
      <div className='auth-form signin md:flex md:justify-start md:flex-col'>
        <div className='auth-title'>
          <h1 className='h-50'>{t("AuthRoute.SignIn.Heading")}</h1>
          <p>{t("AuthRoute.SignIn.Title")}</p>
        </div>
        <div className='form-wrapper'>
          <form onSubmit={handleSubmit(handleLogin)}>
            <div className="input-group w-full">
              <label htmlFor="email">{t("AuthRoute.SignIn.fields.Email.Title")}</label>
              <input
                type="text"
                id="email"
                {...register("email")}
              />
              {errors?.email?.message && (
                <span className="error-msg">{errors?.email?.message}</span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="password">{t("AuthRoute.SignIn.fields.Password.Title")}</label>
              <div>
                <div className="pwd-input">
                  <input
                    type={passwordToggle ? "text" : "password"}
                    id="password"
                    {...register("password")}
                  />

                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() => setPasswordToggle(!passwordToggle)}
                  >
                    <i className={ passwordToggle ? "icon-eye-open" : "icon-eye-close" } ></i>
                  </button>
                  {errors?.password?.message && (
                    <span className="error-msg"> {errors?.password?.message} </span>
                  )}
                </div>
              </div>
            </div>

            <div className="forget-pwd-link text-end">
              <Link to={forgotpassword}> {t("AuthRoute.SignIn.ForgotPassword")}</Link>
            </div>
            <button className="solid-btn w-full" type="submit">{isLoading ? <LoaderBtn /> : t("AuthRoute.SignIn.Heading")}</button>
          </form>
        </div>
      </div>
    </>
  );
};

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncSignin: (payload: IFormInput) => dispatch(asyncSignin(payload)),
  };
};

export default connect(null, mapDispatchToProps)(Login);
