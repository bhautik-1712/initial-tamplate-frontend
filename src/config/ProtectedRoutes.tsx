import { Navigate, Outlet } from "react-router-dom";
import { home } from "./routeConsts";
import { SignInState } from "../common/redux-interfaces";
import { RootState } from "../redux/store";
import { connect } from "react-redux";

interface PrivateRoutesProps {
  signInState: SignInState;
}

const PrivateRoutes = ({ signInState }: PrivateRoutesProps) => {
  const { token } = signInState;
  return token ? <Outlet /> : <Navigate to={home} replace/>;
};

function mapStateToProps(state: RootState) {
  return { signInState: state.signin };
}

export default connect(mapStateToProps)(PrivateRoutes);

