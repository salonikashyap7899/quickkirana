import { c as createLucideIcon, u as useLang, j as jsxRuntimeExports, L as Link, B as Button, h as ShoppingBag, g as ue } from "./index-BR65HT2b.js";
import { o as useAdminAnalyzeStock, u as useProducts } from "./api-DpimAz4e.js";
import { u as useAdminStore } from "./adminStore-BOopwMvI.js";
import { A as ArrowLeft } from "./arrow-left-B8EzdxTp.js";
import { P as Package } from "./package-Bht0XTU6.js";
import { Z as Zap } from "./zap-BsNmqJfD.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Di_pimce.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bg
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-4 flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-11 h-11 rounded-xl flex items-center justify-center ${bg} flex-shrink-0`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${color}` })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display font-black text-2xl ${color}`, children: value })
    ] })
  ] });
}
function AdminStockPage() {
  var _a;
  const { t } = useLang();
  const { isLoggedIn } = useAdminStore();
  const analyze = useAdminAnalyzeStock();
  const { data: products = [] } = useProducts();
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-3", children: t("admin.loginRequired") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-primary text-primary-foreground font-bold", children: "Go to Login" }) })
    ] });
  }
  async function handleAnalyze() {
    const res = await analyze.mutateAsync();
    if (res.ok) ue.success("Stock analysis complete! 📊");
    else ue.error(res.error ?? "Analysis failed");
  }
  const summary = (_a = analyze.data) == null ? void 0 : _a.summary;
  const totalProducts = products.length;
  const lowStockCount = products.filter(
    (p) => p.stock_qty > 0 && p.stock_qty < 3
  ).length;
  const outOfStockCount = products.filter((p) => p.stock_qty === 0).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-3 py-4 w-full pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", className: "h-9 w-9 p-0 rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-xl text-foreground", children: t("admin.stock") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "AI-powered inventory insights" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: Package,
          label: "Total Products",
          value: totalProducts,
          color: "text-foreground",
          bg: "bg-muted"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: TriangleAlert,
          label: "Low Stock",
          value: lowStockCount,
          color: "text-yellow-600",
          bg: "bg-yellow-50"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: ShoppingBag,
          label: "Out of Stock",
          value: outOfStockCount,
          color: "text-destructive",
          bg: "bg-destructive/10"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "delivery-promise mb-5 flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black text-base leading-none", children: t("admin.stockInsights") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium opacity-80 mt-0.5", children: "Powered by Claude AI · Hindi/Hinglish" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "h-10 px-4 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-bold rounded-xl flex-shrink-0",
          onClick: handleAnalyze,
          disabled: analyze.isPending,
          "data-ocid": "run-stock-analysis-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-1.5" }),
            analyze.isPending ? t("admin.analyzing") : t("admin.runAnalysis")
          ]
        }
      )
    ] }),
    analyze.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader h-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader h-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader h-24" })
    ] }),
    summary && !analyze.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground", children: "AI सारांश" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto", children: summary.date })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed whitespace-pre-wrap", children: summary.summary_hindi })
      ] }),
      summary.insights_hindi && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "💡" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground", children: "Business Insights" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed whitespace-pre-wrap", children: summary.insights_hindi })
      ] }),
      summary.stock_alerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "⚠️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground", children: "Stock Alerts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs font-bold text-destructive bg-destructive/10 px-2 py-0.5 rounded-full", children: [
            summary.stock_alerts.length,
            " items"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: summary.stock_alerts.map((alert) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center justify-between p-3 rounded-xl border ${alert.urgency === "critical" ? "bg-destructive/5 border-destructive/20" : "bg-yellow-50 border-yellow-200"}`,
            "data-ocid": `stock-alert-${String(alert.product_id)}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground truncate", children: alert.product_name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Current:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-destructive", children: Number(alert.current_qty) }),
                  " · ",
                  "Min: ",
                  Number(alert.min_qty)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wide flex-shrink-0 ml-2 ${alert.urgency === "critical" ? "bg-destructive/20 text-destructive" : "bg-yellow-200 text-yellow-800"}`,
                  children: alert.urgency
                }
              )
            ]
          },
          String(alert.product_id)
        )) })
      ] }),
      summary.generated_pos && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "📋" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground", children: "Auto-Generated Purchase Orders" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-xs text-foreground leading-relaxed whitespace-pre-wrap font-mono bg-muted/50 p-3 rounded-lg overflow-x-auto", children: summary.generated_pos })
      ] })
    ] }),
    !analyze.isPending && !summary && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center py-16 text-center",
        "data-ocid": "stock-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-9 h-9 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base mb-1", children: "No analysis yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Click “Run AI Analysis” to get Hindi insights, stock alerts, and auto-generated POs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "mt-4 bg-primary text-primary-foreground font-bold px-6",
              onClick: handleAnalyze,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-1.5" }),
                "Run AI Analysis"
              ]
            }
          )
        ]
      }
    )
  ] });
}
export {
  AdminStockPage as default
};
