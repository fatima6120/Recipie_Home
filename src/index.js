import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import axios from "axios";

 Railway online
axios.defaults.baseURL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://mellow-respect-production-bc06d390.up.railway.app";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);