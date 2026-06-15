import React, { Suspense, useEffect, useRef, useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import { connect } from "react-redux";
import {
  asyncUserListThunk,
  asyncUserStatusUpdateThunk,
} from "../../redux/thunk/userThunk/user.thunk";
import { userdetails } from "../../config/routeConsts";
import { useTranslation } from "react-i18next";
import { AppDispatch, RootState } from "../../redux/store";
import PageLoader from "../../components/PageLoader";
import { FilterType, PaginationType } from "../../common/types";

// Components
const Pagination = React.lazy(() => import("../../components/Pagination"));
const DeleteLogoutModal = React.lazy(() => import("../../components/SiteModal/DeleteLogoutModal/DeleteLogoutModal"));
const ReactTableList = React.lazy(() => import("../../components/Table"));

interface UserManagementProps {
  search: string;
  page: number;
  setPage: (page: number) => void;
  setSearch: (page: string) => void;
  asyncUserList: (params:PaginationType) => void;
  statusChange: {value: string|number, label: string;};
  userState: any;
}

interface RowData {
  profilePictureUser: string;
  firstName: string;
  lastName: string;
  actions: string;
  email: string;
  isVerified: string;
  status: string|number;
  socialType: string;
  userId: string;
}

const UsersManagementTable = ({ search, page, setPage, statusChange, userState, asyncUserList }: UserManagementProps) => {

  const [filter, setFilter] = useState<FilterType|null>(null);
  const [Dropdown, setDropdown] = useState<string|null>(null);
  const [show, setshow] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>();

  const { t } = useTranslation();
  const { userList, isLoading } = userState;

  const user = useRef<string|null>(null);

  const OpenDropdown = (id: string|null) => {
    setDropdown(Dropdown === id ? null : id);
  };

  const openMobileMenu = () => {
    setshow(true);
    document.body.classList.add("open-menu");
  };

  //#region  User_master Colunms
  const columnHelper = createColumnHelper<RowData>();
  const columns = [
    columnHelper.accessor((row) => row?.profilePictureUser, {
      id: "profilePictureUser",
      header: () => <>{t("AuthRoute.UsersManagement.TableHeader.Image")}</>,
      cell: (row) => {
        return (
          <>
            <img
              src={row?.row?.original?.profilePictureUser}
              alt="profile-image"
            />
          </>
        );
      },
    }),
    columnHelper.accessor((row) => row?.firstName, {
      id: "firstName",
      header: () => <>{t("AuthRoute.UsersManagement.TableHeader.FirstName")}</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.lastName, {
      id: "lastName",
      header: () => <>{t("AuthRoute.UsersManagement.TableHeader.LastName")}</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.email, {
      id: "email",
      header: () => <>{t("AuthRoute.UsersManagement.TableHeader.Email")}</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.isVerified, {
      id: "isVerified",
      header: () => <>Verified</>,
      cell: (info) => {
        return info.getValue() ? "Yes": "No";
      },
    }),
    columnHelper.accessor((row) => row?.socialType, {
      id: "socialType",
      header: () => <>Login Type</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.status, {
      id: "status",
      header: () => <>Status</>,
      cell: (row) => {
        return (
          <>

            {
              row?.row?.original?.status !== 3 ?
                <div className="switch-toggle">
                  <input
                    title={
                      row?.row?.original?.status === 1
                        ? "Active"
                        : " In-Active"
                    }
                    type="checkbox"
                    id={row?.row?.original?.userId}
                    checked={
                      row?.row?.original?.status === 1
                        ? true
                        : false
                    }
                    onChange={() => {
                      setShowStatusModal(true);
                      setSelectedUser(row?.row?.original);
                    }}
                  />
                  <label htmlFor={row?.row?.original?.userId}></label>
                </div>
                : <div >Deleted</div>
            }

          </>
        );
      },
    }),
    columnHelper.accessor((row) => row?.actions, {
      id: "actions",
      header: () => <>{t("AuthRoute.UsersManagement.TableHeader.Action")}</>,
      cell: (row) => {
        return (
          <>
            <div className="custom-table-dropdown" onMouseLeave={() => OpenDropdown("")}>
              <button
                type="button"
                className={`text-center btn-toggle ${row?.row?.original?.userId === Dropdown
                  ? "active"
                  : ""
                }`}

                onClick={() =>
                  OpenDropdown(row?.row?.original?.userId)
                }
              >
                <i className="icon-dots"></i>
              </button>
              <ul
                className={`dropdown-body ${row?.row?.original?.userId === Dropdown
                  ? "show"
                  : ""
                }`}
              >
                <li>
                  <Link
                    to={`${userdetails}/${row?.row?.original?.userId}`}
                    className="flex items-center link"
                  >
                    <i className="icon-eye-open"></i>
                    {t("Common.View")}
                  </Link>
                </li>
                {row?.row?.original.status !== 3 && <li>
                  <div
                    className="flex items-center link"
                    onClick={() => {
                      openMobileMenu();
                      user.current = row?.row?.original?.userId;
                    }}
                  >
                    <i className="icon-delete"></i>
                    {t("Common.Delete")}
                  </div>
                </li>}
              </ul>
            </div>
          </>
        );
      },
    }),
  ];
  //#endregion

  useEffect(() => {
    asyncUserList({
      page,
      limit: 10,
      status: statusChange.value,
      searchKey: search,
      sortBy: filter?.sortBy,
      sortKey: filter?.sortKey,
    });
  }, [search, page, filter, statusChange]);

  return (
    <>
      {isLoading && <PageLoader />}
      <ReactTableList
        columns={columns}
        data={userList?.data}
        isLink
        parentLink={userdetails}
        isLoading={isLoading}
        keyValue="userId"
        getfilter={(e:FilterType) => {
          setFilter(e);
        }}
        noDataMessage="Common.NoUserData"
        rowclick={["actions", "profilePictureUser", "status"]}
        excludes={["actions", "profilePictureUser", "status"]}
      />
      {userList && userList?.meta?.totalCount > 10 && (
        <Suspense fallback={<div>{t("Common.Loading")}</div>}>
          <Pagination
            totalCount={userList?.meta?.totalCount}
            activePage={page}
            pageCount={Math.ceil(
              userList?.meta?.totalCount / 10,
            )}
            onPageChange={(e:string) => {
              localStorage.setItem("currentPage", e);
              setPage(e ? Number(e): 1);
            }}
          />
        </Suspense>
      )}

      <DeleteLogoutModal
        payload={{ userId: user.current, status: 3 }}
        deleteItem={asyncUserStatusUpdateThunk}
        invalidate={() => {
          asyncUserList({
            page,
            limit: 10,
            status: statusChange.value,
            searchKey: search,
            ...filter,
          });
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
      <DeleteLogoutModal
        payload={{ userId: selectedUser?.userId, status: selectedUser?.status === 1 ? 2 : 1 }}
        deleteItem={asyncUserStatusUpdateThunk}
        invalidate={() => {
          asyncUserList({
            page,
            limit: 10,
            sortBy: -1,
            sortKey: "createdAt",
            searchKey: search,
            status: statusChange.value,
            ...filter,
          });
        }}
        show={showStatusModal}
        setshow={setShowStatusModal}
        title={<>
          {t("Common.WantTo")}
          {selectedUser?.status === 1 ? "inactive " :"active "}
          {t("Common.ThisUser")}
        </>}
        IconClass={selectedUser?.status === 1 ? "icon-cross" : "icon-checkmark-circle"}
        IconColor={selectedUser?.status === 1 ? "gray" : ""}
        SolidBTNText= {selectedUser?.status === 1 ? "Inactive " :"Active "}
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
    asyncUserList: (params:PaginationType) => dispatch(asyncUserListThunk(params)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UsersManagementTable);
