import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AnalyzeStockResult,
  DashboardResult,
  Order,
  PlaceOrderResult,
  Product,
  ProductInput,
  ProductWithRelated,
  ResendOtpResult,
  SimpleResult,
  VerifyOtpResult,
} from "../backend.d.ts";
import type {
  GlobalProduct,
  GlobalSearchResult,
  PlaceOrderPayload,
  ProductUI,
} from "../types";

export const QUERY_KEYS = {
  products: ["products"] as const,
  product: (id: number) => ["products", id] as const,
  order: (ref: string) => ["order", ref] as const,
  adminOrders: (status: string | null) => ["admin-orders", status] as const,
  adminDashboard: ["admin-dashboard"] as const,
  globalSearch: (query: string, page: number) =>
    ["global-search", query, page] as const,
};

/** Convert backend Product (bigint fields) to frontend ProductUI (number fields) */
export function toProductUI(p: Product): ProductUI {
  return {
    id: Number(p.id),
    name: p.name,
    emoji: p.emoji,
    category: p.category,
    price: Number(p.price),
    description: p.description,
    stock_qty: Number(p.stock_qty),
    min_qty: Number(p.min_qty),
    active: p.active,
  };
}

// ─── Customer hooks ───────────────────────────────────────────────────────────

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ProductUI[]>({
    queryKey: QUERY_KEYS.products,
    queryFn: async () => {
      if (!actor) return [];
      const products = await actor.getProducts();
      return products.filter((p) => p.active).map(toProductUI);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ProductWithRelated | null>({
    queryKey: QUERY_KEYS.product(id),
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProduct(BigInt(id));
    },
    enabled: !!actor && !isFetching && id > 0,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<PlaceOrderResult, Error, PlaceOrderPayload>({
    mutationFn: async (payload) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.placeOrder(
        payload.name,
        payload.email,
        payload.phone,
        payload.address,
        payload.notes,
        payload.items.map((item) => ({
          product_id: BigInt(item.product_id),
          quantity: BigInt(item.quantity),
        })),
        payload.delivery_type,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products });
    },
  });
}

export function useVerifyOtp() {
  const { actor } = useActor(createActor);
  return useMutation<VerifyOtpResult, Error, { orderRef: string; otp: string }>(
    {
      mutationFn: async ({ orderRef, otp }) => {
        if (!actor) throw new Error("Actor not initialized");
        return actor.verifyOtp(orderRef, otp);
      },
    },
  );
}

export function useResendOtp() {
  const { actor } = useActor(createActor);
  return useMutation<ResendOtpResult, Error, { orderRef: string }>({
    mutationFn: async ({ orderRef }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.resendOtp(orderRef);
    },
  });
}

export function useTrackOrder(orderRef: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order | null>({
    queryKey: QUERY_KEYS.order(orderRef),
    queryFn: async () => {
      if (!actor) return null;
      return actor.trackOrder(orderRef);
    },
    enabled: !!actor && !isFetching && !!orderRef,
    refetchInterval: 30_000,
  });
}

// ─── Admin hooks ──────────────────────────────────────────────────────────────

export function useAdminGetOrders(statusFilter: string | null = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: QUERY_KEYS.adminOrders(statusFilter),
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetOrders(statusFilter);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });
}

export function useAdminGetDashboard() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DashboardResult | null>({
    queryKey: QUERY_KEYS.adminDashboard,
    queryFn: async () => {
      if (!actor) return null;
      return actor.adminGetDashboard();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useAdminAcceptOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<SimpleResult, Error, { orderRef: string }>({
    mutationFn: async ({ orderRef }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.adminAcceptOrder(orderRef);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });
}

export function useAdminRejectOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<SimpleResult, Error, { orderRef: string; reason: string }>(
    {
      mutationFn: async ({ orderRef, reason }) => {
        if (!actor) throw new Error("Actor not initialized");
        return actor.adminRejectOrder(orderRef, reason);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      },
    },
  );
}

export function useAdminShipOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<
    SimpleResult,
    Error,
    { orderRef: string; shippingPartner: string; trackingNumber: string }
  >({
    mutationFn: async ({ orderRef, shippingPartner, trackingNumber }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.adminShipOrder(orderRef, shippingPartner, trackingNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });
}

export function useAdminDeliverOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<SimpleResult, Error, { orderRef: string }>({
    mutationFn: async ({ orderRef }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.adminDeliverOrder(orderRef);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });
}

export function useAdminAnalyzeStock() {
  const { actor } = useActor(createActor);
  return useMutation<AnalyzeStockResult, Error>({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.adminAnalyzeStock();
    },
  });
}

export function useAdminAddProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, ProductInput>({
    mutationFn: async (product) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.adminAddProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products });
    },
  });
}

