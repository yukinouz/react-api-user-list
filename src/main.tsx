import { setupWorker } from "msw/browser";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { handlers } from "./server/handler";

import App from "./App.tsx";

const worker = setupWorker(...handlers);
if (import.meta.env.DEV) {
  await worker.start();
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
