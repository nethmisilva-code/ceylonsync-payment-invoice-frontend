import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";

function InvoicesPage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await api.get("/invoices");
      setInvoices(res.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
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
          flexWrap: "wrap",
          alignItems: "center",
          marginBottom: "18px",
        }}
      >
        <div>
          <h2 style={{ margin: "0 0 6px 0", color: "#2d4a2a" }}>Invoices</h2>
          <p style={{ margin: 0, color: "#6b7a6b" }}>
            Invoices are generated automatically after payment is confirmed.
          </p>
        </div>

        <button
          onClick={fetchInvoices}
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
          Refresh Invoices
        </button>
      </div>

      {loading ? (
        <p>Loading invoices...</p>
      ) : invoices.length === 0 ? (
        <div
          style={{
            background: "#f9fbf8",
            border: "1px dashed #d8e2d3",
            borderRadius: "18px",
            padding: "22px",
            color: "#6b7a6b",
          }}
        >
          No invoices found yet. Mark a payment as paid first.
        </div>
      ) : (
        <div style={{ display: "grid", gap: "18px" }}>
          {invoices.map((invoice) => (
            <div
              key={invoice._id}
              style={{
                border: "1px solid #e8ece4",
                borderRadius: "24px",
                background:
                  "linear-gradient(180deg, #ffffff 0%, #fcfffb 70%, #fbf7ef 100%)",
                padding: "22px",
                boxShadow: "0 14px 28px rgba(0, 0, 0, 0.04)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "16px",
                  flexWrap: "wrap",
                  alignItems: "start",
                  marginBottom: "18px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "inline-block",
                      background: "#edf6e9",
                      color: "#4f6d48",
                      border: "1px solid #d8e7d1",
                      borderRadius: "999px",
                      padding: "6px 10px",
                      fontSize: "12px",
                      fontWeight: "700",
                      marginBottom: "10px",
                    }}
                  >
                    Invoice Generated
                  </div>
                  <h3 style={{ margin: 0, color: "#2d4a2a" }}>{invoice.invoiceNumber}</h3>
                </div>

                <div
                  style={{
                    minWidth: "180px",
                    background: "#fffaf1",
                    border: "1px solid #efe2c4",
                    borderRadius: "18px",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "12px", color: "#8b6b2e", fontWeight: "700" }}>
                    STATUS
                  </div>
                  <div style={{ marginTop: "6px", color: "#5e4a1e", fontWeight: "700" }}>
                    {invoice.status}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "14px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #ebf0e7",
                    borderRadius: "18px",
                    padding: "14px",
                  }}
                >
                  <div style={{ color: "#6b7a6b", fontSize: "12px", fontWeight: "700" }}>
                    BILL TO
                  </div>
                  <div style={{ marginTop: "6px", fontWeight: "700", color: "#2d4a2a" }}>
                    {invoice.customerName}
                  </div>
                </div>

                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #ebf0e7",
                    borderRadius: "18px",
                    padding: "14px",
                  }}
                >
                  <div style={{ color: "#6b7a6b", fontSize: "12px", fontWeight: "700" }}>
                    ISSUED AT
                  </div>
                  <div style={{ marginTop: "6px", color: "#2d4a2a", fontWeight: "700" }}>
                    {invoice.issuedAt
                      ? new Date(invoice.issuedAt).toLocaleString()
                      : "N/A"}
                  </div>
                </div>

                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #ebf0e7",
                    borderRadius: "18px",
                    padding: "14px",
                  }}
                >
                  <div style={{ color: "#6b7a6b", fontSize: "12px", fontWeight: "700" }}>
                    TOTAL AMOUNT
                  </div>
                  <div style={{ marginTop: "6px", color: "#2d4a2a", fontWeight: "700" }}>
                    Rs. {invoice.totalAmount}
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #ebf0e7",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr 1fr 1fr",
                    gap: "10px",
                    padding: "14px 16px",
                    background: "#f6faf4",
                    fontWeight: "700",
                    color: "#3d563d",
                    borderBottom: "1px solid #e8efe3",
                  }}
                >
                  <div>Item</div>
                  <div>Qty</div>
                  <div>Unit Price</div>
                  <div>Subtotal</div>
                </div>

                {invoice.items.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "2fr 1fr 1fr 1fr",
                      gap: "10px",
                      padding: "14px 16px",
                      borderBottom:
                        index !== invoice.items.length - 1
                          ? "1px solid #eef3eb"
                          : "none",
                      color: "#425442",
                    }}
                  >
                    <div>{item.name}</div>
                    <div>{item.quantity}</div>
                    <div>Rs. {item.unitPrice}</div>
                    <div>Rs. {item.subtotal}</div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: "16px",
                }}
              >
                <div
                  style={{
                    background: "#2d4a2a",
                    color: "#ffffff",
                    borderRadius: "18px",
                    padding: "14px 18px",
                    minWidth: "220px",
                  }}
                >
                  <div style={{ fontSize: "12px", opacity: 0.8 }}>FINAL TOTAL</div>
                  <div style={{ fontSize: "22px", fontWeight: "700", marginTop: "4px" }}>
                    Rs. {invoice.totalAmount}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default InvoicesPage;