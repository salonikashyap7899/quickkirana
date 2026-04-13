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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Package, PackagePlus, Pencil, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useAdminAddProduct,
  useAdminUpdateProduct,
  useProducts,
} from "../../lib/api";
import { useAdminStore } from "../../store/adminStore";
import { useLang } from "../../store/langStore";
import type { ProductUI } from "../../types";

const CATEGORIES = [
  "Grocery",
  "Dairy",
  "Snacks",
  "Beverages",
  "Household",
  "Fruits",
  "Vegetables",
  "Personal Care",
  "Other",
];

// ─── Stock badge ──────────────────────────────────────────────────────────────
function StockBadge({ qty }: { qty: number }) {
  if (qty === 0)
    return (
      <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
        Out
      </span>
    );
  if (qty < 3)
    return (
      <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
        {qty}
      </span>
    );
  if (qty <= 5)
    return (
      <span className="text-[11px] font-bold text-yellow-700 bg-yellow-50 px-2 py-0.5 rounded-full">
        {qty}
      </span>
    );
  return (
    <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
      {qty}
    </span>
  );
}

// ─── Edit product dialog ──────────────────────────────────────────────────────
function EditProductDialog({
  product,
  open,
  onClose,
}: { product: ProductUI; open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const [active, setActive] = useState(product.active);
  const [stockQty, setStockQty] = useState(String(product.stock_qty));
  const [price, setPrice] = useState(String(product.price));
  const update = useAdminUpdateProduct();

  async function handleSave() {
    const res = await update.mutateAsync({
      id: product.id,
      active,
      stockQty: stockQty ? Number.parseInt(stockQty) : undefined,
      price: price ? Number.parseInt(price) : undefined,
    });
    if (res) {
      toast.success("Product updated ✓");
      onClose();
    } else toast.error("Update failed");
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display font-black flex items-center gap-2">
            <span className="text-2xl">{product.emoji}</span>
            {t("admin.updateProduct")}
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground -mt-2 mb-2">
          {product.name}
        </p>
        <div className="flex flex-col gap-4 py-1">
          <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
            <div>
              <p className="text-sm font-bold">Active listing</p>
              <p className="text-xs text-muted-foreground">
                Show on storefront
              </p>
            </div>
            <Switch checked={active} onCheckedChange={setActive} />
          </div>
          <div>
            <Label className="text-sm font-bold">Stock Quantity</Label>
            <Input
              value={stockQty}
              onChange={(e) => setStockQty(e.target.value)}
              type="number"
              min="0"
              className="mt-1.5 h-11"
              data-ocid="edit-stock-input"
            />
          </div>
          <div>
            <Label className="text-sm font-bold">Price (₹)</Label>
            <Input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              min="1"
              className="mt-1.5 h-11"
              data-ocid="edit-price-input"
            />
          </div>
          <Button
            className="w-full h-11 bg-primary text-primary-foreground font-black rounded-xl"
            onClick={handleSave}
            disabled={update.isPending}
            data-ocid="save-product-btn"
          >
            {update.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Product row card ─────────────────────────────────────────────────────────
function ProductRow({ product }: { product: ProductUI }) {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <div
        className="card-clean p-3 flex items-center gap-3"
        data-ocid={`product-row-${product.id}`}
      >
        <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl">
          {product.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm text-foreground truncate">
            {product.name}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-muted-foreground">
              {product.category}
            </span>
            <span className="text-xs font-bold text-accent">
              ₹{product.price}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <StockBadge qty={product.stock_qty} />
          <Badge
            variant={product.active ? "default" : "secondary"}
            className={`text-[10px] ${product.active ? "bg-accent/10 text-accent border-accent/30" : ""}`}
          >
            {product.active ? "Active" : "Off"}
          </Badge>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 rounded-lg"
            onClick={() => setEditOpen(true)}
            data-ocid={`edit-product-${product.id}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
      <EditProductDialog
        product={product}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />
    </>
  );
}

// ─── Add product dialog ───────────────────────────────────────────────────────
function AddProductDialog() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const addProduct = useAdminAddProduct();
  const [form, setForm] = useState({
    name: "",
    emoji: "🛍️",
    category: "Grocery",
    price: "",
    stock_qty: "",
    min_qty: "1",
    description: "",
  });

  function setField(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handleAdd() {
    if (!form.name.trim() || !form.price || !form.stock_qty) {
      toast.error("Fill required fields: name, price, stock");
      return;
    }
    await addProduct.mutateAsync({
      name: form.name,
      emoji: form.emoji,
      category: form.category,
      price: BigInt(form.price),
      stock_qty: BigInt(form.stock_qty),
      min_qty: BigInt(form.min_qty || "1"),
      description: form.description,
    });
    toast.success("Product added ✓");
    setOpen(false);
    setForm({
      name: "",
      emoji: "🛍️",
      category: "Grocery",
      price: "",
      stock_qty: "",
      min_qty: "1",
      description: "",
    });
  }

  return (
    <>
      <Button
        className="h-10 bg-primary text-primary-foreground font-bold rounded-xl"
        onClick={() => setOpen(true)}
        data-ocid="add-product-btn"
      >
        <PackagePlus className="w-4 h-4 mr-1.5" />
        {t("admin.addProduct")}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display font-black">
              {t("admin.addProduct")}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-1">
            {/* Name */}
            <div>
              <Label className="text-sm font-bold">Product Name *</Label>
              <Input
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="Amul Gold Milk 1L"
                className="mt-1.5 h-11"
                data-ocid="add-name-input"
              />
            </div>

            {/* Emoji + Category row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-bold">Emoji</Label>
                <Input
                  value={form.emoji}
                  onChange={(e) => setField("emoji", e.target.value)}
                  className="mt-1.5 h-11 text-2xl"
                  maxLength={4}
                />
              </div>
              <div>
                <Label className="text-sm font-bold">Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setField("category", v)}
                >
                  <SelectTrigger className="mt-1.5 h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Price + Stock row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-bold">Price ₹ *</Label>
                <Input
                  value={form.price}
                  onChange={(e) => setField("price", e.target.value)}
                  type="number"
                  min="1"
                  placeholder="49"
                  className="mt-1.5 h-11"
                  data-ocid="add-price-input"
                />
              </div>
              <div>
                <Label className="text-sm font-bold">Stock *</Label>
                <Input
                  value={form.stock_qty}
                  onChange={(e) => setField("stock_qty", e.target.value)}
                  type="number"
                  min="0"
                  placeholder="50"
                  className="mt-1.5 h-11"
                  data-ocid="add-stock-input"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <Label className="text-sm font-bold">Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="Short product description..."
                className="mt-1.5 resize-none"
                rows={2}
              />
            </div>

            <Button
              className="w-full h-11 bg-primary text-primary-foreground font-black rounded-xl"
              onClick={handleAdd}
              disabled={addProduct.isPending}
              data-ocid="submit-add-product-btn"
            >
              {addProduct.isPending ? "Adding..." : t("admin.addProduct")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminProductsPage() {
  const { t } = useLang();
  const { isLoggedIn } = useAdminStore();
  const { data: products = [], isFetching } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [products, searchQuery]);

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

  // Summary stats
  const lowStock = products.filter(
    (p) => p.stock_qty > 0 && p.stock_qty < 3,
  ).length;
  const outOfStock = products.filter((p) => p.stock_qty === 0).length;

  return (
    <div className="max-w-2xl mx-auto px-3 py-4 w-full pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Link to="/admin">
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="font-display font-black text-xl text-foreground">
              {t("admin.products")}
            </h1>
            <p className="text-xs text-muted-foreground">
              {products.length} items
            </p>
          </div>
        </div>
        <AddProductDialog />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="card-clean p-3 text-center">
          <p className="font-display font-black text-xl text-accent">
            {products.length}
          </p>
          <p className="text-[11px] text-muted-foreground font-medium">Total</p>
        </div>
        <div className="card-clean p-3 text-center">
          <p className="font-display font-black text-xl text-yellow-600">
            {lowStock}
          </p>
          <p className="text-[11px] text-muted-foreground font-medium">
            Low Stock
          </p>
        </div>
        <div className="card-clean p-3 text-center">
          <p className="font-display font-black text-xl text-destructive">
            {outOfStock}
          </p>
          <p className="text-[11px] text-muted-foreground font-medium">
            Out of Stock
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products..."
          className="pl-9 h-10 rounded-xl"
          data-ocid="products-search"
        />
      </div>

      {/* Loading */}
      {isFetching && (
        <div className="flex flex-col gap-2">
          {["a", "b", "c", "d", "e"].map((id) => (
            <div key={id} className="skeleton-loader h-16" />
          ))}
        </div>
      )}

      {/* Empty */}
      {!isFetching && filtered.length === 0 && (
        <div className="flex flex-col items-center py-16 text-center">
          <Package className="w-12 h-12 text-muted-foreground mb-3 opacity-40" />
          <p className="font-bold text-foreground mb-1">No products found</p>
          <p className="text-sm text-muted-foreground">
            {searchQuery ? "Try a different search" : "Add your first product"}
          </p>
        </div>
      )}

      {/* Products list */}
      {!isFetching && filtered.length > 0 && (
        <div className="flex flex-col gap-2" data-ocid="products-list">
          {filtered.map((p) => (
            <ProductRow key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
