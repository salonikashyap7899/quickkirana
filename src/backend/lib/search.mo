import Types "../types/search";
import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

module {

  // ── Cache TTL ─────────────────────────────────────────────────────────────
  // 1 hour in nanoseconds
  let CACHE_TTL_NS : Int = 3_600_000_000_000;

  // ── Cache helpers ─────────────────────────────────────────────────────────

  /// Return a cached search result if still valid, or null if expired/absent.
  public func getCached(
    cache    : Map.Map<Text, Types.SearchCacheEntry>,
    key      : Text
  ) : ?Types.GlobalSearchResult {
    switch (cache.get(key)) {
      case null null;
      case (?entry) {
        let age = Time.now() - entry.cachedAt;
        if (age < CACHE_TTL_NS) {
          ?entry.result
        } else {
          cache.remove(key);
          null
        };
      };
    }
  };

  /// Store a search result in the cache keyed by query:page.
  public func putCache(
    cache  : Map.Map<Text, Types.SearchCacheEntry>,
    key    : Text,
    result : Types.GlobalSearchResult
  ) {
    cache.add(key, { result = result; cachedAt = Time.now() });
  };

  /// Build the cache key from query + page.
  public func cacheKey(searchQuery : Text, page : Nat) : Text {
    searchQuery # ":" # page.toText()
  };

  // ── JSON parsing ──────────────────────────────────────────────────────────

  /// Parse the Open Food Facts search API JSON response into a GlobalSearchResult.
  public func parseSearchResponse(
    json : Text,
    page : Nat
  ) : Types.GlobalSearchResult {
    let total     = extractJsonNat(json, "count");
    let pageSize  : Nat = 20;
    let pageCount : Nat = if (total == 0) 0 else (total + pageSize - 1) / pageSize;
    let products  = parseProductArray(json);
    { products; total; page; pageCount }
  };

  // ── Internal: text utilities ──────────────────────────────────────────────

  func indexOfChar(t : Text, target : Char) : ?Nat {
    var i = 0;
    for (ch in t.toIter()) {
      if (ch == target) { return ?i };
      i += 1;
    };
    null
  };

  let DQUOTE : Char = '\"';

  func indexOfSubtext(haystack : Text, needle : Text) : ?Nat {
    let hLen = haystack.size();
    let nLen = needle.size();
    if (nLen == 0) return ?0;
    if (nLen > hLen) return null;
    let hChars = haystack.toArray();
    let nChars = needle.toArray();
    var i = 0;
    label outer while (i + nLen <= hLen) {
      var matched = true;
      var j = 0;
      label inner while (j < nLen) {
        if (hChars[i + j] != nChars[j]) {
          matched := false;
          break inner;
        };
        j += 1;
      };
      if (matched) return ?i;
      i += 1;
    };
    null
  };

  func textTake(t : Text, n : Nat) : Text {
    Text.fromIter(t.toIter().take(n))
  };

  func textDrop(t : Text, n : Nat) : Text {
    Text.fromIter(t.toIter().drop(n))
  };

  // ── Internal: JSON field extractors ──────────────────────────────────────

  func extractJsonString(json : Text, key : Text) : Text {
    let needle = "\"" # key # "\":\"";
    switch (indexOfSubtext(json, needle)) {
      case null "";
      case (?start) {
        let rest = textDrop(json, start + needle.size());
        switch (indexOfChar(rest, DQUOTE)) {
          case null rest;
          case (?end) textTake(rest, end);
        };
      };
    }
  };

  func extractJsonNat(json : Text, key : Text) : Nat {
    let needle = "\"" # key # "\":";
    switch (indexOfSubtext(json, needle)) {
      case null 0;
      case (?start) {
        let rest = textDrop(json, start + needle.size());
        var digits = "";
        label scan for (ch in rest.toIter()) {
          if (ch >= '0' and ch <= '9') {
            digits #= Text.fromChar(ch);
          } else {
            break scan;
          };
        };
        switch (Nat.fromText(digits)) { case (?n) n; case null 0 };
      };
    }
  };

  // ── Internal: product array parser ───────────────────────────────────────

  func parseProductArray(json : Text) : [Types.GlobalProduct] {
    let arrayMarker = "\"products\":[";
    let start = switch (indexOfSubtext(json, arrayMarker)) {
      case null { return [] };
      case (?s)  s + arrayMarker.size();
    };
    let arrayText = textDrop(json, start);
    let chars     = arrayText.toArray();
    let total     = chars.size();
    let result    = List.empty<Types.GlobalProduct>();

    var depth              = 0;
    var objStart           = 0;
    var inObj              = false;
    var inString           = false;
    var prevWasBackslash   = false;
    var i                  = 0;
    var hitArrayEnd        = false;

    while (i < total and not hitArrayEnd) {
      let ch = chars[i];
      if (inString) {
        if (prevWasBackslash) {
          prevWasBackslash := false;
        } else if (ch == '\\') {
          prevWasBackslash := true;
        } else if (ch == DQUOTE) {
          inString := false;
        };
      } else {
        if (ch == DQUOTE) {
          inString := true;
        } else if (ch == '{') {
          if (depth == 0) {
            objStart := i;
            inObj    := true;
          };
          depth += 1;
        } else if (ch == '}') {
          if (depth > 0) {
            depth -= 1;
            if (depth == 0 and inObj) {
              let len    = i - objStart + 1;
              let objText = Text.fromIter(chars.values().drop(objStart).take(len));
              result.add(parseProduct(objText));
              inObj := false;
            };
          };
        } else if (ch == ']' and depth == 0) {
          hitArrayEnd := true;
        };
      };
      i += 1;
    };

    result.toArray()
  };

  func parseProduct(obj : Text) : Types.GlobalProduct {
    let rawName = extractJsonString(obj, "product_name");
    let name    = if (rawName != "") rawName else {
      let n2 = extractJsonString(obj, "product_name_en");
      if (n2 != "") n2 else extractJsonString(obj, "generic_name")
    };
    let brand           = extractJsonString(obj, "brands");
    let rawCat          = extractJsonString(obj, "categories");
    let category        = switch (indexOfChar(rawCat, ',')) {
      case null rawCat;
      case (?i) textTake(rawCat, i);
    };
    let imageUrl        = extractJsonString(obj, "image_front_url");
    let nutriscoreGrade = extractJsonString(obj, "nutriscore_grade");
    let quantity        = extractJsonString(obj, "quantity");
    let ingredientsText = extractJsonString(obj, "ingredients_text");
    let rawId           = extractJsonString(obj, "code");
    let id              = if (rawId != "") rawId else extractJsonString(obj, "_id");

    {
      id              = id;
      name            = if (name == "") "Unknown Product" else name;
      brand;
      category;
      imageUrl;
      nutriscoreGrade;
      quantity;
      ingredientsText;
    }
  };
};
