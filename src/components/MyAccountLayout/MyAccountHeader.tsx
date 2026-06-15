import React from "react";
import SiteBreadcrumb from "../SiteBreadcrumb/SiteBreadcrumb";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const MyAccountHeader = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const myAccountHeaderBreadcrumbData = [
    {
      title: "AuthRoute.Landing.Dashboard.2",
      url: "/",
    },
    {
      title: `${t("AuthRoute.Header.MyAccount")}${
        location?.pathname.includes("/edit-profile")
          ? " / Edit Profile"
          : " / Change Password"
      }`,
    },
  ];

  return (
    <>
      <SiteBreadcrumb
        BreadcrumbData={myAccountHeaderBreadcrumbData}
        className="protected-breadcrumb"
      />
      <div className="protected-head flex items-center justify-between flex-wrap py-4">
        <h2>{t("AuthRoute.Header.MyAccount")}</h2>
      </div>
    </>
  );
};

export default React.memo(MyAccountHeader);
