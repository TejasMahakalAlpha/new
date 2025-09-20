import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import { HomeScreen } from "./screens/HomeScreen/HomeScreen";
import App from "./App";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <App/>
  </StrictMode>,
);
