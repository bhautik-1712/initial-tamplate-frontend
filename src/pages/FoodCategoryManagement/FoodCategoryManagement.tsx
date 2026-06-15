import React, { useState } from "react";
import { home } from "../../config/routeConsts";

// Components
const FoodCategoryListView = React.lazy(() => import("./FoodCategoryListView"));
const SiteBreadcrumb = React.lazy(() => import("../../components/SiteBreadcrumb/SiteBreadcrumb"));

const FoodCategoryManagement = () => {
  const [showEditModal, setShowEditModal] = useState(false);

  const BreadcrumbData = [
    {
      title: "Home",
      url: home,
    },
    {
      title: "Food Category Management",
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
          <h2>Food Category Management</h2>
          <div className='flex items-center wrap-boxs flex-wrap gap-4 sm:gap-5 3xl:gap-8'>
            <div className='flex items-center flex-wrap header-action'>
              <div onClick={() => setShowEditModal(true)} className='solid-btn dashboard-form-btn cursor-pointer'>+ Add Food Category</div>
            </div>
          </div>
        </div>
        <div className='mt-32'>
          <FoodCategoryListView setShowEditModal={setShowEditModal} showEditModal={showEditModal}/>
        </div>
      </div>
    </>
  );
};

export default FoodCategoryManagement;
