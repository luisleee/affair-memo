import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@xyflow/react/dist/style.css";
import "./index.css"; // tailwind after default reactflow
import "./theme.css"; // theme overides everything
import App from "./App.tsx";
import { DataProvider } from "./DataProvider.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <DataProvider>
            <App />
        </DataProvider>
    </StrictMode>
);
