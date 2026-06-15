import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { home } from "../../config/routeConsts";
import { useForm } from "react-hook-form";
import "./UserManagement.scss";
import { useTranslation } from "react-i18next";
import SelectCustom from "../../components/SelectCustom/SelectCustom";
import { useLocation } from "react-router-dom";

// Components
const UsersManagementTable = React.lazy(() => import("./UsersManagementTable"));
const SiteBreadcrumb = React.lazy(() => import("../../components/SiteBreadcrumb/SiteBreadcrumb"));

type MyOptionType = { label: string, value: number|string }

const UserManagement = () => {
  const { t } = useTranslation();
  const { state } = useLocation();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(
    JSON.parse(localStorage.getItem("currentPage")|| "1") || 1,
  );
  const [statusChange, setStatusChange] = useState<MyOptionType>({
    value: "",
    label: "All",
  });
  const debounceTimeout = useRef<number | null>(null);

  const { register } = useForm();

  const handleSearch = useCallback((search: string="") => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = window.setTimeout(() => {
      setSearch(search);
      localStorage.setItem("currentPage", "1");
      setPage(1);
    }, 500);
  }, []);

  const BreadcrumbData = [
    {
      title: "Home",
      url: home,
    },
    {
      title: "User Management",
    },
  ];
  useEffect(() => {
    if (state) {
      setStatusChange({ value: 1, label: "Active" });
    }
  }, [state]);

  return (
    <>
      <div className="user-management">
        <SiteBreadcrumb
          BreadcrumbData={BreadcrumbData}
          className="protected-breadcrumb"
        />
        <div className="protected-head">
          <h2>{t("AuthRoute.Sidebar.2")}</h2>
          <div className="flex items-center flex-wrap gap-3 sm:gap-4 header-action">
            <div className='label-group'>
              <p className='label'>User Status :</p>
              <SelectCustom
                onChange={(e:MyOptionType) => {
                  setStatusChange(e);
                  localStorage.setItem("currentPage", "1");
                  setPage(1);
                }}
                value={statusChange}
                options={[
                  {
                    value: "",
                    label: "All",
                  },
                  {
                    value: 1,
                    label: "Active",
                  },
                  {
                    value: 2,
                    label: "Inactive",
                  },
                  {
                    value: 3,
                    label: "Deleted",
                  },
                ]}
              />
            </div>
            <div className="flex items-center wrap-boxs flex-wrap gap-4 sm:gap-5 3xl:gap-8">
              <div className="flex items-center flex-wrap header-action">
                <form
                  className="flex items-center flex-wrap searchbar-wrap date-filter-bar"
                >
                  <div className="flex items-center search-input input-group mb-0">
                    <i className="icon-search"></i>
                    <input
                      type="search"
                      placeholder={t("Common.SearchHere")}
                      autoComplete="off"
                      {...register("search", {
                        onChange: (e) => {
                          handleSearch(e?.target?.value);
                        },
                      })}
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-32">
          <Suspense fallback={<div>{t("Common.Loading")}</div>}>
            <UsersManagementTable
              search={search}
              setSearch={setSearch}
              statusChange={statusChange}
              page={page ? Number(page) : 1}
              setPage={setPage}
            />
          </Suspense>
        </div>
      </div>
    </>
  );
};

export default UserManagement;
