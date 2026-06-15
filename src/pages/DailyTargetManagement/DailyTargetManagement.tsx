import React, { useState } from "react";
import { home } from "../../config/routeConsts";

// Components
const DailyTargetListView = React.lazy(() => import("./DailyTargetListView"));
const SiteBreadcrumb = React.lazy(() => import("../../components/SiteBreadcrumb/SiteBreadcrumb"));

const DailyTargetManagement = () => {
  const [showEditModal, setShowEditModal] = useState(false);

  const BreadcrumbData = [
    {
      title: "Home",
      url: home,
    },
    {
      title: "Daily Target Management",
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
          <h2>Daily Target Management</h2>
          <div className='flex items-center wrap-boxs flex-wrap gap-4 sm:gap-5 3xl:gap-8'>
            <div className='flex items-center flex-wrap header-action'>
              <div onClick={() => setShowEditModal(true)} className='solid-btn dashboard-form-btn cursor-pointer'>+ Add Daily Target</div>
            </div>
          </div>
        </div>
        <div className='mt-32'>
          <DailyTargetListView setShowEditModal={setShowEditModal} showEditModal={showEditModal}/>
        </div>
      </div>
    </>
  );
};

export default DailyTargetManagement;
