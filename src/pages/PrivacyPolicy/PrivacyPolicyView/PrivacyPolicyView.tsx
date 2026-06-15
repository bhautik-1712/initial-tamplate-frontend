import { useEffect } from "react";
import { useState } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import LoaderPage from "../../../components/PageLoader";
import { privacypolicy } from "../../../config/routeConsts";
import { asynccmsViewThunk } from "../../../redux/thunk/cmsThunk/cms.thunk";
import { AppDispatch, RootState } from "../../../redux/store";

interface PrivacyPolicyViewData {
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

interface PrivacyPolicyViewProps {
  asynccmsView: (params: PrivacyPolicyViewData) => void,
  cms: CMSData,
}

const PrivacyPolicyView = (props: PrivacyPolicyViewProps) => {
  const { state } = useLocation();
  const [langToggle, setlangToggle] = useState(state ? state : "en");
  const navigate = useNavigate();
  const { cms, isLoading } = props.cms;

  useEffect(() => {
    props.asynccmsView({ slug: "privacy-policy" });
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
            Privacy policy (en)
          </button>
          <button
            className={`tab-btn ${langToggle==="el" ? "active":""}`}
            onClick={() => {
              setlangToggle("el");
            }}
          >
            Privacy policy (el)
          </button>
        </div>
        <button className="border-btn head-icon-btn" onClick={() => navigate(privacypolicy, { state: langToggle })}><i className="icon-edit"></i> Edit</button>
      </div>
      {isLoading
        ? <LoaderPage/>
        : <>
          {langToggle === "en" ?<div dangerouslySetInnerHTML={{ __html: cms?.data?.description || "" }} /> : <div dangerouslySetInnerHTML={{ __html: cms?.data?.descriptionEl || "" }} /> }
        </>}
    </>
  );
};

function mapStateToProps(state: RootState) {
  return { cms: state.cms };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asynccmsView: (payload: PrivacyPolicyViewData) => dispatch(asynccmsViewThunk(payload)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(PrivacyPolicyView);

