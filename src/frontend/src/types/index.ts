// Re-export backend types for convenience and add frontend-only types
export type {
  Product,
  Order,
  OrderItem,
  OrderItemInput,
  PlaceOrderResult,
  VerifyOtpResult,
  ResendOtpResult,
  SimpleResult,
  ProductWithRelated,
  DailySummary,
  StockAlert,
  DashboardResult,
  ProductInput,
  AnalyzeStockResult,
} from "../backend.d.ts";

export { AiDecision, DeliveryType, OrderStatus } from "../backend";

// Frontend-only types (with number instead of bigint for easier UI handling)
export interface ProductUI {
  id: number;
  name: string;
  emoji: string;
  category: string;
  price: number;
  description: string;
  stock_qty: number;
  min_qty: number;
  active: boolean;
}

export interface OrderItemUI {
  product_id: number;
  name: string;
  quantity: number;
  price: number;
}

export type OrderStatusType =
  | "pending"
  | "verified"
  | "accepted"
  | "paid"
  | "shipped"
  | "delivered"
  | "rejected";

export interface CartItem {
  product: ProductUI;
  quantity: number;
}

export interface PlaceOrderPayload {
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  items: Array<{ product_id: number; quantity: number }>;
  delivery_type: "Delivery" | "Pickup";
}

// Global product search types (Open Food Facts style)
export interface GlobalProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
  nutriscoreGrade: string;
  quantity: string;
  ingredientsText: string;
}

export interface GlobalSearchResult {
  products: GlobalProduct[];
  total: number;
  page: number;
  pageCount: number;
}
