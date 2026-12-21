import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./styles/fonts";
import "./styles/base.css";
import "./styles/site.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Production pages are prerendered to static HTML. Hydrate only when the markup was rendered for this URL;
// a host's fallback page (e.g. 404.html or index.html for an unknown path) is replaced by a fresh render.
const normalise = (p: string) => p.replace(/(\/index)?(\.html)?\/?$/, "") || "/";
if (root.firstElementChild && root.dataset.path && normalise(root.dataset.path) === normalise(location.pathname)) {
  hydrateRoot(root, app);
} else {
  root.textContent = "";
  createRoot(root).render(app);
}
