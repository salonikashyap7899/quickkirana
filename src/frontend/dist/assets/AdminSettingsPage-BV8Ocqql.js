import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as cn, u as useLang, L as Link, B as Button } from "./index-BR65HT2b.js";
import { I as Input } from "./input-CReTC54o.js";
import { P as Primitive, L as Label } from "./label-C5Hpw3oM.js";
import { u as useAdminStore } from "./adminStore-BOopwMvI.js";
import { A as ArrowLeft } from "./arrow-left-B8EzdxTp.js";
import { L as LogOut } from "./log-out-BiZrr_RD.js";
import { G as Globe } from "./globe-D5fgNEUj.js";
import { C as CreditCard } from "./credit-card-Degmtvma.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
];
const Bot = createLucideIcon("bot", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$2);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7", key: "ztvudi" }],
  ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
  ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", key: "2ebpfo" }],
  ["path", { d: "M2 7h20", key: "1fcdvo" }],
  [
    "path",
    {
      d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",
      key: "6c3vgh"
    }
  ]
];
const Store = createLucideIcon("store", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function SettingsSection({
  icon: Icon,
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-base text-foreground", children: title })
    ] }),
    children
  ] });
}
function IntegrationRow({
  icon: Icon,
  name,
  description,
  status
}) {
  const dotColor = status === "connected" ? "bg-green-500" : status === "optional" ? "bg-yellow-400" : "bg-muted-foreground";
  const label = status === "connected" ? "Connected" : status === "optional" ? "Optional" : "Disabled";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4.5 h-4.5 text-foreground" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-2 h-2 rounded-full ${dotColor}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground", children: label })
    ] })
  ] });
}
function AdminSettingsPage() {
  const { t } = useLang();
  const { isLoggedIn, adminEmail, logout } = useAdminStore();
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-3", children: t("admin.loginRequired") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-primary text-primary-foreground font-bold", children: "Go to Login" }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-3 py-4 w-full pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", className: "h-9 w-9 p-0 rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-xl text-foreground", children: t("admin.settings") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Store configuration & integrations" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSection, { icon: Store, title: "Store Information", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-bold text-muted-foreground uppercase tracking-wide", children: "Store Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: "QuickKirana",
              readOnly: true,
              className: "mt-1.5 bg-muted/50 font-bold"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-bold text-muted-foreground uppercase tracking-wide", children: "Delivery Charge" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: "₹40",
                readOnly: true,
                className: "mt-1.5 bg-muted/50 font-bold text-accent"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-bold text-muted-foreground uppercase tracking-wide", children: "Pickup Charge" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: "FREE",
                readOnly: true,
                className: "mt-1.5 bg-muted/50 font-bold text-accent"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-bold text-muted-foreground uppercase tracking-wide", children: "Delivery Promise" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: "10 minutes",
              readOnly: true,
              className: "mt-1.5 bg-muted/50"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSection, { icon: Shield, title: "Admin Account", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-bold text-muted-foreground uppercase tracking-wide", children: "Admin Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: adminEmail ?? "",
              readOnly: true,
              className: "mt-1.5 bg-muted/50",
              "data-ocid": "settings-admin-email"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Admin credentials are verified by the backend canister. Password changes require backend configuration." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "border-destructive/40 text-destructive hover:bg-destructive/5 font-bold",
            onClick: logout,
            "data-ocid": "settings-logout-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 mr-2" }),
              t("admin.logout")
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(SettingsSection, { icon: Bell, title: "Notifications", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
          "Order notifications are sent via ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Resend" }),
          " email to the registered admin email address. OTP emails, payment links, and status updates are triggered automatically on order events."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 p-3 rounded-xl bg-muted/50 text-xs text-muted-foreground", children: [
          "Configure",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono bg-muted px-1 rounded", children: "RESEND_API_KEY" }),
          " ",
          "in your backend environment to enable email notifications."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(SettingsSection, { icon: Globe, title: "Integrations", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col divide-y divide-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            IntegrationRow,
            {
              icon: CreditCard,
              name: "Razorpay Payments",
              description: "Payment links via Razorpay API",
              status: "connected"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            IntegrationRow,
            {
              icon: Mail,
              name: "Resend Email",
              description: "Transactional OTP & order emails",
              status: "connected"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            IntegrationRow,
            {
              icon: Bot,
              name: "Anthropic Claude",
              description: "AI fraud detection & stock analysis",
              status: "connected"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            IntegrationRow,
            {
              icon: Bot,
              name: "Cloudflare Workers AI",
              description: "Llama 3.1 fallback (zero-cost AI)",
              status: "optional"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 p-3 rounded-xl bg-primary/5 border border-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground", children: [
            "🔑 Configure API keys via",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono bg-primary/10 px-1 rounded", children: "wrangler secrets" }),
            ":"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-2 flex flex-col gap-1 text-xs text-muted-foreground font-mono", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "RAZORPAY_KEY_ID · RAZORPAY_KEY_SECRET" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "RESEND_API_KEY · ADMIN_EMAIL" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "ANTHROPIC_API_KEY (optional)" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-4 bg-primary/5 border-primary/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground mb-1", children: "⚡ Platform" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "QuickKirana runs on the ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Internet Computer" }),
          " (ICP). Backend is a Motoko canister — no servers, no cloud bills. Data is stored on-chain with full sovereignty."
        ] })
      ] })
    ] })
  ] });
}
export {
  AdminSettingsPage as default
};
