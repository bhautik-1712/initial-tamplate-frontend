import React, { useEffect } from "react";
import { connect } from "react-redux";
import "./Dashboard.scss";
import { AppDispatch, RootState } from "../../redux/store";
import { DashboardState } from "../../common/redux-interfaces";
import { asyncdashboardViewThunk } from "../../redux/thunk/dashboard.thunk";

// Components
const Statastics = React.lazy(() => import("./components/Statastics/Statastics"));

interface DashboardProps {
  dashboard: DashboardState;
  isLoading: boolean;
  asyncdashboardView: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ dashboard, isLoading, asyncdashboardView }) => {
  useEffect(() => {
    asyncdashboardView();
  }, [asyncdashboardView]);

  return (
    <>
      <div className="protected-dashboard">
        <Statastics data={dashboard?.dashboard?.data||{ totalUserCount: 0,
          totalActivityCount: 0,
          totalFoodCategoryCount: 0,
          totalGoalCount: 0 }} isLoading={isLoading|| false} />
      </div>
    </>
  );
};

function mapStateToProps(state: RootState): DashboardProps {
  return { dashboard: state.dashboard, isLoading: state?.dashboard?.isLoading, asyncdashboardView: () => {} };
}

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    asyncdashboardView: () => dispatch(asyncdashboardViewThunk()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);

