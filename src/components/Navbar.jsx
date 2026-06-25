import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, resetStore } = useStore();
  const [showLogout, setShowLogout] = useState(false);

  const links = [
    { path: "/dashboard", label: "Dashboard", icon: "⚡" },
    { path: "/movies",    label: "Movies",    icon: "🎬" },
  ];

  const handleLogout = () => {
    resetStore();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-8 h-16"
      style={{ 
        background: "rgba(10, 10, 26, 0.75)", 
        backdropFilter: "blur(24px)", 
        WebkitBackdropFilter: "blur(24px)", 
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.2)",
        fontFamily: "'Inter', system-ui, sans-serif"
      }}>

      {/* Brand Logo Group */}
      <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => navigate("/dashboard")}>
        <span className="text-2xl transition-transform duration-300 group-hover:scale-120 group-hover:rotate-12" style={{ animation: "navbarFloat 3s ease-in-out infinite" }}>✨</span>
        <span className="text-xl font-black tracking-tight"
          style={{ background: "linear-gradient(135deg, #a89cff, #ff6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          SuperApp
        </span>
      </div>

      {/* Futuristic Pill-Shape Routing Switcher */}
      <div className="flex items-center gap-1 p-1 rounded-full"
        style={{ background: "rgba(0, 0, 0, 0.2)", border: "1px solid rgba(255, 255, 255, 0.05)" }}>
        {links.map((l) => {
          const isActive = location.pathname === l.path;
          return (
            <button key={l.path} onClick={() => navigate(l.path)}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-all duration-300"
              style={{
                background: isActive ? "linear-gradient(135deg, #6c63ff, #8b5cf6)" : "transparent",
                color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.55)",
                boxShadow: isActive ? "0 4px 15px rgba(108, 99, 255, 0.35)" : "none",
                border: "none", 
                cursor: "pointer",
              }}
              onMouseEnter={(e) => { if(!isActive) e.currentTarget.style.color = "#ffffff"; }}
              onMouseLeave={(e) => { if(!isActive) e.currentTarget.style.color = "rgba(255, 255, 255, 0.55)"; }}
            >
              <span style={{ transform: isActive ? "scale(1.1)" : "scale(1)", transition: "transform 0.2s" }}>{l.icon}</span>
              <span className="hidden sm:inline">{l.label}</span>
            </button>
          );
        })}
      </div>

      {/* User Session Matrix Container */}
      <div className="relative flex items-center gap-3">
        <span className="hidden sm:block text-xs font-black uppercase tracking-widest" style={{ color: "rgba(255, 255, 255, 0.4)" }}>
          {user?.username || "User"}
        </span>
        <div className="relative">
          <button onClick={() => setShowLogout((p) => !p)}
            className="w-9 h-9 rounded-full flex items-center justify-center font-black text-xs cursor-pointer transition-all duration-300 active:scale-95"
            style={{ 
              background: "linear-gradient(135deg, #6c63ff, #ff6584)", 
              boxShadow: "0 0 15px rgba(108, 99, 255, 0.3)", 
              border: "1px solid rgba(255,255,255,0.2)", 
              color: "white" 
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
          >
            {user?.name?.[0]?.toUpperCase() || "U"}
          </button>
          
          {showLogout && (
            <div className="absolute right-0 top-11 rounded-xl p-1 min-w-[150px] z-50"
              style={{ 
                background: "rgba(20, 20, 35, 0.9)", 
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.1)", 
                boxShadow: "0 15px 40px rgba(0, 0, 0, 0.5)",
                animation: "dropdownFadeIn 0.25s cubic-bezier(0.165, 0.84, 0.44, 1)"
              }}>
              <button onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-all duration-200"
                style={{ color: "#ff6584", border: "none", background: "transparent", cursor: "pointer", textAlign: "left" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255, 101, 132, 0.15)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                🚪 Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes navbarFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}