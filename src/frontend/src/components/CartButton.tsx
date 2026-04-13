import { useLocation, useNavigate } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCartStore } from "../store/cartStore";

const HIDDEN_ROUTES = ["/checkout", "/otp", "/track"];

/**
 * Floating cart button — shown only on DESKTOP when items are in cart.
 * On mobile, the bottom navigation bar handles cart access.
 */
export function CartButton() {
  const itemCount = useCartStore((s) => s.getItemCount());
  const navigate = useNavigate();
  const location = useLocation();

  const isHidden =
    itemCount === 0 ||
    HIDDEN_ROUTES.some((r) => location.pathname.startsWith(r));

  return (
    <AnimatePresence>
      {!isHidden && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => navigate({ to: "/checkout" })}
          className="fixed bottom-6 right-4 z-50 w-14 h-14 rounded-full bg-accent shadow-elevated border-2 border-accent-foreground/10 items-center justify-center cursor-pointer hidden md:flex"
          aria-label="View cart"
          data-ocid="floating-cart-btn"
        >
          <ShoppingCart className="w-5 h-5 text-accent-foreground" />
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] font-bold font-display flex items-center justify-center border-2 border-card">
            {itemCount > 99 ? "99+" : itemCount}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
