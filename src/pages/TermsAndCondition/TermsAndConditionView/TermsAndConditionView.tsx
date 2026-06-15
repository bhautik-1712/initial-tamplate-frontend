import { useEffect } from "react";
import { useState } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import LoaderPage from "../../../components/PageLoader/PageLoader";
import { termsandcondition } from "../../../config/routeConsts";
import { asynccmsViewThunk } from "../../../redux/thunk/cmsThunk/cms.thunk";
import { AppDispatch, RootState } from "../../../redux/store";

export interface TermsAndConditionData {
  slug: string;
}

interface CMSData {
  cms: {
    data: {
      description: string;
      descriptionEl: string;
    }
  }| null,
  isLoading: boolean
}

interface TermsAndConditionProps {
  asynccmsView: (params: TermsAndConditionData) => void,
  cms: CMSData,
}

const TermsAndConditionView = (props: TermsAndConditionProps) => {
  const { state } = useLocation();
  const [langToggle, setlangToggle] = useState(state ? state : "en");
  const navigate = useNavigate();
  const { cms, isLoading } = props.cms;

  useEffect(() => {
    props.asynccmsView({ slug: "terms-and-condition" });
  }, []);

  return (
    <>

      <div className='flex items-center flex-wrap gap-3 sm:gap-4 mb-32 protected-head protected-padding'>
        <div className='tab-list'>
          <button
            className={`tab-btn ${langToggle==="en" ? "active":""}`}
            onClick={() => {
              setlangToggle("en");
            }}
          >
            Terms and conditions (en)
          </button>
          <button
            className={`tab-btn ${langToggle==="el" ? "active":""}`}
            onClick={() => {
              setlangToggle("el");
            }}
          >
            Terms and conditions (el)
          </button>
        </div>
        <button className="border-btn head-icon-btn" onClick={() => navigate(termsandcondition, { state: langToggle })}><i className="icon-edit"></i> Edit</button>
      </div>
      {isLoading
        ? <LoaderPage/>
        : <>
          {langToggle === "en" ? <div dangerouslySetInnerHTML={{ __html: cms?.data?.description || "" }} /> : <div dangerouslySetInnerHTML={{ __html: cms?.data?.descriptionEl || "" }} /> }
        </>}

    </>
  );
};

function mapStateToProps(state: RootState) {
  return { cms: state.cms };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asynccmsView: (payload: TermsAndConditionData) => dispatch(asynccmsViewThunk(payload)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TermsAndConditionView);
