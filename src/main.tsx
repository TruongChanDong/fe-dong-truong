import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import React from "react";
import { store } from "./redux/store";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <I18nextProvider i18n={i18n}>
      <div className="w-full h-screen overflow-x-hidden">
        <main className=" ">
          <App />
        </main>
      </div>
    </I18nextProvider>
  </Provider>
);
