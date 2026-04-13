import { c as createLucideIcon, u as useLang, r as reactExports, j as jsxRuntimeExports, S as Search, h as ShoppingBag, B as Button, a as useNavigate, b as useCartStore } from "./index-BR65HT2b.js";
import { I as Input } from "./input-CReTC54o.js";
import { S as Skeleton } from "./skeleton-B5hF5gXo.js";
import { f as useSearchGlobalProducts, u as useProducts } from "./api-DpimAz4e.js";
import { X } from "./x-DgCeYtHc.js";
import { G as Globe } from "./globe-D5fgNEUj.js";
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const NUTRI_BG = {
  A: "bg-green-500",
  B: "bg-lime-400",
  C: "bg-yellow-400",
  D: "bg-orange-400",
  E: "bg-red-500"
};
function NutriScoreBadge({ grade }) {
  if (!grade) return null;
  const g = grade.toUpperCase();
  const bg = NUTRI_BG[g] ?? "bg-muted";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center justify-center w-5 h-5 rounded text-white text-[9px] font-black ${bg} flex-shrink-0`,
      title: `Nutri-Score ${g}`,
      children: g
    }
  );
}
function GlobalProductCard({ product }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean flex flex-col overflow-hidden group transition-smooth hover:shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 aspect-square flex items-center justify-center overflow-hidden", children: product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: product.imageUrl,
        alt: product.name,
        className: "w-full h-full object-contain p-3 group-hover:scale-105 transition-smooth",
        loading: "lazy",
        onError: (e) => {
          e.currentTarget.style.display = "none";
          const parent = e.currentTarget.parentElement;
          if (parent) {
            parent.innerHTML = '<span class="text-4xl">📦</span>';
          }
        }
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "📦" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col p-3 gap-1.5", children: [
      product.brand && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-accent uppercase tracking-wide truncate", children: product.brand }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground leading-tight line-clamp-2", children: product.name }),
      product.quantity && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: product.quantity }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-auto pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NutriScoreBadge, { grade: product.nutriscoreGrade }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground truncate flex-1", children: product.category })
      ] })
    ] })
  ] });
}
function LocalProductCard({ product }) {
  const navigate = useNavigate();
  const { addItem, updateQuantity, items } = useCartStore();
  const cartItem = items.find((i) => i.product.id === product.id);
  const cartQty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-clean flex flex-col overflow-hidden group transition-smooth hover:shadow-elevated",
      "data-ocid": `local-product-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "text-left flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-t-xl",
            onClick: () => navigate({ to: "/product/$id", params: { id: String(product.id) } }),
            "aria-label": `View ${product.name} details`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square bg-primary/10 flex items-center justify-center w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl group-hover:scale-110 transition-smooth", children: product.emoji }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col p-3 pb-2 gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: product.category }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground leading-tight line-clamp-2", children: product.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-base text-accent mt-auto", children: [
                  "₹",
                  product.price
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-3", children: product.stock_qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-center text-muted-foreground py-1 bg-muted rounded-lg font-medium block text-center", children: "Out of Stock" }) : cartQty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "btn-add w-full text-center py-1.5 rounded-lg",
            onClick: () => addItem(product, 1),
            "data-ocid": `add-local-${product.id}`,
            children: "ADD"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-7 h-7 rounded-lg border border-accent text-accent font-bold text-sm flex items-center justify-center",
              onClick: () => updateQuantity(product.id, cartQty - 1),
              "aria-label": "Decrease quantity",
              children: "−"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm text-accent min-w-[20px] text-center", children: cartQty }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-7 h-7 rounded-lg bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center",
              onClick: () => updateQuantity(product.id, cartQty + 1),
              disabled: cartQty >= Math.min(10, product.stock_qty),
              "aria-label": "Increase quantity",
              children: "+"
            }
          )
        ] }) })
      ]
    }
  );
}
function SearchSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: Array.from({ length: 6 }).map((_, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3/4" })
      ] })
    ] }, i)
  )) });
}
function SearchPage() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = reactExports.useState("global");
  const [query, setQuery] = reactExports.useState("");
  const [debouncedQuery, setDebouncedQuery] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const debounceRef = reactExports.useRef(null);
  const {
    data: globalData,
    isFetching: globalFetching,
    isError: globalError
  } = useSearchGlobalProducts(debouncedQuery, page);
  const { data: allProducts = [], isLoading: localLoading } = useProducts();
  const filteredLocal = reactExports.useMemo(() => {
    if (!debouncedQuery.trim()) return allProducts;
    const q = debouncedQuery.toLowerCase();
    return allProducts.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [allProducts, debouncedQuery]);
  const handleQueryChange = reactExports.useCallback((val) => {
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedQuery(val);
      setPage(1);
    }, 500);
  }, []);
  function clearSearch() {
    setQuery("");
    setDebouncedQuery("");
    setPage(1);
  }
  const hasGlobalResults = globalData && globalData.products.length > 0;
  const showGlobalEmpty = debouncedQuery.length >= 2 && !globalFetching && !hasGlobalResults && !globalError;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto w-full px-3 py-4 pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl text-foreground", children: t("search.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Search products from our store or worldwide" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-4", "data-ocid": "search-input-wrapper", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: query,
          onChange: (e) => handleQueryChange(e.target.value),
          placeholder: "Search any product in the world...",
          className: "pl-10 pr-10 h-12 text-sm rounded-2xl border-2 border-border focus:border-primary focus:ring-0 bg-card shadow-card font-semibold placeholder:font-normal",
          autoFocus: true,
          "data-ocid": "global-search-input"
        }
      ),
      query && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: clearSearch,
          className: "absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted flex items-center justify-center transition-smooth hover:bg-muted-foreground/20",
          "aria-label": "Clear search",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3 text-muted-foreground" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-4", "data-ocid": "search-tabs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setActiveTab("global"),
          className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-smooth ${activeTab === "global" ? "bg-primary text-primary-foreground shadow-sm" : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"}`,
          "data-ocid": "tab-global",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3.5 h-3.5" }),
            t("search.globalSearch")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setActiveTab("local"),
          className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-smooth ${activeTab === "local" ? "bg-accent text-accent-foreground shadow-sm" : "bg-card border border-border text-muted-foreground hover:border-accent/40 hover:text-foreground"}`,
          "data-ocid": "tab-local",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5" }),
            t("search.storeSearch")
          ]
        }
      )
    ] }),
    activeTab === "local" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      debouncedQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
        filteredLocal.length,
        " local product",
        filteredLocal.length !== 1 ? "s" : "",
        " for “",
        debouncedQuery,
        "”"
      ] }),
      localLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: Array.from({ length: 6 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-clean h-52 skeleton-loader" }, i)
      )) }),
      !localLoading && filteredLocal.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center py-16 text-center",
          "data-ocid": "local-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "🛒" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground mb-1", children: [
              "No products found",
              debouncedQuery ? ` for "${debouncedQuery}"` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Try searching globally instead" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab("global"),
                className: "mt-3 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold",
                children: "Search Worldwide"
              }
            )
          ]
        }
      ),
      !localLoading && filteredLocal.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
          "data-ocid": "local-results",
          children: filteredLocal.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(LocalProductCard, { product: p }, p.id))
        }
      )
    ] }),
    activeTab === "global" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      debouncedQuery && globalData && globalData.total > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "p",
        {
          className: "text-xs text-muted-foreground mb-3",
          "data-ocid": "global-result-count",
          children: [
            "Found",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: globalData.total.toLocaleString() }),
            " ",
            "products worldwide for “",
            debouncedQuery,
            "”"
          ]
        }
      ),
      globalError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 mb-4 text-sm",
          "data-ocid": "global-error",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "⚠️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: "Global search unavailable. Showing local results instead." })
          ]
        }
      ),
      globalFetching && /* @__PURE__ */ jsxRuntimeExports.jsx(SearchSkeletons, {}),
      !globalFetching && debouncedQuery.length < 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-9 h-9 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base mb-1", children: "Search any product in the world" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: t("search.typeToSearch") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center mt-4", children: ["milk", "bread", "rice", "butter", "eggs"].map((term) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => handleQueryChange(term),
            className: "px-3 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-foreground hover:border-primary/40 transition-smooth",
            children: term
          },
          term
        )) })
      ] }),
      showGlobalEmpty && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center py-16 text-center",
          "data-ocid": "global-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "🔍" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground mb-1", children: [
              "No products found for “",
              debouncedQuery,
              "”"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Try a different search term" })
          ]
        }
      ),
      !globalFetching && hasGlobalResults && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
            "data-ocid": "global-search-results",
            children: globalData.products.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(GlobalProductCard, { product }, product.id))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-center gap-3 mt-6",
            "data-ocid": "pagination",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  disabled: page <= 1,
                  onClick: () => setPage((p) => Math.max(1, p - 1)),
                  className: "rounded-full px-4",
                  children: "← Prev"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground bg-primary/10 px-3 py-1 rounded-full", children: [
                page,
                " / ",
                globalData.pageCount
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  disabled: page >= globalData.pageCount,
                  onClick: () => setPage((p) => p + 1),
                  className: "rounded-full px-4",
                  children: "Next →"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-[10px] text-muted-foreground mt-8", children: [
        "Powered by",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://world.openfoodfacts.org",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-accent hover:underline",
            children: "Open Food Facts"
          }
        ),
        " ",
        "(CC BY-SA 3.0)"
      ] })
    ] })
  ] });
}
export {
  SearchPage as default
};
