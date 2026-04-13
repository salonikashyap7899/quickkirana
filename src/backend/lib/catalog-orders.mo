import Types "../types/catalog-orders";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {

  // ── Seed data ─────────────────────────────────────────────────────────────

  /// Load seed products into the map if it is empty.
  public func seedProducts(
    products      : Map.Map<Nat, Types.Product>,
    nextProductId : List.List<Nat>
  ) {
    if (not products.isEmpty()) return;

    let seed : [(Text, Text, Text, Nat, Nat, Text, Nat)] = [
      // (name, emoji, category, price, stock_qty, description, min_qty)
      ("Basmati Rice",         "🌾", "Grocery",   120, 100, "Premium long-grain basmati rice, 1kg",              5),
      ("Aata Flour",           "🌿", "Grocery",    45, 150, "Whole wheat flour for rotis, 1kg",                  5),
      ("Chana Dal",            "🫘", "Grocery",    95,  80, "Split chickpeas, rich in protein, 500g",            5),
      ("Full Cream Milk",      "🥛", "Dairy",       60, 200, "Fresh full cream milk, 1 litre",                  10),
      ("Dahi Yogurt",          "🍶", "Dairy",       40, 120, "Thick and creamy homemade-style dahi, 400g",       5),
      ("Amul Butter",          "🧈", "Dairy",       55,  90, "Salted butter, great for parathas, 100g",          3),
      ("Paneer",               "🧀", "Dairy",       85,  60, "Fresh cottage cheese, 200g",                       3),
      ("Lays Classic Chips",   "🥔", "Snacks",      20, 300, "Crispy salted potato chips, 26g",                 10),
      ("Parle-G Biscuits",     "🍪", "Snacks",      10, 500, "Classic glucose biscuits, great with chai, 100g", 10),
      ("Good Day Cashew",      "🍩", "Snacks",      30, 200, "Buttery cashew biscuits, 100g",                   10),
      ("Haldiram Bhujia",      "🌶️","Snacks",      25, 150, "Spicy and crunchy bhujia sev, 150g",              10),
      ("Tropicana Orange",     "🍊", "Beverages",   50, 100, "Fresh orange juice, no added sugar, 200ml",        5),
      ("Pepsi Cola",           "🥤", "Beverages",   25, 200, "Chilled pepsi can, 250ml",                        10),
      ("Bisleri Water",        "💧", "Beverages",   20, 300, "Packaged drinking water, 1 litre",                10),
      ("Horlicks",             "☕", "Beverages",   65,  80, "Nutritious malt drink for the whole family, 200g", 3),
      ("Surf Excel Detergent", "🧺", "Household",   75, 100, "Removes tough stains in first wash, 500g",         5),
      ("Dettol Soap",          "🧼", "Household",   40, 150, "Antibacterial protection soap, 75g",               5),
      ("Vim Bar",              "🍽️","Household",   18, 200, "Dish washing bar, cuts through grease, 200g",     10),
      ("Tissue Paper",         "🧻", "Household",   55,  80, "Soft 2-ply tissue rolls, pack of 4",               3),
      ("Odonil Air Freshener", "🌸", "Household",   35, 100, "Long-lasting room freshener, lavender, 50g",       5),
    ];

    var id = switch (nextProductId.first()) { case (?n) n; case null 1 };
    for ((name, emoji, cat, price, stock, desc, minQty) in seed.values()) {
      let p : Types.Product = {
        id          = id;
        name        = name;
        emoji       = emoji;
        category    = cat;
        price       = price;
        description = desc;
        stock_qty   = stock;
        min_qty     = minQty;
        active      = true;
      };
      products.add(id, p);
      id += 1;
    };
    nextProductId.put(0, id);
  };

  // ── Product helpers ───────────────────────────────────────────────────────

  /// Return all active products as shared array.
  public func listProducts(
    products : Map.Map<Nat, Types.Product>
  ) : [Types.Product] {
    let result = List.empty<Types.Product>();
    for ((_, p) in products.entries()) {
      if (p.active) result.add(p);
    };
    result.toArray()
  };

  /// Return a single product with related products from same category.
  public func getProductWithRelated(
    products : Map.Map<Nat, Types.Product>,
    id       : Nat
  ) : ?Types.ProductWithRelated {
    switch (products.get(id)) {
      case null null;
      case (?p) {
        let related = List.empty<Types.Product>();
        for ((rid, rp) in products.entries()) {
          if (related.size() < 4 and rp.active and rp.category == p.category and rid != id) {
            related.add(rp);
          };
        };
        ?{ product = p; related = related.toArray() }
      };
    }
  };

  /// Add a new product; returns the new product id.
  public func addProduct(
    products      : Map.Map<Nat, Types.Product>,
    nextProductId : List.List<Nat>,
    input         : Types.ProductInput
  ) : Nat {
    let id = switch (nextProductId.first()) { case (?n) n; case null 1 };
    let p : Types.Product = {
      id          = id;
      name        = input.name;
      emoji       = input.emoji;
      category    = input.category;
      price       = input.price;
      description = input.description;
      stock_qty   = input.stock_qty;
      min_qty     = input.min_qty;
      active      = true;
    };
    products.add(id, p);
    nextProductId.put(0, id + 1);
    id
  };

  /// Update mutable fields on a product.
  public func updateProduct(
    products  : Map.Map<Nat, Types.Product>,
    id        : Nat,
    active    : Bool,
    stock_qty : ?Nat,
    price     : ?Nat
  ) : Bool {
    switch (products.get(id)) {
      case null false;
      case (?p) {
        let newStock = switch (stock_qty) { case (?s) s; case null p.stock_qty };
        let newPrice = switch (price)     { case (?pr) pr; case null p.price };
        products.add(id, { p with active = active; stock_qty = newStock; price = newPrice });
        true
      };
    }
  };

  // ── OTP generation ────────────────────────────────────────────────────────

  /// Derive a 6-digit pseudo-random OTP from current time + seed text.
  func generateOtp(seed : Text) : Text {
    let t = Time.now();
    let h = Int.abs(t) + seed.size() * 7919;
    let digits = h % 1_000_000;
    // Zero-pad to 6 digits
    let raw = digits.toText();
    let padding = switch (raw.size()) {
      case 1 "00000";
      case 2 "0000";
      case 3 "000";
      case 4 "00";
      case 5 "0";
      case _ "";
    };
    padding # raw
  };

  // ── Order placement ───────────────────────────────────────────────────────

  /// Zero-pad a number to at least 5 digits.
  func padOrderSeq(n : Nat) : Text {
    let raw = n.toText();
    let padding = switch (raw.size()) {
      case 1 "0000";
      case 2 "000";
      case 3 "00";
      case 4 "0";
      case _ "";
    };
    padding # raw
  };

  /// Validate stock, build order, persist it; returns order_ref or error.
  public func placeOrder(
    products      : Map.Map<Nat, Types.Product>,
    orders        : Map.Map<Text, Types.OrderInternal>,
    otpStore      : Map.Map<Text, Types.OtpState>,
    nextOrderSeq  : List.List<Nat>,
    name          : Text,
    email         : Text,
    phone         : Text,
    address       : Text,
    notes         : Text,
    items         : [Types.OrderItemInput],
    delivery_type : Text
  ) : Types.PlaceOrderResult {
    // Validate items array non-empty
    if (items.size() == 0) {
      return { ok = false; order_ref = ""; error = ?"Order must have at least one item" };
    };

    // Validate each item and compute subtotal
    var subtotal : Nat = 0;
    let orderItems = List.empty<Types.OrderItem>();

    for (item in items.values()) {
      if (item.quantity < 1) {
        return { ok = false; order_ref = ""; error = ?"Quantity must be at least 1" };
      };
      switch (products.get(item.product_id)) {
        case null {
          return { ok = false; order_ref = ""; error = ?("Product not found: " # item.product_id.toText()) };
        };
        case (?p) {
          if (not p.active) {
            return { ok = false; order_ref = ""; error = ?("Product is not available: " # p.name) };
          };
          if (item.quantity > p.min_qty) {
            return { ok = false; order_ref = ""; error = ?("Quantity exceeds allowed limit for " # p.name # " (max " # p.min_qty.toText() # ")") };
          };
          if (p.stock_qty < item.quantity) {
            return { ok = false; order_ref = ""; error = ?("Insufficient stock for " # p.name # " (available: " # p.stock_qty.toText() # ")") };
          };
          subtotal += p.price * item.quantity;
          orderItems.add({
            product_id = item.product_id;
            name       = p.name;
            quantity   = item.quantity;
            price      = p.price;
          });
        };
      };
    };

    // Determine delivery charge
    let delivery_charge : Nat = if (delivery_type == "Delivery") 40 else 0;
    let total = subtotal + delivery_charge;

    // Decrement stock for each item
    for (item in items.values()) {
      switch (products.get(item.product_id)) {
        case null {};
        case (?p) {
          let newStock : Nat = if (p.stock_qty >= item.quantity) p.stock_qty - item.quantity else 0;
          products.add(item.product_id, { p with stock_qty = newStock });
        };
      };
    };

    // Generate order ref
    let seq = switch (nextOrderSeq.first()) { case (?n) n; case null 1 };
    let order_ref = "ORD-" # padOrderSeq(seq);
    nextOrderSeq.put(0, seq + 1);

    let deliveryTypeEnum : Types.DeliveryType = if (delivery_type == "Pickup") #Pickup else #Delivery;

    // Create order
    let order : Types.OrderInternal = {
      order_ref        = order_ref;
      customer_name    = name;
      customer_email   = email;
      customer_phone   = phone;
      delivery_address = address;
      notes            = notes;
      items            = orderItems.toArray();
      subtotal         = subtotal;
      delivery_charge  = delivery_charge;
      total            = total;
      delivery_type    = deliveryTypeEnum;
      var status       = #Pending;
      created_at       = Time.now();
      var ai_decision  = null;
      var ai_reasoning = null;
      var payment_link = null;
      var shipping_partner = null;
      var tracking_number  = null;
      var shipped_at   = null;
      var delivered_at = null;
    };
    orders.add(order_ref, order);

    // Generate and store OTP
    let _ = createOtp(otpStore, order_ref, email);

    { ok = true; order_ref = order_ref; error = null }
  };

  // ── OTP helpers ───────────────────────────────────────────────────────────

  /// Generate a 6-digit OTP and persist it keyed by email.
  public func createOtp(
    otpStore  : Map.Map<Text, Types.OtpState>,
    order_ref : Text,
    email     : Text
  ) : Text {
    let otp = generateOtp(email # order_ref);
    let state : Types.OtpState = {
      otp        = otp;
      email      = email;
      order_ref  = order_ref;
      created_at = Time.now();
      var attempts        = 0;
      var resends         = 0;
      var last_resend_at  = null;
    };
    otpStore.add(email, state);
    otp
  };

  /// Verify OTP, enforcing max-attempt and TTL rules.
  public func verifyOtp(
    otpStore  : Map.Map<Text, Types.OtpState>,
    orders    : Map.Map<Text, Types.OrderInternal>,
    order_ref : Text,
    otp       : Text
  ) : Types.VerifyOtpResult {
    // Find the order to get the email
    switch (orders.get(order_ref)) {
      case null { return { ok = false; error = ?"Order not found"; attempts_remaining = null } };
      case (?order) {
        let email = order.customer_email;
        switch (otpStore.get(email)) {
          case null { return { ok = false; error = ?"OTP expired"; attempts_remaining = null } };
          case (?state) {
            // Check TTL (10 minutes = 600_000_000_000 ns)
            let elapsed = Time.now() - state.created_at;
            if (elapsed > 600_000_000_000) {
              otpStore.remove(email);
              return { ok = false; error = ?"OTP expired"; attempts_remaining = null };
            };

            // Increment attempts
            state.attempts += 1;

            if (state.attempts > 5) {
              return { ok = false; error = ?"Too many attempts"; attempts_remaining = ?0 };
            };

            if (otp != state.otp) {
              return {
                ok                = false;
                error             = ?"Invalid OTP";
                attempts_remaining = ?(5 - state.attempts);
              };
            };

            // OTP matched — update order status and clear OTP
            order.status := #Verified;
            otpStore.remove(email);

            { ok = true; error = null; attempts_remaining = null }
          };
        };
      };
    }
  };

  /// Resend OTP with cooldown and max-resend enforcement.
  public func resendOtp(
    otpStore  : Map.Map<Text, Types.OtpState>,
    orders    : Map.Map<Text, Types.OrderInternal>,
    order_ref : Text
  ) : Types.ResendOtpResult {
    switch (orders.get(order_ref)) {
      case null { return { ok = false; error = ?"Order not found"; cooldown_seconds = null } };
      case (?order) {
        let email = order.customer_email;
        switch (otpStore.get(email)) {
          case null { return { ok = false; error = ?"OTP session not found"; cooldown_seconds = null } };
          case (?state) {
            // Check cooldown (60 seconds = 60_000_000_000 ns)
            switch (state.last_resend_at) {
              case (?lastAt) {
                let elapsed = Time.now() - lastAt;
                if (elapsed < 60_000_000_000) {
                  let remaining = Int.abs((60_000_000_000 - elapsed) / 1_000_000_000);
                  return {
                    ok               = false;
                    error            = ?("Wait " # remaining.toText() # " seconds");
                    cooldown_seconds = ?remaining;
                  };
                };
              };
              case null {};
            };

            // Check max resends
            if (state.resends >= 3) {
              return { ok = false; error = ?"Max resends reached"; cooldown_seconds = null };
            };

            // Generate new OTP and update state
            let newOtp = generateOtp(email # order_ref # state.resends.toText());
            let now = Time.now();
            // Mutate in place — OtpState has var fields
            state.resends += 1;
            state.last_resend_at := ?now;

            // Replace the otp field by re-inserting (otp is immutable so we replace the record)
            let updated : Types.OtpState = {
              otp        = newOtp;
              email      = state.email;
              order_ref  = state.order_ref;
              created_at = now; // reset TTL on resend
              var attempts        = state.attempts;
              var resends         = state.resends;
              var last_resend_at  = state.last_resend_at;
            };
            otpStore.add(email, updated);

            { ok = true; error = null; cooldown_seconds = null }
          };
        };
      };
    }
  };

  // ── Rate limiting ─────────────────────────────────────────────────────────

  /// Returns true when the request is allowed (not over limit).
  public func checkRateLimit(
    rateLimits : Map.Map<Text, Types.RateLimitEntry>,
    ip         : Text,
    endpoint   : Text,
    maxCount   : Nat,
    windowNs   : Int
  ) : Bool {
    let key = ip # ":" # endpoint;
    let now = Time.now();
    switch (rateLimits.get(key)) {
      case null {
        let entry : Types.RateLimitEntry = {
          ip           = ip;
          endpoint     = endpoint;
          var count    = 1;
          window_start = now;
        };
        rateLimits.add(key, entry);
        true
      };
      case (?entry) {
        let elapsed = now - entry.window_start;
        if (elapsed > windowNs) {
          // Window expired — reset
          let fresh : Types.RateLimitEntry = {
            ip           = ip;
            endpoint     = endpoint;
            var count    = 1;
            window_start = now;
          };
          rateLimits.add(key, fresh);
          true
        } else {
          entry.count += 1;
          entry.count <= maxCount
        }
      };
    }
  };

  // ── Conversion helper ─────────────────────────────────────────────────────

  /// Convert mutable OrderInternal to shared Order for API responses.
  public func toPublicOrder(internal : Types.OrderInternal) : Types.Order {
    {
      order_ref        = internal.order_ref;
      customer_name    = internal.customer_name;
      customer_email   = internal.customer_email;
      customer_phone   = internal.customer_phone;
      delivery_address = internal.delivery_address;
      notes            = internal.notes;
      items            = internal.items;
      subtotal         = internal.subtotal;
      delivery_charge  = internal.delivery_charge;
      total            = internal.total;
      delivery_type    = internal.delivery_type;
      status           = internal.status;
      created_at       = internal.created_at;
      ai_decision      = internal.ai_decision;
      ai_reasoning     = internal.ai_reasoning;
      payment_link     = internal.payment_link;
      shipping_partner = internal.shipping_partner;
      tracking_number  = internal.tracking_number;
      shipped_at       = internal.shipped_at;
      delivered_at     = internal.delivered_at;
    }
  };

  // ── Admin order operations ────────────────────────────────────────────────

  /// List all orders, optionally filtered by status string.
  public func listOrders(
    orders        : Map.Map<Text, Types.OrderInternal>,
    status_filter : ?Text
  ) : [Types.Order] {
    let result = List.empty<Types.Order>();
    for ((_, o) in orders.entries()) {
      let pub = toPublicOrder(o);
      let matched = switch (status_filter) {
        case null true;
        case (?sf) {
          switch (pub.status) {
            case (#Pending)   sf == "pending";
            case (#Verified)  sf == "verified";
            case (#Accepted)  sf == "accepted";
            case (#Paid)      sf == "paid";
            case (#Shipped)   sf == "shipped";
            case (#Delivered) sf == "delivered";
            case (#Rejected)  sf == "rejected";
          }
        };
      };
      if (matched) result.add(pub);
    };
    result.toArray()
  };

  /// Track a single order by ref (public, no auth).
  public func trackOrder(
    orders    : Map.Map<Text, Types.OrderInternal>,
    order_ref : Text
  ) : ?Types.Order {
    switch (orders.get(order_ref)) {
      case null null;
      case (?o) ?toPublicOrder(o);
    }
  };

  /// Accept an order (admin); generates a simulated payment link.
  public func acceptOrder(
    orders    : Map.Map<Text, Types.OrderInternal>,
    order_ref : Text
  ) : Types.SimpleResult {
    switch (orders.get(order_ref)) {
      case null { { ok = false; error = ?"Order not found" } };
      case (?o) {
        if (o.status != #Verified) {
          return { ok = false; error = ?"Order must be in Verified status to accept" };
        };
        let paymentLink = "https://pay.quickkirana.com/pay/" # order_ref;
        o.status       := #Accepted;
        o.payment_link := ?paymentLink;
        { ok = true; error = null }
      };
    }
  };

  /// Mark an order as shipped (admin).
  public func shipOrder(
    orders           : Map.Map<Text, Types.OrderInternal>,
    order_ref        : Text,
    shipping_partner : Text,
    tracking_number  : Text
  ) : Types.SimpleResult {
    switch (orders.get(order_ref)) {
      case null { { ok = false; error = ?"Order not found" } };
      case (?o) {
        if (o.status != #Paid) {
          return { ok = false; error = ?"Order must be in Paid status to ship" };
        };
        o.status          := #Shipped;
        o.shipping_partner := ?shipping_partner;
        o.tracking_number  := ?tracking_number;
        o.shipped_at       := ?Time.now();
        { ok = true; error = null }
      };
    }
  };

  /// Mark an order as delivered (admin).
  public func deliverOrder(
    orders    : Map.Map<Text, Types.OrderInternal>,
    order_ref : Text
  ) : Types.SimpleResult {
    switch (orders.get(order_ref)) {
      case null { { ok = false; error = ?"Order not found" } };
      case (?o) {
        if (o.status != #Shipped) {
          return { ok = false; error = ?"Order must be in Shipped status to deliver" };
        };
        o.status      := #Delivered;
        o.delivered_at := ?Time.now();
        { ok = true; error = null }
      };
    }
  };

  /// Reject an order (admin).
  public func rejectOrder(
    orders    : Map.Map<Text, Types.OrderInternal>,
    order_ref : Text,
    reason    : Text
  ) : Types.SimpleResult {
    switch (orders.get(order_ref)) {
      case null { { ok = false; error = ?"Order not found" } };
      case (?o) {
        o.status      := #Rejected;
        o.ai_reasoning := ?(reason); // reuse reasoning field for reject reason
        { ok = true; error = null }
      };
    }
  };

  // ── AI & analytics ────────────────────────────────────────────────────────

  /// Build context payload for fraud-detection AI call.
  public func buildFraudContext(
    orders    : Map.Map<Text, Types.OrderInternal>,
    products  : Map.Map<Nat, Types.Product>,
    order_ref : Text
  ) : Text {
    switch (orders.get(order_ref)) {
      case null { "{\"error\":\"order not found\"}" };
      case (?o) {
        let email = o.customer_email;
        let now = Time.now();
        let windowNs : Int = 86_400_000_000_000; // 24 hours

        // Collect recent orders from same email
        let recentOrders = orders.values()
          .filter(func(ord) {
            ord.customer_email == email and
            ord.order_ref != order_ref and
            (now - ord.created_at) < windowNs
          })
          .toArray();

        // Build items summary
        var itemsText = "[";
        var first = true;
        for (item in o.items.values()) {
          if (not first) itemsText #= ",";
          itemsText #= "{\"name\":\"" # item.name # "\",\"qty\":" # item.quantity.toText() # ",\"price\":" # item.price.toText() # "}";
          first := false;
        };
        itemsText #= "]";

        // Build stock summary for ordered items
        var stockText = "[";
        first := true;
        for (item in o.items.values()) {
          switch (products.get(item.product_id)) {
            case null {};
            case (?p) {
              if (not first) stockText #= ",";
              stockText #= "{\"name\":\"" # p.name # "\",\"stock\":" # p.stock_qty.toText() # ",\"min_qty\":" # p.min_qty.toText() # "}";
              first := false;
            };
          };
        };
        stockText #= "]";

        "{\"order_ref\":\"" # order_ref #
        "\",\"total\":" # o.total.toText() #
        ",\"delivery_type\":\"" # (switch (o.delivery_type) { case (#Delivery) "delivery"; case (#Pickup) "pickup" }) #
        "\",\"notes\":\"" # o.notes #
        "\",\"items\":" # itemsText #
        ",\"stock_levels\":" # stockText #
        ",\"recent_orders_from_email\":" # recentOrders.size().toText() # "}"
      };
    }
  };

  /// Apply AI fraud decision to an order.
  public func applyAiDecision(
    orders      : Map.Map<Text, Types.OrderInternal>,
    order_ref   : Text,
    decision    : Types.AiDecision,
    reasoning   : Text
  ) : () {
    switch (orders.get(order_ref)) {
      case null {};
      case (?o) {
        o.ai_decision  := ?decision;
        o.ai_reasoning := ?reasoning;
      };
    }
  };

  /// Build context payload for stock-analysis AI call.
  public func buildStockContext(
    products    : Map.Map<Nat, Types.Product>,
    orders      : Map.Map<Text, Types.OrderInternal>,
    lastSummary : ?Types.DailySummary
  ) : Text {
    let now = Time.now();
    let dayNs : Int = 86_400_000_000_000;

    // Today's orders
    let todayOrders = orders.values()
      .filter(func(o) { (now - o.created_at) < dayNs })
      .toArray();

    var todayOrdersText = "[";
    var first = true;
    for (o in todayOrders.values()) {
      if (not first) todayOrdersText #= ",";
      todayOrdersText #= "{\"ref\":\"" # o.order_ref # "\",\"total\":" # o.total.toText() # ",\"status\":\"" #
        (switch (o.status) {
          case (#Pending) "pending"; case (#Verified) "verified"; case (#Accepted) "accepted";
          case (#Paid) "paid"; case (#Shipped) "shipped"; case (#Delivered) "delivered"; case (#Rejected) "rejected";
        }) # "\"}";
      first := false;
    };
    todayOrdersText #= "]";

    // Product stock list
    var productsText = "[";
    first := true;
    for ((_, p) in products.entries()) {
      if (not first) productsText #= ",";
      productsText #= "{\"id\":" # p.id.toText() # ",\"name\":\"" # p.name # "\",\"stock\":" # p.stock_qty.toText() # ",\"min_qty\":" # p.min_qty.toText() # ",\"category\":\"" # p.category # "\"}";
      first := false;
    };
    productsText #= "]";

    let prevSummary = switch (lastSummary) {
      case null "null";
      case (?s) "\"" # s.summary_hindi # "\"";
    };

    "{\"today_orders\":" # todayOrdersText #
    ",\"products\":" # productsText #
    ",\"prev_summary\":" # prevSummary # "}"
  };

  /// Parse AI stock-analysis response and return a DailySummary (minimal parse).
  public func parseStockSummary(
    aiResponseJson : Text,
    date           : Text
  ) : Types.DailySummary {
    // Minimal implementation — store raw AI response as summary
    {
      date           = date;
      summary_hindi  = aiResponseJson;
      stock_alerts   = [];
      insights_hindi = "";
      generated_pos  = "";
      created_at     = Time.now();
    }
  };

  // ── Dashboard ─────────────────────────────────────────────────────────────

  /// Compute today's dashboard stats.
  public func getDashboard(
    orders   : Map.Map<Text, Types.OrderInternal>,
    products : Map.Map<Nat, Types.Product>
  ) : Types.DashboardResult {
    let now = Time.now();
    let dayNs : Int = 86_400_000_000_000;

    var totalOrdersToday  : Nat = 0;
    var totalRevenueToday : Nat = 0;
    var flaggedOrders     : Nat = 0;

    for ((_, o) in orders.entries()) {
      if ((now - o.created_at) < dayNs) {
        totalOrdersToday += 1;
        totalRevenueToday += o.total;
        switch (o.ai_decision) {
          case (?(#Flagged)) { flaggedOrders += 1 };
          case _ {};
        };
      };
    };

    var criticalStock : Nat = 0;
    for ((_, p) in products.entries()) {
      if (p.active and p.stock_qty <= p.min_qty) {
        criticalStock += 1;
      };
    };

    {
      total_orders_today  = totalOrdersToday;
      total_revenue_today = totalRevenueToday;
      flagged_orders      = flaggedOrders;
      critical_stock      = criticalStock;
    }
  };
};
