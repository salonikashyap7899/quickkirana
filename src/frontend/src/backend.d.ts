import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PlaceOrderResult {
    ok: boolean;
    order_ref: string;
    error?: string;
}
export interface ProductInput {
    stock_qty: bigint;
    min_qty: bigint;
    name: string;
    description: string;
    emoji: string;
    category: string;
    price: bigint;
}
export type Timestamp = bigint;
export interface SimpleResult {
    ok: boolean;
    error?: string;
}
export interface ProductWithRelated {
    related: Array<Product>;
    product: Product;
}
export interface ResendOtpResult {
    ok: boolean;
    error?: string;
    cooldown_seconds?: bigint;
}
export interface VerifyOtpResult {
    ok: boolean;
    error?: string;
    attempts_remaining?: bigint;
}
export interface OrderItem {
    product_id: bigint;
    name: string;
    quantity: bigint;
    price: bigint;
}
export interface OrderItemInput {
    product_id: bigint;
    quantity: bigint;
}
export interface GlobalSearchResult {
    total: bigint;
    page: bigint;
    products: Array<GlobalProduct>;
    pageCount: bigint;
}
export interface GlobalProduct {
    id: string;
    name: string;
    imageUrl: string;
    nutriscoreGrade: string;
    quantity: string;
    category: string;
    brand: string;
    ingredientsText: string;
}
export interface Order {
    status: OrderStatus;
    ai_decision?: AiDecision;
    total: bigint;
    payment_link?: string;
    customer_phone: string;
    delivery_type: DeliveryType;
    created_at: Timestamp;
    order_ref: string;
    tracking_number?: string;
    ai_reasoning?: string;
    notes: string;
    shipping_partner?: string;
    delivery_address: string;
    items: Array<OrderItem>;
    delivery_charge: bigint;
    customer_email: string;
    customer_name: string;
    shipped_at?: Timestamp;
    delivered_at?: Timestamp;
    subtotal: bigint;
}
export interface AnalyzeStockResult {
    ok: boolean;
    error?: string;
    summary?: DailySummary;
}
export interface DailySummary {
    insights_hindi: string;
    date: string;
    summary_hindi: string;
    created_at: Timestamp;
    stock_alerts: Array<StockAlert>;
    generated_pos: string;
}
export interface StockAlert {
    urgency: string;
    product_id: bigint;
    min_qty: bigint;
    product_name: string;
    current_qty: bigint;
}
export interface DashboardResult {
    total_orders_today: bigint;
    flagged_orders: bigint;
    total_revenue_today: bigint;
    critical_stock: bigint;
}
export interface Product {
    id: bigint;
    active: boolean;
    stock_qty: bigint;
    min_qty: bigint;
    name: string;
    description: string;
    emoji: string;
    category: string;
    price: bigint;
}
export enum AiDecision {
    Approved = "Approved",
    Flagged = "Flagged"
}
export enum DeliveryType {
    Delivery = "Delivery",
    Pickup = "Pickup"
}
export enum OrderStatus {
    Paid = "Paid",
    Delivered = "Delivered",
    Rejected = "Rejected",
    Accepted = "Accepted",
    Shipped = "Shipped",
    Verified = "Verified",
    Pending = "Pending"
}
export interface backendInterface {
    adminAcceptOrder(order_ref: string): Promise<SimpleResult>;
    adminAddProduct(product: ProductInput): Promise<bigint>;
    adminAnalyzeStock(): Promise<AnalyzeStockResult>;
    adminDeliverOrder(order_ref: string): Promise<SimpleResult>;
    adminGetDashboard(): Promise<DashboardResult>;
    adminGetOrders(status_filter: string | null): Promise<Array<Order>>;
    adminRejectOrder(order_ref: string, reason: string): Promise<SimpleResult>;
    adminShipOrder(order_ref: string, shipping_partner: string, tracking_number: string): Promise<SimpleResult>;
    adminUpdateProduct(id: bigint, active: boolean, stock_qty: bigint | null, price: bigint | null): Promise<boolean>;
    getProduct(id: bigint): Promise<ProductWithRelated | null>;
    getProducts(): Promise<Array<Product>>;
    placeOrder(name: string, email: string, phone: string, address: string, notes: string, items: Array<OrderItemInput>, delivery_type: string): Promise<PlaceOrderResult>;
    resendOtp(order_ref: string): Promise<ResendOtpResult>;
    runStockAnalysis(): Promise<DailySummary>;
    searchGlobalProducts(searchQuery: string, page: bigint): Promise<{
        __kind__: "ok";
        ok: GlobalSearchResult;
    } | {
        __kind__: "err";
        err: string;
    }>;
    trackOrder(order_ref: string): Promise<Order | null>;
    verifyOtp(order_ref: string, otp: string): Promise<VerifyOtpResult>;
}
