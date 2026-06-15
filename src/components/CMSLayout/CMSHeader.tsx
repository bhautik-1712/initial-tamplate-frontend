import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { home } from "../../config/routeConsts";
import SiteBreadcrumb from "../SiteBreadcrumb/SiteBreadcrumb";

const CMSHeader = () => {
  const { t } = useTranslation();

  const location = useLocation();

  const CMSBreadcrumbData = [
    {
      title: "Home",
      url: home,
    },
    {
      title: `Content Management / ${location.pathname?.includes("configuration") ? "Config" : location.pathname?.includes("privacy-policy-view") ? "  Privacy Policy" : "  Terms And Conditions"}`,
    },
  ];

  return (
    <>
      <SiteBreadcrumb BreadcrumbData={CMSBreadcrumbData}
        className="protected-breadcrumb" />
      <div className="protected-head flex items-center justify-between flex-wrap py-4">
        <h2>{t("AuthRoute.Sidebar.5")}</h2>
      </div>
    </>
  );
};

export default CMSHeader;
