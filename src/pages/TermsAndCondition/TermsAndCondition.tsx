import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { asynccmsUpdateThunk, asynccmsViewThunk } from "../../redux/thunk/cmsThunk/cms.thunk";
import { editorConfiguration } from "../../common/EditorConfiguration";
import { useLocation, useNavigate } from "react-router-dom";
import { termsandconditionview } from "../../config/routeConsts";
import { AppDispatch, RootState } from "../../redux/store";
import { TermsAndConditionData } from "./TermsAndConditionView";
import { Callback, CMSData, CMSParams, CMSUpdate } from "../../common/types";

interface TermsAndConditionProps {
  asynccmsView: (params: TermsAndConditionData) => void,
  asynccmsUpdate: (params: CMSUpdate, callback: Callback) => void,
  cms: CMSData,
}

const TermsAndCondition = (props: TermsAndConditionProps) => {

  //#region Aboutus Validation Schema
  const validationSchema = yup.object({
    title: yup.string().required("Please enter title").trim(),
    description: yup.string().required("Please enter description (en)").trim(),
    descriptionEl: yup.string().required("Please enter description (el)").trim(),
  });

  const editorOptions :any = editorConfiguration;
  const ClassicEditorType :any = ClassicEditor;

  const { state } = useLocation();
  const navigate = useNavigate();
  const [langToggle, setlangToggle] = useState(state ? state : "en");
  const { cms, isLoading } = props.cms;
  const { handleSubmit, formState: { errors }, control, setValue }=useForm({
    resolver: yupResolver(validationSchema),
  });
  useEffect(() => {
    if (cms) {
      for (const key in cms?.data) {
        if (key === "title" || key === "description" || key === "descriptionEl") {
          setValue(key, cms?.data[key]);
        }
      }
    }
  }, [cms, langToggle, setValue]);

  useEffect(() => {
    props.asynccmsView({ slug: "terms-and-condition" });
  }, []);

  const handleAboutus = (data: CMSParams) => {
    props.asynccmsUpdate({
      slug: "terms-and-condition",
      title: "Terms and Conditions",
      cmsId: cms?.data?.cmsId,
      description: data?.description,
      descriptionEl: data?.descriptionEl,
    }, () => { navigate(termsandconditionview, { state: langToggle }); });
  };

  return (
    <>
      <div className='tab-list mb-32'>
        <button
          className={`tab-btn ${langToggle==="en" ? "active":""}`}
          onClick={() => {
            setlangToggle("en");
          }}
        >
          Terms and conditions (en)
        </button>
        <button
          className={`tab-btn ${langToggle === "el" ? "active":""}`}
          onClick={() => {
            setlangToggle("el");
          }}
        >
          Terms and conditions (el)

        </button>
      </div>

      <form onSubmit={handleSubmit(handleAboutus)}>
        <div className="form-content mt-32">
          {langToggle === "en" ?
            <div className="input-group w-full">
              <label htmlFor="description">Description in En</label>
              <Controller
                name="description"
                control={control}
                render={({
                  field: {
                    onChange,
                    value,
                  },
                }) => (
                  <CKEditor
                    data={value}
                    editor={ClassicEditorType}
                    config = {editorOptions}
                    onChange={(_, editor) => {
                      const data = editor.getData();
                      onChange(data);
                    }}
                  />
                )}
              />
              {errors?.description?.message && (
                <span className="error-msg">
                  {errors?.description?.message}
                </span>
              )}
            </div>
            :
            <div className="input-group w-full">
              <label htmlFor="descriptionIt">Description in El</label>
              <Controller
                name="descriptionEl"
                control={control}
                render={({
                  field: {
                    onChange,
                    value,
                  },
                }) => (
                  <CKEditor
                    data={value}
                    editor={ClassicEditorType}
                    config = {editorOptions}
                    onChange={(_, editor) => {
                      const data = editor.getData();
                      onChange(data);
                    }}
                  />
                )}
              />

              {errors?.descriptionEl?.message && (
                <span className="error-msg">
                  {errors?.descriptionEl?.message}
                </span>
              )}
            </div>}
          <button className="solid-btn dashboard-form-btn">
            {isLoading ? <span className="btn-loader"></span> :"Save"}
          </button>
        </div>
      </form>
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { cms: state.cms };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asynccmsView: (payload: TermsAndConditionData) => dispatch(asynccmsViewThunk(payload)),
    asynccmsUpdate: (payload:CMSUpdate, callback: Callback) => dispatch(asynccmsUpdateThunk(payload, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TermsAndCondition);
