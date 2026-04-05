import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";

function PaymentsPage() {
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    paymentMethod: "card",
    transactionReference: "TXN123456",
  });

  const [confirmPaidModalOpen, setConfirmPaidModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [ordersRes, paymentsRes] = await Promise.all([
        api.get("/orders"),
        api.get("/payments"),
      ]);

      setOrders(ordersRes.data.data || []);
      setPayments(paymentsRes.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch payments data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openPaymentModal = (order) => {
    setSelectedOrder(order);
    setPaymentForm({
      paymentMethod: "card",
      transactionReference: "TXN123456",
    });
    setPaymentModalOpen(true);
  };

  const closePaymentModal = () => {
    setPaymentModalOpen(false);
    setSelectedOrder(null);
  };

  const handleCreatePayment = async (e) => {
    e.preventDefault();

    if (!paymentForm.paymentMethod) {
      toast.error("Payment method is required");
      return;
    }

    try {
      const res = await api.post("/payments", {
        orderId: selectedOrder._id,
        paymentMethod: paymentForm.paymentMethod,
        transactionReference: paymentForm.transactionReference,
      });

      toast.success(
        `${res.data.message} | Payment No: ${res.data.data.paymentNumber}`
      );
      closePaymentModal();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create payment");
    }
  };

  const openConfirmPaidModal = (payment) => {
    setSelectedPayment(payment);
    setConfirmPaidModalOpen(true);
  };

  const closeConfirmPaidModal = () => {
    setConfirmPaidModalOpen(false);
    setSelectedPayment(null);
  };

  const markAsPaid = async () => {
    try {
      const res = await api.patch(`/payments/${selectedPayment._id}/status`, {
        paymentStatus: "paid",
      });
      toast.success(res.data.message || "Payment marked as paid");
      closeConfirmPaidModal();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update payment status");
    }
  };

  const greenButton = {
    padding: "11px 18px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #5c8d4d, #6f9b61)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    boxShadow: "0 10px 20px rgba(92, 141, 77, 0.18)",
  };

  const goldButton = {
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

  return (
    <>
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
            <h2 style={{ margin: "0 0 6px 0", color: "#2d4a2a" }}>Payments</h2>
            <p style={{ margin: 0, color: "#6b7a6b" }}>
              Core module. Payments are tied to orders, and successful payment creates the invoice.
            </p>
          </div>

          <button onClick={fetchData} style={greenButton}>
            Refresh Payments
          </button>
        </div>

        {loading ? (
          <p>Loading payment data...</p>
        ) : (
          <>
            <div style={{ marginBottom: "30px" }}>
              <h3 style={{ color: "#2d4a2a", marginBottom: "14px" }}>Create Payment for Orders</h3>

              {orders.length === 0 ? (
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
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "16px",
                  }}
                >
                  {orders.map((order) => {
                    const hasPayment = payments.some(
                      (payment) =>
                        payment.order?._id === order._id || payment.order === order._id
                    );

                    return (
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
                            display: "inline-block",
                            background: "#fff8ea",
                            color: "#8b6b2e",
                            border: "1px solid #f0e0bc",
                            borderRadius: "999px",
                            padding: "6px 10px",
                            fontSize: "12px",
                            fontWeight: "700",
                            marginBottom: "10px",
                          }}
                        >
                          Ready for Payment
                        </div>

                        <p style={{ margin: "0 0 8px 0", fontWeight: "700", color: "#2d4a2a" }}>
                          {order.orderNumber}
                        </p>
                        <p style={{ margin: "0 0 6px 0" }}>Customer: {order.customerName}</p>
                        <p style={{ margin: "0 0 14px 0" }}>Total: Rs. {order.totalAmount}</p>

                        <button
                          onClick={() => openPaymentModal(order)}
                          disabled={hasPayment}
                          style={{
                            ...goldButton,
                            background: hasPayment
                              ? "#bfc7bb"
                              : "linear-gradient(135deg, #b7893c, #c99b4d)",
                            boxShadow: hasPayment ? "none" : goldButton.boxShadow,
                            cursor: hasPayment ? "not-allowed" : "pointer",
                          }}
                        >
                          {hasPayment ? "Payment Already Exists" : "Create Payment"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <h3 style={{ color: "#2d4a2a", marginBottom: "14px" }}>All Payments</h3>

              {payments.length === 0 ? (
                <div
                  style={{
                    background: "#f9fbf8",
                    border: "1px dashed #d8e2d3",
                    borderRadius: "18px",
                    padding: "22px",
                    color: "#6b7a6b",
                  }}
                >
                  No payments found yet.
                </div>
              ) : (
                <div style={{ display: "grid", gap: "16px" }}>
                  {payments.map((payment) => (
                    <div
                      key={payment._id}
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
                          marginBottom: "10px",
                        }}
                      >
                        <p style={{ margin: 0, fontWeight: "700", color: "#2d4a2a" }}>
                          {payment.paymentNumber}
                        </p>

                        <div
                          style={{
                            background:
                              payment.paymentStatus === "paid" ? "#edf6e9" : "#fff8ea",
                            color:
                              payment.paymentStatus === "paid" ? "#4f6d48" : "#8b6b2e",
                            border:
                              payment.paymentStatus === "paid"
                                ? "1px solid #d8e7d1"
                                : "1px solid #f0e0bc",
                            borderRadius: "999px",
                            padding: "6px 10px",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          {payment.paymentStatus}
                        </div>
                      </div>

                      <div style={{ display: "grid", gap: "8px", marginBottom: "14px" }}>
                        <div>
                          <strong>Amount:</strong> Rs. {payment.amount}
                        </div>
                        <div>
                          <strong>Method:</strong> {payment.paymentMethod}
                        </div>
                        <div>
                          <strong>Reference:</strong> {payment.transactionReference || "N/A"}
                        </div>
                      </div>

                      {payment.paymentStatus !== "paid" && (
                        <button onClick={() => openConfirmPaidModal(payment)} style={greenButton}>
                          Mark as Paid
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {paymentModalOpen && (
        <div
          onClick={closePaymentModal}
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
                <h3 style={{ margin: "0 0 6px 0", color: "#2d4a2a" }}>Create Payment</h3>
                <p style={{ color: "#6b7a6b", margin: 0 }}>
                  Enter the payment details for the selected order.
                </p>
              </div>

              <button
                onClick={closePaymentModal}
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

            {selectedOrder && (
              <div
                style={{
                  background: "#fffaf1",
                  border: "1px solid #efe2c4",
                  borderRadius: "16px",
                  padding: "14px",
                  marginBottom: "18px",
                }}
              >
                <div style={{ fontWeight: "700", color: "#5e4a1e" }}>{selectedOrder.orderNumber}</div>
                <div style={{ color: "#7d6a3c", marginTop: "6px" }}>
                  Customer: {selectedOrder.customerName} | Total: Rs. {selectedOrder.totalAmount}
                </div>
              </div>
            )}

            <form onSubmit={handleCreatePayment}>
              <div style={{ marginBottom: "14px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#344234",
                  }}
                >
                  Payment Method
                </label>
                <select
                  value={paymentForm.paymentMethod}
                  onChange={(e) =>
                    setPaymentForm((prev) => ({
                      ...prev,
                      paymentMethod: e.target.value,
                    }))
                  }
                  style={inputStyle}
                >
                  <option value="cash">cash</option>
                  <option value="card">card</option>
                  <option value="bank-transfer">bank-transfer</option>
                  <option value="online">online</option>
                </select>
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
                  Transaction Reference
                </label>
                <input
                  type="text"
                  value={paymentForm.transactionReference}
                  onChange={(e) =>
                    setPaymentForm((prev) => ({
                      ...prev,
                      transactionReference: e.target.value,
                    }))
                  }
                  style={inputStyle}
                  placeholder="Enter transaction reference"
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
                  onClick={closePaymentModal}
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

                <button type="submit" style={greenButton}>
                  Confirm Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmPaidModalOpen && (
        <div
          onClick={closeConfirmPaidModal}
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
              maxWidth: "460px",
              background: "#ffffff",
              borderRadius: "26px",
              padding: "24px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.16)",
              border: "1px solid #e3eadf",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#edf6e9",
                color: "#4f6d48",
                fontSize: "24px",
                marginBottom: "14px",
              }}
            >
              ✓
            </div>

            <h3 style={{ margin: "0 0 8px 0", color: "#2d4a2a" }}>Confirm Payment Status</h3>
            <p style={{ color: "#6b7a6b", marginBottom: "18px" }}>
              Are you sure you want to mark this payment as <strong>paid</strong>? This will
              automatically generate the invoice.
            </p>

            {selectedPayment && (
              <div
                style={{
                  background: "#f8fbf6",
                  border: "1px solid #e4ede0",
                  borderRadius: "16px",
                  padding: "14px",
                  marginBottom: "18px",
                }}
              >
                <div style={{ fontWeight: "700", color: "#2d4a2a" }}>
                  {selectedPayment.paymentNumber}
                </div>
                <div style={{ color: "#667666", marginTop: "6px" }}>
                  Amount: Rs. {selectedPayment.amount} | Method: {selectedPayment.paymentMethod}
                </div>
              </div>
            )}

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
                onClick={closeConfirmPaidModal}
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

              <button onClick={markAsPaid} style={greenButton}>
                Yes, Mark as Paid
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default PaymentsPage;