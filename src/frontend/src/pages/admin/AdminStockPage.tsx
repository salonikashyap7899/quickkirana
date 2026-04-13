import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart2,
  Package,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { useAdminAnalyzeStock, useProducts } from "../../lib/api";
import { useAdminStore } from "../../store/adminStore";
import { useLang } from "../../store/langStore";

// ─── Summary stat card ─────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bg,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  color: string;
  bg: string;
}) {
  return (
    <div className="card-clean p-4 flex items-center gap-3">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center ${bg} flex-shrink-0`}
      >
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground truncate">{label}</p>
        <p className={`font-display font-black text-2xl ${color}`}>{value}</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminStockPage() {
  const { t } = useLang();
  const { isLoggedIn } = useAdminStore();
  const analyze = useAdminAnalyzeStock();
  const { data: products = [] } = useProducts();

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <p className="font-bold text-foreground mb-3">
          {t("admin.loginRequired")}
        </p>
        <Link to="/admin">
          <Button className="bg-primary text-primary-foreground font-bold">
            Go to Login
          </Button>
        </Link>
      </div>
    );
  }

  async function handleAnalyze() {
    const res = await analyze.mutateAsync();
    if (res.ok) toast.success("Stock analysis complete! 📊");
    else toast.error(res.error ?? "Analysis failed");
  }

  const summary = analyze.data?.summary;
  const totalProducts = products.length;
  const lowStockCount = products.filter(
    (p) => p.stock_qty > 0 && p.stock_qty < 3,
  ).length;
  const outOfStockCount = products.filter((p) => p.stock_qty === 0).length;

  return (
    <div className="max-w-2xl mx-auto px-3 py-4 w-full pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link to="/admin">
          <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-xl">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-black text-xl text-foreground">
            {t("admin.stock")}
          </h1>
          <p className="text-xs text-muted-foreground">
            AI-powered inventory insights
          </p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <StatCard
          icon={Package}
          label="Total Products"
          value={totalProducts}
          color="text-foreground"
          bg="bg-muted"
        />
        <StatCard
          icon={AlertTriangle}
          label="Low Stock"
          value={lowStockCount}
          color="text-yellow-600"
          bg="bg-yellow-50"
        />
        <StatCard
          icon={ShoppingBag}
          label="Out of Stock"
          value={outOfStockCount}
          color="text-destructive"
          bg="bg-destructive/10"
        />
      </div>

      {/* Run AI Analysis CTA */}
      <div className="delivery-promise mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="font-black text-base leading-none">
            {t("admin.stockInsights")}
          </p>
          <p className="text-xs font-medium opacity-80 mt-0.5">
            Powered by Claude AI · Hindi/Hinglish
          </p>
        </div>
        <Button
          className="h-10 px-4 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-bold rounded-xl flex-shrink-0"
          onClick={handleAnalyze}
          disabled={analyze.isPending}
          data-ocid="run-stock-analysis-btn"
        >
          <Zap className="w-4 h-4 mr-1.5" />
          {analyze.isPending ? t("admin.analyzing") : t("admin.runAnalysis")}
        </Button>
      </div>

      {/* Loading */}
      {analyze.isPending && (
        <div className="flex flex-col gap-3">
          <div className="skeleton-loader h-32" />
          <div className="skeleton-loader h-28" />
          <div className="skeleton-loader h-24" />
        </div>
      )}

      {/* Analysis results */}
      {summary && !analyze.isPending && (
        <div className="flex flex-col gap-4 animate-fade-in">
          {/* Summary card */}
          <div className="card-clean p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <BarChart2 className="w-4 h-4 text-accent" />
              </div>
              <h2 className="font-bold text-foreground">AI सारांश</h2>
              <span className="text-xs text-muted-foreground ml-auto">
                {summary.date}
              </span>
            </div>
            <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
              {summary.summary_hindi}
            </p>
          </div>

          {/* Insights card */}
          {summary.insights_hindi && (
            <div className="card-clean p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">💡</span>
                <h2 className="font-bold text-foreground">Business Insights</h2>
              </div>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {summary.insights_hindi}
              </p>
            </div>
          )}

          {/* Stock alerts */}
          {summary.stock_alerts.length > 0 && (
            <div className="card-clean p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">⚠️</span>
                <h2 className="font-bold text-foreground">Stock Alerts</h2>
                <span className="ml-auto text-xs font-bold text-destructive bg-destructive/10 px-2 py-0.5 rounded-full">
                  {summary.stock_alerts.length} items
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {summary.stock_alerts.map((alert) => (
                  <div
                    key={String(alert.product_id)}
                    className={`flex items-center justify-between p-3 rounded-xl border ${
                      alert.urgency === "critical"
                        ? "bg-destructive/5 border-destructive/20"
                        : "bg-yellow-50 border-yellow-200"
                    }`}
                    data-ocid={`stock-alert-${String(alert.product_id)}`}
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-foreground truncate">
                        {alert.product_name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Current:{" "}
                        <span className="font-bold text-destructive">
                          {Number(alert.current_qty)}
                        </span>
                        {" · "}
                        Min: {Number(alert.min_qty)}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wide flex-shrink-0 ml-2 ${
                        alert.urgency === "critical"
                          ? "bg-destructive/20 text-destructive"
                          : "bg-yellow-200 text-yellow-800"
                      }`}
                    >
                      {alert.urgency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Generated POs */}
          {summary.generated_pos && (
            <div className="card-clean p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📋</span>
                <h2 className="font-bold text-foreground">
                  Auto-Generated Purchase Orders
                </h2>
              </div>
              <pre className="text-xs text-foreground leading-relaxed whitespace-pre-wrap font-mono bg-muted/50 p-3 rounded-lg overflow-x-auto">
                {summary.generated_pos}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!analyze.isPending && !summary && (
        <div
          className="flex flex-col items-center py-16 text-center"
          data-ocid="stock-empty"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <BarChart2 className="w-9 h-9 text-primary" />
          </div>
          <p className="font-bold text-foreground text-base mb-1">
            No analysis yet
          </p>
          <p className="text-sm text-muted-foreground max-w-xs">
            Click &ldquo;Run AI Analysis&rdquo; to get Hindi insights, stock
            alerts, and auto-generated POs
          </p>
          <Button
            className="mt-4 bg-primary text-primary-foreground font-bold px-6"
            onClick={handleAnalyze}
          >
            <Zap className="w-4 h-4 mr-1.5" />
            Run AI Analysis
          </Button>
        </div>
      )}
    </div>
  );
}
