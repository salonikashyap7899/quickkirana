import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import {
  BarChart2,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { useAdminGetDashboard } from "../lib/api";
import { useAdminStore } from "../store/adminStore";
import { useLang } from "../store/langStore";

// ─── Login form ───────────────────────────────────────────────────────────────
function AdminLoginForm() {
  const { t } = useLang();
  const { login } = useAdminStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-elevated">
            <LayoutDashboard className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="font-display font-black text-2xl text-foreground">
            {t("admin.loginRequired")}
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            {t("admin.loginPrompt")}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="card-clean p-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="admin-email" className="text-sm font-bold">
              {t("admin.email")}
            </Label>
            <Input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@quickkirana.in"
              required
              className="h-11"
              data-ocid="admin-email-input"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="admin-password" className="text-sm font-bold">
              {t("admin.password")}
            </Label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="h-11"
              data-ocid="admin-password-input"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-primary text-primary-foreground font-black text-base rounded-xl mt-1"
            data-ocid="admin-login-btn"
          >
            {loading ? "Logging in..." : t("admin.login")}
          </Button>
        </form>
      </div>
    </div>
  );
}

// ─── Dashboard tiles data ─────────────────────────────────────────────────────
const ADMIN_NAV = [
  {
    label: "orders",
    path: "/admin/orders" as const,
    icon: ShoppingBag,
    color: "text-accent",
    bg: "bg-accent/10",
    desc: "Manage all incoming orders",
  },
  {
    label: "products",
    path: "/admin/products" as const,
    icon: Package,
    color: "text-primary",
    bg: "bg-primary/10",
    desc: "Add & edit your catalog",
  },
  {
    label: "stock",
    path: "/admin/stock" as const,
    icon: BarChart2,
    color: "text-blue-500",
    bg: "bg-blue-50",
    desc: "AI-powered stock insights",
  },
  {
    label: "settings",
    path: "/admin/settings" as const,
    icon: Settings,
    color: "text-muted-foreground",
    bg: "bg-muted",
    desc: "Store & integration settings",
  },
];

function AdminDashboard() {
  const { t } = useLang();
  const { adminEmail, logout } = useAdminStore();
  const { data: dashboard } = useAdminGetDashboard();

  const stats = [
    {
      label: t("admin.totalOrdersToday"),
      value: dashboard ? Number(dashboard.total_orders_today) : "—",
      icon: ShoppingBag,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: t("admin.revenueToday"),
      value: dashboard
        ? `₹${Number(dashboard.total_revenue_today).toLocaleString()}`
        : "—",
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: t("admin.flaggedOrders"),
      value: dashboard ? Number(dashboard.flagged_orders) : "—",
      icon: ShoppingBag,
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
    {
      label: t("admin.criticalStock"),
      value: dashboard ? Number(dashboard.critical_stock) : "—",
      icon: Package,
      color: "text-warning",
      bg: "bg-warning/10",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto px-3 py-5 w-full pb-24">
      {/* Header bar */}
      <div className="delivery-promise mb-5 flex items-center justify-between">
        <div>
          <p className="font-black text-lg leading-none">{t("admin.title")}</p>
          <p className="text-xs font-medium opacity-80 mt-0.5 truncate">
            {adminEmail}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="h-9 px-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-bold rounded-xl"
          data-ocid="admin-logout-btn"
        >
          <LogOut className="w-4 h-4 mr-1.5" />
          {t("admin.logout")}
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="card-clean p-4 flex items-center gap-3"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} flex-shrink-0`}
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground leading-none truncate">
                {stat.label}
              </p>
              <p className="font-display font-black text-xl text-foreground leading-tight">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Nav tiles */}
      <h2 className="font-bold text-foreground text-sm mb-3 uppercase tracking-wider text-muted-foreground">
        Quick Access
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {ADMIN_NAV.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="card-clean p-5 flex flex-col gap-3 transition-smooth hover:shadow-elevated hover:-translate-y-0.5 group"
            data-ocid={`admin-nav-${item.label}`}
          >
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.bg} group-hover:scale-110 transition-smooth`}
            >
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <div>
              <p className="font-bold text-foreground capitalize">
                {t(`admin.${item.label}`)}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {item.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── Page entry ────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const { isLoggedIn } = useAdminStore();
  if (!isLoggedIn) return <AdminLoginForm />;
  return <AdminDashboard />;
}
