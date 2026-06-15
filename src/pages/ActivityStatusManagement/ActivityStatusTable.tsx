import React, { Suspense, useEffect, useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { asyncActivityStatusDeleteThunk, asyncActivityStatusListThunk } from "../../redux/thunk/activityStatusThunk/activityStatus.thunk";
import { connect } from "react-redux";
import UpdateActivityStatusModal from "../../components/SiteModal/UpdateActivityStatusModal/UpdateActivityStatusModal";
import { AppDispatch, RootState } from "../../redux/store";
import { useTranslation } from "react-i18next";
import { ActivityStatusDelete, Callback, FilterType, PaginationType } from "../../common/types";
import { RowActivityStatusState } from "../../common/redux-interfaces";

// Components
const Pagination = React.lazy(() => import("../../components/Pagination"));
const ReactTableList = React.lazy(() => import("../../components/Table/ReactTableList"));
const DeleteLogoutModal = React.lazy(() => import("../../components/SiteModal/DeleteLogoutModal/DeleteLogoutModal"));

interface ActivityStatusManagementProps {
  setShowEditModal: (show: boolean) => void;
  asyncActivityStatusList: (params:PaginationType) => void;
  asyncActivityStatusDelete: (params:ActivityStatusDelete, callback: () => void) => void;
  showEditModal: boolean;
  activityStatusState: any;
  search: string;
  page: number;
  setPage: (show: string) => void;
}

interface RowData {
  activityStatusTitle: string;
  activityStatusTitleEl: string;
  activityStatusValue: string;
  actions: string;
  activityStatusId: string;
}

const ActivityStatusTable = (props: ActivityStatusManagementProps) => {
  const { search, page, setPage, setShowEditModal, showEditModal, asyncActivityStatusList, asyncActivityStatusDelete } = props;
  const { t } = useTranslation();
  const [Dropdown, setDropdown] = useState<string|null>(null);
  const [filter, setFilter] = useState<FilterType|null>(null);
  const [activityStatus, setActivityStatus] = useState<RowActivityStatusState|null>(null);
  const [show, setshow] = useState(false);

  const { activiyStatusList, isLoading } = props.activityStatusState;

  const OpenDropdown = (id: string|null) => {
    setDropdown(Dropdown === id ? null : id);
  };

  const openMobileMenu = () => {
    setshow(true);
    document.body.classList.add("open-menu");
  };

  const columnHelper = createColumnHelper<RowData>();
  const columns = [
    columnHelper.accessor((row) => row.activityStatusTitle, {
      id: "activityStatusTitle",
      header: () => <>Title (En)</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.activityStatusTitleEl, {
      id: "activityStatusTitleEl",
      header: () => <>Title (El)</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.activityStatusValue, {
      id: "activityStatusValue",
      header: () => <>Value</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.actions, {
      id: "actions",
      header: () => <>Action</>,
      cell: (row) => {
        return (
          <>
            <div className="custom-table-dropdown" onMouseLeave={() => OpenDropdown("")}>
              <button
                type="button"
                className={`text-center btn-toggle ${row?.row?.original?.activityStatusId === Dropdown
                  ? "active"
                  : ""
                }`}
                onClick={() =>
                  OpenDropdown(row?.row?.original?.activityStatusId)
                }

              >
                <i className="icon-dots"></i>
              </button>
              <ul
                className={`dropdown-body ${row?.row?.original?.activityStatusId === Dropdown
                  ? "show"
                  : ""
                }`}
              >
                <li>
                  <div
                    className="flex items-center link"
                    onClick={() => {
                      setShowEditModal(true);
                      setActivityStatus(row?.row?.original);
                    }}
                  >
                    <i className="icon-edit"></i> Edit
                  </div>
                </li>
                <li>
                  <div
                    className="flex items-center link"
                    onClick={() => {
                      openMobileMenu();
                      setActivityStatus(row?.row?.original);
                    }}
                  >
                    <i className="icon-delete"></i> Delete
                  </div>
                </li>
              </ul>
            </div>
          </>
        );
      },
    }),
  ];

  useEffect(() => {
    asyncActivityStatusList({
      page,
      limit: 10,
      searchKey: search,
      sortBy: filter?.sortBy,
      sortKey: filter?.sortKey,
    });
  }, [filter, page, search]);

  return (
    <>
      <ReactTableList
        columns={columns}
        isLoading={isLoading}
        data={activiyStatusList?.data}
        keyValue="activityStatusId"
        getfilter={(e) => {
          setFilter(e);
        }}
        noDataMessage="Common.NoActivityData"
        rowclick={["actions"]}
        excludes={["actions"]}
      />
      {activiyStatusList && activiyStatusList?.meta?.totalCount > 10 && (
        <Suspense fallback={<div>{t("Common.Loading")}</div>}>
          <Pagination
            isLoading={isLoading}
            totalCount={activiyStatusList?.meta?.totalCount}
            activePage={page}
            pageCount={Math.ceil(
              activiyStatusList?.meta?.totalCount / 10,
            )}
            onPageChange={(e:string) => {
              localStorage.setItem("currentPage", e);
              setPage(e);
            }}
          />
        </Suspense>
      )}

      <DeleteLogoutModal
        show={show}
        setshow={setshow}
        payload={{ activityStatusId: activityStatus?.activityStatusId, status: 3 }}
        deleteItem={(params:ActivityStatusDelete) => asyncActivityStatusDelete(params, () => {
          setActivityStatus(null);
          asyncActivityStatusList({
            page,
            limit: 10,
            searchKey: search,
            sortBy: filter?.sortBy,
            sortKey: filter?.sortKey,
          });
        })}
        title={<>are you sure you want to delete this activity</>}
        IconClass={"icon-delete"}
        SolidBTNText={"Delete"}
        Delete
      />

      <UpdateActivityStatusModal
        show={showEditModal}
        setShow={setShowEditModal}
        defaultValues={activityStatus ? { ...activityStatus, activityStatusValue: activityStatus.activityStatusValue ? Number(activityStatus.activityStatusValue) :0 } :{ activityStatusTitle: "", activityStatusTitleEl: "", activityStatusValue: 0 }}
        isEdit={activityStatus ? true : false}
        cancelClick={() => setActivityStatus(null)}
        deleteItem={() => {
          asyncActivityStatusList({
            page,
            limit: 10,
            searchKey: search,
            sortBy: filter?.sortBy,
            sortKey: filter?.sortKey,
          });
          setActivityStatus(null);
        }}
      />
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { activityStatusState: state.activityStatus };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncActivityStatusList: (payload:PaginationType) => dispatch(asyncActivityStatusListThunk(payload)),
    asyncActivityStatusDelete: (payload:ActivityStatusDelete, callback:Callback) => dispatch(asyncActivityStatusDeleteThunk(payload, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ActivityStatusTable);
