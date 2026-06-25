import React from "react";
import Navbar from "../components/Navbar";
import ProfileWidget from "../components/ProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";
import { useStore } from "../store/useStore";
import "../styles/dashboard.css"; // Your custom styles will merge smoothly with this

const Dashboard = () => {
  const { user } = useStore();
  const hour = new Date().getHours();
  
  // Dynamic temporal greeting selector
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  // Shared modular layout handler for modern widget cards
  const bentoCardStyle = {
    background: "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.07)",
    padding: "24px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
    transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
    height: "100%",
    boxSizing: "border-box"
  };

  // Safe wrapper utilities for injecting hover physics into custom elements
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-6px) scale(1.01)";
    e.currentTarget.style.borderColor = "rgba(108, 99, 255, 0.35)";
    e.currentTarget.style.boxShadow = "0 20px 50px rgba(108, 99, 255, 0.15), 0 0 30px rgba(255,255,255,0.02)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.07)";
    e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.2)";
  };

  return (
    <div className="dashboard-page" style={{ background: "#050510", minHeight: "100vh", color: "#ffffff", fontFamily: "'Inter', system-ui, sans-serif", overflowX: "hidden", position: "relative" }}>
      
      {/* Cinematic Ambient Glow Orbs */}
      <div style={{ position: "absolute", top: "10%", left: "-10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: "15%", right: "-5%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(255,101,132,0.08) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <Navbar />
      
      <div className="dashboard-content" style={{ padding: "48px 24px", maxWidth: "1400px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        
        {/* Luxury Typography Welcomer Hero */}
        <div className="dashboard-welcome" style={{ marginBottom: "40px", animation: "dashFadeIn 0.6s ease-out forwards" }}>
          <h1 style={{ fontSize: "2.6rem", fontWeight: 900, letterSpacing: "-1.5px", marginBottom: "8px", lineHeight: "1.2" }}>
            {greeting}, <span style={{ background: "linear-gradient(135deg, #a89cff, #ff6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{user?.name?.split(" ")[0] || "there"}</span> <span style={{ display: "inline-block", animation: "dashWave 2.5s ease-in-out infinite", transformOrigin: "70% 70%" }}>👋</span>
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(255, 255, 255, 0.45)", fontWeight: 500 }}>
            Welcome back! Here is your personalized operations grid—everything at a glance.
          </p>
        </div>

        {/* ─── PREMIUM ADAPTIVE BENTO GRID LAYOUT ──────────────────── */}
        <div 
          className="dashboard-grid" 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(12, 1fr)", 
            gap: "24px",
            alignItems: "stretch"
          }}
        >
          {/* 1. Profile Widget Block (Takes half the width on main desktop view) */}
          <div className="grid-profile" 
            onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            style={{ 
              gridColumn: window.innerWidth < 1024 ? "span 12" : "span 6",
              animation: "dashCardPop 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards", animationDelay: "0.1s", opacity: 0 
            }}
          >
            <div style={bentoCardStyle}><ProfileWidget /></div>
          </div>

          {/* 2. Weather Widget Block (Takes other half) */}
          <div className="grid-weather" 
            onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            style={{ 
              gridColumn: window.innerWidth < 1024 ? "span 12" : "span 6",
              animation: "dashCardPop 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards", animationDelay: "0.18s", opacity: 0 
            }}
          >
            <div style={bentoCardStyle}><WeatherWidget /></div>
          </div>

          {/* 3. News Widget Block (Dominant Left Pane for reading) */}
          <div className="grid-news" 
            onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            style={{ 
              gridColumn: window.innerWidth < 1024 ? "span 12" : "span 7",
              animation: "dashCardPop 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards", animationDelay: "0.26s", opacity: 0 
            }}
          >
            <div style={bentoCardStyle}><NewsWidget /></div>
          </div>

          {/* Right Column Utility Cluster Pane Stack */}
          <div 
            style={{ 
              gridColumn: window.innerWidth < 1024 ? "span 12" : "span 5", 
              display: "flex", 
              flexDirection: "column", 
              gap: "24px" 
            }}
          >
            {/* 4. Timer/Focus Widget */}
            <div className="grid-timer" 
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
              style={{ 
                flex: "1",
                animation: "dashCardPop 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards", animationDelay: "0.34s", opacity: 0 
              }}
            >
              <div style={bentoCardStyle}><TimerWidget /></div>
            </div>

            {/* 5. Notes/Scratchpad Widget */}
            <div className="grid-notes" 
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
              style={{ 
                flex: "15", /* Gives notes comfortable vertical workspace */
                animation: "dashCardPop 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards", animationDelay: "0.42s", opacity: 0 
              }}
            >
              <div style={bentoCardStyle}><NotesWidget /></div>
            </div>
          </div>

        </div>
      </div>

      {/* Embedded High Performance Global Dashboard Keyframes */}
      <style>{`
        @keyframes dashFadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes dashCardPop {
          from { opacity: 0; transform: scale(0.96) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes dashWave {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(-10deg); }
          40% { transform: rotate(14deg); }
          60% { transform: rotate(-4deg); }
          80% { transform: rotate(10deg); }
        }
        /* Mobile Breakpoint Safeguards */
        @media (max-width: 1023px) {
          .dashboard-grid > div {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;