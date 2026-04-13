export type Language = "en" | "hi";

export interface Translations {
  app: {
    title: string;
    tagline: string;
  };
  nav: {
    home: string;
    cart: string;
    categories: string;
    search: string;
    account: string;
    language: string;
    deliverTo: string;
    location: string;
  };
  catalog: {
    search: string;
    all: string;
    noProducts: string;
    addToCart: string;
    outOfStock: string;
    inStock: string;
    filterBy: string;
  };
  product: {
    notFound: string;
  };
  cart: {
    title: string;
    empty: string;
    checkout: string;
    items: string;
    clear: string;
    continueShopping: string;
  };
  checkout: {
    title: string;
    delivery: string;
    pickup: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    notes: string;
    placeOrder: string;
    subtotal: string;
    deliveryCharge: string;
    total: string;
    free: string;
    orderSummary: string;
    deliveryMode: string;
    placing: string;
    addItemsHint: string;
  };
  otp: {
    title: string;
    subtitle: string;
    verify: string;
    resend: string;
    resendIn: string;
    seconds: string;
    verifying: string;
    checkEmail: string;
  };
  tracking: {
    title: string;
    statuses: {
      pending: string;
      verified: string;
      accepted: string;
      paid: string;
      shipped: string;
      delivered: string;
      rejected: string;
    };
    payNow: string;
    shipping: string;
    trackingNumber: string;
    partner: string;
    orderRef: string;
    placedOn: string;
    enterRef: string;
    track: string;
    customer: string;
  };
  errors: {
    orderFailed: string;
    otpInvalid: string;
    otpExpired: string;
    networkError: string;
    required: string;
    invalidPhone: string;
    invalidEmail: string;
  };
  categories: {
    Grocery: string;
    Dairy: string;
    Snacks: string;
    Beverages: string;
    Household: string;
  };
  search: {
    title: string;
    placeholder: string;
    globalSearch: string;
    storeSearch: string;
    noResults: string;
    searching: string;
    resultsFor: string;
    addToStore: string;
    nutriScore: string;
    brand: string;
    category: string;
    loadMore: string;
    typeToSearch: string;
  };
  admin: {
    title: string;
    dashboard: string;
    orders: string;
    products: string;
    stock: string;
    settings: string;
    login: string;
    logout: string;
    email: string;
    password: string;
    totalOrdersToday: string;
    revenueToday: string;
    flaggedOrders: string;
    criticalStock: string;
    acceptOrder: string;
    rejectOrder: string;
    shipOrder: string;
    deliverOrder: string;
    analyzeStock: string;
    addProduct: string;
    updateProduct: string;
    rejectReason: string;
    shippingPartner: string;
    trackingNumber: string;
    allOrders: string;
    filterStatus: string;
    noOrders: string;
    stockInsights: string;
    runAnalysis: string;
    analyzing: string;
    loginRequired: string;
    loginPrompt: string;
  };
  delivery: {
    banner: string;
    bannerSub: string;
    minutes: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    app: {
      title: "QuickKirana",
      tagline: "Apni Dukaan, Apna Hisaab",
    },
    nav: {
      home: "Home",
      cart: "Cart",
      categories: "Categories",
      search: "Search",
      account: "Account",
      language: "हिंदी",
      deliverTo: "Deliver to",
      location: "Select Location",
    },
    catalog: {
      search: "Search products...",
      all: "All",
      noProducts: "No products found",
      addToCart: "ADD",
      outOfStock: "Out of Stock",
      inStock: "In Stock",
      filterBy: "Filter by category",
    },
    product: {
      notFound: "Product not found",
    },
    cart: {
      title: "Your Cart",
      empty: "Your cart is empty",
      checkout: "Checkout",
      items: "items",
      clear: "Clear Cart",
      continueShopping: "Continue Shopping",
    },
    checkout: {
      title: "Checkout",
      delivery: "Home Delivery",
      pickup: "Self Pickup",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      address: "Delivery Address",
      notes: "Special Instructions",
      placeOrder: "Place Order",
      subtotal: "Subtotal",
      deliveryCharge: "Delivery Charge",
      total: "Total",
      free: "FREE",
      orderSummary: "Order Summary",
      deliveryMode: "Delivery Mode",
      placing: "Placing Order...",
      addItemsHint: "Add some items to continue",
    },
    otp: {
      title: "Verify OTP",
      subtitle: "Enter the 6-digit code sent to your email",
      verify: "Verify",
      resend: "Resend OTP",
      resendIn: "Resend in",
      seconds: "seconds",
      verifying: "Verifying...",
      checkEmail: "Check your inbox for the OTP",
    },
    tracking: {
      title: "Order Tracking",
      statuses: {
        pending: "Pending",
        verified: "Verified",
        accepted: "Accepted",
        paid: "Paid",
        shipped: "Shipped",
        delivered: "Delivered",
        rejected: "Rejected",
      },
      payNow: "Pay Now",
      shipping: "Shipping Details",
      trackingNumber: "Tracking Number",
      partner: "Shipping Partner",
      orderRef: "Order Reference",
      placedOn: "Placed on",
      enterRef: "Enter order reference to track",
      track: "Track Order",
      customer: "Customer",
    },
    errors: {
      orderFailed: "Failed to place order",
      otpInvalid: "Invalid OTP",
      otpExpired: "OTP expired",
      networkError: "Network error",
      required: "This field is required",
      invalidPhone: "Enter a valid 10-digit phone number",
      invalidEmail: "Enter a valid email address",
    },
    categories: {
      Grocery: "Grocery",
      Dairy: "Dairy",
      Snacks: "Snacks",
      Beverages: "Beverages",
      Household: "Household",
    },
    search: {
      title: "Search Products",
      placeholder: "Search millions of products worldwide...",
      globalSearch: "Global Search",
      storeSearch: "Our Store",
      noResults: "No products found",
      searching: "Searching...",
      resultsFor: "Results for",
      addToStore: "Add to Store",
      nutriScore: "Nutri-Score",
      brand: "Brand",
      category: "Category",
      loadMore: "Load More",
      typeToSearch: "Type at least 2 characters to search",
    },
    admin: {
      title: "Admin Dashboard",
      dashboard: "Dashboard",
      orders: "Orders",
      products: "Products",
      stock: "Stock Analysis",
      settings: "Settings",
      login: "Login",
      logout: "Logout",
      email: "Admin Email",
      password: "Password",
      totalOrdersToday: "Orders Today",
      revenueToday: "Revenue Today",
      flaggedOrders: "Flagged Orders",
      criticalStock: "Critical Stock",
      acceptOrder: "Accept",
      rejectOrder: "Reject",
      shipOrder: "Mark Shipped",
      deliverOrder: "Mark Delivered",
      analyzeStock: "Analyze Stock",
      addProduct: "Add Product",
      updateProduct: "Update Product",
      rejectReason: "Rejection Reason",
      shippingPartner: "Shipping Partner",
      trackingNumber: "Tracking Number",
      allOrders: "All Orders",
      filterStatus: "Filter by Status",
      noOrders: "No orders found",
      stockInsights: "AI Stock Insights",
      runAnalysis: "Run AI Analysis",
      analyzing: "Analyzing...",
      loginRequired: "Admin Login Required",
      loginPrompt: "Enter your admin credentials to access the dashboard",
    },
    delivery: {
      banner: "10 min delivery",
      bannerSub: "Fastest delivery in your area",
      minutes: "mins",
    },
  },
  hi: {
    app: {
      title: "QuickKirana",
      tagline: "आपकी दुकान, आपका हिसाब",
    },
    nav: {
      home: "होम",
      cart: "कार्ट",
      categories: "कैटेगरी",
      search: "खोजें",
      account: "अकाउंट",
      language: "English",
      deliverTo: "डिलीवरी",
      location: "लोकेशन चुनें",
    },
    catalog: {
      search: "उत्पाद खोजें...",
      all: "सब",
      noProducts: "कोई उत्पाद नहीं मिला",
      addToCart: "जोड़ें",
      outOfStock: "स्टॉक नहीं",
      inStock: "उपलब्ध",
      filterBy: "श्रेणी से फ़िल्टर करें",
    },
    product: {
      notFound: "उत्पाद नहीं मिला",
    },
    cart: {
      title: "आपका कार्ट",
      empty: "कार्ट खाली है",
      checkout: "चेकआउट",
      items: "आइटम",
      clear: "कार्ट साफ़ करें",
      continueShopping: "खरीदारी जारी रखें",
    },
    checkout: {
      title: "चेकआउट",
      delivery: "होम डिलीवरी",
      pickup: "खुद लेना",
      name: "पूरा नाम",
      email: "ईमेल",
      phone: "फ़ोन",
      address: "डिलीवरी पता",
      notes: "विशेष निर्देश",
      placeOrder: "ऑर्डर दें",
      subtotal: "उपकुल",
      deliveryCharge: "डिलीवरी शुल्क",
      total: "कुल",
      free: "मुफ़्त",
      orderSummary: "ऑर्डर सारांश",
      deliveryMode: "डिलीवरी मोड",
      placing: "ऑर्डर दे रहे हैं...",
      addItemsHint: "जारी रखने के लिए कुछ आइटम जोड़ें",
    },
    otp: {
      title: "OTP सत्यापित करें",
      subtitle: "अपने ईमेल पर भेजा गया 6-अंकीय कोड दर्ज करें",
      verify: "सत्यापित करें",
      resend: "OTP फिर से भेजें",
      resendIn: "भेजें",
      seconds: "सेकंड",
      verifying: "सत्यापित हो रहा है...",
      checkEmail: "OTP के लिए अपना इनबॉक्स जांचें",
    },
    tracking: {
      title: "ऑर्डर ट्रैकिंग",
      statuses: {
        pending: "लंबित",
        verified: "सत्यापित",
        accepted: "स्वीकृत",
        paid: "भुगतान हो गया",
        shipped: "भेज दिया",
        delivered: "पहुँच गया",
        rejected: "अस्वीकृत",
      },
      payNow: "अभी भुगतान करें",
      shipping: "शिपिंग विवरण",
      trackingNumber: "ट्रैकिंग नंबर",
      partner: "शिपिंग पार्टनर",
      orderRef: "ऑर्डर संदर्भ",
      placedOn: "दिनांक",
      enterRef: "ट्रैक करने के लिए ऑर्डर संदर्भ दर्ज करें",
      track: "ट्रैक करें",
      customer: "ग्राहक",
    },
    errors: {
      orderFailed: "ऑर्डर विफल",
      otpInvalid: "गलत OTP",
      otpExpired: "OTP समाप्त हो गई",
      networkError: "नेटवर्क त्रुटि",
      required: "यह फ़ील्ड आवश्यक है",
      invalidPhone: "10 अंकों का वैध फ़ोन नंबर दर्ज करें",
      invalidEmail: "वैध ईमेल पता दर्ज करें",
    },
    categories: {
      Grocery: "किराना",
      Dairy: "डेयरी",
      Snacks: "स्नैक्स",
      Beverages: "पेय पदार्थ",
      Household: "घरेलू",
    },
    search: {
      title: "उत्पाद खोजें",
      placeholder: "दुनियाभर के लाखों उत्पाद खोजें...",
      globalSearch: "ग्लोबल खोज",
      storeSearch: "हमारी दुकान",
      noResults: "कोई उत्पाद नहीं मिला",
      searching: "खोज रहे हैं...",
      resultsFor: "परिणाम:",
      addToStore: "दुकान में जोड़ें",
      nutriScore: "न्यूट्री-स्कोर",
      brand: "ब्रांड",
      category: "श्रेणी",
      loadMore: "और लोड करें",
      typeToSearch: "खोजने के लिए कम से कम 2 अक्षर लिखें",
    },
    admin: {
      title: "एडमिन डैशबोर्ड",
      dashboard: "डैशबोर्ड",
      orders: "ऑर्डर",
      products: "उत्पाद",
      stock: "स्टॉक विश्लेषण",
      settings: "सेटिंग्स",
      login: "लॉगिन",
      logout: "लॉगआउट",
      email: "एडमिन ईमेल",
      password: "पासवर्ड",
      totalOrdersToday: "आज के ऑर्डर",
      revenueToday: "आज की आमदनी",
      flaggedOrders: "संदिग्ध ऑर्डर",
      criticalStock: "कम स्टॉक",
      acceptOrder: "स्वीकृत करें",
      rejectOrder: "अस्वीकृत करें",
      shipOrder: "शिप करें",
      deliverOrder: "डिलीवर करें",
      analyzeStock: "स्टॉक जांचें",
      addProduct: "उत्पाद जोड़ें",
      updateProduct: "उत्पाद अपडेट करें",
      rejectReason: "अस्वीकृति कारण",
      shippingPartner: "शिपिंग पार्टनर",
      trackingNumber: "ट्रैकिंग नंबर",
      allOrders: "सभी ऑर्डर",
      filterStatus: "स्टेटस से फ़िल्टर",
      noOrders: "कोई ऑर्डर नहीं",
      stockInsights: "AI स्टॉक जानकारी",
      runAnalysis: "AI विश्लेषण करें",
      analyzing: "विश्लेषण हो रहा है...",
      loginRequired: "एडमिन लॉगिन आवश्यक",
      loginPrompt: "डैशबोर्ड एक्सेस करने के लिए एडमिन क्रेडेंशियल दर्ज करें",
    },
    delivery: {
      banner: "10 मिनट डिलीवरी",
      bannerSub: "आपके क्षेत्र में सबसे तेज़ डिलीवरी",
      minutes: "मिनट",
    },
  },
};

export default translations;
