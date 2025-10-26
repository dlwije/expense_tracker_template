import { jsxs, jsx } from "react/jsx-runtime";
import { N as NavBar, F as Footer } from "./Footer-CsNHgn_r.js";
const FrontAppLayoutTemplate = ({
  children,
  breadcrumbs,
  showNavbar = true,
  showFooter = true,
  className = "",
  ...props
}) => {
  return /* @__PURE__ */ jsxs("div", { className: `app-layout ${className}`, ...props, children: [
    showNavbar && /* @__PURE__ */ jsx(NavBar, {}),
    breadcrumbs && /* @__PURE__ */ jsx("header", { children: /* @__PURE__ */ jsx("nav", { className: "breadcrumbs", children: breadcrumbs }) }),
    /* @__PURE__ */ jsx("main", { className: "main-content", children }),
    showFooter && /* @__PURE__ */ jsx(Footer, {})
  ] });
};
export {
  FrontAppLayoutTemplate as F
};
