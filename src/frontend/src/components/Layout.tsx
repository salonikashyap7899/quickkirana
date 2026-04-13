import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Grid2x2,
  Home,
  MapPin,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";
import type React from "react";
import { useCartStore } from "../store/cartStore";
import { useLang } from "../store/langStore";

interface LayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  id: string;
}

function BottomNav() {
  const { t } = useLang();
  const location = useLocation();
  const navigate = useNavigate();
  const itemCount = useCartStore((s) => s.getItemCount());

  const isCheckoutFlow = ["/checkout", "/otp", "/track"].some((p) =>
    location.pathname.startsWith(p),
  );

  if (isCheckoutFlow) return null;

  const navItems: NavItem[] = [
    {
      icon: <Home className="w-5 h-5" />,
      label: t("nav.home"),
      path: "/",
      id: "nav-bottom-home",
    },
    {
      icon: <Grid2x2 className="w-5 h-5" />,
      label: t("nav.categories"),
      path: "/categories",
      id: "nav-bottom-categories",
    },
    {
      icon: <Search className="w-5 h-5" />,
      label: t("nav.search"),
      path: "/search",
      id: "nav-bottom-search",
    },
    {
      icon: (
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-0.5 rounded-full bg-accent text-accent-foreground text-[9px] font-bold flex items-center justify-center leading-none animate-pulse-badge">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </div>
      ),
      label: t("nav.cart"),
      path: "/checkout",
      id: "nav-bottom-cart",
    },
    {
      icon: <User className="w-5 h-5" />,
      label: t("nav.account"),
      path: "/admin",
      id: "nav-bottom-account",
    },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      data-ocid="bottom-nav"
    >
      <div className="flex items-stretch">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path !== "/" && location.pathname.startsWith(item.path));
          return (
            <button
              type="button"
              key={item.path}
              onClick={() => navigate({ to: item.path })}
              className={`flex-1 ${isActive ? "bottom-nav-item-active" : "bottom-nav-item-inactive"}`}
              data-ocid={item.id}
              aria-label={item.label}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function LocationSelector() {
  const { t } = useLang();
  return (
    <button
      type="button"
      className="flex flex-col items-start min-w-0 group"
      data-ocid="location-selector"
      aria-label="Change delivery location"
    >
      <span className="text-[10px] font-semibold text-foreground/60 uppercase tracking-wider leading-none">
        {t("nav.deliverTo")}
      </span>
      <div className="flex items-center gap-0.5 mt-0.5">
        <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
        <span className="text-sm font-bold text-foreground truncate max-w-[140px] leading-none">
          {t("nav.location")}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-foreground/60 flex-shrink-0" />
      </div>
    </button>
  );
}

export function Layout({ children }: LayoutProps) {
  const { t, toggleLang, lang } = useLang();
  const itemCount = useCartStore((s) => s.getItemCount());
  const location = useLocation();

  const isCheckoutFlow = ["/checkout", "/otp", "/track"].some((p) =>
    location.pathname.startsWith(p),
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Sticky white header — Blinkit style */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-3 h-14 flex items-center gap-3">
          {/* Left: Logo + Location */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Link
              to="/"
              className="flex-shrink-0"
              data-ocid="nav-logo"
              aria-label="QuickKirana home"
            >
              <span className="font-display font-black text-xl text-primary tracking-tight leading-none">
                QuickKirana
              </span>
            </Link>

            {/* Divider */}
            <div className="h-7 w-px bg-border flex-shrink-0 hidden sm:block" />

            {/* Location selector */}
            <div className="hidden sm:block min-w-0">
              <LocationSelector />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Language toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLang}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground h-8 px-2.5 hidden sm:flex"
              data-ocid="nav-lang-toggle"
            >
              {lang === "en" ? "हिंदी" : "EN"}
            </Button>

            {/* Cart link (hidden on mobile — bottom nav handles it) */}
            {!isCheckoutFlow && (
              <Link
                to="/checkout"
                className="hidden md:flex relative items-center gap-1.5 bg-accent text-accent-foreground h-9 px-3 rounded-lg text-sm font-bold transition-smooth hover:bg-accent/90"
                data-ocid="nav-cart-link"
              >
                <ShoppingBag className="w-4 h-4" />
                {t("nav.cart")}
                {itemCount > 0 && (
                  <Badge className="ml-0.5 h-5 min-w-5 px-1 text-[10px] font-bold bg-primary text-primary-foreground border-0">
                    {itemCount}
                  </Badge>
                )}
              </Link>
            )}
          </div>
        </div>

        {/* Mobile location bar */}
        <div className="sm:hidden px-3 pb-2 flex items-center justify-between">
          <LocationSelector />
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLang}
            className="text-xs font-semibold text-muted-foreground h-7 px-2"
            data-ocid="nav-lang-toggle-mobile"
          >
            {lang === "en" ? "हिंदी" : "EN"}
          </Button>
        </div>
      </header>

      {/* Main content — add bottom padding on mobile for bottom nav */}
      <main className="flex-1 flex flex-col pb-16 md:pb-0">{children}</main>

      {/* Footer — hidden on mobile to save space */}
      <footer className="hidden md:block bg-muted/40 border-t border-border py-5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()}{" "}
            <span className="text-foreground font-semibold">
              {t("app.title")}
            </span>
            . {t("app.tagline")} · Built with{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Bottom navigation — mobile only */}
      <BottomNav />
    </div>
  );
}
