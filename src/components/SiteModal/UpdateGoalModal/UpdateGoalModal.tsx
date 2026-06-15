import { useForm } from "react-hook-form";
import { asyncGoalUpdateThunk } from "../../../redux/thunk/goalThunk/goal.thunk";
import { useEffect } from "react";
import * as yup from "yup";
import { connect } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { yupResolver } from "@hookform/resolvers/yup";
import LoaderBtn from "../../common/LoaderBtn";

interface GoalData {
  goalTitle: string;
  goalTitleEl: string;
  goalValue: number
}

interface UpdateGoalModalProps {
  show: boolean;
  goalState: {isLoading:boolean};
  isEdit: boolean;
  setShow: (show: boolean)=> void;
  defaultValues: GoalData;
  deleteItem: ()=> void;
  cancelClick:()=> void,
  asyncGoalUpdate: (payload: GoalData, callback: ()=> void) => void
}

const UpdateGoalModal = ({ isEdit, show, setShow, defaultValues, goalState, deleteItem, cancelClick, asyncGoalUpdate }: UpdateGoalModalProps) => {

  const validationSchema = yup.object({
    goalTitle: yup
      .string()
      .required("Please enter goal title(en)")
      .trim(),
    goalTitleEl: yup
      .string()
      .required("Please enter goal title(el)")
      .trim(),
    goalValue: yup
      .number()
      .required("Please enter goal value"),
  });

  const { isLoading } = goalState;

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues,
    mode: "onChange",
  });

  const handleStatus = (data: GoalData) => {
    asyncGoalUpdate(data, () => {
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
          <h2>{isEdit ? "Update": "Add"} Goal</h2>
          <form onSubmit={handleSubmit(handleStatus)} className='event-form'>
            <div>
              <div className="input-group w-full">
                <label htmlFor="goalTitle">Title (En)</label>
                <input
                  type="text"
                  id="goalTitle"
                  {...register("goalTitle")}
                />
                {errors?.goalTitle?.message && (
                  <span className="error-msg">
                    {errors?.goalTitle?.message}
                  </span>
                )}
              </div>
              <div className="input-group w-full">
                <label htmlFor="goalTitleEl">Title (El)</label>
                <input
                  type="text"
                  id="goalTitleEl"
                  {...register("goalTitleEl")}
                />
                {errors?.goalTitleEl?.message && (
                  <span className="error-msg">
                    {errors?.goalTitleEl?.message}
                  </span>
                )}
              </div>
              <div className="input-group w-full">
                <label htmlFor="goalValue">Value</label>
                <input
                  type="number"
                  id="goalValue"
                  step="0.1"
                  {...register("goalValue")}
                />
                {errors?.goalValue?.message && (
                  <span className="error-msg">
                    {errors?.goalValue?.message}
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
  return { goalState: state.goal };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncGoalUpdate: (params: GoalData, callback: ()=> void) => dispatch(asyncGoalUpdateThunk(params, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UpdateGoalModal);
