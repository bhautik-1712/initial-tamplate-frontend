import React, { useCallback, useRef, useState } from "react";
import { home } from "../../config/routeConsts";
import { useForm } from "react-hook-form";

// Components
const ActivityStatusTable = React.lazy(() => import("./ActivityStatusTable"));
const SiteBreadcrumb = React.lazy(() => import("../../components/SiteBreadcrumb/SiteBreadcrumb"));

const ActivityStatusManagement = () => {
  const [showEditModal, setShowEditModal] = useState(false);

  const [page, setPage] = useState(
    JSON.parse(localStorage.getItem("currentPage")|| "1") || 1,
  );
  const [search, setSearch] = useState("");

  const debounceTimeout = useRef<number | null>(null);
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

  const { register } = useForm();

  const BreadcrumbData = [
    {
      title: "Home",
      url: home,
    },
    {
      title: "Activity Management",
    },
  ];

  return (
    <>
      <div className='testimonial'>
        <SiteBreadcrumb
          BreadcrumbData={BreadcrumbData}
          className="protected-breadcrumb"
        />
        <div className='protected-head'>
          <h2>Activity Management</h2>
          <div className='flex items-center wrap-boxs flex-wrap gap-4 sm:gap-5 3xl:gap-8'>
            <div className="flex items-center flex-wrap header-action">
              <form
                className="flex items-center flex-wrap searchbar-wrap date-filter-bar"
              >
                <div className="flex items-center search-input input-group mb-0">
                  <i className="icon-search"></i>
                  <input
                    type="search"
                    placeholder="Search here"
                    {...register("search", {
                      onChange: (e) => {
                        handleSearch(e?.target?.value);
                      },
                    })}
                  />
                </div>
              </form>
            </div>
            <div className='flex items-center flex-wrap header-action'>
              <div onClick={() => setShowEditModal(true)} className='solid-btn dashboard-form-btn cursor-pointer'>+ Add Activity</div>
            </div>
          </div>
        </div>
        <div className='mt-32'>
          <ActivityStatusTable page={page ? Number(page) : 1} setPage={setPage} search={search} setShowEditModal={setShowEditModal} showEditModal={showEditModal}/>
        </div>
      </div>
    </>
  );
};

export default ActivityStatusManagement;
