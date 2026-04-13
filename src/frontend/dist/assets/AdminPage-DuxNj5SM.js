import { c as createLucideIcon, j as jsxRuntimeExports, u as useLang, r as reactExports, B as Button, h as ShoppingBag, L as Link } from "./index-BR65HT2b.js";
import { I as Input } from "./input-CReTC54o.js";
import { L as Label } from "./label-C5Hpw3oM.js";
import { g as useAdminGetDashboard } from "./api-DpimAz4e.js";
import { u as useAdminStore } from "./adminStore-BOopwMvI.js";
import { P as Package } from "./package-Bht0XTU6.js";
import { L as LogOut } from "./log-out-BiZrr_RD.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Di_pimce.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function AdminLoginForm() {
  const { t } = useLang();
  const { login } = useAdminStore();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[70vh] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-8 h-8 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl text-foreground", children: t("admin.loginRequired") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: t("admin.loginPrompt") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        className: "card-clean p-6 flex flex-col gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "admin-email", className: "text-sm font-bold", children: t("admin.email") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "admin-email",
                type: "email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                placeholder: "admin@quickkirana.in",
                required: true,
                className: "h-11",
                "data-ocid": "admin-email-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "admin-password", className: "text-sm font-bold", children: t("admin.password") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "admin-password",
                type: "password",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                placeholder: "••••••••",
                required: true,
                className: "h-11",
                "data-ocid": "admin-password-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: loading,
              className: "w-full h-12 bg-primary text-primary-foreground font-black text-base rounded-xl mt-1",
              "data-ocid": "admin-login-btn",
              children: loading ? "Logging in..." : t("admin.login")
            }
          )
        ]
      }
    )
  ] }) });
}
const ADMIN_NAV = [
  {
    label: "orders",
    path: "/admin/orders",
    icon: ShoppingBag,
    color: "text-accent",
    bg: "bg-accent/10",
    desc: "Manage all incoming orders"
  },
  {
    label: "products",
    path: "/admin/products",
    icon: Package,
    color: "text-primary",
    bg: "bg-primary/10",
    desc: "Add & edit your catalog"
  },
  {
    label: "stock",
    path: "/admin/stock",
    icon: ChartNoAxesColumn,
    color: "text-blue-500",
    bg: "bg-blue-50",
    desc: "AI-powered stock insights"
  },
  {
    label: "settings",
    path: "/admin/settings",
    icon: Settings,
    color: "text-muted-foreground",
    bg: "bg-muted",
    desc: "Store & integration settings"
  }
];
function AdminDashboard() {
  const { t } = useLang();
  const { adminEmail, logout } = useAdminStore();
  const { data: dashboard } = useAdminGetDashboard();
  const stats = [
    {
      label: t("admin.totalOrdersToday"),
      value: dashboard ? Number(dashboard.total_orders_today) : "—",
      icon: ShoppingBag,
      color: "text-accent",
      bg: "bg-accent/10"
    },
    {
      label: t("admin.revenueToday"),
      value: dashboard ? `₹${Number(dashboard.total_revenue_today).toLocaleString()}` : "—",
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      label: t("admin.flaggedOrders"),
      value: dashboard ? Number(dashboard.flagged_orders) : "—",
      icon: ShoppingBag,
      color: "text-destructive",
      bg: "bg-destructive/10"
    },
    {
      label: t("admin.criticalStock"),
      value: dashboard ? Number(dashboard.critical_stock) : "—",
      icon: Package,
      color: "text-warning",
      bg: "bg-warning/10"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-3 py-5 w-full pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "delivery-promise mb-5 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black text-lg leading-none", children: t("admin.title") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium opacity-80 mt-0.5 truncate", children: adminEmail })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: logout,
          className: "h-9 px-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-bold rounded-xl",
          "data-ocid": "admin-logout-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 mr-1.5" }),
            t("admin.logout")
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 mb-5", children: stats.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-clean p-4 flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} flex-shrink-0`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { className: `w-5 h-5 ${stat.color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-none truncate", children: stat.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-xl text-foreground leading-tight", children: stat.value })
          ] })
        ]
      },
      stat.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground text-sm mb-3 uppercase tracking-wider text-muted-foreground", children: "Quick Access" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: ADMIN_NAV.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: item.path,
        className: "card-clean p-5 flex flex-col gap-3 transition-smooth hover:shadow-elevated hover:-translate-y-0.5 group",
        "data-ocid": `admin-nav-${item.label}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-11 h-11 rounded-xl flex items-center justify-center ${item.bg} group-hover:scale-110 transition-smooth`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: `w-6 h-6 ${item.color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground capitalize", children: t(`admin.${item.label}`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.desc })
          ] })
        ]
      },
      item.path
    )) })
  ] });
}
function AdminPage() {
  const { isLoggedIn } = useAdminStore();
  if (!isLoggedIn) return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLoginForm, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDashboard, {});
}
export {
  AdminPage as default
};
