import Types "types/catalog-orders";
import SearchTypes "types/search";
import Lib "lib/catalog-orders";
import CatalogOrdersMixin "mixins/catalog-orders-api";
import SearchMixin "mixins/search-api";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Timer "mo:core/Timer";

actor {
  // ── Admin principal (set at deploy time; use anonymous as placeholder) ────
  let adminPrincipal : Principal = Principal.anonymous();

  // ── Persistent state ──────────────────────────────────────────────────────
  let products   : Map.Map<Nat, Types.Product>          = Map.empty();
  let orders     : Map.Map<Text, Types.OrderInternal>   = Map.empty();
  let otpStore   : Map.Map<Text, Types.OtpState>        = Map.empty();
  let rateLimits : Map.Map<Text, Types.RateLimitEntry>  = Map.empty();
  let summaries  : Map.Map<Text, Types.DailySummary>    = Map.empty();

  // ── Search cache ──────────────────────────────────────────────────────────
  let searchCache : Map.Map<Text, SearchTypes.SearchCacheEntry> = Map.empty();

  // Counters wrapped in single-element Lists so mixins can mutate them.
  let nextProductId : List.List<Nat> = List.singleton(1);
  let nextOrderSeq  : List.List<Nat> = List.singleton(1);

  // ── Seed product catalog on first deploy ──────────────────────────────────
  Lib.seedProducts(products, nextProductId);

  // ── Mixin composition ─────────────────────────────────────────────────────
  include CatalogOrdersMixin(
    adminPrincipal,
    products,
    orders,
    otpStore,
    rateLimits,
    summaries,
    nextProductId,
    nextOrderSeq
  );

  // ── Search mixin ──────────────────────────────────────────────────────────
  include SearchMixin(searchCache);

  // ── Daily cron: stock analysis at ~17:30 UTC (11 PM IST) ─────────────────
  // Fires every 24 hours. First execution is ~24h after deploy.
  ignore Timer.recurringTimer<system>(#seconds(86_400), func() : async () {
    ignore await runStockAnalysis();
  });
};
