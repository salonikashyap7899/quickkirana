import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Search, X, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { useProducts } from "../lib/api";
import { useCartStore } from "../store/cartStore";
import { useLang } from "../store/langStore";
import type { ProductUI } from "../types";

// ─── Category config ────────────────────────────────────────────────────────

const CATEGORY_BUBBLES = [
  { key: "all", emoji: "🛒", label: "All", labelHi: "सब" },
  { key: "Grocery", emoji: "🥬", label: "Veggies", labelHi: "सब्ज़ी" },
  { key: "Dairy", emoji: "🥛", label: "Dairy", labelHi: "डेयरी" },
  { key: "Snacks", emoji: "🍿", label: "Snacks", labelHi: "स्नैक्स" },
  { key: "Beverages", emoji: "🥤", label: "Drinks", labelHi: "पेय" },
  { key: "Household", emoji: "🧹", label: "Home", labelHi: "घर" },
] as const;

const BRANDS = [
  { name: "Amul", emoji: "🧀", filter: "amul" },
  { name: "Britannia", emoji: "🍪", filter: "britannia" },
  { name: "Maggi", emoji: "🍜", filter: "maggi" },
  { name: "Patanjali", emoji: "🌿", filter: "patanjali" },
  { name: "Haldirams", emoji: "🥜", filter: "haldirams" },
  { name: "Bisleri", emoji: "💧", filter: "bisleri" },
];

const DEAL_BADGES = ["Flash Deal", "Limited Offer", "Buy 2 Get 1"];

// ─── Skeleton card ──────────────────────────────────────────────────────────

function ProductCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden flex-shrink-0 w-36 sm:w-40">
      <Skeleton className="h-24 w-full bg-muted" />
      <div className="p-2.5 space-y-1.5">
        <Skeleton className="h-3.5 w-3/4 bg-muted" />
        <Skeleton className="h-3 w-1/2 bg-muted" />
        <Skeleton className="h-7 w-full bg-muted mt-2" />
      </div>
    </div>
  );
}

// ─── Add / stepper button ────────────────────────────────────────────────────

interface AddControlProps {
  product: ProductUI;
}

function AddControl({ product }: AddControlProps) {
  const { t } = useLang();
  const { addItem, updateQuantity, items } = useCartStore();
  const cartItem = items.find((i) => i.product.id === product.id);
  const cartQty = cartItem?.quantity ?? 0;

  if (product.stock_qty === 0) {
    return (
      <div className="text-[10px] text-center text-muted-foreground font-semibold py-1">
        {t("catalog.outOfStock")}
      </div>
    );
  }

  if (cartQty === 0) {
    return (
      <button
        type="button"
        className="btn-add w-full"
        onClick={(e) => {
          e.stopPropagation();
          addItem(product, 1);
        }}
        data-ocid={`add-btn-${product.id}`}
      >
        {t("catalog.addToCart")}
      </button>
    );
  }

  return (
    <div
      className="flex items-center justify-between border-2 border-accent rounded-lg overflow-hidden h-8"
      data-ocid={`stepper-${product.id}`}
    >
      <button
        type="button"
        className="flex-1 flex items-center justify-center h-full bg-accent text-accent-foreground font-bold text-base transition-smooth active:scale-95"
        onClick={(e) => {
          e.stopPropagation();
          updateQuantity(product.id, cartQty - 1);
        }}
      >
        −
      </button>
      <span className="px-2 font-bold text-sm text-accent">{cartQty}</span>
      <button
        type="button"
        className="flex-1 flex items-center justify-center h-full bg-accent text-accent-foreground font-bold text-base transition-smooth active:scale-95"
        onClick={(e) => {
          e.stopPropagation();
          updateQuantity(product.id, cartQty + 1);
        }}
        disabled={cartQty >= Math.min(10, product.stock_qty)}
      >
        +
      </button>
    </div>
  );
}

// ─── Product card (horizontal scroll) ───────────────────────────────────────

interface ProductCardProps {
  product: ProductUI;
  dealBadge?: string;
  discountPct?: number;
}

function ProductCard({ product, dealBadge, discountPct }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className={`rounded-xl bg-card shadow-card flex flex-col flex-shrink-0 w-36 sm:w-40 overflow-hidden transition-smooth hover:shadow-elevated hover:-translate-y-0.5 ${dealBadge ? "border-2 border-primary" : "border border-border"}`}
      data-ocid={`product-card-${product.id}`}
    >
      <button
        type="button"
        className="text-left flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        onClick={() =>
          navigate({ to: "/product/$id", params: { id: String(product.id) } })
        }
        aria-label={`View ${product.name} details`}
      >
        {/* image / emoji area */}
        <div className="relative h-24 bg-muted/40 flex items-center justify-center">
          <span className="text-4xl select-none">{product.emoji}</span>
          {discountPct && (
            <span className="absolute top-1.5 right-1.5 badge-yellow text-[9px] px-1.5 py-0.5">
              {discountPct}% OFF
            </span>
          )}
          {dealBadge && !discountPct && (
            <span className="absolute top-1.5 right-1.5 badge-yellow text-[9px] px-1.5 py-0.5">
              {dealBadge}
            </span>
          )}
        </div>
        {/* info */}
        <div className="p-2.5">
          <p className="font-display font-semibold text-xs text-foreground leading-tight line-clamp-2 min-h-[2.2em]">
            {product.name}
          </p>
          <p className="font-display font-bold text-sm text-accent mt-1">
            ₹{product.price}
          </p>
        </div>
      </button>
      <div className="px-2.5 pb-2.5">
        <AddControl product={product} />
      </div>
    </div>
  );
}

// ─── Reorder / featured mini card ────────────────────────────────────────────

function ReorderCard({ product }: { product: ProductUI }) {
  const navigate = useNavigate();
  return (
    <div
      className="flex items-center gap-3 bg-card border border-border rounded-xl p-3 flex-shrink-0 w-52 sm:w-60 shadow-card transition-smooth hover:shadow-elevated"
      data-ocid={`reorder-card-${product.id}`}
    >
      <button
        type="button"
        className="text-3xl flex-shrink-0 focus:outline-none"
        onClick={() =>
          navigate({ to: "/product/$id", params: { id: String(product.id) } })
        }
        aria-label={product.name}
      >
        {product.emoji}
      </button>
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-xs text-foreground truncate">
          {product.name}
        </p>
        <p className="text-accent font-bold text-sm">₹{product.price}</p>
      </div>
      <AddControl product={product} />
    </div>
  );
}

// ─── Category section ────────────────────────────────────────────────────────

interface CategorySectionProps {
  category: string;
  emoji: string;
  products: ProductUI[];
  onSeeAll: () => void;
}

function CategorySection({
  category,
  emoji,
  products,
  onSeeAll,
}: CategorySectionProps) {
  const { lang } = useLang();
  const catLabels: Record<string, { en: string; hi: string }> = {
    Grocery: { en: "Veggies & Grocery", hi: "सब्ज़ी और किराना" },
    Dairy: { en: "Dairy & Eggs", hi: "डेयरी और अंडे" },
    Snacks: { en: "Snacks & Namkeen", hi: "स्नैक्स और नमकीन" },
    Beverages: { en: "Beverages & Drinks", hi: "पेय पदार्थ" },
    Household: { en: "Home & Household", hi: "घरेलू सामान" },
  };
  const label =
    lang === "hi"
      ? (catLabels[category]?.hi ?? category)
      : (catLabels[category]?.en ?? category);

  if (products.length === 0) return null;

  return (
    <section aria-label={label}>
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="font-display font-bold text-base text-foreground flex items-center gap-1.5">
          <span>{emoji}</span> {label}
        </h2>
        <button
          type="button"
          className="text-accent text-xs font-semibold hover:underline"
          onClick={onSeeAll}
        >
          See all
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1">
        {products.slice(0, 8).map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            discountPct={i < 2 ? [20, 15][i] : undefined}
          />
        ))}
      </div>
    </section>
  );
}

// ─── Search dropdown ─────────────────────────────────────────────────────────

interface SearchDropdownProps {
  query: string;
  products: ProductUI[];
  onSelect: (id: number) => void;
  onClose: () => void;
}

function SearchDropdown({
  query,
  products,
  onSelect,
  onClose,
}: SearchDropdownProps) {
  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query, products]);

  if (!query.trim() || filtered.length === 0) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-elevated z-50 overflow-hidden">
      {filtered.map((p) => (
        <button
          key={p.id}
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-smooth text-left border-b border-border last:border-0"
          onClick={() => {
            onSelect(p.id);
            onClose();
          }}
          data-ocid={`search-result-${p.id}`}
        >
          <span className="text-2xl flex-shrink-0">{p.emoji}</span>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">
              {p.name}
            </p>
            <p className="text-xs text-muted-foreground">{p.category}</p>
          </div>
          <p className="font-bold text-sm text-accent flex-shrink-0">
            ₹{p.price}
          </p>
        </button>
      ))}
    </div>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useProducts();
  const { items: cartItems } = useCartStore();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const scrollToCategory = useCallback((key: string) => {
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

  // products filtered by active brand
  const displayProducts = useMemo(() => {
    if (!activeBrand) return products;
    return products.filter((p) =>
      p.description.toLowerCase().includes(activeBrand.toLowerCase()),
    );
  }, [products, activeBrand]);

  // reorder: last bought or fallback to top 3
  const reorderProducts = useMemo(() => {
    const bought = cartItems.map((i) => i.product);
    if (bought.length > 0) return bought.slice(0, 6);
    return products.slice(0, 6);
  }, [cartItems, products]);

  // category groups
  const categoryGroups = useMemo(() => {
    const cats = [
      { key: "Grocery", emoji: "🥬" },
      { key: "Dairy", emoji: "🥛" },
      { key: "Snacks", emoji: "🍿" },
      { key: "Beverages", emoji: "🥤" },
      { key: "Household", emoji: "🧹" },
    ];
    return cats.map(({ key, emoji }) => ({
      key,
      emoji,
      products: displayProducts.filter((p) => p.category === key),
    }));
  }, [displayProducts]);

  // featured deals (first 3 products)
  const featuredDeals = useMemo(() => products.slice(0, 3), [products]);

  return (
    <div className="flex flex-col gap-0 pb-4">
      {/* ── Delivery promise banner ─────────────────────────────── */}
      <div
        className="delivery-promise mx-4 mt-3 mb-0 rounded-2xl"
        data-ocid="delivery-banner"
      >
        <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center flex-shrink-0">
          <Zap className="w-5 h-5 text-primary-foreground fill-current" />
        </div>
        <div className="flex-1">
          <p className="font-display font-black text-base leading-tight">
            {t("delivery.banner")}
          </p>
          <p className="text-xs font-medium opacity-80 mt-0.5">
            {t("delivery.bannerSub")}
          </p>
        </div>
        <span className="text-3xl select-none">🛵</span>
      </div>

      {/* ── Search bar ──────────────────────────────────────────── */}
      <div
        className="relative px-4 mt-3"
        ref={searchRef}
        data-ocid="search-bar"
      >
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
            placeholder="Search for groceries..."
            className="w-full pl-10 pr-10 h-11 bg-muted/50 border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:bg-card transition-smooth"
            data-ocid="product-search"
          />
          {searchQuery && (
            <button
              type="button"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {searchFocused && (
          <SearchDropdown
            query={searchQuery}
            products={products}
            onSelect={(id) =>
              navigate({ to: "/product/$id", params: { id: String(id) } })
            }
            onClose={() => setSearchQuery("")}
          />
        )}
      </div>

      {/* ── Category bubbles ─────────────────────────────────────── */}
      <div
        className="flex gap-3 overflow-x-auto scrollbar-hide px-4 py-3"
        data-ocid="category-bubbles"
      >
        {CATEGORY_BUBBLES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            className={
              activeCategory === cat.key
                ? "category-bubble-active"
                : "category-bubble-inactive"
            }
            onClick={() => scrollToCategory(cat.key)}
            data-ocid={`bubble-${cat.key}`}
          >
            <span className="text-2xl">{cat.emoji}</span>
            <span className="text-[10px] leading-tight whitespace-nowrap">
              {lang === "hi" ? cat.labelHi : cat.label}
            </span>
          </button>
        ))}
      </div>

      {/* ── Reorder / Order Again ────────────────────────────────── */}
      {!isLoading && reorderProducts.length > 0 && (
        <section className="mt-1" aria-label="Order Again">
          <div className="flex items-center justify-between px-4 mb-3">
            <h2 className="font-display font-bold text-base text-foreground">
              🔄 Order Again
            </h2>
          </div>
          <div
            className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1"
            data-ocid="reorder-section"
          >
            {reorderProducts.map((p) => (
              <ReorderCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* ── Popular Brands ───────────────────────────────────────── */}
      <section className="mt-4" aria-label="Popular Brands">
        <div className="px-4 mb-3">
          <h2 className="font-display font-bold text-base text-foreground">
            🏷️ Shop by Popular Brands
          </h2>
        </div>
        <div
          className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1"
          data-ocid="brands-section"
        >
          {BRANDS.map((brand) => (
            <button
              key={brand.name}
              type="button"
              className={`flex flex-col items-center gap-1.5 flex-shrink-0 w-20 rounded-2xl border-2 p-2.5 transition-smooth bg-card shadow-card active:scale-95 ${
                activeBrand === brand.filter
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40"
              }`}
              onClick={() =>
                setActiveBrand(
                  activeBrand === brand.filter ? null : brand.filter,
                )
              }
              data-ocid={`brand-${brand.filter}`}
            >
              <span className="text-2xl">{brand.emoji}</span>
              <span className="text-[10px] font-semibold text-foreground text-center leading-tight">
                {brand.name}
              </span>
            </button>
          ))}
        </div>
        {activeBrand && (
          <div className="flex items-center gap-2 px-4 mt-2">
            <span className="text-xs text-muted-foreground">
              Filtered by:{" "}
              <span className="font-semibold text-accent capitalize">
                {activeBrand}
              </span>
            </span>
            <button
              type="button"
              className="text-xs text-muted-foreground underline"
              onClick={() => setActiveBrand(null)}
            >
              Clear
            </button>
          </div>
        )}
      </section>

      {/* ── Category Sections ────────────────────────────────────── */}
      <div className="flex flex-col gap-6 mt-4">
        {isLoading ? (
          <div className="px-4">
            <Skeleton className="h-5 w-40 mb-3 bg-muted" />
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          </div>
        ) : (
          categoryGroups.map(({ key, emoji, products: catProducts }) => (
            <div
              key={key}
              ref={(el) => {
                sectionRefs.current[key] = el;
              }}
            >
              <CategorySection
                category={key}
                emoji={emoji}
                products={catProducts}
                onSeeAll={() => setActiveCategory(key)}
              />
            </div>
          ))
        )}
      </div>

      {/* ── Featured Deals ───────────────────────────────────────── */}
      {!isLoading && featuredDeals.length > 0 && (
        <section className="mt-6" aria-label="Featured Deals">
          <div className="px-4 mb-3">
            <h2 className="font-display font-bold text-base text-foreground">
              ⚡ Featured Deals
            </h2>
          </div>
          <motion.div
            className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            data-ocid="deals-section"
          >
            {featuredDeals.map((p, i) => (
              <ProductCard key={p.id} product={p} dealBadge={DEAL_BADGES[i]} />
            ))}
          </motion.div>
        </section>
      )}

      {/* ── Empty state ──────────────────────────────────────────── */}
      {!isLoading && products.length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-20 gap-4"
          data-ocid="empty-state"
        >
          <span className="text-5xl">🛒</span>
          <p className="text-muted-foreground font-body text-sm">
            {t("catalog.noProducts")}
          </p>
        </div>
      )}
    </div>
  );
}
