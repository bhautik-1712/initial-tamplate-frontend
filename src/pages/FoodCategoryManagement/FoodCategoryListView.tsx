import React, { useEffect, useState } from "react";
import { asyncFoodCategoryDeleteThunk, asyncFoodCategoryListThunk } from "../../redux/thunk/foodCategoryThunk/foodCategory.thunk";
import { connect } from "react-redux";
import UpdateFoodCategoryModal from "../../components/SiteModal/UpdateFoodCategoryModal/UpdateFoodCategoryModal";
import { AppDispatch, RootState } from "../../redux/store";
import "./FoodCategory.scss";
import { Callback, FoodCategoryDelete } from "../../common/types";
import { FoodCategoryState } from "../../common/redux-interfaces";

// Components
const DeleteLogoutModal = React.lazy(() => import("../../components/SiteModal/DeleteLogoutModal/DeleteLogoutModal"));

interface FoodCategoryManagementProps {
  setShowEditModal: (show: boolean) => void;
  asyncFoodCategoryList: (params:object) => void;
  asyncFoodCategoryDelete: (params:FoodCategoryDelete, callback: () => void) => void;
  showEditModal: boolean;
  foodCategoryState: any
}

const FoodCategoryListView = ({ setShowEditModal, showEditModal, foodCategoryState, asyncFoodCategoryList, asyncFoodCategoryDelete }: FoodCategoryManagementProps) => {

  const [Dropdown, setDropdown] = useState<string|null>(null);
  const [foodCategory, setFoodCategory] = useState<any>(null);
  const [show, setshow] = useState(false);
  const { foodCategoryList } = foodCategoryState;

  useEffect(() => {
    asyncFoodCategoryList({});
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
          foodCategoryList?.data?.length > 0 ?
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {
                foodCategoryList?.data?.map((item:FoodCategoryState, index:number) => {
                  return <div key={`avoidFoodCategory_${index}`} className={"food-category flex justify-center items-center flex-col"}>
                    <div className="custom-table-dropdown" onMouseLeave={() => OpenDropdown("")}>
                      <button
                        type="button"
                        className={`text-center text-lg btn-toggle ${item?.foodCategoryId === Dropdown ? "active" : ""}`}
                        onClick={() =>
                          OpenDropdown(item?.foodCategoryId ? item?.foodCategoryId : null)
                        }

                      >
                        <i className="hidden icon-dots"></i>
                      </button>
                      <ul
                        className={`dropdown-body ${item?.foodCategoryId === Dropdown ? "show" : ""}`}
                      >
                        <li>
                          <div
                            className="flex items-center link"
                            onClick={() => {
                              setShowEditModal(true);
                              setFoodCategory(item);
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
                              setFoodCategory(item);
                            }}
                          >
                            <i className="icon-delete"></i> Delete
                          </div>
                        </li>
                      </ul>
                    </div>
                    <p className="font-medium text-gray-600 mb-0">{item?.foodCategoryTitle}</p>
                    <img
                      src={typeof item?.foodCategoryImage === "string" ? item?.foodCategoryImage :"" }
                      alt="Food Category Item"
                      className="h-40 mt-0 w-full object-contain rounded-lg p-3"
                    />
                  </div>;
                })
              }
            </div>
            : <div className='data-not-found'>
                  No Food Category Available.
            </div>
        }

      </div>

      <DeleteLogoutModal
        show={show}
        setshow={setshow}
        payload={{ foodCategoryId: foodCategory?.foodCategoryId, status: 3 }}
        deleteItem={(params:FoodCategoryDelete) => asyncFoodCategoryDelete(params, () => {
          setFoodCategory(null);
          asyncFoodCategoryList({});
        })}
        title={<>are you sure you want to delete this food Category</>}
        IconClass={"icon-delete"}
        SolidBTNText={"Delete"}
        Delete
      />

      <UpdateFoodCategoryModal
        show={showEditModal}
        setShow={setShowEditModal}
        defaultValues={foodCategory ? foodCategory :{ foodCategoryTitle: "", foodCategoryImage: null }}
        isEdit={foodCategory ? true : false}
        cancelClick={() => setFoodCategory(null)}
        deleteItem={() => {
          asyncFoodCategoryList({});
          setFoodCategory(null);
        }}
      />
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { foodCategoryState: state.foodCategory };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncFoodCategoryList: (payload:object) => dispatch(asyncFoodCategoryListThunk(payload)),
    asyncFoodCategoryDelete: (payload:FoodCategoryDelete, callback:Callback) => dispatch(asyncFoodCategoryDeleteThunk(payload, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(FoodCategoryListView);
