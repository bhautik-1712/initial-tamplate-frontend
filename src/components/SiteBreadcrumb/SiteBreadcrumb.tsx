import React from "react";
import "./SiteBreadcrumb.scss";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface BreadcrumbItem {
  title: string;
  url?: string;
}

interface SiteBreadcrumbProps {
  BreadcrumbData: BreadcrumbItem[];
  className?: string;
}

const SiteBreadcrumb = ({ BreadcrumbData, className="" }: SiteBreadcrumbProps) => {

  const { t } = useTranslation();
  return (
    <>
      <ul className={ `site-breadcrumb flex items-center ${className}`} >
        {BreadcrumbData?.map((item, i) => {
          return (
            <React.Fragment key={i}>
              {item?.url
                ? <li><Link to={item?.url} className='link'>{t(item?.title)}</Link></li>
                : <li>{t(item?.title)}</li>
              }
            </React.Fragment>
          );
        })
        }
      </ul>
    </>
  );
};

export default React.memo(SiteBreadcrumb);
