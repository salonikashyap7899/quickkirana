import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  Package,
  Phone,
  Truck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAdminAcceptOrder,
  useAdminDeliverOrder,
  useAdminGetOrders,
  useAdminRejectOrder,
  useAdminShipOrder,
} from "../../lib/api";
import { useAdminStore } from "../../store/adminStore";
import { useLang } from "../../store/langStore";
import type { Order } from "../../types";

// ─── Status colors ─────────────────────────────────────────────────────────────
const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
  Pending: { bg: "bg-yellow-100", text: "text-yellow-800" },
  Verified: { bg: "bg-blue-100", text: "text-blue-800" },
  Accepted: { bg: "bg-indigo-100", text: "text-indigo-800" },
  Paid: { bg: "bg-purple-100", text: "text-purple-800" },
  Shipped: { bg: "bg-cyan-100", text: "text-cyan-800" },
  Delivered: { bg: "bg-green-100", text: "text-green-800" },
  Rejected: { bg: "bg-red-100", text: "text-red-800" },
};

const STATUS_OPTIONS = [
  "all",
  "Pending",
  "Verified",
  "Accepted",
  "Paid",
  "Shipped",
  "Delivered",
  "Rejected",
];

// ─── Order row card ─────────────────────────────────────────────────────────────
function OrderCard({ order }: { order: Order }) {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(false);
  const [shipDialog, setShipDialog] = useState(false);
  const [rejectDialog, setRejectDialog] = useState(false);
  const [shippingPartner, setShippingPartner] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [rejectReason, setRejectReason] = useState("");

  const accept = useAdminAcceptOrder();
  const reject = useAdminRejectOrder();
  const ship = useAdminShipOrder();
  const deliver = useAdminDeliverOrder();

  const status = String(order.status);
  const style = STATUS_STYLE[status] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
  };
  const isDelivery = String(order.delivery_type) === "Delivery";
  const orderDate = new Date(
    Number(order.created_at) / 1_000_000,
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  async function handleAccept() {
    const res = await accept.mutateAsync({ orderRef: order.order_ref });
    if (res.ok) toast.success("Order accepted ✓");
    else toast.error(res.error ?? "Failed to accept order");
  }

  async function handleShip() {
    const res = await ship.mutateAsync({
      orderRef: order.order_ref,
      shippingPartner,
      trackingNumber,
    });
    if (res.ok) {
      toast.success("Order marked as shipped 🚚");
      setShipDialog(false);
    } else toast.error(res.error ?? "Failed to ship order");
  }

  async function handleDeliver() {
    const res = await deliver.mutateAsync({ orderRef: order.order_ref });
    if (res.ok) toast.success("Order delivered! 🎉");
    else toast.error(res.error ?? "Failed to mark delivered");
  }

  async function handleReject() {
    const res = await reject.mutateAsync({
      orderRef: order.order_ref,
      reason: rejectReason,
    });
    if (res.ok) {
      toast.success("Order rejected");
      setRejectDialog(false);
    } else toast.error(res.error ?? "Failed to reject order");
  }

  return (
    <div
      className="card-clean overflow-hidden"
      data-ocid={`order-card-${order.order_ref}`}
    >
      {/* Header row */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-display font-black text-sm text-foreground">
                #{order.order_ref}
              </p>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}
              >
                {status}
              </span>
              <Badge
                variant="secondary"
                className={`text-[10px] h-5 ${isDelivery ? "bg-primary/10 text-primary-foreground" : "bg-accent/10 text-accent"}`}
              >
                {isDelivery ? "🛵 Delivery" : "🏪 Pickup"}
              </Badge>
            </div>
            <p className="font-semibold text-sm text-foreground mt-1">
              {order.customer_name}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-display font-black text-lg text-accent">
              ₹{Number(order.total).toLocaleString()}
            </p>
            <p className="text-[10px] text-muted-foreground">{orderDate}</p>
          </div>
        </div>

        {/* Quick info */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Phone className="w-3 h-3" />
            {order.customer_phone}
          </span>
          {isDelivery && order.delivery_address && (
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{order.delivery_address}</span>
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2 mt-3">
          {status === "Verified" && (
            <>
              <Button
                size="sm"
                className="h-8 px-3 bg-accent text-accent-foreground text-xs font-bold rounded-lg"
                onClick={handleAccept}
                disabled={accept.isPending}
                data-ocid={`accept-${order.order_ref}`}
              >
                <CheckCircle className="w-3.5 h-3.5 mr-1" />
                {accept.isPending ? "Accepting..." : t("admin.acceptOrder")}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 px-3 text-xs font-bold rounded-lg border-destructive/40 text-destructive hover:bg-destructive/5"
                onClick={() => setRejectDialog(true)}
                data-ocid={`reject-${order.order_ref}`}
              >
                <XCircle className="w-3.5 h-3.5 mr-1" />
                {t("admin.rejectOrder")}
              </Button>
            </>
          )}
          {status === "Paid" && (
            <Button
              size="sm"
              className="h-8 px-3 bg-primary text-primary-foreground text-xs font-bold rounded-lg"
              onClick={() => setShipDialog(true)}
              data-ocid={`ship-${order.order_ref}`}
            >
              <Truck className="w-3.5 h-3.5 mr-1" />
              {t("admin.shipOrder")}
            </Button>
          )}
          {status === "Shipped" && (
            <Button
              size="sm"
              className="h-8 px-3 bg-accent text-accent-foreground text-xs font-bold rounded-lg"
              onClick={handleDeliver}
              disabled={deliver.isPending}
              data-ocid={`deliver-${order.order_ref}`}
            >
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
              {deliver.isPending ? "Marking..." : t("admin.deliverOrder")}
            </Button>
          )}

          {/* Expand toggle */}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="ml-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid={`expand-${order.order_ref}`}
          >
            {expanded ? "Hide" : `${order.items.length} items`}
            {expanded ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>

      {/* Expanded items */}
      {expanded && (
        <div className="border-t border-border bg-muted/30 px-4 py-3">
          <div className="flex flex-col gap-1.5">
            {order.items.map((item) => (
              <div
                key={`${item.name}-${Number(item.product_id)}`}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2">
                  <Package className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="font-medium">{item.name}</span>
                  <span className="text-muted-foreground">
                    ×{Number(item.quantity)}
                  </span>
                </span>
                <span className="font-bold text-foreground">
                  ₹{Number(item.price)}
                </span>
              </div>
            ))}
            <div className="border-t border-border mt-1 pt-1 flex justify-between text-sm font-bold">
              <span>Total</span>
              <span className="text-accent">
                ₹{Number(order.total).toLocaleString()}
              </span>
            </div>
            {order.notes && (
              <p className="text-xs text-muted-foreground italic mt-1">
                Note: {order.notes}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Ship dialog */}
      <Dialog open={shipDialog} onOpenChange={setShipDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display font-black">
              {t("admin.shipOrder")}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div>
              <Label className="text-sm font-bold">
                {t("admin.shippingPartner")}
              </Label>
              <Input
                value={shippingPartner}
                onChange={(e) => setShippingPartner(e.target.value)}
                placeholder="DTDC, Blue Dart, Delhivery..."
                className="mt-1.5 h-11"
              />
            </div>
            <div>
              <Label className="text-sm font-bold">
                {t("admin.trackingNumber")}
              </Label>
              <Input
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="ABC123456789"
                className="mt-1.5 h-11"
              />
            </div>
            <Button
              className="w-full h-11 bg-primary text-primary-foreground font-bold rounded-xl"
              onClick={handleShip}
              disabled={ship.isPending}
            >
              {ship.isPending ? "Shipping..." : "Confirm Ship 🚚"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reject dialog */}
      <Dialog open={rejectDialog} onOpenChange={setRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display font-black">
              {t("admin.rejectOrder")}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div>
              <Label className="text-sm font-bold">
                {t("admin.rejectReason")}
              </Label>
              <Input
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Out of stock, suspicious order..."
                className="mt-1.5 h-11"
              />
            </div>
            <Button
              className="w-full h-11 bg-destructive text-destructive-foreground font-bold rounded-xl"
              onClick={handleReject}
              disabled={reject.isPending}
            >
              {reject.isPending ? "Rejecting..." : "Confirm Reject"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminOrdersPage() {
  const { t } = useLang();
  const { isLoggedIn } = useAdminStore();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { data: orders, isFetching } = useAdminGetOrders(
    statusFilter === "all" ? null : statusFilter,
  );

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

  const orderCount = orders?.length ?? 0;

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
            {t("admin.orders")}
          </h1>
          {!isFetching && (
            <p className="text-xs text-muted-foreground">
              {orderCount} order{orderCount !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </div>

      {/* Filter */}
      <div className="mb-4" data-ocid="orders-filter">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-52 h-10 text-sm rounded-xl font-semibold">
            <SelectValue placeholder={t("admin.filterStatus")} />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s} value={s}>
                {s === "all" ? t("admin.allOrders") : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Loading */}
      {isFetching && (
        <div className="flex flex-col gap-3">
          {["a", "b", "c"].map((id) => (
            <div key={id} className="skeleton-loader h-32" />
          ))}
        </div>
      )}

      {/* Empty */}
      {!isFetching && (!orders || orders.length === 0) && (
        <div
          className="flex flex-col items-center py-16 text-center"
          data-ocid="orders-empty"
        >
          <span className="text-5xl mb-4">📋</span>
          <p className="font-bold text-foreground text-base mb-1">
            {t("admin.noOrders")}
          </p>
          <p className="text-sm text-muted-foreground">
            {statusFilter !== "all"
              ? `No ${statusFilter.toLowerCase()} orders`
              : "Orders will appear here when placed"}
          </p>
        </div>
      )}

      {/* Orders list */}
      {!isFetching && orders && orders.length > 0 && (
        <div className="flex flex-col gap-3" data-ocid="orders-list">
          {orders.map((order) => (
            <OrderCard key={order.order_ref} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
