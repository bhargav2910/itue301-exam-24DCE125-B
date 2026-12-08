import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { MediSlotAuthProvider } from "./context/MediSlotAuthContext.jsx";
import "./index.css";
import "./App.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MediSlotAuthProvider>
        <App />
      </MediSlotAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
