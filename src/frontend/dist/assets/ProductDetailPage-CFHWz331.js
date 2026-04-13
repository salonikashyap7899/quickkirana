import { c as createLucideIcon, d as useParams, a as useNavigate, u as useLang, b as useCartStore, r as reactExports, j as jsxRuntimeExports, B as Button, m as motion, e as Badge, f as ShoppingCart, g as ue } from "./index-BR65HT2b.js";
import { S as Skeleton } from "./skeleton-B5hF5gXo.js";
import { a as useProduct, t as toProductUI } from "./api-DpimAz4e.js";
import { A as ArrowLeft } from "./arrow-left-B8EzdxTp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto w-full px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24 bg-white/5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-2xl bg-white/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4 bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3 bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6 bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full bg-white/5" })
      ] })
    ] })
  ] });
}
function ProductDetailPage() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { t } = useLang();
  const { data: productData, isLoading } = useProduct(Number(id));
  const { addItem, updateQuantity, items } = useCartStore();
  const [qty, setQty] = reactExports.useState(1);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!productData) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-24 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "😕" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: t("product.notFound") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => navigate({ to: "/" }),
          className: "border-white/20 hover:border-[#7C6FE9]/40",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
            t("cart.continueShopping")
          ]
        }
      )
    ] });
  }
  const product = toProductUI(productData.product);
  const related = productData.related.filter((p) => p.active).map(toProductUI).slice(0, 4);
  const cartItem = items.find((i) => i.product.id === product.id);
  const isOutOfStock = product.stock_qty === 0;
  const maxQty = Math.min(10, product.stock_qty);
  const handleAddToCart = () => {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + qty);
    } else {
      addItem(product, qty);
    }
    ue.success(`${product.emoji} ${product.name} added to cart`, {
      duration: 2e3
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto w-full px-4 py-6 space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        onClick: () => navigate({ to: "/" }),
        className: "text-muted-foreground hover:text-foreground gap-1.5 -ml-2",
        "data-ocid": "back-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          t("nav.home")
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "grid md:grid-cols-2 gap-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl border border-white/10 h-56 sm:h-72 bg-gradient-to-br from-[#7C6FE9]/25 via-[#7C6FE9]/10 to-[#34D399]/15 flex items-center justify-center glassmorphic", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-8xl select-none", children: product.emoji }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "bg-white/5 border-white/10 text-muted-foreground text-xs",
                    children: t(`categories.${product.category}`) || product.category
                  }
                ),
                isOutOfStock ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs", children: t("catalog.outOfStock") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30 text-xs", children: [
                  t("catalog.inStock"),
                  " (",
                  product.stock_qty,
                  " left)"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm leading-relaxed", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl text-[#7C6FE9]", children: [
              "₹",
              product.price
            ] }),
            !isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center glassmorphic border border-white/20 rounded-lg overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQty((q) => Math.max(1, q - 1)),
                    disabled: qty <= 1,
                    className: "w-10 h-10 flex items-center justify-center hover:bg-[#7C6FE9]/10 disabled:opacity-40 transition-smooth",
                    "data-ocid": "detail-qty-decrease",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 text-center font-display font-bold text-base text-[#7C6FE9]", children: qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQty((q) => Math.min(maxQty, q + 1)),
                    disabled: qty >= maxQty,
                    className: "w-10 h-10 flex items-center justify-center hover:bg-[#7C6FE9]/10 disabled:opacity-40 transition-smooth",
                    "data-ocid": "detail-qty-increase",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "flex-1 h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 transition-smooth",
                  onClick: handleAddToCart,
                  "data-ocid": "detail-add-to-cart",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
                    t("catalog.addToCart")
                  ]
                }
              )
            ] }),
            cartItem && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#34D399] font-body", children: [
              "✓ ",
              cartItem.quantity,
              " in your cart"
            ] })
          ] })
        ]
      }
    ),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "You might also like" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: related.map((rel, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.07 },
          className: "rounded-xl border border-white/10 overflow-hidden glassmorphic glassmorphic-hover",
          "data-ocid": `related-product-${rel.id}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full text-left cursor-pointer",
              onClick: () => navigate({
                to: "/product/$id",
                params: { id: String(rel.id) }
              }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 bg-gradient-to-br from-[#7C6FE9]/15 to-[#34D399]/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: rel.emoji }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xs text-foreground line-clamp-1", children: rel.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-[#7C6FE9] mt-0.5", children: [
                    "₹",
                    rel.price
                  ] })
                ] })
              ]
            }
          )
        },
        rel.id
      )) })
    ] })
  ] });
}
export {
  ProductDetailPage as default
};
