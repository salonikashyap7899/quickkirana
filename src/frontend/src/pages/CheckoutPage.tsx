import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { usePlaceOrder } from "../lib/api";
import { useCartStore } from "../store/cartStore";
import { useLang } from "../store/langStore";

interface CheckoutFormValues {
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
}

const DELIVERY_CHARGE = 40;

export default function CheckoutPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const { items, getTotal, clearCart, setOrderRef } = useCartStore();
  const [deliveryType, setDeliveryType] = useState<"Delivery" | "Pickup">(
    "Delivery",
  );
  const placeOrder = usePlaceOrder();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    defaultValues: { name: "", email: "", phone: "", address: "", notes: "" },
  });

  const subtotal = getTotal();
  const deliveryCharge = deliveryType === "Delivery" ? DELIVERY_CHARGE : 0;
  const total = subtotal + deliveryCharge;

  if (items.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center flex-1 gap-6 py-24"
        data-ocid="empty-cart-state"
      >
        <span className="text-6xl">🛒</span>
        <div className="text-center space-y-1">
          <p className="font-display font-semibold text-lg text-foreground">
            {t("cart.empty")}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("checkout.addItemsHint")}
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/" })}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          data-ocid="go-shopping-btn"
        >
          {t("cart.continueShopping")}
        </Button>
      </div>
    );
  }

  const onSubmit = async (data: CheckoutFormValues) => {
    try {
      const result = await placeOrder.mutateAsync({
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: deliveryType === "Delivery" ? data.address : "Self Pickup",
        notes: data.notes,
        items: items.map((i) => ({
          product_id: i.product.id,
          quantity: i.quantity,
        })),
        delivery_type: deliveryType,
      });

      if (!result.ok || !result.order_ref) {
        toast.error(result.error ?? t("errors.orderFailed"));
        return;
      }

      setOrderRef(result.order_ref, data.email);
      clearCart();
      navigate({ to: "/otp", search: { ref: result.order_ref } });
    } catch {
      toast.error(t("errors.networkError"));
    }
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-4 py-6">
      <h1 className="font-display font-bold text-2xl text-foreground mb-6">
        {t("checkout.title")}
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* LEFT: Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glassmorphic rounded-2xl border border-white/10 p-5 space-y-5 h-fit"
        >
          <h2 className="font-display font-semibold text-base text-foreground">
            {t("checkout.orderSummary")}
          </h2>

          {/* Items list */}
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3"
                data-ocid={`order-item-${item.product.id}`}
              >
                <span className="text-2xl flex-shrink-0">
                  {item.product.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm font-medium text-foreground line-clamp-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.quantity} × ₹{item.product.price}
                  </p>
                </div>
                <p className="font-display font-semibold text-sm text-[#7C6FE9] flex-shrink-0">
                  ₹{item.product.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          {/* Delivery mode toggle */}
          <div className="border-t border-white/10 pt-4 space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("checkout.deliveryMode")}
            </p>
            <div
              className="grid grid-cols-2 gap-2"
              data-ocid="delivery-type-toggle"
            >
              <button
                type="button"
                onClick={() => setDeliveryType("Delivery")}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-smooth border text-left ${
                  deliveryType === "Delivery"
                    ? "bg-[#7C6FE9] text-white border-[#7C6FE9]"
                    : "glassmorphic border-white/20 text-muted-foreground hover:border-[#7C6FE9]/40"
                }`}
                data-ocid="delivery-option"
              >
                🚚 {t("checkout.delivery")}
                <span className="block text-[10px] mt-0.5 opacity-80">
                  ₹{DELIVERY_CHARGE}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryType("Pickup")}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-smooth border text-left ${
                  deliveryType === "Pickup"
                    ? "bg-[#7C6FE9] text-white border-[#7C6FE9]"
                    : "glassmorphic border-white/20 text-muted-foreground hover:border-[#7C6FE9]/40"
                }`}
                data-ocid="pickup-option"
              >
                🏪 {t("checkout.pickup")}
                <span className="block text-[10px] mt-0.5 opacity-80">
                  {t("checkout.free")}
                </span>
              </button>
            </div>
          </div>

          {/* Totals */}
          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground font-body">
              <span>{t("checkout.subtotal")}</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground font-body">
              <span>{t("checkout.deliveryCharge")}</span>
              <span>
                {deliveryCharge === 0 ? (
                  <Badge className="bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30 text-[10px] px-1.5 h-4">
                    {t("checkout.free")}
                  </Badge>
                ) : (
                  `₹${deliveryCharge}`
                )}
              </span>
            </div>
            <div className="flex justify-between font-display font-bold text-base text-foreground pt-2 border-t border-white/10">
              <span>{t("checkout.total")}</span>
              <span className="text-[#7C6FE9]">₹{total}</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Customer form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="glassmorphic rounded-2xl border border-white/10 p-5 space-y-4"
          >
            {/* Full Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="name"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
              >
                {t("checkout.name")} *
              </Label>
              <Input
                id="name"
                {...register("name", { required: t("errors.required") })}
                placeholder="Rahul Sharma"
                className="glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 h-10 text-sm"
                data-ocid="checkout-name"
              />
              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
              >
                {t("checkout.email")} *
              </Label>
              <Input
                id="email"
                type="email"
                {...register("email", {
                  required: t("errors.required"),
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: t("errors.invalidEmail"),
                  },
                })}
                placeholder="rahul@example.com"
                className="glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 h-10 text-sm"
                data-ocid="checkout-email"
              />
              {errors.email && (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label
                htmlFor="phone"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
              >
                {t("checkout.phone")} *
              </Label>
              <Input
                id="phone"
                type="tel"
                {...register("phone", {
                  required: t("errors.required"),
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message: t("errors.invalidPhone"),
                  },
                })}
                placeholder="9876543210"
                maxLength={10}
                className="glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 h-10 text-sm"
                data-ocid="checkout-phone"
              />
              {errors.phone && (
                <p className="text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Address — only for delivery */}
            {deliveryType === "Delivery" && (
              <div className="space-y-1.5">
                <Label
                  htmlFor="address"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {t("checkout.address")} *
                </Label>
                <Textarea
                  id="address"
                  {...register("address", {
                    required:
                      deliveryType === "Delivery"
                        ? t("errors.required")
                        : false,
                  })}
                  placeholder="123, Gandhi Nagar, Near Post Office..."
                  rows={2}
                  className="glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 resize-none text-sm"
                  data-ocid="checkout-address"
                />
                {errors.address && (
                  <p className="text-xs text-destructive">
                    {errors.address.message}
                  </p>
                )}
              </div>
            )}

            {/* Notes */}
            <div className="space-y-1.5">
              <Label
                htmlFor="notes"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
              >
                {t("checkout.notes")}
              </Label>
              <Textarea
                id="notes"
                {...register("notes")}
                placeholder="Any special instructions..."
                rows={2}
                className="glassmorphic border-white/20 bg-transparent focus:border-[#7C6FE9]/60 resize-none text-sm"
                data-ocid="checkout-notes"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || placeOrder.isPending}
              className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold text-sm transition-smooth mt-2"
              data-ocid="place-order-btn"
            >
              {isSubmitting || placeOrder.isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  {t("checkout.placing")}
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  {t("checkout.placeOrder")} — ₹{total}
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
