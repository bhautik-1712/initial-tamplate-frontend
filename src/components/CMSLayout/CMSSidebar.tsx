import { NavLink } from "react-router-dom";
import { sideBarDataList } from "./utils";
import { useTranslation } from "react-i18next";

const CMSHeader = () => {
  const { t } = useTranslation();
  return (
    <ul className='cms-sidebar bg-white'>
      {sideBarDataList?.map((listdata, i) => {
        return (
          <li key={i}>
            <NavLink
              data-toggle="tooltip"
              data-placement="top"
              title={t(listdata?.text)}
              to={listdata?.url} className={"flex items-center"}>
              {t(listdata?.text)}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
};

export default CMSHeader;
