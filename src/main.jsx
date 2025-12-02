import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")).render(
  <div>
    <App />,
    <Toaster position="top-center" richColors />
  </div>
);
