import { Navigate, Outlet } from "react-router-dom";
import { home } from "./routeConsts";
import { connect } from "react-redux";
import { RootState } from "../redux/store";
import { SignInState } from "../common/redux-interfaces";

interface AuthRouteProps {
  signInState: SignInState;
}

const AuthRoute = ({ signInState }: AuthRouteProps) => {
  const { token } = signInState;
  return token ? <Navigate to={home} /> : <Outlet />;
};

function mapStateToProps(state: RootState) {
  return { signInState: state.signin };
}

export default connect(mapStateToProps)(AuthRoute);
