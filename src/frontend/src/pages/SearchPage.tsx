import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Globe, Search, ShoppingBag, Star, X } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { useProducts, useSearchGlobalProducts } from "../lib/api";
import { useCartStore } from "../store/cartStore";
import { useLang } from "../store/langStore";
import type { GlobalProduct, ProductUI } from "../types";

// ─── Nutri-Score badge ────────────────────────────────────────────────────────
const NUTRI_BG: Record<string, string> = {
  A: "bg-green-500",
  B: "bg-lime-400",
  C: "bg-yellow-400",
  D: "bg-orange-400",
  E: "bg-red-500",
};

function NutriScoreBadge({ grade }: { grade: string }) {
  if (!grade) return null;
  const g = grade.toUpperCase();
  const bg = NUTRI_BG[g] ?? "bg-muted";
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 rounded text-white text-[9px] font-black ${bg} flex-shrink-0`}
      title={`Nutri-Score ${g}`}
    >
      {g}
    </span>
  );
}

// ─── Global product card (Open Food Facts) ────────────────────────────────────
function GlobalProductCard({ product }: { product: GlobalProduct }) {
  return (
    <div className="card-clean flex flex-col overflow-hidden group transition-smooth hover:shadow-elevated">
      {/* Image area */}
      <div className="bg-muted/40 aspect-square flex items-center justify-center overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain p-3 group-hover:scale-105 transition-smooth"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const parent = e.currentTarget.parentElement;
              if (parent) {
                parent.innerHTML = '<span class="text-4xl">📦</span>';
              }
            }}
          />
        ) : (
          <span className="text-4xl">📦</span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col p-3 gap-1.5">
        {product.brand && (
          <p className="text-[10px] font-semibold text-accent uppercase tracking-wide truncate">
            {product.brand}
          </p>
        )}
        <p className="text-sm font-bold text-foreground leading-tight line-clamp-2">
          {product.name}
        </p>
        {product.quantity && (
          <p className="text-xs text-muted-foreground">{product.quantity}</p>
        )}

        {/* Footer row */}
        <div className="flex items-center gap-1.5 mt-auto pt-1">
          <NutriScoreBadge grade={product.nutriscoreGrade} />
          <span className="text-[10px] text-muted-foreground truncate flex-1">
            {product.category}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Local product card (store catalog) ───────────────────────────────────────
function LocalProductCard({ product }: { product: ProductUI }) {
  const navigate = useNavigate();
  const { addItem, updateQuantity, items } = useCartStore();
  const cartItem = items.find((i) => i.product.id === product.id);
  const cartQty = cartItem?.quantity ?? 0;

  return (
    <div
      className="card-clean flex flex-col overflow-hidden group transition-smooth hover:shadow-elevated"
      data-ocid={`local-product-${product.id}`}
    >
      {/* Clickable area */}
      <button
        type="button"
        className="text-left flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-t-xl"
        onClick={() =>
          navigate({ to: "/product/$id", params: { id: String(product.id) } })
        }
        aria-label={`View ${product.name} details`}
      >
        {/* Emoji hero */}
        <div className="aspect-square bg-primary/10 flex items-center justify-center w-full">
          <span className="text-4xl group-hover:scale-110 transition-smooth">
            {product.emoji}
          </span>
        </div>

        <div className="flex-1 flex flex-col p-3 pb-2 gap-1">
          <p className="text-xs text-muted-foreground font-medium">
            {product.category}
          </p>
          <p className="text-sm font-bold text-foreground leading-tight line-clamp-2">
            {product.name}
          </p>
          <p className="font-display font-black text-base text-accent mt-auto">
            ₹{product.price}
          </p>
        </div>
      </button>

      {/* Cart controls */}
      <div className="px-3 pb-3">
        {product.stock_qty === 0 ? (
          <span className="text-[11px] text-center text-muted-foreground py-1 bg-muted rounded-lg font-medium block text-center">
            Out of Stock
          </span>
        ) : cartQty === 0 ? (
          <button
            type="button"
            className="btn-add w-full text-center py-1.5 rounded-lg"
            onClick={() => addItem(product, 1)}
            data-ocid={`add-local-${product.id}`}
          >
            ADD
          </button>
        ) : (
          <div className="flex items-center justify-between gap-1">
            <button
              type="button"
              className="w-7 h-7 rounded-lg border border-accent text-accent font-bold text-sm flex items-center justify-center"
              onClick={() => updateQuantity(product.id, cartQty - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="font-bold text-sm text-accent min-w-[20px] text-center">
              {cartQty}
            </span>
            <button
              type="button"
              className="w-7 h-7 rounded-lg bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center"
              onClick={() => updateQuantity(product.id, cartQty + 1)}
              disabled={cartQty >= Math.min(10, product.stock_qty)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Skeleton loader row ─────────────────────────────────────────────────────
function SearchSkeletons() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        <div key={i} className="card-clean overflow-hidden">
          <Skeleton className="aspect-square w-full" />
          <div className="p-3 flex flex-col gap-2">
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main SearchPage ──────────────────────────────────────────────────────────
type Tab = "local" | "global";

export default function SearchPage() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState<Tab>("global");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Global search (Open Food Facts)
  const {
    data: globalData,
    isFetching: globalFetching,
    isError: globalError,
  } = useSearchGlobalProducts(debouncedQuery, page);

  // Local search (store catalog)
  const { data: allProducts = [], isLoading: localLoading } = useProducts();

  const filteredLocal = useMemo(() => {
    if (!debouncedQuery.trim()) return allProducts;
    const q = debouncedQuery.toLowerCase();
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [allProducts, debouncedQuery]);

  const handleQueryChange = useCallback((val: string) => {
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
  const showGlobalEmpty =
    debouncedQuery.length >= 2 &&
    !globalFetching &&
    !hasGlobalResults &&
    !globalError;

  return (
    <div className="max-w-2xl mx-auto w-full px-3 py-4 pb-24">
      {/* Page title */}
      <div className="mb-4">
        <h1 className="font-display font-black text-2xl text-foreground">
          {t("search.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Search products from our store or worldwide
        </p>
      </div>

      {/* Search input */}
      <div className="relative mb-4" data-ocid="search-input-wrapper">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Search any product in the world..."
          className="pl-10 pr-10 h-12 text-sm rounded-2xl border-2 border-border focus:border-primary focus:ring-0 bg-card shadow-card font-semibold placeholder:font-normal"
          autoFocus
          data-ocid="global-search-input"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted flex items-center justify-center transition-smooth hover:bg-muted-foreground/20"
            aria-label="Clear search"
          >
            <X className="w-3 h-3 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4" data-ocid="search-tabs">
        <button
          type="button"
          onClick={() => setActiveTab("global")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-smooth ${
            activeTab === "global"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
          }`}
          data-ocid="tab-global"
        >
          <Globe className="w-3.5 h-3.5" />
          {t("search.globalSearch")}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("local")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-smooth ${
            activeTab === "local"
              ? "bg-accent text-accent-foreground shadow-sm"
              : "bg-card border border-border text-muted-foreground hover:border-accent/40 hover:text-foreground"
          }`}
          data-ocid="tab-local"
        >
          <Star className="w-3.5 h-3.5" />
          {t("search.storeSearch")}
        </button>
      </div>

      {/* ── LOCAL TAB ── */}
      {activeTab === "local" && (
        <>
          {debouncedQuery && (
            <p className="text-xs text-muted-foreground mb-3">
              {filteredLocal.length} local product
              {filteredLocal.length !== 1 ? "s" : ""} for &ldquo;
              {debouncedQuery}&rdquo;
            </p>
          )}

          {localLoading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <div key={i} className="card-clean h-52 skeleton-loader" />
              ))}
            </div>
          )}

          {!localLoading && filteredLocal.length === 0 && (
            <div
              className="flex flex-col items-center py-16 text-center"
              data-ocid="local-empty"
            >
              <span className="text-5xl mb-4">🛒</span>
              <p className="font-bold text-foreground mb-1">
                No products found
                {debouncedQuery ? ` for "${debouncedQuery}"` : ""}
              </p>
              <p className="text-sm text-muted-foreground">
                Try searching globally instead
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("global")}
                className="mt-3 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold"
              >
                Search Worldwide
              </button>
            </div>
          )}

          {!localLoading && filteredLocal.length > 0 && (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              data-ocid="local-results"
            >
              {filteredLocal.map((p) => (
                <LocalProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </>
      )}

      {/* ── GLOBAL TAB ── */}
      {activeTab === "global" && (
        <>
          {/* Result count */}
          {debouncedQuery && globalData && globalData.total > 0 && (
            <p
              className="text-xs text-muted-foreground mb-3"
              data-ocid="global-result-count"
            >
              Found{" "}
              <span className="font-bold text-foreground">
                {globalData.total.toLocaleString()}
              </span>{" "}
              products worldwide for &ldquo;{debouncedQuery}&rdquo;
            </p>
          )}

          {/* Error banner */}
          {globalError && (
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 mb-4 text-sm"
              data-ocid="global-error"
            >
              <span className="text-lg">⚠️</span>
              <p className="text-foreground font-medium">
                Global search unavailable. Showing local results instead.
              </p>
            </div>
          )}

          {/* Loading skeletons */}
          {globalFetching && <SearchSkeletons />}

          {/* Type to search hint */}
          {!globalFetching && debouncedQuery.length < 2 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-9 h-9 text-primary" />
              </div>
              <p className="font-bold text-foreground text-base mb-1">
                Search any product in the world
              </p>
              <p className="text-sm text-muted-foreground max-w-xs">
                {t("search.typeToSearch")}
              </p>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {["milk", "bread", "rice", "butter", "eggs"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleQueryChange(term)}
                    className="px-3 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-foreground hover:border-primary/40 transition-smooth"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {showGlobalEmpty && (
            <div
              className="flex flex-col items-center py-16 text-center"
              data-ocid="global-empty"
            >
              <span className="text-5xl mb-4">🔍</span>
              <p className="font-bold text-foreground mb-1">
                No products found for &ldquo;{debouncedQuery}&rdquo;
              </p>
              <p className="text-sm text-muted-foreground">
                Try a different search term
              </p>
            </div>
          )}

          {/* Product grid */}
          {!globalFetching && hasGlobalResults && (
            <>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                data-ocid="global-search-results"
              >
                {globalData.products.map((product: GlobalProduct) => (
                  <GlobalProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div
                className="flex items-center justify-center gap-3 mt-6"
                data-ocid="pagination"
              >
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-full px-4"
                >
                  ← Prev
                </Button>
                <span className="text-sm font-semibold text-foreground bg-primary/10 px-3 py-1 rounded-full">
                  {page} / {globalData.pageCount}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= globalData.pageCount}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-full px-4"
                >
                  Next →
                </Button>
              </div>
            </>
          )}

          {/* Attribution */}
          <p className="text-center text-[10px] text-muted-foreground mt-8">
            Powered by{" "}
            <a
              href="https://world.openfoodfacts.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Open Food Facts
            </a>{" "}
            (CC BY-SA 3.0)
          </p>
        </>
      )}
    </div>
  );
}
