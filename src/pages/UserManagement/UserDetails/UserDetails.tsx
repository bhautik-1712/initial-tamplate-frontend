import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { connect } from "react-redux";

import {
  asyncUserStatusUpdateThunk,
  asyncUserViewThunk,
} from "../../../redux/thunk/userThunk/user.thunk";
import { home, usermanagement } from "../../../config/routeConsts";

import "../UserManagement.scss";
import { Callback } from "../../../common/types";
import { AppDispatch, RootState } from "../../../redux/store";
import { formatDateToMonthShortwithFormate2 } from "../../../functions/functions";
import { useTranslation } from "react-i18next";

// Components
const DeleteLogoutModal = React.lazy(() => import("../../../components/SiteModal/DeleteLogoutModal/DeleteLogoutModal"));
const SiteBreadcrumb = React.lazy(() => import("../../../components/SiteBreadcrumb/SiteBreadcrumb"));
interface ActivityStatusData {
  activityStatusTitle: string;
}

interface GoalData {
  goalTitle: string;
}

interface AvoidFoodCategory {
  foodCategoryTitle: string;
  foodCategoryImage: string;
}

interface UserData {
  profilePictureUser: string;
  firstName: string;
  lastName: string;
  email: string;
  cityName: string;
  birthDate: string;
  gender: string;
  bio?: string;
  status: number;
  weightType: string;
  weight: number;
  heightType: string;
  height: number;
  targetWeightType: string;
  targetWeight: number;
  activityStatusData: ActivityStatusData;
  goalData: GoalData;
  avoidFoodCategoryData: AvoidFoodCategory[]
}

interface Props {
  userState: {
    user: {
      data: UserData;
    }|null;
  };
  asyncUserViewThunk: (args: { userId: string }, callback: () => void) => void;
}

