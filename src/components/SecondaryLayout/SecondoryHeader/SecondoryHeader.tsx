import { useState } from "react";
import { connect } from "react-redux";
import { NavLink } from "react-router-dom";

import { Callback } from "../../../common/types";
import { AppDispatch, RootState } from "../../../redux/store";
import { editAccount, home } from "../../../config/routeConsts";
import { asynclogoutUser } from "../../../redux/thunk/authThunk/signin.thunk";
import DeleteLogoutModal from "../../SiteModal/DeleteLogoutModal/DeleteLogoutModal";

import Logo from "../../../assets/images/dashboard-logo.svg";
import defaultImage from "../../../assets/images/signUpUser.png";

import "./SecondoryHeader.scss";
import { useTranslation } from "react-i18next";
import { Admin } from "../../../common/redux-interfaces";

interface SecondoryHeaderProps {
  signInState: {adminDetails: Admin | null};
  setmobileToggle: (mobiletoggle: boolean) => void;
  asynclogoutUser: (callback: Callback) => void
}

const SecondoryHeader = (props: SecondoryHeaderProps) => {

  const { adminDetails } = props.signInState;
  const { t } = useTranslation();

  const [show, setshow] = useState(false);
  const [Toggle2, setToggle2] = useState(false);

  const OpenMenu2 = () => {
    setToggle2(!Toggle2);
  };

  const openMobileMenu = () => {
    props.setmobileToggle(true);
    document.body.classList.add("open-menu");
  };

  const logOutClickFunction = () => {
    setshow(true);
    setToggle2(false);
  };

  return (
    <>
      <header className="flex justify-between protected-header">
        <div className="flex items-center">
          <div className="flex items-center protected-logo">
            <div
              className="flex items-center protected-mobile-toggle"
              onClick={openMobileMenu}
            >
              <i className=""></i>
            </div>
            <NavLink to={home}>
              <img src={Logo} alt="logo" />
            </NavLink>
          </div>
        </div>
        <div className="flex items-center action-group">
          <div
            className="my-account-dropdown"
            onMouseLeave={() => setToggle2(false)}
          >
            <div
              className="flex items-center account-toggle"
              onClick={OpenMenu2}
            >
              <img
                src={adminDetails?.profilePicture || defaultImage}
                alt="user-image"
                width={50}
                height={50}
              />
              <h5 className="title">
                {adminDetails?.firstName ? adminDetails?.firstName + " " + adminDetails?.lastName : "Leslie Alexander"}
              </h5>
              <i className="icon-back"></i>
            </div>
            <div
              className={`account-body ${Toggle2 === true ? "show" : ""}`}
            >
              <NavLink
                to={editAccount}
                className="flex items-center link"
                onClick={() => setToggle2(false)}
              >
                <i className="icon-account"></i>
                {t("AuthRoute.Header.MyAccount")}
              </NavLink>
              <div
                className="flex items-center link"
                onClick={() => logOutClickFunction()}
              >
                <i className="icon-logout"></i>
                {t("AuthRoute.Header.LogOut")}
              </div>
            </div>
          </div>
        </div>
        <DeleteLogoutModal
          show={show}
          setshow={setshow}
          title={
            <>
              {t("Common.AreYouSure")}
              <br />
              {t("Common.LogOut")}?
            </>
          }
          IconClass={"icon-logout"}
          SolidBTNText={t("Common.LogOut")}
          deleteItem={props.asynclogoutUser}
        />
      </header>
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { signInState: state.signin };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asynclogoutUser: (callback: Callback) => dispatch(asynclogoutUser(callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(SecondoryHeader);

