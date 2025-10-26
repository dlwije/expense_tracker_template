import { jsx, jsxs } from "react/jsx-runtime";
import { usePage, Link } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { u as useAppearance } from "./use-appearance-CnmYxJGn.js";
import { d as dashboard, l as login } from "./index-BcYR3pca.js";
import { Wrench } from "lucide-react";
function ThemeToggle() {
  const { appearance, updateAppearance } = useAppearance();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const toggleTheme = () => {
    updateAppearance(appearance === "light" ? "dark" : "light");
  };
  if (!mounted) {
    return /* @__PURE__ */ jsx("div", { className: "relative w-14 h-8 bg-gradient-to-r from-emerald-200/80 to-green-200/80 dark:from-emerald-900/80 backdrop-blur-sm rounded-full shadow-lg border border-emerald-200/50 dark:border-emerald-700/50", children: /* @__PURE__ */ jsx("div", { className: "absolute top-0.5 left-0.5 w-7 h-7 bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center transition-all duration-300", children: /* @__PURE__ */ jsx("span", { className: "text-sm", children: "🌙" }) }) });
  }
  return /* @__PURE__ */ jsxs(
    "button",
    {
      onClick: toggleTheme,
      className: "relative w-14 h-8 bg-gradient-to-r from-emerald-200/80 to-green-200/80 dark:from-emerald-900/80 dark:to-green-900/80 hover:from-emerald-300/80 hover:to-green-300/80 dark:hover:from-emerald-800/80 dark:hover:to-green-800/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl border border-emerald-200/50 dark:border-emerald-700/50 transition-all duration-300 group",
      title: `Switch to ${appearance === "light" ? "dark" : "light"} mode`,
      children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full bg-gradient-to-r from-emerald-50/30 to-green-50/30 dark:from-emerald-950/30 dark:to-green-950/30" }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: `absolute top-0.5 w-7 h-7 bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 ${appearance === "light" ? "left-0.5 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-800 dark:to-gray-700" : "left-6 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-gray-700 dark:to-gray-800"}`,
            children: /* @__PURE__ */ jsx(
              "span",
              {
                className: `text-sm transition-all duration-300 ${appearance === "light" ? "text-yellow-600 dark:text-yellow-400" : "text-emerald-600 dark:text-emerald-400"}`,
                children: appearance === "light" ? "☀️" : "🌙"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none", children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: `text-xs transition-opacity duration-300 ${appearance === "light" ? "opacity-0" : "opacity-40"}`,
              children: "☀️"
            }
          ),
          /* @__PURE__ */ jsx(
            "span",
            {
              className: `text-xs transition-opacity duration-300 ${appearance === "light" ? "opacity-40" : "opacity-0"}`,
              children: "🌙"
            }
          )
        ] })
      ]
    }
  );
}
function NavBar() {
  const { auth } = usePage().props;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  return /* @__PURE__ */ jsx("nav", { className: "sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-600/50 shadow-lg shadow-gray-900/5 dark:shadow-black/30", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between h-14 sm:h-16", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center", children: /* @__PURE__ */ jsxs(
        Link,
        {
          href: "/",
          className: "flex items-center gap-2 sm:gap-3 flex-shrink-0 group transition-all duration-300 hover:scale-105",
          onClick: closeMobileMenu,
          children: [
            /* @__PURE__ */ jsx("div", { className: "w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:rotate-3", children: /* @__PURE__ */ jsx("span", { className: "text-white text-xs sm:text-sm md:text-lg font-bold", children: "ASS" }) }),
            /* @__PURE__ */ jsxs("span", { className: "text-sm sm:text-base md:text-lg lg:text-xl font-bold bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 bg-clip-text text-transparent", children: [
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "AutoShopStack" }),
              /* @__PURE__ */ jsx("span", { className: "sm:hidden", children: "AutoShop" })
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center space-x-1", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/",
            className: "relative text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3 lg:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 group",
            children: [
              /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "Home" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/about",
            className: "relative text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3 lg:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 group",
            children: [
              /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "About" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/contact",
            className: "relative text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3 lg:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 group",
            children: [
              /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "Contact" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/faq",
            className: "relative text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3 lg:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 group",
            children: [
              /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "FAQ" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-1 sm:space-x-2", children: [
        /* @__PURE__ */ jsx("div", { className: "p-0.5 sm:p-1", children: /* @__PURE__ */ jsx(ThemeToggle, {}) }),
        /* @__PURE__ */ jsx("div", { className: "hidden sm:block", children: auth.user ? /* @__PURE__ */ jsx("div", { className: "p-0.5 sm:p-1 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-100/50 to-green-100/50 dark:from-emerald-900/20 dark:to-green-900/20 backdrop-blur-sm border border-emerald-200/30 dark:border-emerald-700/30", children: /* @__PURE__ */ jsx(
          Link,
          {
            href: dashboard(),
            className: "inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]",
            children: "Dashboard"
          }
        ) }) : /* @__PURE__ */ jsxs(
          Link,
          {
            href: login(),
            className: "relative overflow-hidden bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 hover:from-emerald-600 hover:via-green-600 hover:to-teal-600 text-white px-3 sm:px-4 py-1.5 -mt-1 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex active:scale-95",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex items-center gap-1 sm:gap-2", children: [
                /* @__PURE__ */ jsx("span", { children: "Sign In" }),
                /* @__PURE__ */ jsx(
                  "svg",
                  {
                    className: "w-3 h-3 sm:w-4 sm:h-4",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: /* @__PURE__ */ jsx(
                      "path",
                      {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: toggleMobileMenu,
            className: "md:hidden p-1.5 sm:p-2 rounded-lg sm:rounded-xl text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 transition-all duration-200 active:scale-95",
            "aria-label": "Toggle mobile menu",
            children: /* @__PURE__ */ jsx(
              "svg",
              {
                className: `w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 ${isMobileMenuOpen ? "rotate-90" : ""}`,
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: isMobileMenuOpen ? /* @__PURE__ */ jsx(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M6 18L18 6M6 6l12 12"
                  }
                ) : /* @__PURE__ */ jsx(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M4 6h16M4 12h16M4 18h16"
                  }
                )
              }
            )
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: `md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-96 opacity-100 pb-3 sm:pb-4" : "max-h-0 opacity-0 overflow-hidden"}`,
        children: /* @__PURE__ */ jsxs("div", { className: "px-2 pt-2 pb-3 space-y-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-600/50 mt-2 shadow-lg", children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/",
              className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 text-sm font-medium transition-all duration-200 active:scale-95",
              onClick: closeMobileMenu,
              children: [
                /* @__PURE__ */ jsx("span", { className: "text-base", children: "🏠" }),
                /* @__PURE__ */ jsx("span", { children: "Home" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/about",
              className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 text-sm font-medium transition-all duration-200 active:scale-95",
              onClick: closeMobileMenu,
              children: [
                /* @__PURE__ */ jsx("span", { className: "text-base", children: "ℹ️" }),
                /* @__PURE__ */ jsx("span", { children: "About" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/contact",
              className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 text-sm font-medium transition-all duration-200 active:scale-95",
              onClick: closeMobileMenu,
              children: [
                /* @__PURE__ */ jsx("span", { className: "text-base", children: "📞" }),
                /* @__PURE__ */ jsx("span", { children: "Contact" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/faq",
              className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 text-sm font-medium transition-all duration-200 active:scale-95",
              onClick: closeMobileMenu,
              children: [
                /* @__PURE__ */ jsx("span", { className: "text-base", children: "📞" }),
                /* @__PURE__ */ jsx("span", { children: "FAQ" })
              ]
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "pt-3 border-t border-gray-200/50 dark:border-gray-600/50", children: auth.user ? /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center p-3 rounded-xl bg-gradient-to-r from-emerald-100/50 to-green-100/50 dark:from-emerald-900/20 dark:to-green-900/20 backdrop-blur-sm border border-emerald-200/30 dark:border-emerald-700/30", children: /* @__PURE__ */ jsx(
            Link,
            {
              href: dashboard(),
              className: "inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]",
              children: "Dashboard"
            }
          ) }) : /* @__PURE__ */ jsxs(
            Link,
            {
              href: login(),
              className: "w-full bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 hover:from-emerald-600 hover:via-green-600 hover:to-teal-600 text-white px-4 py-3 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 active:scale-95",
              onClick: closeMobileMenu,
              children: [
                /* @__PURE__ */ jsx("span", { children: "Sign In" }),
                /* @__PURE__ */ jsx(
                  "svg",
                  {
                    className: "w-4 h-4",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: /* @__PURE__ */ jsx(
                      "path",
                      {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                      }
                    )
                  }
                )
              ]
            }
          ) })
        ] })
      }
    )
  ] }) });
}
const Footer = () => {
  return /* @__PURE__ */ jsxs("footer", { className: "relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-emerald-900/20 border-t border-gray-100/50 dark:border-gray-700/50", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center md:text-left", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsx("div", { className: "w-9 h-9 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsx("div", { className: "relative", children: /* @__PURE__ */ jsx(Wrench, { className: "w-8 h-8 text-white-600" }) }) }),
            /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 bg-clip-text text-transparent", children: "AutoShopStack" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm", children: "The Intelligent management that revolutionizes how auto shops operate, delivering insights for unparalleled growth and efficiency." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-center md:text-left", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4", children: "Quick Links" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-3", children: [
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/",
                className: "group inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors duration-200",
                children: [
                  /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" }),
                  "Home"
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/about",
                className: "group inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors duration-200",
                children: [
                  /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" }),
                  "About"
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/contact",
                className: "group inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors duration-200",
                children: [
                  /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" }),
                  "Contact"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-center md:text-left", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4", children: "Features" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm", children: [
              /* @__PURE__ */ jsx("div", { className: "w-5 h-5 bg-gradient-to-br from-emerald-500 to-green-500 rounded-md flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsx("span", { className: "text-white text-xs", children: "🤖" }) }),
              "Sell Everywhere"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm", children: [
              /* @__PURE__ */ jsx("div", { className: "w-5 h-5 bg-gradient-to-br from-green-500 to-teal-500 rounded-md flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsx("span", { className: "text-white text-xs", children: "✨" }) }),
              "Actionable Insights"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm", children: [
              /* @__PURE__ */ jsx("div", { className: "w-5 h-5 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-md flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsx("span", { className: "text-white text-xs", children: "📊" }) }),
              "Grow Without Limits"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent mb-8" }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-center", children: [
        /* @__PURE__ */ jsx("div", { className: "text-center md:text-left mb-4 md:mb-0", children: /* @__PURE__ */ jsxs("p", { className: "text-gray-500 dark:text-gray-400 text-sm", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " AutoshopStack. All rights reserved."
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4", children: /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-medium", children: [
          /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-pulse" }),
          "Made by orions360"
        ] }) })
      ] })
    ] })
  ] });
};
export {
  Footer as F,
  NavBar as N
};
