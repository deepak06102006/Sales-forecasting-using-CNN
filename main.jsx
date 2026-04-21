import React from "react";
import { createRoot } from "react-dom/client";
import SalesForecastApp from "./sales_forecast_app.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SalesForecastApp />
  </React.StrictMode>
);
