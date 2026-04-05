import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";
import PaymentsPage from "./pages/PaymentsPage";
import InvoicesPage from "./pages/InvoicesPage";

function MainApp() {
  const linkStyle = ({ isActive }) => ({
    padding: "12px 18px",
    borderRadius: "14px",
    textDecoration: "none",
    color: isActive ? "#ffffff" : "#355135",
    background: isActive ? "linear-gradient(135deg, #5c8d4d, #7aa96b)" : "#ffffff",
    border: isActive ? "1px solid #5c8d4d" : "1px solid #dbe7d5",
    fontWeight: "700",
    boxShadow: isActive
      ? "0 10px 24px rgba(92, 141, 77, 0.22)"
      : "0 6px 16px rgba(0, 0, 0, 0.05)",
    transition: "all 0.2s ease",
  });

  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #f6fbf4 0%, #fcfdf8 45%, #f7f1e6 100%)",
          color: "#243024",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: "1160px",
            margin: "0 auto",
            padding: "34px 20px 40px",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(8px)",
              border: "1px solid #e3eadf",
              borderRadius: "28px",
              padding: "28px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.06)",
              marginBottom: "26px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "16px",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#edf6e9",
                    color: "#4f6d48",
                    border: "1px solid #d8e7d1",
                    borderRadius: "999px",
                    padding: "8px 14px",
                    fontSize: "13px",
                    fontWeight: "700",
                    marginBottom: "12px",
                  }}
                >
                  Tea Factory Management System
                </div>

                <h1 style={{ margin: "0 0 8px 0", color: "#294529", fontSize: "32px" }}>
                  CeylonSync Payment & Invoice Demo
                </h1>

                <p style={{ margin: 0, color: "#6b7a6b", fontSize: "15px" }}>
                  A focused demo of Product → Order → Payment → Invoice flow with
                  special emphasis on Payment and Invoice Management.
                </p>
              </div>

              <div
                style={{
                  minWidth: "220px",
                  background: "#fffaf1",
                  border: "1px solid #efe2c4",
                  borderRadius: "20px",
                  padding: "14px 16px",
                }}
              >
                <div style={{ fontSize: "12px", color: "#8b6b2e", fontWeight: "700" }}>
                  MODULE FOCUS
                </div>
                <div style={{ marginTop: "6px", color: "#5e4a1e", fontWeight: "700" }}>
                  Payment Management
                </div>
                <div style={{ color: "#5e4a1e", fontWeight: "700" }}>
                  Invoice Management
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                marginTop: "24px",
              }}
            >
              <NavLink to="/" style={linkStyle}>
                Products
              </NavLink>
              <NavLink to="/orders" style={linkStyle}>
                Orders
              </NavLink>
              <NavLink to="/payments" style={linkStyle}>
                Payments
              </NavLink>
              <NavLink to="/invoices" style={linkStyle}>
                Invoices
              </NavLink>
            </div>
          </div>

          <Routes>
            <Route path="/" element={<ProductsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/invoices" element={<InvoicesPage />} />
          </Routes>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={2500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />
      </div>
    </BrowserRouter>
  );
}

export default MainApp;