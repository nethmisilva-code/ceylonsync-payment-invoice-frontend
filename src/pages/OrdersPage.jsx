import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/orders");
      setOrders(res.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e3eadf",
        borderRadius: "24px",
        padding: "24px",
        boxShadow: "0 14px 30px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "14px",
          alignItems: "center",
          flexWrap: "wrap",
          marginBottom: "18px",
        }}
      >
        <div>
          <h2 style={{ margin: "0 0 6px 0", color: "#2d4a2a" }}>Orders</h2>
          <p style={{ margin: 0, color: "#6b7a6b" }}>
            Supporting module that feeds the payment process.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          style={{
            padding: "11px 18px",
            borderRadius: "14px",
            border: "none",
            background: "linear-gradient(135deg, #5c8d4d, #6f9b61)",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "700",
            boxShadow: "0 10px 20px rgba(92, 141, 77, 0.18)",
          }}
        >
          Refresh Orders
        </button>
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <div
          style={{
            background: "#f9fbf8",
            border: "1px dashed #d8e2d3",
            borderRadius: "18px",
            padding: "22px",
            color: "#6b7a6b",
          }}
        >
          No orders found yet.
        </div>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {orders.map((order) => (
            <div
              key={order._id}
              style={{
                border: "1px solid #e6ede1",
                borderRadius: "20px",
                padding: "18px",
                background: "#fcfffb",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <h3 style={{ margin: 0, color: "#2d4a2a" }}>{order.orderNumber}</h3>

                <div
                  style={{
                    background: "#edf6e9",
                    color: "#4f6d48",
                    border: "1px solid #d8e7d1",
                    borderRadius: "999px",
                    padding: "6px 10px",
                    fontSize: "12px",
                    fontWeight: "700",
                  }}
                >
                  {order.orderStatus}
                </div>
              </div>

              <div style={{ display: "grid", gap: "8px", marginBottom: "14px" }}>
                <div>
                  <strong>Customer:</strong> {order.customerName}
                </div>
                <div>
                  <strong>Total:</strong> Rs. {order.totalAmount}
                </div>
              </div>

              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #ebf0e7",
                  borderRadius: "16px",
                  padding: "14px",
                }}
              >
                <strong>Items</strong>
                <ul style={{ marginBottom: 0 }}>
                  {order.items.map((item, index) => (
                    <li key={index} style={{ marginTop: "8px" }}>
                      {item.name} — Qty: {item.quantity} — Unit: Rs. {item.unitPrice} — Subtotal: Rs. {item.subtotal}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;