import React from "react";
import "./Sidebar.scss";
import { NavLink } from "react-router-dom";
import {
  activitystatusmanagement,
  foodcategorymanagement,
  dailytargetmanagement,
  goalmanagement,
  home,
  privacypolicyview,
  usermanagement,
} from "../../../config/routeConsts";
import { useTranslation } from "react-i18next";

interface SidebarProps {
  mobileToggle: boolean;
  setmobileToggle: (mobileToggle: boolean) => void;
  setSideCollapse: (sideCollapse: boolean) => void;
  SideCollapse: boolean;
}

const Sidebar = ({
  mobileToggle,
  setmobileToggle,
  setSideCollapse,
  SideCollapse,
}: SidebarProps) => {
  const { t } = useTranslation();

  const contentPages = [
    "/privacy-policy-view",
    "/configuration",
    "/terms-and-condition",
    "/privacy-policy-view/privacy-policy",
    "/terms-and-condition-view/terms-and-condition",
    "/terms-and-condition-view",
  ];

  const closeMobileMenu = () => {
    setmobileToggle(false);
    document.body.classList.remove("open-menu");
  };

  const SidebarCollapse = () => {
    setSideCollapse(!SideCollapse);
  };

  const sidebarData = [
    {
      title: t("AuthRoute.Sidebar.1"),
      to: home,
      iconClass: "icon-dashboard",
    },
    {
      title: t("AuthRoute.Sidebar.2"),
      to: usermanagement,
      iconClass: "icon-users",
    },
    {
      title: "Goal Management",
      to: goalmanagement,
      iconClass: "icon-goal",
    },
    {
      title: "Activity Management",
      to: activitystatusmanagement,
      iconClass: "icon-activity",
    },
    {
      title: "Food Category Management",
      to: foodcategorymanagement,
      iconClass: "icon-food-category",
    },
    {
      title: "Daily Target Management",
      to: dailytargetmanagement,
      iconClass: "icon-food-category",
    },
  ];

  return (
    <>
      <aside
        className={`protected-sidebar ${mobileToggle === true ? "show" : SideCollapse === true ? "sidebar-collapse" : ""}`}
      >
        <div
          className={`flex items-center justify-center sidebar-collapse-btn ${
            SideCollapse === true ? "active" : ""
          }`}
          onClick={SidebarCollapse}
        >
          <i className="icon-back"></i>
        </div>
        <div className="protected-mobile-close" onClick={closeMobileMenu}></div>
        <ul className="protected-menu">
          {
            sidebarData.map((item, index) => {
              return <li key={`sidebar_${index}`} onClick={closeMobileMenu}>
                <NavLink
                  title= {item.title}
                  className={index === 0 ? "flex items-center rounded-xl" : "flex items-center" }
                  to={item.to}
                  onClick={() => localStorage.removeItem("currentPage")}>
                  <i className={item.iconClass}></i>
                  {item.title}
                </NavLink>
              </li>;
            })
          }
          <li onClick={closeMobileMenu}>
            <NavLink
              data-toggle="tooltip"
              data-placement="top"
              title={t("AuthRoute.Sidebar.5")}
              className={() => `flex items-center ${contentPages.includes(window.location.pathname) ? "active" : ""}`}
              to={privacypolicyview}
              onClick={() => localStorage.removeItem("currentPage")}
            >
              <i className="icon-content"></i>{t("AuthRoute.Sidebar.5")}
            </NavLink>{" "}
          </li>
        </ul>
      </aside>
    </>
  );
};

export default React.memo(Sidebar);
