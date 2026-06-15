import { useForm } from "react-hook-form";
import { asyncActivityStatusUpdateThunk } from "../../../redux/thunk/activityStatusThunk/activityStatus.thunk";
import { useEffect } from "react";
import * as yup from "yup";
import { connect } from "react-redux";
import { ActivityStatusState } from "../../../common/redux-interfaces";
import { AppDispatch, RootState } from "../../../redux/store";
import { yupResolver } from "@hookform/resolvers/yup";
import LoaderBtn from "../../common/LoaderBtn";

interface UpdateActivityStatusModalProps {
  show: boolean;
  isEdit: boolean;
  setShow: (show: boolean)=> void;
  defaultValues: ActivityStatusState;
  deleteItem: ()=> void;
  cancelClick:()=> void,
  activityStatusState:{isLoading:boolean};
  asyncActivityStatusUpdate: (payload: ActivityStatusState, callback: ()=> void) => void
}

const UpdateActivityStatusModal = ({ isEdit, show, setShow, defaultValues, activityStatusState, deleteItem, cancelClick, asyncActivityStatusUpdate }: UpdateActivityStatusModalProps) => {
  const { isLoading } = activityStatusState;
  const validationSchema = yup.object({
    activityStatusTitle: yup
      .string()
      .required("Please enter activity title(en)")
      .trim(),
    activityStatusTitleEl: yup
      .string()
      .required("Please enter activity title(el)")
      .trim(),
    activityStatusValue: yup.number().required("Please enter activity value"),
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues,
    mode: "onChange",
  });

  const handleStatus = (data: ActivityStatusState) => {
    asyncActivityStatusUpdate(data, () => {
      setShow(false);
      deleteItem();
    });
  };

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <>
      <div className={`site-modal event-status-modal ${show ? "show" : ""}`} >
        <div className='modal-boday'>
          <h2>{isEdit ? "Update": "Add"} Activity</h2>
          <form onSubmit={handleSubmit(handleStatus)} className='event-form'>
            <div>
              <div className="input-group w-full">
                <label htmlFor="activityStatusTitle">Title (En)</label>
                <input
                  type="text"
                  id="activityStatusTitle"
                  {...register("activityStatusTitle")}
                />
                {errors?.activityStatusTitle?.message && (
                  <span className="error-msg">
                    {errors?.activityStatusTitle?.message}
                  </span>
                )}
              </div>
              <div className="input-group w-full">
                <label htmlFor="activityStatusTitleEl">Title (El)</label>
                <input
                  type="text"
                  id="activityStatusTitleEl"
                  {...register("activityStatusTitleEl")}
                />
                {errors?.activityStatusTitleEl?.message && (
                  <span className="error-msg">
                    {errors?.activityStatusTitleEl?.message}
                  </span>
                )}
              </div>
              <div className="input-group w-full">
                <label htmlFor="activityStatusValue">Value</label>
                <input
                  type="number"
                  step="0.1"
                  id="activityStatusValue"
                  {...register("activityStatusValue")}
                />
                {errors?.activityStatusValue?.message && (
                  <span className="error-msg">
                    {errors?.activityStatusValue?.message}
                  </span>
                )}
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
  return { activityStatusState: state.activityStatus };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncActivityStatusUpdate: (params: ActivityStatusState, callback: ()=> void) => dispatch(asyncActivityStatusUpdateThunk(params, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UpdateActivityStatusModal);
