import { c as createLucideIcon, u as useLang, a as useNavigate, i as useSearch, r as reactExports, j as jsxRuntimeExports, B as Button, S as Search, b as useCartStore, m as motion, e as Badge } from "./index-BR65HT2b.js";
import { I as Input } from "./input-CReTC54o.js";
import { e as useTrackOrder } from "./api-DpimAz4e.js";
import { P as Package } from "./package-Bht0XTU6.js";
import { T as Truck } from "./truck-bZNN5bPc.js";
import { C as CreditCard } from "./credit-card-Degmtvma.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
const STATUS_STEPS = [
  "verified",
  "accepted",
  "paid",
  "shipped",
  "delivered"
];
const STATUS_ICONS = {
  verified: CircleCheck,
  accepted: Clock,
  paid: CreditCard,
  shipped: Truck,
  delivered: Package
};
function getStatusIndex(status) {
  return STATUS_STEPS.indexOf(status.toLowerCase());
}
function formatTimestamp(ts) {
  const ms = Number(ts);
  const date = ms > 1e15 ? new Date(ms / 1e6) : new Date(ms);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function TrackView({ orderRef }) {
  const { t } = useLang();
  const { clearCart } = useCartStore();
  const { data: order, isLoading } = useTrackOrder(orderRef);
  const currentIdx = order ? getStatusIndex(order.status) : -1;
  reactExports.useEffect(() => {
    if ((order == null ? void 0 : order.status) === "Delivered") {
      clearCart();
    }
  }, [order == null ? void 0 : order.status, clearCart]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Loading..." })
    ] }) });
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 gap-4",
        "data-ocid": "order-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "😕" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body text-center", children: [
            "No order found for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#7C6FE9] font-mono", children: orderRef })
          ] })
        ]
      }
    );
  }
  const isRejected = order.status === "Rejected";
  const isDelivered = order.status === "Delivered";
  const isShipped = order.status === "Shipped";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glassmorphic rounded-2xl border border-white/10 p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: t("tracking.orderRef") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-lg text-[#7C6FE9]", children: order.order_ref })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `text-xs font-semibold ${isRejected ? "bg-destructive/20 text-destructive border-destructive/30" : isDelivered ? "bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30" : "bg-[#7C6FE9]/20 text-[#7C6FE9] border-[#7C6FE9]/30"}`,
                "data-ocid": "order-status-badge",
                children: t(`tracking.statuses.${order.status.toLowerCase()}`)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("tracking.placedOn") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-foreground text-xs mt-0.5", children: formatTimestamp(order.created_at) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("tracking.customer") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-medium text-sm text-foreground mt-0.5", children: order.customer_name })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-1 border-t border-white/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-base text-[#7C6FE9]", children: [
              "₹",
              Number(order.total)
            ] })
          ] })
        ] }),
        !isRejected && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "glassmorphic rounded-2xl border border-white/10 p-5",
            "data-ocid": "status-timeline",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: STATUS_STEPS.map((step, i) => {
              const Icon = STATUS_ICONS[step] ?? CircleCheck;
              const completed = currentIdx >= i;
              const active = currentIdx === i;
              const isLast = i === STATUS_STEPS.length - 1;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${completed ? "bg-[#34D399]/20 border border-[#34D399]/40" : "bg-white/5 border border-white/10"} ${active ? "ring-2 ring-[#7C6FE9]/40 animate-pulse bg-[#7C6FE9]/20 border-[#7C6FE9]/40" : ""}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Icon,
                        {
                          className: `w-4 h-4 ${completed && !active ? "text-[#34D399]" : active ? "text-[#7C6FE9]" : "text-muted-foreground"}`
                        }
                      )
                    }
                  ),
                  !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-0.5 h-8 my-1 rounded-full transition-smooth ${currentIdx > i ? "bg-[#34D399]/50" : "bg-white/10"}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-1 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `font-body font-semibold text-sm ${completed && !active ? "text-[#34D399]" : active ? "text-[#7C6FE9]" : "text-muted-foreground"}`,
                    children: t(`tracking.statuses.${step}`)
                  }
                ) })
              ] }, step);
            }) })
          }
        ),
        order.status === "Accepted" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glassmorphic rounded-2xl border border-[#7C6FE9]/20 p-5 space-y-3",
            "data-ocid": "payment-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-medium text-foreground", children: "Your order has been accepted! 🎉" }),
              order.payment_link ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full h-11 bg-[#34D399] hover:bg-[#34D399]/90 font-display font-bold text-sm gap-2 transition-smooth text-background",
                  onClick: () => window.open(order.payment_link, "_blank"),
                  "data-ocid": "pay-now-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
                    t("tracking.payNow"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 ml-1" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full border-2 border-[#7C6FE9] border-t-transparent animate-spin flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Payment link being generated..." })
              ] })
            ]
          }
        ),
        (isShipped || isDelivered) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            className: "glassmorphic rounded-2xl border border-[#34D399]/20 p-5 space-y-3",
            "data-ocid": "shipping-details",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-4 h-4 text-[#34D399]" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: t("tracking.shipping") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                order.shipping_partner && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("tracking.partner") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground mt-0.5", children: order.shipping_partner })
                ] }),
                order.tracking_number && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("tracking.trackingNumber") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-semibold text-sm text-[#7C6FE9] mt-0.5", children: order.tracking_number })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30 text-xs", children: isDelivered ? t("tracking.statuses.delivered") : t("tracking.statuses.shipped") })
            ]
          }
        ),
        isDelivered && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            className: "rounded-2xl border border-[#34D399]/30 bg-[#34D399]/10 p-6 text-center space-y-3",
            "data-ocid": "delivered-confirmation",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[#34D399]/20 border border-[#34D399]/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-7 h-7 text-[#34D399]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-[#34D399]", children: "Your order has been delivered!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Thank you for shopping with QuickKirana 🛍️" })
            ]
          }
        ),
        isRejected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-center space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "😔" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-destructive", children: t("tracking.statuses.rejected") }),
          order.ai_reasoning && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body leading-relaxed", children: order.ai_reasoning })
        ] })
      ]
    }
  );
}
function TrackingPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const [inputRef, setInputRef] = reactExports.useState(search.ref ?? "");
  const [activeRef, setActiveRef] = reactExports.useState(search.ref ?? "");
  const handleTrack = () => {
    const ref = inputRef.trim().toUpperCase();
    if (!ref) return;
    setActiveRef(ref);
    navigate({ to: "/track", search: { ref } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto w-full px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: t("tracking.title") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", "data-ocid": "tracking-search", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: inputRef,
          onChange: (e) => setInputRef(e.target.value.toUpperCase()),
          onKeyDown: (e) => e.key === "Enter" && handleTrack(),
          placeholder: "ORD-XXXXX",
          className: "glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 font-mono text-sm h-11 flex-1",
          "data-ocid": "track-ref-input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleTrack,
          disabled: !inputRef.trim(),
          className: "h-11 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-1.5 transition-smooth",
          "data-ocid": "track-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: t("tracking.track") })
          ]
        }
      )
    ] }),
    activeRef ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrackView, { orderRef: activeRef }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-4",
        "data-ocid": "tracking-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-6xl", children: "📦" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body text-center", children: t("tracking.enterRef") })
        ]
      }
    )
  ] });
}
export {
  TrackingPage as default
};
