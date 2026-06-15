import * as yup from "yup";
import { connect } from "react-redux";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";

import LoaderBtn from "../../components/common/LoaderBtn";
import { AppDispatch, RootState } from "../../redux/store";
import BackButton from "../../components/common/BackButton";
import { home, resetpassword } from "../../config/routeConsts";
import { asyncforgotpassword } from "../../redux/thunk/authThunk/forgotpassword.thunk";
import { useTranslation } from "react-i18next";
import { Callback, ForgotPasswordFormData } from "../../common/types";

interface ForgotPasswordProps {
  forgotpasswordState: {isLoading: boolean};
  asyncforgotpassword: (data: ForgotPasswordFormData, callback: Callback) => void;
}

const ForgotPassword = (props: ForgotPasswordProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { isLoading } = props.forgotpasswordState;

  const validationSchema = yup.object({
    email: yup.string().email(t("AuthRoute.ForgotPassword.fields.Email.Validation.url"))
      .required(t("AuthRoute.ForgotPassword.fields.Email.Validation.Required")).matches(
      // eslint-disable-next-line
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        , t("AuthRoute.ForgotPassword.fields.Email.Validation.url")).trim(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({ resolver: yupResolver(validationSchema), mode: "onChange" });

  const ForgotPasswordHandle = (data:ForgotPasswordFormData) => {
    props.asyncforgotpassword(data,
      () => {
        navigate(resetpassword, { state: data.email });
      });
  };

  return (
    <div className="auth-form forgot-password md:flex md:justify-start md:flex-col">
      <Link to={home}><BackButton /></Link>
      <div className="auth-title">
        <h1 className="h-50"> {t("AuthRoute.ForgotPassword.Heading")}</h1>
        <p>{t("AuthRoute.ForgotPassword.Title")}</p>
      </div>
      <div className="form-wrapper">
        <form onSubmit={handleSubmit(ForgotPasswordHandle)}>
          <div className="input-group w-full">
            <label htmlFor="email"> {t("AuthRoute.ForgotPassword.fields.Email.Title")}</label>
            <input
              type="text"
              id="email"
              {...register("email")}
            />
            {errors?.email?.message && (
              <span className="error-msg">{errors?.email?.message}</span>
            )}
          </div>
          <button className="solid-btn w-full" disabled={isLoading} type="submit">
            {isLoading ? <LoaderBtn /> : t("AuthRoute.ForgotPassword.SubmitButton")}
          </button>
        </form>
      </div>
    </div>
  );
};

function mapStateToProps(state: RootState) {
  return { forgotpasswordState: state.forgotpassword };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncforgotpassword: (payload: ForgotPasswordFormData, callback: Callback) => dispatch(asyncforgotpassword(payload, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ForgotPassword);
