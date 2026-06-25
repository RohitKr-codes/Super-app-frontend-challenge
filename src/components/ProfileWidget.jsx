import React, { useState } from "react";
import { useStore } from "../store/useStore";

// Enhanced Category Meta with rich gradients for a modern look
const CATEGORY_META = {
  action:   { icon: "💥", color: "#ff6b35", gradient: "linear-gradient(135deg, #ff6b35, #ff8c5a)" },
  comedy:   { icon: "😂", color: "#f7c948", gradient: "linear-gradient(135deg, #f7c948, #fbe38e)" },
  drama:    { icon: "🎭", color: "#a78bfa", gradient: "linear-gradient(135deg, #a78bfa, #c4b5fd)" },
  music:    { icon: "🎵", color: "#34d399", gradient: "linear-gradient(135deg, #34d399, #6ee7b7)" },
  sports:   { icon: "⚽", color: "#38bdf8", gradient: "linear-gradient(135deg, #38bdf8, #7dd3fc)" },
  thriller: { icon: "😱", color: "#f87171", gradient: "linear-gradient(135deg, #f87171, #fca5a5)" },
  fantasy:  { icon: "🧙", color: "#c084fc", gradient: "linear-gradient(135deg, #c084fc, #e9d5ff)" },
  romance:  { icon: "💖", color: "#fb7185", gradient: "linear-gradient(135deg, #fb7185, #fecdd3)" },
};

