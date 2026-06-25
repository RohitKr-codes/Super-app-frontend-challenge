import React, { useState, useEffect, useRef } from "react";
import { fetchTopHeadlines } from "../services/newsApi";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetchTopHeadlines().then((data) => {
      setArticles(data || []);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (articles.length === 0 || isHovered) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    
    // Auto-rotates every 3.5 seconds for a more realistic reading pace
    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % articles.length);
    }, 3500);

    return () => clearInterval(intervalRef.current);
  }, [articles, isHovered]);

  const article = articles[current];
  const maxDots = Math.min(articles.length, 6);

  return (
    <div
      className="widget news-widget"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: "rgba(255, 255, 255, 0.07)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRadius: "24px",
        padding: "24px",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.25)",
        color: "#ffffff",
        maxWidth: "400px",
        fontFamily: "'Inter', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.4s ease",
      }}
    >
      {/* Dynamic Ambient Header Glow */}
      <div style={{
        position: "absolute",
        top: "-30px",
        right: "-30px",
        width: "120px",
        height: "120px",
        background: "radial-gradient(circle, rgba(96,165,250,0.15) 0%, rgba(0,0,0,0) 70%)",
        zIndex: 0,
        pointerEvents: "none"
      }} />

      {/* Header Layout */}
      <div className="widget-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", zIndex: 1 }}>
        <div className="widget-title" style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "0.3px" }}>
          <div className="widget-icon" style={{ fontSize: "1.2rem", background: "rgba(255,255,255,0.08)", padding: "6px 10px", borderRadius: "10px" }}>📰</div>
          Live Stream
        </div>
        
        {/* Dynamic Status Indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ 
            width: "6px", 
            height: "6px", 
            borderRadius: "50%", 
            background: isHovered ? "#38bdf8" : "#ef4444", 
            boxShadow: isHovered ? "0 0 8px #38bdf8" : "0 0 8px #ef4444", 
            animation: isHovered ? "none" : "pulseDot 1.8s infinite" 
          }} />
          <span style={{ fontSize: "0.7rem", color: "rgba(255, 255, 255, 0.4)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px" }}>
            {isHovered ? "Paused" : "Live Feed"}
          </span>
        </div>
      </div>

      {/* ─── LOADING SKELETON RENDER ───────────────────────────────── */}
      {loading && (
        <div className="weather-loading" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "10px 0" }}>
          <div style={{ width: "100%", height: "150px", borderRadius: "16px", background: "rgba(255,255,255,0.05)", animation: "shimmer 1.5s infinite" }} />
          <div style={{ width: "85%", height: "20px", borderRadius: "4px", background: "rgba(255,255,255,0.05)", animation: "shimmer 1.5s infinite" }} />
          <div style={{ width: "60%", height: "14px", borderRadius: "4px", background: "rgba(255,255,255,0.05)", animation: "shimmer 1.5s infinite" }} />
        </div>
      )}

      {/* ─── MAIN ARTICLE LAYOUT ───────────────────────────────────── */}
      {!loading && article && (
        <div 
          className="news-slide" 
          key={current}
          style={{ 
            animation: "slideFadeIn 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            display: "flex", 
            flexDirection: "column", 
            flex: 1,
            zIndex: 1 
          }}
        >
          {/* Image Wrapper Container */}
          <div 
            className="news-image-wrap" 
            style={{ 
              position: "relative", 
              width: "100%", 
              height: "160px", 
              borderRadius: "16px", 
              overflow: "hidden",
              marginBottom: "16px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.3)"
            }}
          >
            <img
              src={article.image || `https://picsum.photos/seed/${current}/400/200`}
              alt={article.title}
              onError={(e) => {
                e.target.src = `https://picsum.photos/seed/${current + 10}/400/200`;
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.6s ease"
              }}
            />
            {/* Dark Linear Gradient overlay for typography contrast */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)" }} />
            
            {/* Publisher Source Badge */}
            <span 
              className="news-source-badge"
              style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                background: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#ffffff",
                padding: "4px 10px",
                borderRadius: "8px",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.5px"
              }}
            >
              {article.source?.name || "Global Digest"}
            </span>
          </div>

          {/* Headline Typography */}
          <div 
            className="news-headline"
            style={{ 
              fontSize: "1.05rem", 
              fontWeight: 700, 
              lineHeight: "1.4", 
              marginBottom: "8px", 
              color: "#ffffff",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {article.title}
          </div>

          {/* Subtext Description Block */}
          <div 
            className="news-desc"
            style={{ 
              fontSize: "0.85rem", 
              lineHeight: "1.5", 
              color: "rgba(255,255,255,0.55)", 
              marginBottom: "20px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {article.description || "Click the read action anchor link below to review full editorial statements regarding this ongoing live release..."}
          </div>

          {/* Footer Controls Integration */}
          <div className="news-footer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
            
            {/* Clickable Pager Controls */}
            <div className="news-dots" style={{ display: "flex", gap: "6px" }}>
              {articles.slice(0, maxDots).map((_, i) => (
                <div
                  key={i}
                  className={`news-dot ${i === current % maxDots ? "active" : ""}`}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: i === current % maxDots ? "18px" : "6px",
                    height: "6px",
                    borderRadius: "6px",
                    background: i === current % maxDots ? "linear-gradient(90deg, #60a5fa, #3b82f6)" : "rgba(255,255,255,0.2)",
                    cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  }}
                />
              ))}
            </div>
            
            {/* Interactive Redirect Button */}
            <a 
              href={article.url && article.url !== "#" ? article.url : undefined}
              target="_blank"
              rel="noreferrer"
              className="news-read-btn"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#60a5fa",
                padding: "6px 14px",
                borderRadius: "10px",
                fontSize: "0.82rem",
                fontWeight: 700,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.background = "#60a5fa"; 
                e.currentTarget.style.color = "#000000";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(96,165,250,0.3)";
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.background = "rgba(255,255,255,0.08)"; 
                e.currentTarget.style.color = "#60a5fa";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Read Full →
            </a>
          </div>
        </div>
      )}

      {/* Scoped CSS Injector */}
      <style>{`
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.4; }
        }
        @keyframes slideFadeIn {
          from { opacity: 0; transform: translateX(8px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmer {
          0% { opacity: 0.3; }
          50% { opacity: 0.75; }
          100% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default NewsWidget;