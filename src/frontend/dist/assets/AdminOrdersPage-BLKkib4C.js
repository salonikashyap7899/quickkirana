import { c as createLucideIcon, u as useLang, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, e as Badge, M as MapPin, C as ChevronDown, g as ue } from "./index-BR65HT2b.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp, D as Dialog, e as DialogContent, f as DialogHeader, g as DialogTitle } from "./select-BXAB-nJn.js";
import { I as Input } from "./input-CReTC54o.js";
import { L as Label } from "./label-C5Hpw3oM.js";
import { h as useAdminGetOrders, i as useAdminAcceptOrder, j as useAdminRejectOrder, k as useAdminShipOrder, l as useAdminDeliverOrder } from "./api-DpimAz4e.js";
import { u as useAdminStore } from "./adminStore-BOopwMvI.js";
import { A as ArrowLeft } from "./arrow-left-B8EzdxTp.js";
import { T as Truck } from "./truck-bZNN5bPc.js";
import { P as Package } from "./package-Bht0XTU6.js";
import "./x-DgCeYtHc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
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
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
const STATUS_STYLE = {
  Pending: { bg: "bg-yellow-100", text: "text-yellow-800" },
  Verified: { bg: "bg-blue-100", text: "text-blue-800" },
  Accepted: { bg: "bg-indigo-100", text: "text-indigo-800" },
  Paid: { bg: "bg-purple-100", text: "text-purple-800" },
  Shipped: { bg: "bg-cyan-100", text: "text-cyan-800" },
  Delivered: { bg: "bg-green-100", text: "text-green-800" },
  Rejected: { bg: "bg-red-100", text: "text-red-800" }
};
const STATUS_OPTIONS = [
  "all",
  "Pending",
  "Verified",
  "Accepted",
  "Paid",
  "Shipped",
  "Delivered",
  "Rejected"
];
function OrderCard({ order }) {
  const { t } = useLang();
  const [expanded, setExpanded] = reactExports.useState(false);
  const [shipDialog, setShipDialog] = reactExports.useState(false);
  const [rejectDialog, setRejectDialog] = reactExports.useState(false);
  const [shippingPartner, setShippingPartner] = reactExports.useState("");
  const [trackingNumber, setTrackingNumber] = reactExports.useState("");
  const [rejectReason, setRejectReason] = reactExports.useState("");
  const accept = useAdminAcceptOrder();
  const reject = useAdminRejectOrder();
  const ship = useAdminShipOrder();
  const deliver = useAdminDeliverOrder();
  const status = String(order.status);
  const style = STATUS_STYLE[status] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground"
  };
  const isDelivery = String(order.delivery_type) === "Delivery";
  const orderDate = new Date(
    Number(order.created_at) / 1e6
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  async function handleAccept() {
    const res = await accept.mutateAsync({ orderRef: order.order_ref });
    if (res.ok) ue.success("Order accepted ✓");
    else ue.error(res.error ?? "Failed to accept order");
  }
  async function handleShip() {
    const res = await ship.mutateAsync({
      orderRef: order.order_ref,
      shippingPartner,
      trackingNumber
    });
    if (res.ok) {
      ue.success("Order marked as shipped 🚚");
      setShipDialog(false);
    } else ue.error(res.error ?? "Failed to ship order");
  }
  async function handleDeliver() {
    const res = await deliver.mutateAsync({ orderRef: order.order_ref });
    if (res.ok) ue.success("Order delivered! 🎉");
    else ue.error(res.error ?? "Failed to mark delivered");
  }
  async function handleReject() {
    const res = await reject.mutateAsync({
      orderRef: order.order_ref,
      reason: rejectReason
    });
    if (res.ok) {
      ue.success("Order rejected");
      setRejectDialog(false);
    } else ue.error(res.error ?? "Failed to reject order");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-clean overflow-hidden",
      "data-ocid": `order-card-${order.order_ref}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-sm text-foreground", children: [
                  "#",
                  order.order_ref
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-[11px] font-bold px-2 py-0.5 rounded-full ${style.bg} ${style.text}`,
                    children: status
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: `text-[10px] h-5 ${isDelivery ? "bg-primary/10 text-primary-foreground" : "bg-accent/10 text-accent"}`,
                    children: isDelivery ? "🛵 Delivery" : "🏪 Pickup"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground mt-1", children: order.customer_name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-lg text-accent", children: [
                "₹",
                Number(order.total).toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: orderDate })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
              order.customer_phone
            ] }),
            isDelivery && order.delivery_address && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 truncate", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: order.delivery_address })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-3", children: [
            status === "Verified" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "h-8 px-3 bg-accent text-accent-foreground text-xs font-bold rounded-lg",
                  onClick: handleAccept,
                  disabled: accept.isPending,
                  "data-ocid": `accept-${order.order_ref}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 mr-1" }),
                    accept.isPending ? "Accepting..." : t("admin.acceptOrder")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "h-8 px-3 text-xs font-bold rounded-lg border-destructive/40 text-destructive hover:bg-destructive/5",
                  onClick: () => setRejectDialog(true),
                  "data-ocid": `reject-${order.order_ref}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3.5 h-3.5 mr-1" }),
                    t("admin.rejectOrder")
                  ]
                }
              )
            ] }),
            status === "Paid" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 px-3 bg-primary text-primary-foreground text-xs font-bold rounded-lg",
                onClick: () => setShipDialog(true),
                "data-ocid": `ship-${order.order_ref}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-3.5 h-3.5 mr-1" }),
                  t("admin.shipOrder")
                ]
              }
            ),
            status === "Shipped" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 px-3 bg-accent text-accent-foreground text-xs font-bold rounded-lg",
                onClick: handleDeliver,
                disabled: deliver.isPending,
                "data-ocid": `deliver-${order.order_ref}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 mr-1" }),
                  deliver.isPending ? "Marking..." : t("admin.deliverOrder")
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setExpanded((v) => !v),
                className: "ml-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-smooth",
                "data-ocid": `expand-${order.order_ref}`,
                children: [
                  expanded ? "Hide" : `${order.items.length} items`,
                  expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" })
                ]
              }
            )
          ] })
        ] }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border bg-muted/30 px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: item.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    "×",
                    Number(item.quantity)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground", children: [
                  "₹",
                  Number(item.price)
                ] })
              ]
            },
            `${item.name}-${Number(item.product_id)}`
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border mt-1 pt-1 flex justify-between text-sm font-bold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent", children: [
              "₹",
              Number(order.total).toLocaleString()
            ] })
          ] }),
          order.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic mt-1", children: [
            "Note: ",
            order.notes
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: shipDialog, onOpenChange: setShipDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-black", children: t("admin.shipOrder") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: t("admin.shippingPartner") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: shippingPartner,
                  onChange: (e) => setShippingPartner(e.target.value),
                  placeholder: "DTDC, Blue Dart, Delhivery...",
                  className: "mt-1.5 h-11"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: t("admin.trackingNumber") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: trackingNumber,
                  onChange: (e) => setTrackingNumber(e.target.value),
                  placeholder: "ABC123456789",
                  className: "mt-1.5 h-11"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full h-11 bg-primary text-primary-foreground font-bold rounded-xl",
                onClick: handleShip,
                disabled: ship.isPending,
                children: ship.isPending ? "Shipping..." : "Confirm Ship 🚚"
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: rejectDialog, onOpenChange: setRejectDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-black", children: t("admin.rejectOrder") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: t("admin.rejectReason") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: rejectReason,
                  onChange: (e) => setRejectReason(e.target.value),
                  placeholder: "Out of stock, suspicious order...",
                  className: "mt-1.5 h-11"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full h-11 bg-destructive text-destructive-foreground font-bold rounded-xl",
                onClick: handleReject,
                disabled: reject.isPending,
                children: reject.isPending ? "Rejecting..." : "Confirm Reject"
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
function AdminOrdersPage() {
  const { t } = useLang();
  const { isLoggedIn } = useAdminStore();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const { data: orders, isFetching } = useAdminGetOrders(
    statusFilter === "all" ? null : statusFilter
  );
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-3", children: t("admin.loginRequired") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-primary text-primary-foreground font-bold", children: "Go to Login" }) })
    ] });
  }
  const orderCount = (orders == null ? void 0 : orders.length) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-3 py-4 w-full pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", className: "h-9 w-9 p-0 rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-xl text-foreground", children: t("admin.orders") }),
        !isFetching && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          orderCount,
          " order",
          orderCount !== 1 ? "s" : ""
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", "data-ocid": "orders-filter", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: statusFilter, onValueChange: setStatusFilter, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-52 h-10 text-sm rounded-xl font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("admin.filterStatus") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STATUS_OPTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s === "all" ? t("admin.allOrders") : s }, s)) })
    ] }) }),
    isFetching && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: ["a", "b", "c"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader h-32" }, id)) }),
    !isFetching && (!orders || orders.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center py-16 text-center",
        "data-ocid": "orders-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "📋" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base mb-1", children: t("admin.noOrders") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: statusFilter !== "all" ? `No ${statusFilter.toLowerCase()} orders` : "Orders will appear here when placed" })
        ]
      }
    ),
    !isFetching && orders && orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", "data-ocid": "orders-list", children: orders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCard, { order }, order.order_ref)) })
  ] });
}
export {
  AdminOrdersPage as default
};
