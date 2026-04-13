module {
  // ── Global product search types ──────────────────────────────────────────

  /// A product returned from the Open Food Facts global search.
  public type GlobalProduct = {
    id               : Text; // barcode / code
    name             : Text;
    brand            : Text;
    category         : Text;
    imageUrl         : Text;
    nutriscoreGrade  : Text;
    quantity         : Text;
    ingredientsText  : Text;
  };

  /// Paginated result set from a global product search.
  public type GlobalSearchResult = {
    products  : [GlobalProduct];
    total     : Nat;
    page      : Nat;
    pageCount : Nat;
  };

  /// Cache entry — stores result + timestamp for TTL check.
  public type SearchCacheEntry = {
    result     : GlobalSearchResult;
    cachedAt   : Int; // nanoseconds since epoch
  };
};
