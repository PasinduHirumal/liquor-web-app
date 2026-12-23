import React, { useEffect, useState, useCallback, useMemo } from "react";
import { FaTimes } from "react-icons/fa";
import { axiosInstance } from "../lib/axios";
import LiquorProductCard from "../common/LiquorProductCard";
import debounce from "lodash/debounce";

const LiquorAll = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    is_active: "true",
    is_in_stock: "true",
    categoryId: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Fetch categories only once
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await axiosInstance.get("/categories/getAll");
        const activeCategories = (res.data.data || []).filter(
          cat => cat.is_active && cat.is_liquor
        );
        setCategories(activeCategories);
      } catch (err) {
        console.error("Category fetch error:", err);
        setError(err.message || "Failed to fetch categories");
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products with filters (without search)
  const fetchProductsWithFilters = useCallback(async (activeFilters) => {
    try {
      setLoadingProducts(true);
      const params = {
        is_liquor: true,
        is_active: activeFilters.is_active === "true",
        is_in_stock: activeFilters.is_in_stock === "true",
      };
      if (activeFilters.categoryId) {
        params.category_id = activeFilters.categoryId;
      }

      const res = await axiosInstance.get("/products/getAll", { params });
      setProducts(res.data.data || []);
    } catch (err) {
      console.error("Product fetch error:", err);
      setError(err.message || "Failed to fetch products");
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  // Debounced search function with multi-word detection
  const debouncedSearch = useMemo(
    () =>
      debounce(async (searchValue, activeFilters) => {
        if (!searchValue.trim()) {
          fetchProductsWithFilters(activeFilters);
          return;
        }

        try {
          setIsSearching(true);

          // Detect if search term has multiple words
          const isMultiWord = searchValue.trim().split(/\s+/).length > 1;

          const params = {
            q: searchValue,
            multiWord: isMultiWord,
            is_liquor: true,
            is_active: activeFilters.is_active === "true",
            is_in_stock: activeFilters.is_in_stock === "true",
          };

          if (activeFilters.categoryId) {
            params.category_id = activeFilters.categoryId;
          }

          const res = await axiosInstance.get("/products/search/feed", { params });
          setProducts(res.data.data || []);
        } catch (err) {
          console.error("Search error:", err);
          setError(err.message || "Failed to search products");
        } finally {
          setIsSearching(false);
        }
      }, 500),
    [fetchProductsWithFilters]
  );

  // Fetch products when filters change
  useEffect(() => {
    if (searchTerm.trim()) {
      debouncedSearch(searchTerm, filters);
    } else {
      fetchProductsWithFilters(filters);
    }
    return () => {
      debouncedSearch.cancel();
    };
  }, [filters, searchTerm, debouncedSearch, fetchProductsWithFilters]);

  const handleCategoryClick = (categoryId) => {
    setFilters(prev => ({
      ...prev,
      categoryId: prev.categoryId === categoryId ? "" : categoryId,
    }));
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="container-fluid px-3 px-md-4 py-3" style={{ backgroundColor: "#010524ff", minHeight: "100vh" }}>
      <div className="mb-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-3 mb-3">
          <h2 className="text-white mb-0">Liquor Products</h2>

          {/* Search Bar */}
          <div style={{ width: "100%", maxWidth: "320px" }}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search liquor products..."
                value={searchTerm}
                onChange={handleSearchChange}
                style={{
                  backgroundColor: "#ffffffff",
                  color: "#000000ff",
                  border: "1px solid #1c1f2b",
                }}
              />
              {searchTerm && (
                <button
                  className="btn btn-light border"
                  type="button"
                  aria-label="Clear search"
                  onClick={clearSearch}
                  style={{
                    borderColor: "#1c1f2b",
                    color: "#111827",
                  }}
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter */}
        {!loadingCategories && (
          <div className="overflow-auto pb-2">
            <div className="d-flex flex-nowrap gap-3">

              {/* All button */}
              <div
                className={`border border-primary category-pill ${!filters.categoryId ? "active" : ""}`}
                onClick={() => handleCategoryClick("")}
                style={{
                  cursor: "pointer",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  backgroundColor: !filters.categoryId ? "#1976d2" : "#f0f0f0",
                  color: !filters.categoryId ? "white" : "inherit",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <span>All</span>
              </div>

              {/* Category buttons */}
              {categories.map((category) => (
                <div
                  key={category.category_id}
                  className={`border border-primary category-pill ${filters.categoryId === category.category_id ? "active" : ""
                    }`}
                  onClick={() => handleCategoryClick(category.category_id)}
                  style={{
                    cursor: "pointer",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    backgroundColor:
                      filters.categoryId === category.category_id
                        ? "#1976d2"
                        : "#f0f0f0",
                    color:
                      filters.categoryId === category.category_id
                        ? "white"
                        : "inherit",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {category.icon && (
                    <img
                      src={category.icon}
                      alt={category.name}
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginRight: "8px",
                      }}
                    />
                  )}
                  <span>{category.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Search Status */}
      {searchTerm && (
        <div className="mb-3">
          <span className="text-white">
            Searching for: "{searchTerm}"
            <button
              className="btn btn-link text-white p-0 ms-2"
              onClick={clearSearch}
              style={{ textDecoration: 'none' }}
            >
              <small>Clear</small>
            </button>
          </span>
        </div>
      )}

      {/* Products Grid */}
      {isSearching || loadingProducts ? (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
          <div className="spinner-border text-white" role="status" />
          <span className="ms-2 text-white">
            {isSearching ? "Searching..." : "Loading products..."}
          </span>
        </div>
      ) : error ? (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      ) : (
        <div className="row g-3 g-md-4">
          {products.length > 0 ? (
            products.map((product) => (
              <LiquorProductCard
                key={product.product_id}
                product={product}
              />
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-info" role="alert">
                {searchTerm
                  ? `No products found for "${searchTerm}" with the current filters.`
                  : "No products match the current filters."
                }
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LiquorAll;