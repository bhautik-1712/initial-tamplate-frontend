import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import {
  activitystatusmanagement,
  changepassword,
  configuration,
  editAccount,
  foodcategorymanagement,
  dailytargetmanagement,
  forgotpassword,
  goalmanagement,
  home,
  notfound,
  privacypolicy,
  privacypolicyview,
  resetpassword,
  termsandcondition,
  termsandconditionview,
  userdetails,
  usermanagement,
} from "./routeConsts";

import AuthRoute from "./AuthRoute";
import NotFound from "../pages/NotFound";
import PageLoader from "../components/PageLoader";
import { connect } from "react-redux";
import { RootState } from "../redux/store";
import { SignInState } from "../common/redux-interfaces";
import MyAccountLayout from "../components/MyAccountLayout";
import ChangePassword from "../pages/ChangePassword/ChangePassword";
import EditAccount from "../pages/EditAccount";
import PrivateRoutes from "./ProtectedRoutes";

const LRFLayout= React.lazy(() => import("../components/LRFLayout/LRFLayout"));
const CMSLayout = React.lazy(() => import("../components/CMSLayout"));
const SecondaryLayout = React.lazy(() => import("../components/SecondaryLayout/SecondaryLayout"));

const Login = React.lazy(() => import("../pages/Login"));
const ForgotPassword = React.lazy(() => import("../pages/ForgotPassword"));
const ResetPassword = React.lazy(() => import("../pages/ResetPassword"));

const Dashboard = React.lazy(() => import("../pages/Dashboard"));

const UserManagement = React.lazy(() => import("../pages/UserManagement"));
const UserDetails=React.lazy(() => import("../pages/UserManagement/UserDetails/UserDetails"));

//#region CMS Section
const TermsAndCondition = React.lazy(() => import("../pages/TermsAndCondition"));
const PrivacyPolicy = React.lazy(() => import("../pages/PrivacyPolicy"));
const PrivacyPolicyView = React.lazy(() => import("../pages/PrivacyPolicy/PrivacyPolicyView"));
const TermsAndConditionView = React.lazy(() => import("../pages/TermsAndCondition/TermsAndConditionView"));
const Configuration = React.lazy(() => import("../pages/Configuration"));

//#region Master Pages Routes
const GoalManagement = React.lazy(() => import("../pages/GoalManagement"));
const ActivityStatusManagement = React.lazy(() => import("../pages/ActivityStatusManagement"));
const FoodCategoryManagement = React.lazy(() => import("../pages/FoodCategoryManagement"));
const DailyTargetManagement = React.lazy(() => import("../pages/DailyTargetManagement"));

interface RoutingProps {
  signInState: SignInState;
}

const Routing = ({ signInState }: RoutingProps) => {
  const { token } = signInState;

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={token ? <SecondaryLayout /> : <LRFLayout />}>
          <Route
            path={home}
            element={token ? <Dashboard /> : <Login />}
          />
          <Route element={<AuthRoute />}>
            <Route
              path={forgotpassword}
              element={<ForgotPassword />}
            />
            <Route
              path={resetpassword}
              element={<ResetPassword />}
            />
          </Route>
          <Route element={<PrivateRoutes />}>
            <Route
              path={home}
              element={<Dashboard />}
            />
            <Route
              path={usermanagement}
              element={<UserManagement />}
            />
            <Route
              path={goalmanagement}
              element={<GoalManagement />}
            />
            <Route
              path={activitystatusmanagement}
              element={<ActivityStatusManagement />}
            />
            <Route
              path={foodcategorymanagement}
              element={<FoodCategoryManagement />}
            />
            <Route
                path={dailytargetmanagement}
                element={<DailyTargetManagement />}
            />
            <Route element={<CMSLayout />}>
              <Route
                path={termsandcondition}
                element={<TermsAndCondition />}
              />
              <Route
                path={termsandconditionview}
                element={<TermsAndConditionView />}
              />
              <Route
                path={privacypolicy}
                element={<PrivacyPolicy />}
              />
              <Route
                path={configuration}
                element={<Configuration />}
              />
              <Route
                path={privacypolicyview}
                element={<PrivacyPolicyView />}
              />
            </Route>
            <Route
              path={`${userdetails}/:userId`}
              element={<UserDetails />}
            />
            <Route element={<MyAccountLayout />}>
              <Route
                path={editAccount}
                element={<EditAccount />}
              />
              <Route
                path={changepassword}
                element={<ChangePassword />}
              />
            </Route>
          </Route>
        </Route>

        <Route path={notfound} element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

function mapStateToProps(state: RootState) {
  return { signInState: state?.signin };
}

export default connect(mapStateToProps)(Routing);