const UserDetails = (props:Props) => {

  const { userId } = useParams();

  const navigate = useNavigate();
  const { t } = useTranslation();

  const [show, setshow] = useState(false);

  const { user } = props.userState;

  const openMobileMenu = () => {
    setshow(true);
    document.body.classList.add("open-menu");
  };

  //#region  BreadcrumbData
  const BreadcrumbData = [
    {
      title: "AuthRoute.Landing.Dashboard.2",
      url: home,
    },
    {
      title: "AuthRoute.Sidebar.2",
      url: usermanagement,
    },
    {
      title: "AuthRoute.UsersManagement.UserDetails.Title",
    },
  ];

  //#region UseEffets
  useEffect(() => {
    if (!userId) {
      navigate(usermanagement);
    }
  }, []);

  useEffect(() => {
    props.asyncUserViewThunk({ userId: userId ? userId :"" }, () => navigate(usermanagement));
  }, [userId]);

  return (
    <>
      <div className="user-details">
        <SiteBreadcrumb
          BreadcrumbData={BreadcrumbData}
          className="protected-breadcrumb"
        />
        <div className="protected-head">
          <h2>{t("AuthRoute.UsersManagement.UserDetails.Title")}</h2>
        </div>
        <div className="user-management-details">
          <div className="bg-white md:flex md:items-start user-info mt-32 rounded-xl">
            <div className="users-image flex items-start justify-center">
              <img
                src={user?.data?.profilePictureUser}
                width={160}
                height={160}
                alt="Picture of the user"
              />
            </div>
            <div className="users-content">
              <h3>{user?.data?.firstName + " " + user?.data?.lastName}</h3>
              <div className="email">{user?.data?.email}</div>
              <div className=""></div>
              <ul className="users-details-list flex items-center flex-wrap">
                {user?.data?.cityName && user?.data?.cityName !== "" && (
                  <li className="location flex items-center">
                    <i className="icon-location"></i>
                    <span>{user?.data?.cityName}</span>
                  </li>
                )}
                {user?.data?.birthDate !== "" && (
                  <li className="birthdate flex items-center">
                    <i className="icon-calendar"></i>
                    <span>
                      {user?.data?.birthDate ? formatDateToMonthShortwithFormate2(user?.data?.birthDate) : ""}
                    </span>
                  </li>
                )}
                <li className="location flex items-center">
                  <i className={`icon-${user?.data?.gender?.toLowerCase()}`}></i>
                  <span>
                    {user?.data?.gender}
                  </span>
                </li>
              </ul>
              {user?.data?.bio && <p className="mb-0">{user?.data?.bio}</p>}
            </div>
            {user?.data && user?.data?.status !== 3 &&<div
              className="flex items-center download-link delete account-edit-btn"
              onClick={openMobileMenu}
            >
              <i className="icon-delete"></i>{t("Common.Delete")}
            </div>}
          </div>
          <div className="grid grid-cols-10 w-full gap-8">
            <div className="bg-white shadow rounded-lg p-6 mt-6 w-full col-span-3">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Physical Information</h2>
              <div className="grid gap-y-2">
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-sm font-serif text-gray-600">Weight ({user?.data?.weightType})</span>:
                  <span className="text-gray-800">{user?.data?.weight}</span>
                </div>
                <div className="flex gap-2 items-center ">
                  <span className="font-semibold text-sm font-serif text-gray-600">Height ({user?.data?.heightType})</span>:
                  <span className="text-gray-800">{user?.data?.height}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-sm font-serif text-gray-600">Target Weight ({user?.data?.targetWeightType})</span>:
                  <span className="text-gray-800">{user?.data?.targetWeight}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-sm font-serif text-gray-600">Activity Status</span>:
                  <span className="text-gray-800">{user?.data?.activityStatusData?.activityStatusTitle}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-sm font-serif text-gray-600">Goals</span>:
                  <span className="text-gray-800">{user?.data?.goalData?.goalTitle}</span>
                </div>
              </div>
            </div>
            {/* <div className="bg-white shadow rounded-lg p-6 mt-6 w-full">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Goals</h2>
              <ul className="flex gap-4">
                {
                  user?.data?.goalData?.length > 0 &&
                user?.data?.goalData?.map((item:Goals) => {
                  return <li key={`${item?.goalTitle}`} className="mb-2 flex gap-4 items-center p-2 border rounded-lg bg-gray-50">
                    <p className="text-gray-800">{item?.goalTitle}</p>

                  </li>;

                })
                }
              </ul>
            </div> */}
            {/* <div className="bg-white shadow rounded-lg p-6 mt-6 w-full">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">Activity Status</h2>

              <div className="flex gap-4 w-full">
                <div className="p-4 border rounded-lg bg-gray-50 relative">
                  <h3 className="text-sm font-medium text-gray-500 activity-language">English</h3>
                  <p className="text-gray-700 font-semibold">No Activity at All</p>
                </div>

                <div className="p-4 border rounded-lg bg-gray-50 relative">
                  <h3 className="text-sm font-medium text-gray-500 activity-language">Greek</h3>
                  <p className="text-gray-700 font-semibold">Καμία δραστηριότητα</p>
                </div>
              </div>
            </div> */}
            {/* <div className="bg-white shadow rounded-lg p-6 mt-6 w-full">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">Activity Status</h2>

              <div className="flex gap-4 w-full">
                <div className="p-4 border rounded-lg bg-gray-50 relative">
                  <p className="text-gray-700 font-semibold">No Activity at All</p>
                </div>
              </div>
            </div> */}
            <div className="bg-white shadow rounded-lg p-6 mt-6 col-span-7">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Avoided Food Categories</h2>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                {
                  user?.data && user?.data?.avoidFoodCategoryData?.length > 0 &&
                user?.data?.avoidFoodCategoryData?.map((item: AvoidFoodCategory, index: number) => {
                  return <div key={`avoidFoodCategory_${index}`} className={`flex justify-center items-center flex-col ${index < user?.data?.avoidFoodCategoryData.length -1 ? "border-r-2" : ""}`}>
                    <p className="font-medium text-gray-600 mb-0">{item?.foodCategoryTitle}</p>
                    <img
                      src={item?.foodCategoryImage}
                      alt="Food Category Item"
                      className="h-40 mt-0 w-full object-contain rounded-lg"
                    />
                  </div>;
                })
                }
              </div>
            </div>
          </div>

        </div>
      </div>
      <DeleteLogoutModal
        payload={{ userId, status: 3 }}
        deleteItem={asyncUserStatusUpdateThunk}
        invalidate={() => {
          navigate(usermanagement);
        }}
        show={show}
        setshow={setshow}
        title={<>
          {t("Common.WantToDelete")}
          {t("Common.ThisUser")}
        </>}
        IconClass={"icon-delete"}
        SolidBTNText={t("Common.Delete")}
        Delete
      />
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { userState: state?.user };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncUserViewThunk: (params:{ userId:string }, callback: Callback) => dispatch(asyncUserViewThunk(params, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UserDetails);
