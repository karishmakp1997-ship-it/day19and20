import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";

const App = () => {
  // Day 19 HOC states
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [theme, setTheme] = useState("light");

  // Day 20 Portal states
  const [modalOpen, setModalOpen] = useState(false);
  const [tooltipRect, setTooltipRect] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const portalRootRef = useRef(null);

  useEffect(() => {
    if (!portalRootRef.current) {
      const div = document.createElement("div");
      div.id = "portal-root";
      document.body.appendChild(div);
      portalRootRef.current = div;
    }
  }, []);

  const Portal = ({ children }) => {
    if (!portalRootRef.current) return null;
    return ReactDOM.createPortal(children, portalRootRef.current);
  };

  // ==================== DAY 19 HOC UTILITIES ====================
  const withRenderLog = (Wrapped) => (props) => {
    console.log("🎬", Wrapped.name, "rendered");
    return <Wrapped {...props} />;
  };

  const withAuth = (Wrapped) => (props) => {
    if (!props.isAuthenticated) return <p>🔒 Access Denied</p>;
    return <Wrapped {...props} />;
  };

  const withLoading = (Wrapped) => (props) => {
    if (props.isLoading) return <div>⏳ Loading...</div>;
    return <Wrapped {...props} />;
  };

  const withTheme = (Wrapped) => (props) => (
    <div style={{
      background: theme === "dark" ? "#2c3e50" : "#ecf0f1",
      color: theme === "dark" ? "white" : "#2c3e50",
      padding: 16,
      borderRadius: 12,
      margin: 8
    }}>
      <Wrapped {...props} />
    </div>
  );

  const withClickTracker = (Wrapped) => {
    return function ClickTracker(props) {
      return <Wrapped count={clickCount} increment={() => setClickCount(c => c + 1)} {...props} />;
    };
  };

  // ==================== DAY 19 COMPONENTS ====================
  const Dashboard = () => <h3>🛡️ Secret Dashboard Content</h3>;
  const ProtectedDashboard = withAuth(Dashboard);
  const LoadingComponent = withLoading(() => <h3>Data Loaded! ✅</h3>);
  const ThemedText = withTheme(() => <p>Dynamic Theme Content</p>);
  const ClickButton = withClickTracker(({ count, increment }) => (
    <button onClick={increment}>Clicked {count} times 🔥</button>
  ));

  // ==================== DAY 20 PORTAL COMPONENTS ====================
  const Modal = ({ isOpen, onClose, children, title }) => {
    if (!isOpen) return null;
    return (
      <Portal>
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }} onClick={onClose}>
          <div style={{
            background: "white", padding: 32, borderRadius: 16, maxWidth: "90vw",
            position: "relative", boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
          }} onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} style={{ position: "absolute", right: 16, top: 16, fontSize: 24 }}>×</button>
            <h3>{title}</h3>
            {children}
          </div>
        </div>
      </Portal>
    );
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto", fontFamily: "system-ui" }}>
      <h1>Day 19 and 20 Task + projects</h1>

      {/* ==================== DAY 19 HOC SECTION ==================== */}
      <section style={{ marginBottom: 32, padding: 24, border: "2px solid #3498db", borderRadius: 12 }}>
        <h2> Day 19 - HOC Demos</h2>
        
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
          <button onClick={() => setIsAuth(!isAuth)}>
            {isAuth ? "Logout" : "Login"}
          </button>
          <button onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 2000);
          }}>
            Toggle Loading
          </button>
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            Theme: {theme}
          </button>
        </div>

        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
            <h4>🔐 Auth HOC</h4>
            <ProtectedDashboard isAuthenticated={isAuth} />
          </div>

          <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
            <h4>⏳ Loading HOC</h4>
            <LoadingComponent isLoading={loading} />
          </div>

          <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
            <h4>🎨 Theme HOC</h4>
            <ThemedText />
          </div>

          <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
            <h4>👆 Click Tracker HOC</h4>
            <ClickButton />
          </div>
        </div>
      </section>

      {/* ==================== DAY 20 PORTAL SECTION ==================== */}
      <section style={{ marginBottom: 32, padding: 24, border: "2px solid #e74c3c", borderRadius: 12 }}>
        <h2> Day 20 - Portal Demos</h2>
        
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
          <button onClick={() => setModalOpen(true)}>🪟 Open Modal</button>
          <span 
            style={{ padding: 16, background: "#f39c12", borderRadius: 8, cursor: "pointer" }}
            onMouseEnter={(e) => setTooltipRect(e.currentTarget.getBoundingClientRect())}
            onMouseLeave={() => setTooltipRect(null)}
          >
            💡 Hover for Tooltip
          </span>
          <button onClick={() => setConfirmOpen(true)}>⚠️ Confirm Dialog</button>
          <button onClick={() => setLightboxImg("https://picsum.photos/800/600?random=1")}>
            🖼️ Lightbox
          </button>
        </div>

        {/* All Portal Mini Projects */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="HOC + Portal Modal">
          <p>✅ Day 19 HOC + Day 20 Portal working together!</p>
          <ClickButton />
        </Modal>

        {tooltipRect && (
          <Portal>
            <div style={{
              position: "fixed", top: tooltipRect.bottom + 8, left: tooltipRect.left,
              background: "#34495e", color: "white", padding: "8px 12px", borderRadius: 6,
              fontSize: 14, zIndex: 1000, pointerEvents: "none"
            }}>
              Portal Tooltip from HOC project! ✨
            </div>
          </Portal>
        )}

        <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} title="Confirm">
          <p>Delete this HOC component?</p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ padding: "8px 16px", background: "#e74c3c", color: "white", border: "none", borderRadius: 6 }}>Yes</button>
            <button style={{ padding: "8px 16px", background: "#95a5a6", color: "white", border: "none", borderRadius: 6 }} onClick={() => setConfirmOpen(false)}>No</button>
          </div>
        </Modal>

        {lightboxImg && (
          <Modal isOpen={true} onClose={() => setLightboxImg(null)} title="">
            <img src={lightboxImg} style={{ maxWidth: "90vw", maxHeight: "70vh", borderRadius: 8 }} />
          </Modal>
        )}
      </section>

      <div style={{ textAlign: "center", padding: 24, color: "#7f8c8d", fontSize: 14 }}>
        ✅ Day 19 (HOC: Auth/Loading/Theme/Click) + Day 20 (Portals: Modal/Tooltip/Lightbox) = COMPLETE!
      </div>
    </div>
  );
};

export default App;
