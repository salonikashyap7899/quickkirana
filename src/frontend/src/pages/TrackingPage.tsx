import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useTrackOrder } from "../lib/api";
import { useCartStore } from "../store/cartStore";
import { useLang } from "../store/langStore";
import type { OrderStatusType } from "../types";

const STATUS_STEPS: OrderStatusType[] = [
  "verified",
  "accepted",
  "paid",
  "shipped",
  "delivered",
];

const STATUS_ICONS: Record<string, React.ElementType> = {
  verified: CheckCircle2,
  accepted: Clock,
  paid: CreditCard,
  shipped: Truck,
  delivered: Package,
};

function getStatusIndex(status: string): number {
  return STATUS_STEPS.indexOf(status.toLowerCase() as OrderStatusType);
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts);
  // IC timestamps are nanoseconds (> 1e15), convert to ms
  const date = ms > 1e15 ? new Date(ms / 1_000_000) : new Date(ms);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function TrackView({ orderRef }: { orderRef: string }) {
  const { t } = useLang();
  const { clearCart } = useCartStore();
  const { data: order, isLoading } = useTrackOrder(orderRef);

  const currentIdx = order ? getStatusIndex(order.status) : -1;

  useEffect(() => {
    if (order?.status === "Delivered") {
      clearCart();
    }
  }, [order?.status, clearCart]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground font-body">Loading...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 gap-4"
        data-ocid="order-not-found"
      >
        <span className="text-5xl">😕</span>
        <p className="text-sm text-muted-foreground font-body text-center">
          No order found for{" "}
          <span className="text-[#7C6FE9] font-mono">{orderRef}</span>
        </p>
      </div>
    );
  }

  const isRejected = order.status === "Rejected";
  const isDelivered = order.status === "Delivered";
  const isShipped = order.status === "Shipped";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {/* Order summary card */}
      <div className="glassmorphic rounded-2xl border border-white/10 p-5 space-y-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <p className="text-xs text-muted-foreground font-body">
              {t("tracking.orderRef")}
            </p>
            <p className="font-mono font-bold text-lg text-[#7C6FE9]">
              {order.order_ref}
            </p>
          </div>
          <Badge
            className={`text-xs font-semibold ${
              isRejected
                ? "bg-destructive/20 text-destructive border-destructive/30"
                : isDelivered
                  ? "bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30"
                  : "bg-[#7C6FE9]/20 text-[#7C6FE9] border-[#7C6FE9]/30"
            }`}
            data-ocid="order-status-badge"
          >
            {t(`tracking.statuses.${order.status.toLowerCase()}`)}
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">
              {t("tracking.placedOn")}
            </p>
            <p className="font-body text-foreground text-xs mt-0.5">
              {formatTimestamp(order.created_at)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {t("tracking.customer")}
            </p>
            <p className="font-body font-medium text-sm text-foreground mt-0.5">
              {order.customer_name}
            </p>
          </div>
        </div>
        <div className="flex justify-between items-center pt-1 border-t border-white/10">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="font-display font-bold text-base text-[#7C6FE9]">
            ₹{Number(order.total)}
          </p>
        </div>
      </div>

      {/* Status timeline */}
      {!isRejected && (
        <div
          className="glassmorphic rounded-2xl border border-white/10 p-5"
          data-ocid="status-timeline"
        >
          <div className="space-y-0">
            {STATUS_STEPS.map((step, i) => {
              const Icon = STATUS_ICONS[step] ?? CheckCircle2;
              const completed = currentIdx >= i;
              const active = currentIdx === i;
              const isLast = i === STATUS_STEPS.length - 1;

              return (
                <div key={step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${
                        completed
                          ? "bg-[#34D399]/20 border border-[#34D399]/40"
                          : "bg-white/5 border border-white/10"
                      } ${active ? "ring-2 ring-[#7C6FE9]/40 animate-pulse bg-[#7C6FE9]/20 border-[#7C6FE9]/40" : ""}`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          completed && !active
                            ? "text-[#34D399]"
                            : active
                              ? "text-[#7C6FE9]"
                              : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-8 my-1 rounded-full transition-smooth ${
                          currentIdx > i ? "bg-[#34D399]/50" : "bg-white/10"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-1 pt-2">
                    <p
                      className={`font-body font-semibold text-sm ${
                        completed && !active
                          ? "text-[#34D399]"
                          : active
                            ? "text-[#7C6FE9]"
                            : "text-muted-foreground"
                      }`}
                    >
                      {t(`tracking.statuses.${step}`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pay Now section */}
      {order.status === "Accepted" && (
        <div
          className="glassmorphic rounded-2xl border border-[#7C6FE9]/20 p-5 space-y-3"
          data-ocid="payment-section"
        >
          <p className="text-sm font-body font-medium text-foreground">
            Your order has been accepted! 🎉
          </p>
          {order.payment_link ? (
            <Button
              className="w-full h-11 bg-[#34D399] hover:bg-[#34D399]/90 font-display font-bold text-sm gap-2 transition-smooth text-background"
              onClick={() =>
                window.open(order.payment_link as string, "_blank")
              }
              data-ocid="pay-now-btn"
            >
              <CreditCard className="w-4 h-4" />
              {t("tracking.payNow")}
              <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          ) : (
            <div className="flex items-center gap-3 py-1">
              <div className="w-5 h-5 rounded-full border-2 border-[#7C6FE9] border-t-transparent animate-spin flex-shrink-0" />
              <p className="text-sm text-muted-foreground font-body">
                Payment link being generated...
              </p>
            </div>
          )}
        </div>
      )}

      {/* Shipping details */}
      {(isShipped || isDelivered) && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glassmorphic rounded-2xl border border-[#34D399]/20 p-5 space-y-3"
          data-ocid="shipping-details"
        >
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#34D399]" />
            <h3 className="font-display font-semibold text-sm text-foreground">
              {t("tracking.shipping")}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {order.shipping_partner && (
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("tracking.partner")}
                </p>
                <p className="font-body font-semibold text-sm text-foreground mt-0.5">
                  {order.shipping_partner}
                </p>
              </div>
            )}
            {order.tracking_number && (
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("tracking.trackingNumber")}
                </p>
                <p className="font-mono font-semibold text-sm text-[#7C6FE9] mt-0.5">
                  {order.tracking_number}
                </p>
              </div>
            )}
          </div>
          <Badge className="bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30 text-xs">
            {isDelivered
              ? t("tracking.statuses.delivered")
              : t("tracking.statuses.shipped")}
          </Badge>
        </motion.div>
      )}

      {/* Delivered confirmation */}
      {isDelivered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-[#34D399]/30 bg-[#34D399]/10 p-6 text-center space-y-3"
          data-ocid="delivered-confirmation"
        >
          <div className="w-14 h-14 rounded-full bg-[#34D399]/20 border border-[#34D399]/30 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7 text-[#34D399]" />
          </div>
          <p className="font-display font-bold text-base text-[#34D399]">
            Your order has been delivered!
          </p>
          <p className="text-xs text-muted-foreground">
            Thank you for shopping with QuickKirana 🛍️
          </p>
        </motion.div>
      )}

      {/* Rejected */}
      {isRejected && (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-center space-y-3">
          <span className="text-4xl">😔</span>
          <p className="font-display font-semibold text-sm text-destructive">
            {t("tracking.statuses.rejected")}
          </p>
          {order.ai_reasoning && (
            <p className="text-xs text-muted-foreground font-body leading-relaxed">
              {order.ai_reasoning}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function TrackingPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { ref?: string };
  const [inputRef, setInputRef] = useState(search.ref ?? "");
  const [activeRef, setActiveRef] = useState(search.ref ?? "");

  const handleTrack = () => {
    const ref = inputRef.trim().toUpperCase();
    if (!ref) return;
    setActiveRef(ref);
    navigate({ to: "/track", search: { ref } });
  };

  return (
    <div className="max-w-lg mx-auto w-full px-4 py-6 space-y-6">
      <h1 className="font-display font-bold text-2xl text-foreground">
        {t("tracking.title")}
      </h1>

      {/* Search bar */}
      <div className="flex gap-2" data-ocid="tracking-search">
        <Input
          value={inputRef}
          onChange={(e) => setInputRef(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && handleTrack()}
          placeholder="ORD-XXXXX"
          className="glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 font-mono text-sm h-11 flex-1"
          data-ocid="track-ref-input"
        />
        <Button
          onClick={handleTrack}
          disabled={!inputRef.trim()}
          className="h-11 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-1.5 transition-smooth"
          data-ocid="track-btn"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">{t("tracking.track")}</span>
        </Button>
      </div>

      {/* Track result or empty prompt */}
      {activeRef ? (
        <TrackView orderRef={activeRef} />
      ) : (
        <div
          className="flex flex-col items-center justify-center py-20 gap-4"
          data-ocid="tracking-empty-state"
        >
          <span className="text-6xl">📦</span>
          <p className="text-sm text-muted-foreground font-body text-center">
            {t("tracking.enterRef")}
          </p>
        </div>
      )}
    </div>
  );
}