const ProfileWidget = () => {
  // Safe destructuring with fallback to prevent crashes if store is empty
  const { user = {}, categories = [] } = useStore();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Fallback defaults
  const userName = user?.name || "Premium User";
  const userTag = user?.username || "username";
  const userEmail = user?.email || "hello@premium.com";
  const userMobile = user?.mobile || "+1 (555) 019-2834";
  const avatarLetter = userName[0]?.toUpperCase() || "U";

  return (
    <>
      {/* ─── MAIN PROFILE CARD ────────────────────────────────────────── */}
      <div 
        className="widget profile-widget"
        style={{
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "24px",
          padding: "28px",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
          color: "#ffffff",
          maxWidth: "380px",
          fontFamily: "'Inter', system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
          transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 30px 60px rgba(0, 0, 0, 0.35), 0 0 40px rgba(167, 139, 250, 0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.2)";
        }}
      >
        {/* Subtle Background Glow Effect */}
        <div style={{
          position: "absolute",
          top: "-50px",
          right: "-50px",
          width: "140px",
          height: "140px",
          background: "radial-gradient(circle, rgba(167,139,250,0.25) 0%, rgba(0,0,0,0) 70%)",
          zIndex: 0,
          pointerEvents: "none"
        }} />

        {/* Card Header */}
        <div className="widget-header" style={{ display: "flex", justifyContent: "between", alignItems: "center", marginBottom: "24px", zIndex: 1, position: "relative" }}>
          <div className="widget-title" style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1.1rem", fontWeight: 600, letterSpacing: "0.5px", color: "rgba(255,255,255,0.95)" }}>
            <div className="widget-icon" style={{ fontSize: "1.3rem", background: "rgba(255,255,255,0.1)", padding: "6px", borderRadius: "10px" }}>👤</div>
            My Profile
          </div>
          
          {/* Quick Action Button */}
          <button 
            onClick={() => setIsPopupOpen(true)}
            style={{
              marginLeft: "auto",
              background: "rgba(255,255,255,0.1)",
              border: "none",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "0.75rem",
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#ffffff"; e.currentTarget.style.color = "#000"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
          >
            View Details
          </button>
        </div>

        {/* Avatar Ring Section */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "20px" }}>
          <div 
            className="profile-avatar-ring"
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #a78bfa 0%, #f472b6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              fontWeight: "700",
              color: "#ffffff",
              boxShadow: "0 0 25px rgba(167, 139, 250, 0.4)",
              marginBottom: "14px",
              border: "3px solid rgba(255,255,255,0.2)",
              textShadow: "0 2px 4px rgba(0,0,0,0.2)",
              transition: "transform 0.5s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(360deg) scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "rotate(0deg) scale(1)"}
          >
            {avatarLetter}
          </div>

          <div className="profile-name" style={{ fontSize: "1.35rem", fontWeight: "700", marginBottom: "4px", color: "#ffffff", letterSpacing: "-0.3px" }}>{userName}</div>
          <div className="profile-username" style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", fontWeight: 500, marginBottom: "20px" }}>@{userTag}</div>
        </div>

        {/* Info Rows Container */}
        <div style={{ background: "rgba(0,0,0,0.15)", borderRadius: "16px", padding: "14px", marginBottom: "24px" }}>
          <div className="profile-info-row" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 6px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontSize: "0.9rem" }}>
            <span className="profile-info-icon" style={{ opacity: 0.8, fontSize: "1.1rem" }}>✉️</span>
            <span style={{ color: "rgba(255,255,255,0.85)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{userEmail}</span>
          </div>
          <div className="profile-info-row" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 6px", fontSize: "0.9rem" }}>
            <span className="profile-info-icon" style={{ opacity: 0.8, fontSize: "1.1rem" }}>📱</span>
            <span style={{ color: "rgba(255,255,255,0.85)" }}>{userMobile}</span>
          </div>
        </div>

        {/* Interests / Categories Section */}
        <div style={{ marginTop: "16px" }}>
          <div style={{
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.4)",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            marginBottom: "12px"
          }}>
            My Interests
          </div>
          
          <div className="profile-categories" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {categories.length > 0 ? (
              categories.map((cat) => {
                const meta = CATEGORY_META[cat.toLowerCase()] || { icon: "✨", color: "#ffffff" };
                return (
                  <div
                    key={cat}
                    className="profile-cat-chip"
                    style={{
                      background: `${meta.color}15`,
                      color: meta.color,
                      border: `1px solid ${meta.color}35`,
                      padding: "6px 14px",
                      borderRadius: "20px",
                      fontSize: "0.8rem",
                      fontWeight: "600",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.3s ease",
                      cursor: "pointer"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = meta.color;
                      e.currentTarget.style.color = "#000000";
                      e.currentTarget.style.transform = "scale(1.05) translateY(-2px)";
                      e.currentTarget.style.boxShadow = `0 4px 12px ${meta.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `${meta.color}15`;
                      e.currentTarget.style.color = meta.color;
                      e.currentTarget.style.transform = "scale(1) translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <span>{meta.icon}</span>
                    <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                  </div>
                );
              })
            ) : (
              <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", italic: "true" }}>No interests selected yet.</div>
            )}
          </div>
        </div>
      </div>

      {/* ─── INTERACTIVE MODAL / POPUP ───────────────────────────────── */}
      {isPopupOpen && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0, 0, 0, 0.7)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          display: "flex", justifyContent: "center", alignItems: "center",
          zIndex: 9999,
          animation: "fadeIn 0.3s ease-out"
        }}>
          <div style={{
            background: "#18181b",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "28px",
            padding: "32px",
            width: "90%",
            maxWidth: "440px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            color: "#fff",
            fontFamily: "'Inter', sans-serif",
            transform: "scale(1)",
            animation: "slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"
          }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 700 }}>Profile Overview</h3>
              <button 
                onClick={() => setIsPopupOpen(false)}
                style={{
                  background: "rgba(255,255,255,0.05)", border: "none", color: "#fff",
                  width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem"
                }}
              >
                ✕
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" }}>
              <div style={{ background: "rgba(255,255,255,0.03)", padding: "14px", borderRadius: "16px", textAlign: "center" }}>
                <div style={{ fontSize: "1.5rem", marginBottom: "4px" }}>🎯</div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>Interests</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "2px" }}>{categories.length} Loaded</div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.03)", padding: "14px", borderRadius: "16px", textAlign: "center" }}>
                <div style={{ fontSize: "1.5rem", marginBottom: "4px" }}>🛡️</div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>Status</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "2px", color: "#34d399" }}>Verified</div>
              </div>
            </div>

            {/* Account Details Checklist */}
            <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", marginBottom: "24px", lineHeight: "1.6" }}>
              <div style={{ marginBottom: "8px" }}><strong>Full Name:</strong> {userName}</div>
              <div style={{ marginBottom: "8px" }}><strong>Linked Email:</strong> {userEmail}</div>
              <div style={{ marginBottom: "8px" }}><strong>Phone Contact:</strong> {userMobile}</div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "12px" }}>
              <button 
                onClick={() => setIsPopupOpen(false)}
                style={{
                  flex: 1, background: "linear-gradient(135deg, #6366f1, #a855f7)", color: "#fff",
                  border: "none", padding: "12px", borderRadius: "14px", fontWeight: 600, cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(99, 102, 241, 0.35)"
                }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Embedded Keyframe Animations Helper */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: scale(0.9) translateY(20px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }
      `}</style>
    </>
  );
};

export default ProfileWidget;