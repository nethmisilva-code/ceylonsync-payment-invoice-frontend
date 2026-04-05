import { useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderForm, setOrderForm] = useState({
    customerName: "Nethmi Silva",
    quantity: 1,
  });

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e3eadf",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 14px 30px rgba(0, 0, 0, 0.05)",
  };

  const primaryButton = {
    padding: "11px 18px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #5c8d4d, #6f9b61)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    boxShadow: "0 10px 20px rgba(92, 141, 77, 0.18)",
  };

  const secondaryButton = {
    padding: "11px 18px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #b7893c, #c99b4d)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    boxShadow: "0 10px 20px rgba(183, 137, 60, 0.18)",
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 14px",
    borderRadius: "14px",
    border: "1px solid #d8e2d3",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
    background: "#fcfffb",
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data.data || []);
      toast.success("Products loaded successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const seedProduct = async () => {
    try {
      const res = await api.post("/products/seed");
      toast.success(res.data.message || "Dummy product ready");
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to seed product");
    }
  };

  const openOrderModal = (product) => {
    setSelectedProduct(product);
    setOrderForm({
      customerName: "Nethmi Silva",
      quantity: 1,
    });
    setOrderModalOpen(true);
  };

  const closeOrderModal = () => {
    setOrderModalOpen(false);
    setSelectedProduct(null);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!orderForm.customerName.trim()) {
      toast.error("Customer name is required");
      return;
    }

    if (!orderForm.quantity || Number(orderForm.quantity) < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }

    try {
      const res = await api.post("/orders", {
        customerName: orderForm.customerName,
        productId: selectedProduct._id,
        quantity: Number(orderForm.quantity),
      });

      toast.success(
        `${res.data.message} | Order No: ${res.data.data.orderNumber}`
      );
      closeOrderModal();
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to place order");
    }
  };

  return (
    <>
      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 6px 0", color: "#2d4a2a" }}>Products</h2>
            <p style={{ margin: 0, color: "#6b7a6b" }}>
              Minimal product section to support the payment and invoice workflow.
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button onClick={seedProduct} style={primaryButton}>
              Seed Dummy Tea Product
            </button>
            <button onClick={fetchProducts} style={secondaryButton}>
              Load Products
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <div
            style={{
              background: "#f9fbf8",
              border: "1px dashed #d8e2d3",
              borderRadius: "18px",
              padding: "22px",
              color: "#6b7a6b",
            }}
          >
            No products found yet. Click <strong>Seed Dummy Tea Product</strong>, then{" "}
            <strong>Load Products</strong>.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "18px",
            }}
          >
            {products.map((product) => (
              <div
                key={product._id}
                style={{
                  border: "1px solid #e6ede1",
                  borderRadius: "22px",
                  padding: "18px",
                  background: "#fcfffb",
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.03)",
                }}
              >
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: "100%",
                            height: "240px",
                            objectFit: "cover",
                            objectPosition: "center",
                            borderRadius: "16px",
                            marginBottom: "14px",
                            display: "block",
                        }}
                        />
                ) : null}

                <div
                  style={{
                    display: "inline-block",
                    background: "#edf6e9",
                    color: "#51734a",
                    border: "1px solid #d8e7d1",
                    borderRadius: "999px",
                    padding: "6px 10px",
                    fontSize: "12px",
                    fontWeight: "700",
                    marginBottom: "10px",
                  }}
                >
                  Tea Product
                </div>

                <h3 style={{ margin: "0 0 10px 0", color: "#2d4a2a" }}>{product.name}</h3>

                <div style={{ display: "grid", gap: "8px", marginBottom: "16px" }}>
                  <div>
                    <strong>Code:</strong> {product.productCode}
                  </div>
                  <div>
                    <strong>Price:</strong> Rs. {product.price}
                  </div>
                  <div>
                    <strong>Stock:</strong> {product.stockQuantity}
                  </div>
                </div>

                <button onClick={() => openOrderModal(product)} style={primaryButton}>
                  Place Order
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {orderModalOpen && (
        <div
          onClick={closeOrderModal}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(32, 39, 32, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "500px",
              background: "#ffffff",
              borderRadius: "26px",
              padding: "24px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.16)",
              border: "1px solid #e3eadf",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                alignItems: "start",
                marginBottom: "16px",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 6px 0", color: "#2d4a2a" }}>Place Order</h3>
                <p style={{ color: "#6b7a6b", margin: 0 }}>
                  Fill in the customer details and quantity to create the order.
                </p>
              </div>

              <button
                onClick={closeOrderModal}
                style={{
                  border: "none",
                  background: "#f1f5ef",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "18px",
                  color: "#496349",
                }}
              >
                ×
              </button>
            </div>

            {selectedProduct && (
              <div
                style={{
                  background: "#f8fbf6",
                  border: "1px solid #e4ede0",
                  borderRadius: "16px",
                  padding: "14px",
                  marginBottom: "18px",
                }}
              >
                <div style={{ fontWeight: "700", color: "#2d4a2a" }}>{selectedProduct.name}</div>
                <div style={{ color: "#667666", marginTop: "6px" }}>
                  Code: {selectedProduct.productCode} | Price: Rs. {selectedProduct.price}
                </div>
              </div>
            )}

            <form onSubmit={handlePlaceOrder}>
              <div style={{ marginBottom: "14px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#344234",
                  }}
                >
                  Customer Name
                </label>
                <input
                  type="text"
                  value={orderForm.customerName}
                  onChange={(e) =>
                    setOrderForm((prev) => ({
                      ...prev,
                      customerName: e.target.value,
                    }))
                  }
                  style={inputStyle}
                  placeholder="Enter customer name"
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#344234",
                  }}
                >
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  value={orderForm.quantity}
                  onChange={(e) =>
                    setOrderForm((prev) => ({
                      ...prev,
                      quantity: e.target.value,
                    }))
                  }
                  style={inputStyle}
                  placeholder="Enter quantity"
                />
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "flex-end",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={closeOrderModal}
                  style={{
                    padding: "11px 18px",
                    borderRadius: "14px",
                    border: "1px solid #d8e2d3",
                    background: "#ffffff",
                    color: "#344234",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  Cancel
                </button>

                <button type="submit" style={primaryButton}>
                  Confirm Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductsPage;