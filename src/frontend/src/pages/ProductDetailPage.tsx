import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { toProductUI, useProduct } from "../lib/api";
import { useCartStore } from "../store/cartStore";
import { useLang } from "../store/langStore";

function DetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-6 space-y-6">
      <Skeleton className="h-8 w-24 bg-white/5" />
      <div className="grid md:grid-cols-2 gap-6">
        <Skeleton className="h-64 w-full rounded-2xl bg-white/5" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4 bg-white/5" />
          <Skeleton className="h-5 w-1/3 bg-white/5" />
          <Skeleton className="h-4 w-full bg-white/5" />
          <Skeleton className="h-4 w-5/6 bg-white/5" />
          <Skeleton className="h-10 w-full bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { t } = useLang();
  const { data: productData, isLoading } = useProduct(Number(id));
  const { addItem, updateQuantity, items } = useCartStore();
  const [qty, setQty] = useState(1);

  if (isLoading) return <DetailSkeleton />;

  if (!productData) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <span className="text-5xl">😕</span>
        <p className="text-muted-foreground text-sm">{t("product.notFound")}</p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate({ to: "/" })}
          className="border-white/20 hover:border-[#7C6FE9]/40"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("cart.continueShopping")}
        </Button>
      </div>
    );
  }

  const product = toProductUI(productData.product);
  const related = productData.related
    .filter((p) => p.active)
    .map(toProductUI)
    .slice(0, 4);

  const cartItem = items.find((i) => i.product.id === product.id);
  const isOutOfStock = product.stock_qty === 0;
  const maxQty = Math.min(10, product.stock_qty);

  const handleAddToCart = () => {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + qty);
    } else {
      addItem(product, qty);
    }
    toast.success(`${product.emoji} ${product.name} added to cart`, {
      duration: 2000,
    });
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-6 space-y-10">
      {/* Back */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ to: "/" })}
        className="text-muted-foreground hover:text-foreground gap-1.5 -ml-2"
        data-ocid="back-btn"
      >
        <ArrowLeft className="w-4 h-4" />
        {t("nav.home")}
      </Button>

      {/* Main detail */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-2 gap-8"
      >
        {/* Emoji hero */}
        <div className="rounded-2xl border border-white/10 h-56 sm:h-72 bg-gradient-to-br from-[#7C6FE9]/25 via-[#7C6FE9]/10 to-[#34D399]/15 flex items-center justify-center glassmorphic">
          <span className="text-8xl select-none">{product.emoji}</span>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge
                variant="secondary"
                className="bg-white/5 border-white/10 text-muted-foreground text-xs"
              >
                {t(`categories.${product.category}`) || product.category}
              </Badge>
              {isOutOfStock ? (
                <Badge variant="destructive" className="text-xs">
                  {t("catalog.outOfStock")}
                </Badge>
              ) : (
                <Badge className="bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30 text-xs">
                  {t("catalog.inStock")} ({product.stock_qty} left)
                </Badge>
              )}
            </div>
          </div>

          <p className="text-muted-foreground font-body text-sm leading-relaxed">
            {product.description}
          </p>

          <p className="font-display font-bold text-3xl text-[#7C6FE9]">
            ₹{product.price}
          </p>

          {/* Quantity stepper + add */}
          {!isOutOfStock && (
            <div className="flex items-center gap-3">
              <div className="flex items-center glassmorphic border border-white/20 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#7C6FE9]/10 disabled:opacity-40 transition-smooth"
                  data-ocid="detail-qty-decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-display font-bold text-base text-[#7C6FE9]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                  disabled={qty >= maxQty}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#7C6FE9]/10 disabled:opacity-40 transition-smooth"
                  data-ocid="detail-qty-increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                className="flex-1 h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 transition-smooth"
                onClick={handleAddToCart}
                data-ocid="detail-add-to-cart"
              >
                <ShoppingCart className="w-4 h-4" />
                {t("catalog.addToCart")}
              </Button>
            </div>
          )}

          {cartItem && (
            <p className="text-xs text-[#34D399] font-body">
              ✓ {cartItem.quantity} in your cart
            </p>
          )}
        </div>
      </motion.div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display font-bold text-lg text-foreground">
            You might also like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {related.map((rel, i) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="rounded-xl border border-white/10 overflow-hidden glassmorphic glassmorphic-hover"
                data-ocid={`related-product-${rel.id}`}
              >
                <button
                  type="button"
                  className="w-full text-left cursor-pointer"
                  onClick={() =>
                    navigate({
                      to: "/product/$id",
                      params: { id: String(rel.id) },
                    })
                  }
                >
                  <div className="h-20 bg-gradient-to-br from-[#7C6FE9]/15 to-[#34D399]/10 flex items-center justify-center">
                    <span className="text-3xl">{rel.emoji}</span>
                  </div>
                  <div className="p-2.5">
                    <p className="font-display font-semibold text-xs text-foreground line-clamp-1">
                      {rel.name}
                    </p>
                    <p className="font-display font-bold text-sm text-[#7C6FE9] mt-0.5">
                      ₹{rel.price}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
