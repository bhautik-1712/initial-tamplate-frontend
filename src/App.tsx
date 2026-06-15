import { useEffect } from "react";
import { connect } from "react-redux";

import Routing from "./config/routing";
import { RootState } from "./redux/store";
import { SignInState } from "./common/redux-interfaces";

import "./assets/style/global.scss";
import "./assets/style/font-style.scss";

interface AppProps {
  signInState: SignInState;
}

function App({ signInState }: AppProps) {
  const { token } = signInState;
  const mainToken = JSON.stringify(token);

  useEffect(() => {
    // Define the function to be triggered on storage change
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "adminToken" && mainToken !== event.newValue) {
        // Perform your action here, such as removing data or updating state
        localStorage.removeItem("adminToken");
      }
    };
    // Add an event listener for the storage event
    window.addEventListener("storage", handleStorageChange);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [token, mainToken]);

  return <Routing />;
}

function mapStateToProps(state: RootState) {
  return { signInState: state.signin };
}

export default connect(mapStateToProps)(App);
