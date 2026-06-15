import { useForm } from "react-hook-form";
import { asyncFoodCategoryUpdateThunk } from "../../../redux/thunk/foodCategoryThunk/foodCategory.thunk";
import { useEffect } from "react";
import * as yup from "yup";
import { connect } from "react-redux";
import { FoodCategoryState } from "../../../common/redux-interfaces";
import { AppDispatch, RootState } from "../../../redux/store";
import { yupResolver } from "@hookform/resolvers/yup";
import DropZoneHCM from "../../DropZoneHCM/DropZoneHCM";
import LoaderBtn from "../../common/LoaderBtn";
import { Callback } from "../../../common/types";

interface UpdateFoodCategoryModalProps {
  show: boolean;
  isEdit: boolean;
  setShow: (show: boolean)=> void;
  foodCategoryState:{isLoading: boolean};
  defaultValues: {foodCategoryTitle: string, foodCategoryImage: any};
  deleteItem: ()=> void;
  cancelClick:()=> void,
  asyncFoodCategoryUpdate: (payload: FormData, callback:Callback) => void
}

const UpdateFoodCategoryModal = ({ isEdit, show, setShow, defaultValues, foodCategoryState, deleteItem, cancelClick, asyncFoodCategoryUpdate }: UpdateFoodCategoryModalProps) => {

  const { isLoading } = foodCategoryState;
  const validationSchema = yup.object({
    foodCategoryTitle: yup
      .string()
      .required("Please enter food category title(en)")
      .trim(),
    foodCategoryImage: yup.mixed().required("Food category image is required"),
  });

  const { register, watch, handleSubmit, reset, control, setValue, setError, clearErrors, formState: { errors } } = useForm({
    mode: "all",
    resolver: yupResolver(validationSchema),
    defaultValues,
  });

  const handleFoodCategoryUpdate = (data: FoodCategoryState) => {
    const formData:FormData = new FormData();

    formData.append("foodCategoryImage", typeof data?.foodCategoryImage === "object" ? data?.foodCategoryImage[0] : data?.foodCategoryImage);
    formData.set("foodCategoryTitle", data.foodCategoryTitle);
    if (data.foodCategoryId) {
      formData.set("foodCategoryId", data.foodCategoryId);
    }
    asyncFoodCategoryUpdate(formData, () => {
      setShow(false);
      deleteItem();
    });
  };

  useEffect(() => {
    if (defaultValues && isLoading === false) {
      reset(defaultValues);
    }
    if (isEdit === false && isLoading === false) {
      reset();
    }
  }, [defaultValues]);

  return (
    <>
      <div className={`site-modal event-status-modal ${show ? "show" : ""}`} >
        <div className='modal-boday'>
          <h2>{isEdit ? "Update": "Add"} Food Category</h2>
          <form onSubmit={handleSubmit(handleFoodCategoryUpdate)} className='event-form'>
            <div>
              <div className="input-group w-full">
                <label htmlFor="foodCategoryTitle">Title (En)</label>
                <input
                  type="text"
                  id="foodCategoryTitle"
                  {...register("foodCategoryTitle")}
                />
                {errors?.foodCategoryTitle?.message && (
                  <span className="error-msg">
                    {errors?.foodCategoryTitle?.message}
                  </span>
                )}
              </div>
              <div className="input-group w-full">
                <DropZoneHCM
                  control={control}
                  watch={watch}
                  register={register}
                  setValue={setValue}
                  setError={setError}
                  clearErrors={clearErrors}
                  errors={errors}
                  name={"foodCategoryImage"}
                  title={"Food Image"}
                />
              </div>
            </div>
            <div className='flex items-center justify-center modal-btn-group'>
              <button type='button' className='border-btn modal-btn' onClick={() => { setShow(false); cancelClick(); }}>Cancel</button>
              { isLoading ?
                <button className='solid-btn modal-btn' type="button"><LoaderBtn /></button>
                : <button className='solid-btn modal-btn'>{isEdit ? "Update":"Submit"}</button>}
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { foodCategoryState: state.foodCategory };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncFoodCategoryUpdate: (params: FormData, callback:Callback) => dispatch(asyncFoodCategoryUpdateThunk(params, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UpdateFoodCategoryModal);
