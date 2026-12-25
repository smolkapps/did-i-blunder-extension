import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { getTextDirection, getUiLanguage, t } from "../lib/i18n";
import App from "./App";

document.documentElement.lang = getUiLanguage();
document.documentElement.dir = getTextDirection();
document.title = t("appName");

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
