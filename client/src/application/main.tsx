import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AppRouter } from "./AppRouter.tsx";
import { ConfigProvider, theme } from "antd";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={{algorithm: theme.defaultAlgorithm}}>
      <AppRouter />
    </ConfigProvider>
  </StrictMode>
);
