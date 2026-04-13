import Types "../types/catalog-orders";
import Lib "../lib/catalog-orders";
import Email "../lib/email";
import Map "mo:core/Map";
import List "mo:core/List";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

// Mixin for catalog and order public/admin API endpoints.
// Receives all state slices as parameters.
// nextProductId and nextOrderSeq are wrapped in single-element Lists
// so the mixin can mutate them by updating index 0.
mixin (
  adminPrincipal : Principal,
  products       : Map.Map<Nat, Types.Product>,
  orders         : Map.Map<Text, Types.OrderInternal>,
  otpStore       : Map.Map<Text, Types.OtpState>,
  rateLimits     : Map.Map<Text, Types.RateLimitEntry>,
  summaries      : Map.Map<Text, Types.DailySummary>,
  nextProductId  : List.List<Nat>,
  nextOrderSeq   : List.List<Nat>
) {

  // ── Auth helper ───────────────────────────────────────────────────────────

  func requireAdmin(caller : Principal) {
    if (not Principal.equal(caller, adminPrincipal)) {
      Runtime.trap("Unauthorized: admin only");
    };
  };

  // ── AI: Fraud detection ───────────────────────────────────────────────────

  /// Run fraud detection after OTP verification. Defaults to approved on any failure.
  func runFraudDetection(order_ref : Text) : async () {
    // NOTE: IC http_request requires cycles. This is a best-effort call.
    // On any failure, we default to approved so the order is never blocked.
    let contextJson = Lib.buildFraudContext(orders, products, order_ref);

    let requestBody =
      "{\"model\":\"claude-sonnet-4-20250514\"," #
      "\"max_tokens\":512," #
      "\"system\":\"You are a fraud detection agent for an Indian grocery store. Analyze the order for suspicious patterns. Respond ONLY with valid JSON: {\\\"decision\\\":\\\"approved\\\"|\\\"flagged\\\",\\\"reasoning\\\":\\\"Hindi text\\\",\\\"flag_reasons\\\":[]}\"," #
      "\"messages\":[{\"role\":\"user\",\"content\":" # contextJson # "}]}";

    // Use IC management canister for HTTPS outcall
    let IC = actor "aaaaa-aa" : actor {
      http_request : ({
        url             : Text;
        method          : { #get; #post; #head };
        body            : ?Blob;
        headers         : [{ name : Text; value : Text }];
        max_response_bytes : ?Nat64;
        transform       : ?{ function : shared ({ response : { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob }; context : Blob }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob }; context : Blob };
      }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
    };

    try {
      let response = await IC.http_request({
        url    = "https://api.anthropic.com/v1/messages";
        method = #post;
        body   = ?(requestBody.encodeUtf8());
        headers = [
          { name = "content-type";      value = "application/json" },
          { name = "x-api-key";         value = "REPLACE_WITH_ANTHROPIC_API_KEY" },
          { name = "anthropic-version"; value = "2023-06-01" },
        ];
        max_response_bytes = ?5000;
        transform          = null;
      });

      if (response.status == 200) {
        let bodyText = switch (response.body.decodeUtf8()) {
          case null { Lib.applyAiDecision(orders, order_ref, #Approved, "AI response decode failed"); return };
          case (?t) t;
        };
        // Simple heuristic parse — look for "flagged" in response
        if (bodyText.contains(#text "flagged")) {
          Lib.applyAiDecision(orders, order_ref, #Flagged, bodyText);
        } else {
          Lib.applyAiDecision(orders, order_ref, #Approved, bodyText);
        };
      } else {
        // Non-200: default approved
        Lib.applyAiDecision(orders, order_ref, #Approved, "AI service returned status " # response.status.toText());
      };
    } catch (_) {
      // Any error: default to approved, never block the order
      Lib.applyAiDecision(orders, order_ref, #Approved, "AI fraud check unavailable — defaulting to approved");
    };
  };

  // ── AI: Stock analysis ────────────────────────────────────────────────────

  /// Run AI stock analysis and save results to summaries. Returns a DailySummary.
  public func runStockAnalysis() : async Types.DailySummary {
    let now = Time.now();
    // Format date as YYYY-MM-DD using nanoseconds → seconds → days
    let secondsTotal = Int.abs(now) / 1_000_000_000;
    let daysSinceEpoch = secondsTotal / 86400;
    // Approximate date string — use day count as key
    let dateKey = "day-" # daysSinceEpoch.toText();

    let lastSummary = summaries.get(dateKey);
    let contextJson = Lib.buildStockContext(products, orders, lastSummary);

    let requestBody =
      "{\"model\":\"claude-sonnet-4-20250514\"," #
      "\"max_tokens\":1024," #
      "\"system\":\"You are a stock analysis agent for an Indian grocery store. Analyze the stock levels and orders. Respond ONLY with valid JSON: {\\\"summary_hindi\\\":\\\"...\\\",\\\"stock_alerts\\\":[],\\\"generated_pos\\\":\\\"...\\\",\\\"insights_hindi\\\":\\\"...\\\"}\"," #
      "\"messages\":[{\"role\":\"user\",\"content\":" # contextJson # "}]}";

    let IC = actor "aaaaa-aa" : actor {
      http_request : ({
        url             : Text;
        method          : { #get; #post; #head };
        body            : ?Blob;
        headers         : [{ name : Text; value : Text }];
        max_response_bytes : ?Nat64;
        transform       : ?{ function : shared ({ response : { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob }; context : Blob }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob }; context : Blob };
      }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
    };

    try {
      let response = await IC.http_request({
        url    = "https://api.anthropic.com/v1/messages";
        method = #post;
        body   = ?(requestBody.encodeUtf8());
        headers = [
          { name = "content-type";      value = "application/json" },
          { name = "x-api-key";         value = "REPLACE_WITH_ANTHROPIC_API_KEY" },
          { name = "anthropic-version"; value = "2023-06-01" },
        ];
        max_response_bytes = ?10000;
        transform          = null;
      });

      let summaryText = if (response.status == 200) {
        switch (response.body.decodeUtf8()) {
          case null  "AI response decode failed";
          case (?t)  t;
        };
      } else {
        "AI service returned status " # response.status.toText();
      };

      let result = Lib.parseStockSummary(summaryText, dateKey);
      summaries.add(dateKey, result);
      result;
    } catch (_) {
      let result = Lib.parseStockSummary("स्टॉक विश्लेषण अनुपलब्ध — AI सेवा से कनेक्ट नहीं हो सका।", dateKey);
      summaries.add(dateKey, result);
      result;
    };
  };

  // ── Public catalog endpoints ──────────────────────────────────────────────

  public query func getProducts() : async [Types.Product] {
    Lib.listProducts(products)
  };

  public query func getProduct(id : Nat) : async ?Types.ProductWithRelated {
    Lib.getProductWithRelated(products, id)
  };

  // ── Public order endpoints ────────────────────────────────────────────────

  public shared func placeOrder(
    name          : Text,
    email         : Text,
    phone         : Text,
    address       : Text,
    notes         : Text,
    items         : [Types.OrderItemInput],
    delivery_type : Text
  ) : async Types.PlaceOrderResult {
    let result = Lib.placeOrder(
      products,
      orders,
      otpStore,
      nextOrderSeq,
      name,
      email,
      phone,
      address,
      notes,
      items,
      delivery_type
    );
    // Send OTP email if placement succeeded
    if (result.ok) {
      // Retrieve the OTP that was stored
      switch (otpStore.get(email)) {
        case (?state) {
          Email.sendOtpEmail(email, state.otp, result.order_ref);
        };
        case null {};
      };
    };
    result
  };

  public shared func verifyOtp(
    order_ref : Text,
    otp       : Text
  ) : async Types.VerifyOtpResult {
    let result = Lib.verifyOtp(otpStore, orders, order_ref, otp);
    // Fire-and-forget fraud detection after successful verification
    if (result.ok) {
      ignore runFraudDetection(order_ref);
    };
    result
  };

  public shared func resendOtp(
    order_ref : Text
  ) : async Types.ResendOtpResult {
    let result = Lib.resendOtp(otpStore, orders, order_ref);
    // Send new OTP email if resend succeeded
    if (result.ok) {
      switch (orders.get(order_ref)) {
        case (?order) {
          let email = order.customer_email;
          switch (otpStore.get(email)) {
            case (?state) {
              Email.sendOtpEmail(email, state.otp, order_ref);
            };
            case null {};
          };
        };
        case null {};
      };
    };
    result
  };

  public query func trackOrder(order_ref : Text) : async ?Types.Order {
    Lib.trackOrder(orders, order_ref)
  };

  // ── Admin endpoints ───────────────────────────────────────────────────────

  public shared ({ caller }) func adminGetOrders(
    status_filter : ?Text
  ) : async [Types.Order] {
    requireAdmin(caller);
    Lib.listOrders(orders, status_filter)
  };

  public shared ({ caller }) func adminAcceptOrder(
    order_ref : Text
  ) : async Types.SimpleResult {
    requireAdmin(caller);
    let result = Lib.acceptOrder(orders, order_ref);
    if (result.ok) {
      // Send payment link email
      switch (orders.get(order_ref)) {
        case (?o) {
          let link = switch (o.payment_link) { case (?l) l; case null "" };
          Email.sendPaymentLinkEmail(o.customer_email, link, order_ref);
        };
        case null {};
      };
    };
    result
  };

  public shared ({ caller }) func adminShipOrder(
    order_ref        : Text,
    shipping_partner : Text,
    tracking_number  : Text
  ) : async Types.SimpleResult {
    requireAdmin(caller);
    let result = Lib.shipOrder(orders, order_ref, shipping_partner, tracking_number);
    if (result.ok) {
      switch (orders.get(order_ref)) {
        case (?o) {
          Email.sendShippingEmail(o.customer_email, order_ref, shipping_partner, tracking_number);
        };
        case null {};
      };
    };
    result
  };

  public shared ({ caller }) func adminDeliverOrder(
    order_ref : Text
  ) : async Types.SimpleResult {
    requireAdmin(caller);
    let result = Lib.deliverOrder(orders, order_ref);
    if (result.ok) {
      switch (orders.get(order_ref)) {
        case (?o) {
          Email.sendDeliveryEmail(o.customer_email, order_ref);
        };
        case null {};
      };
    };
    result
  };

  public shared ({ caller }) func adminRejectOrder(
    order_ref : Text,
    reason    : Text
  ) : async Types.SimpleResult {
    requireAdmin(caller);
    let result = Lib.rejectOrder(orders, order_ref, reason);
    if (result.ok) {
      switch (orders.get(order_ref)) {
        case (?o) {
          Email.sendRejectionEmail(o.customer_email, order_ref, reason);
        };
        case null {};
      };
    };
    result
  };

  public shared ({ caller }) func adminAnalyzeStock() : async Types.AnalyzeStockResult {
    requireAdmin(caller);
    let summary = await runStockAnalysis();
    { ok = true; summary = ?summary; error = null }
  };

  public query ({ caller }) func adminGetDashboard() : async Types.DashboardResult {
    requireAdmin(caller);
    Lib.getDashboard(orders, products)
  };

  public shared ({ caller }) func adminAddProduct(
    product : Types.ProductInput
  ) : async Nat {
    requireAdmin(caller);
    Lib.addProduct(products, nextProductId, product)
  };

  public shared ({ caller }) func adminUpdateProduct(
    id        : Nat,
    active    : Bool,
    stock_qty : ?Nat,
    price     : ?Nat
  ) : async Bool {
    requireAdmin(caller);
    Lib.updateProduct(products, id, active, stock_qty, price)
  };
};
