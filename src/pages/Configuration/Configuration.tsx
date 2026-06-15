import { useEffect } from "react";
import { connect } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { asyncconfigurationUpdateThunk, asyncconfigurationViewThunk } from "../../redux/thunk/configurationThunk/configuration.thunk";
import { AppDispatch, RootState } from "../../redux/store";
import { ConfigurationFormData } from "../../common/types";

interface ConfigurationProps {
  configuration: {
    configuration: {data: ConfigurationFormData}|null;
    isUpdateLoading: boolean;
  }| null;
  asyncconfigurationView: () => void;
  asyncconfigurationUpdate: (data:ConfigurationFormData) => void;
}

const Configuration = (props:ConfigurationProps) => {

  //#region Aboutus Validation Schema
  const validationSchema = yup.object({
    minHeightInFt: yup
      .number()
      .required("Please enter min height (ft)")
      .typeError("Min height (ft) must be a number"),
    maxHeightInFt: yup
      .number()
      .required("Please enter max height (ft)")
      .typeError("Max height (ft) must be a number")
      .test(
        "max-greater-than-min",
        "Max height (ft) must be greater than Min height (ft)",
        function (value) {
          return this.parent.minHeightInFt ? value > this.parent.minHeightInFt : true;
        },
      ),
    minHeightInCm: yup
      .number()
      .required("Please enter min height (cm)")
      .typeError("Min height (cm) must be a number"),
    maxHeightInCm: yup
      .number()
      .required("Please enter max height (cm)")
      .typeError("Max height (cm) must be a number")
      .test(
        "max-greater-than-min",
        "Max height (cm) must be greater than Min height (cm)",
        function (value) {
          return this.parent.minHeightInCm ? value > this.parent.minHeightInCm : true;
        },
      ),
    minWeightInKg: yup
      .number()
      .required("Please enter min weight (kg)")
      .typeError("Min weight (kg) must be a number"),
    maxWeightInKg: yup
      .number()
      .required("Please enter max weight (kg)")
      .typeError("Max weight (kg) must be a number")
      .test(
        "max-greater-than-min",
        "Max weight (kg) must be greater than Min weight (kg)",
        function (value) {
          return this.parent.minWeightInKg ? value > this.parent.minWeightInKg : true;
        },
      ),
    minWeightInLbs: yup
      .number()
      .required("Please enter min weight (lbs)")
      .typeError("Min weight (lbs) must be a number"),
    maxWeightInLbs: yup
      .number()
      .required("Please enter max weight (lbs)")
      .typeError("Max weight (lbs) must be a number")
      .test(
        "max-greater-than-min",
        "Max weight (lbs) must be greater than Min weight (lbs)",
        function (value) {
          return this.parent.minWeightInLbs ? value > this.parent.minWeightInLbs : true;
        },
      ),
  });

  let configuration = null;
  let isUpdateLoading = false;
  if (props.configuration) {
    isUpdateLoading = props.configuration.isUpdateLoading;
    configuration = props.configuration.configuration;
  }

  const { handleSubmit, formState: { errors }, register, reset }=useForm({
    mode: "all",
    resolver: yupResolver(validationSchema),
    defaultValues: {
      minHeightInFt: 0,
      maxHeightInFt: 0,
      minHeightInCm: 0,
      maxHeightInCm: 0,
      minWeightInKg: 0,
      maxWeightInKg: 0,
      minWeightInLbs: 0,
      maxWeightInLbs: 0,
    },
  });
  useEffect(() => {
    if (configuration) {
      reset(configuration?.data);
    }
  }, [configuration]);

  useEffect(() => {
    props.asyncconfigurationView();
  }, []);

  const handleAboutus = (data:ConfigurationFormData) => {
    props.asyncconfigurationUpdate(data);
  };

  const allowedKeys = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "Tab",
    "Home",
    "End",
  ];

  return (
    <>
      <form onSubmit={handleSubmit(handleAboutus)}>
        <div className="account-title border-b-2 pb-3">
          <h2>Config</h2>
        </div>
        <div className="form-content mt-32">
          <div className="grid grid-cols-2 gap-4">
            <div className="input-group w-full">
              <label htmlFor="_minHeightInFt">Min height (ft)</label>
              <input
                type="number"
                id="minHeightInFt"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("minHeightInFt")}
              />
              {errors?.minHeightInFt?.message && (
                <span className="error-msg">
                  {errors?.minHeightInFt?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_maxHeightInFt">Max height (ft)</label>
              <input
                type="number"
                id="maxHeightInFt"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("maxHeightInFt")}
              />
              {errors?.maxHeightInFt?.message && (
                <span className="error-msg">
                  {errors?.maxHeightInFt?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_minHeightInCm">Min height (cm)</label>
              <input
                type="number"
                id="minHeightInCm"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("minHeightInCm")}
              />
              {errors?.minHeightInCm?.message && (
                <span className="error-msg">
                  {errors?.minHeightInCm?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_maxHeightInCm">Max height (cm)</label>
              <input
                type="number"
                id="maxHeightInCm"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("maxHeightInCm")}
              />
              {errors?.maxHeightInCm?.message && (
                <span className="error-msg">
                  {errors?.maxHeightInCm?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_minWeightInKg">Min weight (kg)</label>
              <input
                type="number"
                id="minWeightInKg"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("minWeightInKg")}
              />
              {errors?.minWeightInKg?.message && (
                <span className="error-msg">
                  {errors?.minWeightInKg?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_maxWeightInKg">Max weight (kg)</label>
              <input
                type="number"
                id="maxWeightInKg"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("maxWeightInKg")}
              />
              {errors?.maxWeightInKg?.message && (
                <span className="error-msg">
                  {errors?.maxWeightInKg?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_minWeightInLbs">Min weight (lbs)</label>
              <input
                type="number"
                id="minWeightInLbs"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("minWeightInLbs")}
              />
              {errors?.minWeightInLbs?.message && (
                <span className="error-msg">
                  {errors?.minWeightInLbs?.message}
                </span>
              )}
            </div>
            <div className="input-group w-full">
              <label htmlFor="_maxWeightInLbs">Max weight (lbs)</label>
              <input
                type="number"
                id="maxWeightInLbs"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  const input = e.target as HTMLInputElement;
                  if (input.value.length >= 3 && !allowedKeys.includes(e.key)) e.preventDefault();
                }}
                {...register("maxWeightInLbs")}
              />
              {errors?.maxWeightInLbs?.message && (
                <span className="error-msg">
                  {errors?.maxWeightInLbs?.message}
                </span>
              )}
            </div>
          </div>
          <button className="solid-btn dashboard-form-btn">
            {isUpdateLoading ? <span className="btn-loader"></span> :"Save"}
          </button>
        </div>
      </form>
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { configuration: state.configuration };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncconfigurationView: () => dispatch(asyncconfigurationViewThunk()),
    asyncconfigurationUpdate: (payload:ConfigurationFormData) => dispatch(asyncconfigurationUpdateThunk(payload)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Configuration);

