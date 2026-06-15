import { Provider } from "react-redux";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import store from "./redux/store.ts";
import "./MultiLanguage/language.ts";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <BrowserRouter basename={import.meta.env.VITE_APP_BASENAME}>
      <App />
    </BrowserRouter>
  </Provider>,
);
