import React from "react";
import { NavLink } from "react-router-dom";
import { myAccountSideBarDataList } from "./utils";
import { useTranslation } from "react-i18next";

const MyAccountSidebar = () => {
  const { t } = useTranslation();
  return (
    <ul className='my-account-sidebar bg-white'>
      {myAccountSideBarDataList?.map((listdata, i) => {
        return (
          <li key={i}>
            <NavLink
              data-toggle="tooltip"
              data-placement="top"
              title={listdata?.text}
              to={listdata?.url} className={"flex items-center"}>{t(listdata?.text)}</NavLink>
          </li>
        );
      })}
    </ul>
  );
};

export default React.memo(MyAccountSidebar);
