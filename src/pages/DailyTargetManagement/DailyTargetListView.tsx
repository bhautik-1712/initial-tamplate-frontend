import React, { useEffect, useState } from "react";
import { asyncDailyTargetDeleteThunk, asyncDailyTargetListThunk } from "../../redux/thunk/dailyTargetThunk/dailyTarget.thunk";
import { connect } from "react-redux";
import UpdateDailyTargetModal from "../../components/SiteModal/UpdateDailyTargetModal/UpdateDailyTargetModal";
import { AppDispatch, RootState } from "../../redux/store";
import "./DailyTarget.scss";
import { Callback, DailyTargetDelete } from "../../common/types";
import { DailyTargetState } from "../../common/redux-interfaces";

// Components
const DeleteLogoutModal = React.lazy(() => import("../../components/SiteModal/DeleteLogoutModal/DeleteLogoutModal"));

interface DailyTargetManagementProps {
  setShowEditModal: (show: boolean) => void;
  asyncDailyTargetList: (params: object) => void;
  asyncDailyTargetDelete: (params:DailyTargetDelete, callback: () => void) => void;
  showEditModal: boolean;
  dailyTargetState: any
}

const DailyTargetListView = ({ setShowEditModal, showEditModal, dailyTargetState, asyncDailyTargetList, asyncDailyTargetDelete }: DailyTargetManagementProps) => {

  const [Dropdown, setDropdown] = useState<string|null>(null);
  const [dailyTarget, setDailyTarget] = useState<DailyTargetState|null>(null);
  const [show, setshow] = useState(false);
  const { dailyTargetList } = dailyTargetState;

  useEffect(() => {
    asyncDailyTargetList({});
  }, []);

  const OpenDropdown = (id: string|null) => {
    setDropdown(Dropdown === id ? null : id);
  };

  const openMobileMenu = () => {
    setshow(true);
    document.body.classList.add("open-menu");
  };

  return (
    <>
      <div className="bg-white shadow rounded-lg p-6 mt-6">
        {
          dailyTargetList?.data?.length > 0 ?
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {
                dailyTargetList?.data?.map((item:DailyTargetState, index:number) => {
                  return <div key={`avoidDailyTarget_${index}`} className={"daily-target flex justify-center items-center flex-col"}>
                    <div className="custom-table-dropdown" onMouseLeave={() => OpenDropdown("")}>
                      <button
                        type="button"
                        className={`text-center text-lg btn-toggle ${item?.dailyTargetId === Dropdown ? "active" : ""}`}
                        onClick={() =>
                          OpenDropdown(item?.dailyTargetId ? item?.dailyTargetId : null)
                        }

                      >
                        <i className="hidden icon-dots"></i>
                      </button>
                      <ul
                        className={`dropdown-body ${item?.dailyTargetId === Dropdown ? "show" : ""}`}
                      >
                        <li>
                          <div
                            className="flex items-center link"
                            onClick={() => {
                              setShowEditModal(true);
                              setDailyTarget(item);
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
                              setDailyTarget(item);
                            }}
                          >
                            <i className="icon-delete"></i> Delete
                          </div>
                        </li>
                      </ul>
                    </div>
                    <p className="font-medium text-gray-600 mb-0">{item?.dailyTargetTitle}</p>
                    <img
                      src={typeof item?.dailyTargetImage === "string" ? item?.dailyTargetImage : ""}
                      alt="Daily Target Item"
                      className="h-40 mt-0 w-full object-contain rounded-lg p-3"
                    />
                  </div>;
                })
              }
            </div>
            : <div className='data-not-found'>
                  No Daily Target Available.
            </div>
        }

      </div>

      <DeleteLogoutModal
        show={show}
        setshow={setshow}
        payload={{ dailyTargetId: dailyTarget?.dailyTargetId, status: 3 }}
        deleteItem={(params:DailyTargetDelete) => asyncDailyTargetDelete(params, () => {
          setDailyTarget(null);
          asyncDailyTargetList({});
        })}
        title={<>are you sure you want to delete this daily target</>}
        IconClass={"icon-delete"}
        SolidBTNText={"Delete"}
        Delete
      />

      <UpdateDailyTargetModal
        show={showEditModal}
        setShow={setShowEditModal}
        defaultValues={dailyTarget ? dailyTarget :{ dailyTargetTitle: "", dailyTargetImage: null }}
        isEdit={dailyTarget ? true : false}
        cancelClick={() => setDailyTarget(null)}
        deleteItem={() => {
          asyncDailyTargetList({});
          setDailyTarget(null);
        }}
      />
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { dailyTargetState: state.dailyTarget };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncDailyTargetList: (payload:object) => dispatch(asyncDailyTargetListThunk(payload)),
    asyncDailyTargetDelete: (payload:DailyTargetDelete, callback:Callback) => dispatch(asyncDailyTargetDeleteThunk(payload, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(DailyTargetListView);
