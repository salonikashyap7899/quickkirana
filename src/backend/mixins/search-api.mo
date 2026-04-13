import Types "../types/search";
import Lib "../lib/search";
import Map "mo:core/Map";
import Text "mo:core/Text";

// Mixin for global product search via Open Food Facts API.
// Receives the search result cache as a state slice.
mixin (
  searchCache : Map.Map<Text, Types.SearchCacheEntry>
) {

  // ── IC management canister type (HTTP outcalls) ───────────────────────────
  type HttpHeader  = { name : Text; value : Text };
  type HttpRequest = {
    url               : Text;
    method            : { #get; #post; #head };
    body              : ?Blob;
    headers           : [HttpHeader];
    max_response_bytes : ?Nat64;
    transform         : ?{
      function : shared ({
        response : { status : Nat; headers : [HttpHeader]; body : Blob };
        context  : Blob;
      }) -> async { status : Nat; headers : [HttpHeader]; body : Blob };
      context : Blob;
    };
  };
  type HttpResponse = { status : Nat; headers : [HttpHeader]; body : Blob };

  let IC = actor "aaaaa-aa" : actor {
    http_request : HttpRequest -> async HttpResponse;
  };

  // ── Public search endpoint ────────────────────────────────────────────────

  /// Search for products globally via the Open Food Facts API.
  /// Results are cached for 1 hour per query+page combination.
  public func searchGlobalProducts(
    searchQuery : Text,
    page        : Nat
  ) : async { #ok : Types.GlobalSearchResult; #err : Text } {
    // Clamp page to at least 1
    let effectivePage : Nat = if (page == 0) 1 else page;
    let key = Lib.cacheKey(searchQuery, effectivePage);

    // Return cached result if fresh
    switch (Lib.getCached(searchCache, key)) {
      case (?cached) { return #ok cached };
      case null {};
    };

    // Build Open Food Facts search URL
    // Encode spaces as + for the query parameter
    let encodedQuery = searchQuery.replace(#char ' ', "+");
    let url =
      "https://world.openfoodfacts.org/cgi/search.pl" #
      "?search_terms=" # encodedQuery #
      "&page=" # effectivePage.toText() #
      "&page_size=20" #
      "&action=process" #
      "&json=1" #
      "&fields=code,_id,product_name,product_name_en,generic_name,brands,categories,image_front_url,nutriscore_grade,quantity,ingredients_text";

    try {
      let response = await IC.http_request({
        url;
        method            = #get;
        body              = null;
        headers           = [
          { name = "Accept";     value = "application/json" },
          { name = "User-Agent"; value = "QuickKirana/1.0 (ICP canister)" },
        ];
        max_response_bytes = ?200_000;
        transform          = null;
      });

      if (response.status == 200) {
        let bodyText = switch (response.body.decodeUtf8()) {
          case null { return #err "Failed to decode API response" };
          case (?t) t;
        };
        let result = Lib.parseSearchResponse(bodyText, effectivePage);
        Lib.putCache(searchCache, key, result);
        #ok result
      } else {
        #err ("Open Food Facts API returned status " # response.status.toText())
      };
    } catch (_) {
      #err "HTTP outcall failed — Open Food Facts API unreachable"
    };
  };
};
