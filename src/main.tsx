import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Web3Provider } from "./components/Web3Provider";
import { PayrollProvider } from "./context/PayrollContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Web3Provider>
      <PayrollProvider>
        <App />
      </PayrollProvider>
    </Web3Provider>
  </BrowserRouter>
);
