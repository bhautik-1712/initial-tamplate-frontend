import { useForm } from "react-hook-form";
import { asyncDailyTargetUpdateThunk } from "../../../redux/thunk/dailyTargetThunk/dailyTarget.thunk";
import { useEffect } from "react";
import * as yup from "yup";
import { connect } from "react-redux";
import { DailyTargetState } from "../../../common/redux-interfaces";
import { AppDispatch, RootState } from "../../../redux/store";
import { yupResolver } from "@hookform/resolvers/yup";
import DropZoneHCM from "../../DropZoneHCM/DropZoneHCM";
import LoaderBtn from "../../common/LoaderBtn";
import { Callback } from "../../../common/types";

interface UpdateDailyTargetModalProps {
  show: boolean;
  isEdit: boolean;
  setShow: (show: boolean)=> void;
  dailyTargetState:{isLoading: boolean};
  defaultValues: {dailyTargetTitle: string, dailyTargetImage: any};
  deleteItem: ()=> void;
  cancelClick:()=> void,
  asyncDailyTargetUpdate: (payload: FormData, callback:Callback) => void
}

const UpdateDailyTargetModal = ({ isEdit, show, setShow, defaultValues, dailyTargetState, deleteItem, cancelClick, asyncDailyTargetUpdate }: UpdateDailyTargetModalProps) => {

  const { isLoading } = dailyTargetState;
  const validationSchema = yup.object({
    dailyTargetTitle: yup
      .string()
      .required("Please enter daily target title(en)")
      .trim(),
    dailyTargetImage: yup.mixed().required("Daily target image is required"),
  });

  const { register, watch, handleSubmit, reset, control, setValue, setError, clearErrors, formState: { errors } } = useForm({
    mode: "all",
    resolver: yupResolver(validationSchema),
    defaultValues,
  });

  const handleDailyTargetUpdate = (data: DailyTargetState) => {
    const formData = new FormData();

    formData.append("dailyTargetImage", typeof data?.dailyTargetImage === "object" ? data?.dailyTargetImage[0] : data?.dailyTargetImage);
    formData.set("dailyTargetTitle", data.dailyTargetTitle);
    if (data.dailyTargetId) {
      formData.set("dailyTargetId", data.dailyTargetId);
    }
    asyncDailyTargetUpdate(formData, () => {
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
          <h2>{isEdit ? "Update": "Add"} Daily Target</h2>
          <form onSubmit={handleSubmit(handleDailyTargetUpdate)} className='event-form'>
            <div>
              <div className="input-group w-full">
                <label htmlFor="dailyTargetTitle">Title (En)</label>
                <input
                  type="text"
                  id="dailyTargetTitle"
                  {...register("dailyTargetTitle")}
                />
                {errors?.dailyTargetTitle?.message && (
                  <span className="error-msg">
                    {errors?.dailyTargetTitle?.message}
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
                  name={"dailyTargetImage"}
                  title={"Daily Target Image"}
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
  return { dailyTargetState: state.dailyTarget };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncDailyTargetUpdate: (params: FormData, callback:Callback) => dispatch(asyncDailyTargetUpdateThunk(params, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UpdateDailyTargetModal);
