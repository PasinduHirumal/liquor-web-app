import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Modal, Input, Button, Spin, Alert, Empty } from "antd";
import CloseOutlined from "@ant-design/icons/es/icons/CloseOutlined";
import { axiosInstance } from "../lib/axios";
import LiquorProductCard from "./LiquorProductCard";
import OtherProductCard from "./OtherProductCard";
import debounce from "lodash/debounce";

const SearchModal = ({ open, onClose }) => {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchSearchResults = useCallback(async (value) => {
    if (!value.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.get("/search/all", {
        params: {
          q: value,
          is_active: true,
          is_in_stock: true,
          multiWord: true
        }
      });

      if (response.data.success) {
        setSearchResults(response.data.data || []);
      } else {
        setError(response.data.message || "Search failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to search products");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  }, []);

  // Debounced search function
  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        fetchSearchResults(value);
      }, 500),
    [fetchSearchResults]
  );

  // Trigger search automatically when searchTerm changes
  useEffect(() => {
    debouncedSearch(searchTerm);
    return () => {
      debouncedSearch.cancel(); // Cleanup on unmount
    };
  }, [searchTerm, debouncedSearch]);

  const handleClear = () => {
    setSearchTerm("");
    setSearchResults([]);
    setError(null);
    setHasSearched(false);
  };

  useEffect(() => {
    if (!open) {
      // Reset state when modal closes
      handleClear();
    }
  }, [open]);

  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      if (open) {
        onClose();
      }
    }
  }, [location.pathname, open, onClose]);

  return (
    <Modal
      title={
        <div className="d-flex align-items-center justify-content-between gap-2 w-100">
          <span style={{ color: "#fff", fontWeight: "bold", fontSize: "1.05rem" }}>
            Search Products
          </span>
          <Button
            type="text"
            aria-label="Close search"
            icon={<CloseOutlined style={{ color: "#fff", fontSize: "16px" }} />}
            onClick={onClose}
            style={{
              color: "#fff",
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              borderRadius: "8px",
              width: "34px",
              height: "34px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          />
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      closable={false}
      maskClosable={true}
      keyboard={true}
      zIndex={1400}
      style={{
        top: 16,
        maxWidth: "95vw",
        margin: "0 auto",
        paddingBottom: 16,
      }}
      width="min(1100px, 95vw)"
      styles={{
        header: {
          backgroundColor: "#010524ff",
          color: "#fff",
          borderBottom: "1px solid #1c1f2b",
          padding: "12px 16px",
          marginBottom: 0,
        },
        content: {
          backgroundColor: "#010524ff",
          padding: 0,
          overflow: "hidden",
          border: "1px solid #1c1f2b",
        },
        body: {
          padding: 0,
          display: "flex",
          flexDirection: "column",
          maxHeight: "calc(100vh - 150px)"
        }
      }}
    >
      {/* Search Input */}
      <div style={{ padding: "12px 16px", borderBottom: "1px solid #1c1f2b" }}>
        <Input
          autoFocus
          placeholder="Search for products..."
          size="large"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          allowClear
          onClear={handleClear}
          style={{
            backgroundColor: "#fff",
            border: "1px solid #1c1f2b",
            color: "#1c1f2b"
          }}
        />
      </div>

      {/* Results Area */}
      <div style={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      }}>
        {loading && (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <Spin size="large" />
            <p style={{ color: "#fff", marginTop: "16px" }}>Searching...</p>
          </div>
        )}

        {error && (
          <Alert
            message="Error"
            description={error}
            type="error"
            closable
            onClose={() => setError(null)}
            style={{ margin: "16px" }}
          />
        )}

        {hasSearched && !loading && searchResults.length === 0 && (
          <Empty
            description={<span style={{ color: "#d1d5db" }}>No products found</span>}
            imageStyle={{ height: 60 }}
            style={{ color: "#fff", margin: "40px 16px" }}
          />
        )}

        {!loading && searchResults.length > 0 && (
          <>
            <div style={{
              color: "#fff",
              marginBottom: "8px",
              padding: "10px 16px",
              borderBottom: "1px solid #1c1f2b"
            }}>
              Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''}
            </div>

            {/* Scrollable product list */}
            <div
              className="overflow-auto"
              style={{
                flex: 1,
                minHeight: 0,
                padding: "8px 8px 16px"
              }}
            >
              <div className="row g-3 m-0">
                {searchResults.map((product) => (
                  <React.Fragment key={product.id || product.product_id}>
                    {product.is_liquor ? (
                      <LiquorProductCard product={product} />
                    ) : (
                      <OtherProductCard product={product} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default SearchModal;
