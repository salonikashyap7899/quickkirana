import Common "common";

module {
  public type Timestamp = Common.Timestamp;

  // ── Product ──────────────────────────────────────────────────────────────
  public type Product = {
    id          : Nat;
    name        : Text;
    emoji       : Text;
    category    : Text;
    price       : Nat;
    description : Text;
    stock_qty   : Nat;
    min_qty     : Nat;
    active      : Bool;
  };

  public type ProductInput = {
    name        : Text;
    emoji       : Text;
    category    : Text;
    price       : Nat;
    description : Text;
    stock_qty   : Nat;
    min_qty     : Nat;
  };

  public type ProductWithRelated = {
    product : Product;
    related : [Product];
  };

  // ── Order items ───────────────────────────────────────────────────────────
  public type OrderItemInput = {
    product_id : Nat;
    quantity   : Nat;
  };

  public type OrderItem = {
    product_id : Nat;
    name       : Text;
    quantity   : Nat;
    price      : Nat;
  };

  // ── Order enums ───────────────────────────────────────────────────────────
  public type OrderStatus = {
    #Pending;
    #Verified;
    #Accepted;
    #Paid;
    #Shipped;
    #Delivered;
    #Rejected;
  };

  public type DeliveryType = {
    #Delivery;
    #Pickup;
  };

  public type AiDecision = {
    #Approved;
    #Flagged;
  };

  // ── Order ─────────────────────────────────────────────────────────────────
  public type Order = {
    order_ref        : Text;
    customer_name    : Text;
    customer_email   : Text;
    customer_phone   : Text;
    delivery_address : Text;
    notes            : Text;
    items            : [OrderItem];
    subtotal         : Nat;
    delivery_charge  : Nat;
    total            : Nat;
    delivery_type    : DeliveryType;
    status           : OrderStatus;
    created_at       : Timestamp;
    ai_decision      : ?AiDecision;
    ai_reasoning     : ?Text;
    payment_link     : ?Text;
    shipping_partner : ?Text;
    tracking_number  : ?Text;
    shipped_at       : ?Timestamp;
    delivered_at     : ?Timestamp;
  };

  // Internal mutable order (for state storage)
  public type OrderInternal = {
    order_ref        : Text;
    customer_name    : Text;
    customer_email   : Text;
    customer_phone   : Text;
    delivery_address : Text;
    notes            : Text;
    items            : [OrderItem];
    subtotal         : Nat;
    delivery_charge  : Nat;
    total            : Nat;
    delivery_type    : DeliveryType;
    var status       : OrderStatus;
    created_at       : Timestamp;
    var ai_decision  : ?AiDecision;
    var ai_reasoning : ?Text;
    var payment_link : ?Text;
    var shipping_partner : ?Text;
    var tracking_number  : ?Text;
    var shipped_at   : ?Timestamp;
    var delivered_at : ?Timestamp;
  };

  // ── OTP ───────────────────────────────────────────────────────────────────
  public type OtpState = {
    otp           : Text;
    email         : Text;
    order_ref     : Text;
    created_at    : Timestamp;
    var attempts  : Nat;
    var resends   : Nat;
    var last_resend_at : ?Timestamp;
  };

  // ── Rate limiting ─────────────────────────────────────────────────────────
  public type RateLimitEntry = {
    ip           : Text;
    endpoint     : Text;
    var count    : Nat;
    window_start : Timestamp;
  };

  // ── Stock & AI ────────────────────────────────────────────────────────────
  public type StockAlert = {
    product_id   : Nat;
    product_name : Text;
    current_qty  : Nat;
    min_qty      : Nat;
    urgency      : Text;
  };

  public type DailySummary = {
    date           : Text;
    summary_hindi  : Text;
    stock_alerts   : [StockAlert];
    insights_hindi : Text;
    generated_pos  : Text;
    created_at     : Timestamp;
  };

  // ── Result helpers ────────────────────────────────────────────────────────
  public type PlaceOrderResult = {
    ok        : Bool;
    order_ref : Text;
    error     : ?Text;
  };

  public type SimpleResult = {
    ok    : Bool;
    error : ?Text;
  };

  public type VerifyOtpResult = {
    ok                : Bool;
    error             : ?Text;
    attempts_remaining : ?Nat;
  };

  public type ResendOtpResult = {
    ok               : Bool;
    error            : ?Text;
    cooldown_seconds : ?Nat;
  };

  public type AnalyzeStockResult = {
    ok      : Bool;
    summary : ?DailySummary;
    error   : ?Text;
  };

  public type DashboardResult = {
    total_orders_today  : Nat;
    total_revenue_today : Nat;
    flagged_orders      : Nat;
    critical_stock      : Nat;
  };
};
