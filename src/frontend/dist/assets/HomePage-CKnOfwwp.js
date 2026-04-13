import { u as useLang, a as useNavigate, b as useCartStore, r as reactExports, j as jsxRuntimeExports, S as Search, m as motion } from "./index-BR65HT2b.js";
import { S as Skeleton } from "./skeleton-B5hF5gXo.js";
import { u as useProducts } from "./api-DpimAz4e.js";
import { Z as Zap } from "./zap-BsNmqJfD.js";
import { X } from "./x-DgCeYtHc.js";
const CATEGORY_BUBBLES = [
  { key: "all", emoji: "🛒", label: "All", labelHi: "सब" },
  { key: "Grocery", emoji: "🥬", label: "Veggies", labelHi: "सब्ज़ी" },
  { key: "Dairy", emoji: "🥛", label: "Dairy", labelHi: "डेयरी" },
  { key: "Snacks", emoji: "🍿", label: "Snacks", labelHi: "स्नैक्स" },
  { key: "Beverages", emoji: "🥤", label: "Drinks", labelHi: "पेय" },
  { key: "Household", emoji: "🧹", label: "Home", labelHi: "घर" }
];
const BRANDS = [
  { name: "Amul", emoji: "🧀", filter: "amul" },
  { name: "Britannia", emoji: "🍪", filter: "britannia" },
  { name: "Maggi", emoji: "🍜", filter: "maggi" },
  { name: "Patanjali", emoji: "🌿", filter: "patanjali" },
  { name: "Haldirams", emoji: "🥜", filter: "haldirams" },
  { name: "Bisleri", emoji: "💧", filter: "bisleri" }
];
const DEAL_BADGES = ["Flash Deal", "Limited Offer", "Buy 2 Get 1"];
function ProductCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden flex-shrink-0 w-36 sm:w-40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full bg-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5 space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-3/4 bg-muted" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2 bg-muted" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-full bg-muted mt-2" })
    ] })
  ] });
}
function AddControl({ product }) {
  const { t } = useLang();
  const { addItem, updateQuantity, items } = useCartStore();
  const cartItem = items.find((i) => i.product.id === product.id);
  const cartQty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  if (product.stock_qty === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-center text-muted-foreground font-semibold py-1", children: t("catalog.outOfStock") });
  }
  if (cartQty === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "btn-add w-full",
        onClick: (e) => {
          e.stopPropagation();
          addItem(product, 1);
        },
        "data-ocid": `add-btn-${product.id}`,
        children: t("catalog.addToCart")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between border-2 border-accent rounded-lg overflow-hidden h-8",
      "data-ocid": `stepper-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "flex-1 flex items-center justify-center h-full bg-accent text-accent-foreground font-bold text-base transition-smooth active:scale-95",
            onClick: (e) => {
              e.stopPropagation();
              updateQuantity(product.id, cartQty - 1);
            },
            children: "−"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 font-bold text-sm text-accent", children: cartQty }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "flex-1 flex items-center justify-center h-full bg-accent text-accent-foreground font-bold text-base transition-smooth active:scale-95",
            onClick: (e) => {
              e.stopPropagation();
              updateQuantity(product.id, cartQty + 1);
            },
            disabled: cartQty >= Math.min(10, product.stock_qty),
            children: "+"
          }
        )
      ]
    }
  );
}
function ProductCard({ product, dealBadge, discountPct }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl bg-card shadow-card flex flex-col flex-shrink-0 w-36 sm:w-40 overflow-hidden transition-smooth hover:shadow-elevated hover:-translate-y-0.5 ${dealBadge ? "border-2 border-primary" : "border border-border"}`,
      "data-ocid": `product-card-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "text-left flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            onClick: () => navigate({ to: "/product/$id", params: { id: String(product.id) } }),
            "aria-label": `View ${product.name} details`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-24 bg-muted/40 flex items-center justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl select-none", children: product.emoji }),
                discountPct && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-1.5 right-1.5 badge-yellow text-[9px] px-1.5 py-0.5", children: [
                  discountPct,
                  "% OFF"
                ] }),
                dealBadge && !discountPct && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1.5 right-1.5 badge-yellow text-[9px] px-1.5 py-0.5", children: dealBadge })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xs text-foreground leading-tight line-clamp-2 min-h-[2.2em]", children: product.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-accent mt-1", children: [
                  "₹",
                  product.price
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2.5 pb-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AddControl, { product }) })
      ]
    }
  );
}
function ReorderCard({ product }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 bg-card border border-border rounded-xl p-3 flex-shrink-0 w-52 sm:w-60 shadow-card transition-smooth hover:shadow-elevated",
      "data-ocid": `reorder-card-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "text-3xl flex-shrink-0 focus:outline-none",
            onClick: () => navigate({ to: "/product/$id", params: { id: String(product.id) } }),
            "aria-label": product.name,
            children: product.emoji
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xs text-foreground truncate", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-accent font-bold text-sm", children: [
            "₹",
            product.price
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AddControl, { product })
      ]
    }
  );
}
function CategorySection({
  category,
  emoji,
  products,
  onSeeAll
}) {
  var _a, _b;
  const { lang } = useLang();
  const catLabels = {
    Grocery: { en: "Veggies & Grocery", hi: "सब्ज़ी और किराना" },
    Dairy: { en: "Dairy & Eggs", hi: "डेयरी और अंडे" },
    Snacks: { en: "Snacks & Namkeen", hi: "स्नैक्स और नमकीन" },
    Beverages: { en: "Beverages & Drinks", hi: "पेय पदार्थ" },
    Household: { en: "Home & Household", hi: "घरेलू सामान" }
  };
  const label = lang === "hi" ? ((_a = catLabels[category]) == null ? void 0 : _a.hi) ?? category : ((_b = catLabels[category]) == null ? void 0 : _b.en) ?? category;
  if (products.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": label, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3 px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-base text-foreground flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: emoji }),
        " ",
        label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "text-accent text-xs font-semibold hover:underline",
          onClick: onSeeAll,
          children: "See all"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1", children: products.slice(0, 8).map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductCard,
      {
        product: p,
        discountPct: i < 2 ? [20, 15][i] : void 0
      },
      p.id
    )) })
  ] });
}
function SearchDropdown({
  query,
  products,
  onSelect,
  onClose
}) {
  const filtered = reactExports.useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query, products]);
  if (!query.trim() || filtered.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-elevated z-50 overflow-hidden", children: filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-smooth text-left border-b border-border last:border-0",
      onClick: () => {
        onSelect(p.id);
        onClose();
      },
      "data-ocid": `search-result-${p.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl flex-shrink-0", children: p.emoji }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: p.category })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-sm text-accent flex-shrink-0", children: [
          "₹",
          p.price
        ] })
      ]
    },
    p.id
  )) });
}
function HomePage() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useProducts();
  const { items: cartItems } = useCartStore();
  const [activeCategory, setActiveCategory] = reactExports.useState("all");
  const [activeBrand, setActiveBrand] = reactExports.useState(null);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [searchFocused, setSearchFocused] = reactExports.useState(false);
  const searchRef = reactExports.useRef(null);
  const sectionRefs = reactExports.useRef({});
  const scrollToCategory = reactExports.useCallback((key) => {
    setActiveCategory(key);
    if (key === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = sectionRefs.current[key];
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  }, []);
  const displayProducts = reactExports.useMemo(() => {
    if (!activeBrand) return products;
    return products.filter(
      (p) => p.description.toLowerCase().includes(activeBrand.toLowerCase())
    );
  }, [products, activeBrand]);
  const reorderProducts = reactExports.useMemo(() => {
    const bought = cartItems.map((i) => i.product);
    if (bought.length > 0) return bought.slice(0, 6);
    return products.slice(0, 6);
  }, [cartItems, products]);
  const categoryGroups = reactExports.useMemo(() => {
    const cats = [
      { key: "Grocery", emoji: "🥬" },
      { key: "Dairy", emoji: "🥛" },
      { key: "Snacks", emoji: "🍿" },
      { key: "Beverages", emoji: "🥤" },
      { key: "Household", emoji: "🧹" }
    ];
    return cats.map(({ key, emoji }) => ({
      key,
      emoji,
      products: displayProducts.filter((p) => p.category === key)
    }));
  }, [displayProducts]);
  const featuredDeals = reactExports.useMemo(() => products.slice(0, 3), [products]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0 pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "delivery-promise mx-4 mt-3 mb-0 rounded-2xl",
        "data-ocid": "delivery-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-primary-foreground fill-current" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-base leading-tight", children: t("delivery.banner") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium opacity-80 mt-0.5", children: t("delivery.bannerSub") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl select-none", children: "🛵" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative px-4 mt-3",
        ref: searchRef,
        "data-ocid": "search-bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                onFocus: () => setSearchFocused(true),
                onBlur: () => setTimeout(() => setSearchFocused(false), 150),
                placeholder: "Search for groceries...",
                className: "w-full pl-10 pr-10 h-11 bg-muted/50 border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:bg-card transition-smooth",
                "data-ocid": "product-search"
              }
            ),
            searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                onClick: () => setSearchQuery(""),
                "aria-label": "Clear search",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          searchFocused && /* @__PURE__ */ jsxRuntimeExports.jsx(
            SearchDropdown,
            {
              query: searchQuery,
              products,
              onSelect: (id) => navigate({ to: "/product/$id", params: { id: String(id) } }),
              onClose: () => setSearchQuery("")
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-3 overflow-x-auto scrollbar-hide px-4 py-3",
        "data-ocid": "category-bubbles",
        children: CATEGORY_BUBBLES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: activeCategory === cat.key ? "category-bubble-active" : "category-bubble-inactive",
            onClick: () => scrollToCategory(cat.key),
            "data-ocid": `bubble-${cat.key}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: cat.emoji }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] leading-tight whitespace-nowrap", children: lang === "hi" ? cat.labelHi : cat.label })
            ]
          },
          cat.key
        ))
      }
    ),
    !isLoading && reorderProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-1", "aria-label": "Order Again", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between px-4 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "🔄 Order Again" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1",
          "data-ocid": "reorder-section",
          children: reorderProducts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderCard, { product: p }, p.id))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-4", "aria-label": "Popular Brands", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "🏷️ Shop by Popular Brands" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1",
          "data-ocid": "brands-section",
          children: BRANDS.map((brand) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: `flex flex-col items-center gap-1.5 flex-shrink-0 w-20 rounded-2xl border-2 p-2.5 transition-smooth bg-card shadow-card active:scale-95 ${activeBrand === brand.filter ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`,
              onClick: () => setActiveBrand(
                activeBrand === brand.filter ? null : brand.filter
              ),
              "data-ocid": `brand-${brand.filter}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: brand.emoji }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-foreground text-center leading-tight", children: brand.name })
              ]
            },
            brand.name
          ))
        }
      ),
      activeBrand && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Filtered by:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent capitalize", children: activeBrand })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "text-xs text-muted-foreground underline",
            onClick: () => setActiveBrand(null),
            children: "Clear"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-6 mt-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 mb-3 bg-muted" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto scrollbar-hide pb-1", children: Array.from({ length: 5 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, i)
      )) })
    ] }) : categoryGroups.map(({ key, emoji, products: catProducts }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: (el) => {
          sectionRefs.current[key] = el;
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          CategorySection,
          {
            category: key,
            emoji,
            products: catProducts,
            onSeeAll: () => setActiveCategory(key)
          }
        )
      },
      key
    )) }),
    !isLoading && featuredDeals.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6", "aria-label": "Featured Deals", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "⚡ Featured Deals" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1",
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          "data-ocid": "deals-section",
          children: featuredDeals.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p, dealBadge: DEAL_BADGES[i] }, p.id))
        }
      )
    ] }),
    !isLoading && products.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-4",
        "data-ocid": "empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "🛒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm", children: t("catalog.noProducts") })
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
