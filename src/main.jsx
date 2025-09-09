import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RestaurantProvider } from "./context/RestaurantContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RestaurantProvider>
      <BrowserRouter>
      <App />
      </BrowserRouter>
    </RestaurantProvider>
  </StrictMode>
);