export function useAdminUpdateProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { id: number; active: boolean; stockQty?: number; price?: number }
  >({
    mutationFn: async ({ id, active, stockQty, price }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.adminUpdateProduct(
        BigInt(id),
        active,
        stockQty != null ? BigInt(stockQty) : null,
        price != null ? BigInt(price) : null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products });
    },
  });
}

// ─── Global product search (Open Food Facts) ─────────────────────────────────

function parseOpenFoodFactsProduct(
  raw: Record<string, unknown>,
): GlobalProduct {
  const getName = (): string => {
    const n =
      raw.product_name_en ?? raw.product_name ?? raw.abbreviated_product_name;
    return typeof n === "string" && n.trim() ? n.trim() : "Unknown Product";
  };
  const getBrand = (): string => {
    const b = raw.brands;
    return typeof b === "string" && b.trim() ? b.split(",")[0].trim() : "";
  };
  const getCategory = (): string => {
    const c = raw.categories;
    if (typeof c === "string" && c.trim()) {
      const parts = c.split(",");
      const last = parts[parts.length - 1].trim();
      return last.replace(/^en:/, "");
    }
    return "General";
  };
  return {
    id: typeof raw.id === "string" ? raw.id : String(raw.code ?? ""),
    name: getName(),
    brand: getBrand(),
    category: getCategory(),
    imageUrl:
      typeof raw.image_front_small_url === "string"
        ? raw.image_front_small_url
        : typeof raw.image_url === "string"
          ? raw.image_url
          : "",
    nutriscoreGrade:
      typeof raw.nutriscore_grade === "string"
        ? raw.nutriscore_grade.toUpperCase()
        : "",
    quantity: typeof raw.quantity === "string" ? raw.quantity : "",
    ingredientsText:
      typeof raw.ingredients_text_en === "string"
        ? raw.ingredients_text_en
        : typeof raw.ingredients_text === "string"
          ? raw.ingredients_text
          : "",
  };
}

export async function searchOpenFoodFacts(
  query: string,
  page = 1,
): Promise<GlobalSearchResult> {
  const params = new URLSearchParams({
    search_terms: query,
    search_simple: "1",
    action: "process",
    json: "1",
    page: String(page),
    page_size: "20",
    fields: [
      "id",
      "code",
      "product_name",
      "product_name_en",
      "brands",
      "categories",
      "image_front_small_url",
      "image_url",
      "nutriscore_grade",
      "quantity",
      "ingredients_text",
      "ingredients_text_en",
    ].join(","),
  });

  const res = await fetch(
    `https://world.openfoodfacts.org/cgi/search.pl?${params.toString()}`,
    { headers: { "User-Agent": "QuickKirana/1.0 (caffeine.ai)" } },
  );

  if (!res.ok) throw new Error(`Search failed: ${res.status}`);

  const data = (await res.json()) as {
    products?: Record<string, unknown>[];
    count?: number;
    page?: number;
    page_count?: number;
  };

  const products = (data.products ?? []).map(parseOpenFoodFactsProduct);

  return {
    products,
    total: data.count ?? 0,
    page: data.page ?? page,
    pageCount: data.page_count ?? 1,
  };
}

export function useSearchGlobalProducts(query: string, page = 1) {
  return useQuery<GlobalSearchResult>({
    queryKey: QUERY_KEYS.globalSearch(query, page),
    queryFn: () => searchOpenFoodFacts(query, page),
    enabled: query.trim().length >= 2,
    staleTime: 5 * 60 * 1000,
  });
}
