import React, { Suspense, useEffect, useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { asyncGoalDeleteThunk, asyncGoalListThunk } from "../../redux/thunk/goalThunk/goal.thunk";
import { connect } from "react-redux";
import UpdateGoalModal from "../../components/SiteModal/UpdateGoalModal/UpdateGoalModal";
import { AppDispatch, RootState } from "../../redux/store";
import { useTranslation } from "react-i18next";
import PageLoader from "../../components/PageLoader";
import { Callback, FilterType, GoalDelete, PaginationType } from "../../common/types";

// Components
const Pagination = React.lazy(() => import("../../components/Pagination"));
const ReactTableList = React.lazy(() => import("../../components/Table/ReactTableList"));
const DeleteLogoutModal = React.lazy(() => import("../../components/SiteModal/DeleteLogoutModal/DeleteLogoutModal"));

interface GoalManagementProps {
  setShowEditModal: (show: boolean) => void;
  asyncGoalList: (params:PaginationType) => void;
  asyncGoalDelete: (params:GoalDelete, callback: () => void) => void;
  showEditModal: boolean;
  goalState: any;
  search: string;
  page: number;
  setPage: (page: number) => void;
}

interface RowData {
  goalTitle: string;
  goalTitleEl: string;
  goalValue: string;
  actions: string;
  goalId: string;
}

const GoalTable = ({ search, page, setPage, setShowEditModal, showEditModal, goalState, asyncGoalList, asyncGoalDelete }: GoalManagementProps) => {

  const [Dropdown, setDropdown] = useState<string|null>(null);
  const [filter, setFilter] = useState<FilterType|null>(null);
  const [goal, setGoal] = useState<any>(null);
  const [show, setshow] = useState(false);
  const { goalList, isLoading } = goalState;

  const OpenDropdown = (id: string|null) => {
    setDropdown(Dropdown === id ? null : id);
  };

  const { t } = useTranslation();

  const openMobileMenu = () => {
    setshow(true);
    document.body.classList.add("open-menu");
  };

  const columnHelper = createColumnHelper<RowData>();
  const columns = [
    columnHelper.accessor((row) => row?.goalTitle, {
      id: "goalTitle",
      header: () => <>Title (En)</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.goalTitleEl, {
      id: "goalTitleEl",
      header: () => <>Title (El)</>,
      cell: (info) => {
        return info.getValue();
      },
    }),
    columnHelper.accessor((row) => row?.goalValue, {
      id: "goalValue",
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
                className={`text-center btn-toggle ${row?.row?.original?.goalId === Dropdown
                  ? "active"
                  : ""
                }`}
                onClick={() =>
                  OpenDropdown(row?.row?.original?.goalId)
                }

              >
                <i className="icon-dots"></i>
              </button>
              <ul
                className={`dropdown-body ${row?.row?.original?.goalId === Dropdown
                  ? "show"
                  : ""
                }`}
              >
                <li>
                  <div
                    className="flex items-center link"
                    onClick={() => {
                      setShowEditModal(true);
                      setGoal(row?.row?.original);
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
                      setGoal(row?.row?.original);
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
    asyncGoalList({
      page,
      limit: 10,
      searchKey: search,
      sortBy: filter?.sortBy,
      sortKey: filter?.sortKey,
    });
  }, [filter, page, search]);

  return (
    <>

      {isLoading && <PageLoader />}
      <ReactTableList
        columns={columns}
        isLoading={isLoading}
        data={goalList?.data}
        keyValue="goalId"
        getfilter={(e) => {
          setFilter(e);
        }}
        noDataMessage="Common.NoGoalData"
        rowclick={["actions"]}
        excludes={["actions"]}
      />
      {goalList && goalList?.meta?.totalCount > 10 && (
        <Suspense fallback={<div>{t("Common.Loading")}</div>}>
          <Pagination
            isLoading={isLoading}
            totalCount={goalList?.meta?.totalCount}
            activePage={page}
            pageCount={Math.ceil(
              goalList?.meta?.totalCount / 10,
            )}
            onPageChange={(e:string) => {
              localStorage.setItem("currentPage", e);
              setPage(e ? Number(e) : 1);
            }}
          />
        </Suspense>
      )}

      <DeleteLogoutModal
        show={show}
        setshow={setshow}
        payload={{ goalId: goal?.goalId, status: 3 }}
        deleteItem={(params:GoalDelete) => asyncGoalDelete(params, () => {
          setGoal(null);
          asyncGoalList({
            page,
            limit: 10,
            searchKey: search,
            sortBy: filter?.sortBy,
            sortKey: filter?.sortKey,
          });
        })}
        title={<>are you sure you want to delete this goal</>}
        IconClass={"icon-delete"}
        SolidBTNText={"Delete"}
        Delete
      />

      <UpdateGoalModal
        show={showEditModal}
        setShow={setShowEditModal}
        defaultValues={goal ? goal :{ goalTitle: "", goalTitleEl: "", goalValue: "" }}
        isEdit={goal ? true : false}
        cancelClick={() => setGoal(null)}
        deleteItem={() => {
          asyncGoalList({
            page,
            limit: 10,
            searchKey: search,
            sortBy: filter?.sortBy,
            sortKey: filter?.sortKey,
          });
          setGoal(null);
        }}
      />
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { goalState: state.goal };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncGoalList: (payload:PaginationType) => dispatch(asyncGoalListThunk(payload)),
    asyncGoalDelete: (payload:GoalDelete, callback:Callback) => dispatch(asyncGoalDeleteThunk(payload, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(GoalTable);
