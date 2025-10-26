import { jsx } from "react/jsx-runtime";
import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import ReactDOMServer from "react-dom/server";
async function resolvePageComponent(path, pages) {
  for (const p of Array.isArray(path) ? path : [path]) {
    const page = pages[p];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
const appName = "Laravel";
createServer(
  (page) => createInertiaApp({
    page,
    render: ReactDOMServer.renderToString,
    title: (title) => title ? `${title} - ${appName}` : appName,
    resolve: (name) => resolvePageComponent(
      `./pages/${name}.tsx`,
      /* @__PURE__ */ Object.assign({ "./pages/auth/confirm-password.tsx": () => import("./assets/confirm-password-DZsUB46H.js"), "./pages/auth/forgot-password.tsx": () => import("./assets/forgot-password-BFKOwAs0.js"), "./pages/auth/login.tsx": () => import("./assets/login-DRYIBxv8.js"), "./pages/auth/register.tsx": () => import("./assets/register-D6LKDb2i.js"), "./pages/auth/reset-password.tsx": () => import("./assets/reset-password-CrJz-PCD.js"), "./pages/auth/two-factor-challenge.tsx": () => import("./assets/two-factor-challenge-CQVuVxnF.js"), "./pages/auth/verify-email.tsx": () => import("./assets/verify-email-CPoFpfd_.js"), "./pages/dashboard.tsx": () => import("./assets/dashboard-CTQ_EwBi.js"), "./pages/expense-tracker/About.tsx": () => import("./assets/About-DcjKsr9M.js"), "./pages/expense-tracker/ContactUs.tsx": () => import("./assets/ContactUs-BZsObMZ9.js"), "./pages/expense-tracker/Faq.tsx": () => import("./assets/Faq-BVpIb87E.js"), "./pages/settings/appearance.tsx": () => import("./assets/appearance-CUyf_FJX.js"), "./pages/settings/password.tsx": () => import("./assets/password-DAz7n69C.js"), "./pages/settings/profile.tsx": () => import("./assets/profile-DNv4q4uX.js"), "./pages/settings/two-factor.tsx": () => import("./assets/two-factor-2XCPAEnr.js"), "./pages/welcome.tsx": () => import("./assets/welcome-BqDB_HqC.js") })
    ),
    setup: ({ App, props }) => {
      return /* @__PURE__ */ jsx(App, { ...props });
    }
  })
);
