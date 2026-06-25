import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const CATS = [
  { id: "action",   name: "Action",   icon: "💥", color: "#ff6b35", bg: "rgba(255,107,53,0.12)",  border: "rgba(255,107,53,0.35)" },
  { id: "comedy",   name: "Comedy",   icon: "😂", color: "#f7c948", bg: "rgba(247,201,72,0.12)",  border: "rgba(247,201,72,0.35)" },
  { id: "drama",    name: "Drama",    icon: "🎭", color: "#a78bfa", bg: "rgba(167,139,250,0.12)", border: "rgba(167,139,250,0.35)" },
  { id: "music",    name: "Music",    icon: "🎵", color: "#34d399", bg: "rgba(52,211,153,0.12)",  border: "rgba(52,211,153,0.35)" },
  { id: "sports",   name: "Sports",   icon: "⚽", color: "#38bdf8", bg: "rgba(56,189,248,0.12)",  border: "rgba(56,189,248,0.35)" },
  { id: "thriller", name: "Thriller", icon: "😱", color: "#f87171", bg: "rgba(248,113,113,0.12)", border: "rgba(248,113,113,0.35)" },
  { id: "fantasy",  name: "Fantasy",  icon: "🧙", color: "#c084fc", bg: "rgba(192,132,252,0.12)", border: "rgba(192,132,252,0.35)" },
  { id: "romance",  name: "Romance",  icon: "💖", color: "#fb7185", bg: "rgba(251,113,133,0.12)", border: "rgba(251,113,133,0.35)" },
];

export default function Categories() {
  const navigate = useNavigate();
  const { setCategories } = useStore();
  const [selected, setSelected] = useState([]);

  const toggle = (id) =>
    setSelected((p) => p.includes(id) ? p.filter((c) => c !== id) : [...p, id]);

  const handleContinue = () => {
    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-12 px-6"
      style={{ background: "linear-gradient(135deg,#0a0a1a,#0f0f2e,#0a0a1a)" }}>

      {/* Bg orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 rounded-full pointer-events-none opacity-10"
        style={{ background: "radial-gradient(circle,#6c63ff,transparent)", filter: "blur(100px)" }} />
      <div className="fixed bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none opacity-10"
        style={{ background: "radial-gradient(circle,#ff6584,transparent)", filter: "blur(100px)" }} />

      {/* Header */}
      <div className="text-center mb-10" style={{ animation: "slideUp 0.6s ease both" }}>
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          style={{ background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.3)", color: "#a89cff" }}>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Step 2 of 2
        </div>
        <h1 className="text-4xl lg:text-5xl font-black mb-4">
          <span style={{ background: "linear-gradient(135deg,#fff,#a89cff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Choose Your Interests
          </span>
        </h1>
        <p style={{ color: "#a0a0c0" }} className="text-base max-w-md mx-auto">
          Select at least <strong className="text-white">3 categories</strong> to personalize your dashboard
        </p>
      </div>

      {/* Progress Pill */}
      <div className="flex items-center gap-3 px-6 py-3 rounded-full mb-10"
        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", animation: "slideUp 0.6s 0.1s ease both" }}>
        <div className="flex gap-2">
          {[0,1,2].map((i) => (
            <div key={i} className="h-2.5 rounded-full transition-all duration-500"
              style={{
                width: selected.length > i ? "28px" : "10px",
                background: selected.length > i
                  ? (selected.length >= 3 ? "#34d399" : "#6c63ff")
                  : "rgba(255,255,255,0.15)",
                boxShadow: selected.length > i ? `0 0 10px ${selected.length >= 3 ? "#34d399" : "#6c63ff"}` : "none",
              }} />
          ))}
        </div>
        <span className="text-sm font-semibold" style={{ color: selected.length >= 3 ? "#34d399" : "#a0a0c0" }}>
          {selected.length >= 3
            ? `✅ ${selected.length} selected — Ready!`
            : `${selected.length}/3 — Pick ${3 - selected.length} more`}
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-3xl w-full mb-10">
        {CATS.map((cat, i) => {
          const isSelected = selected.includes(cat.id);
          return (
            <div key={cat.id} onClick={() => toggle(cat.id)}
              className="relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl cursor-pointer transition-all duration-300"
              style={{
                background: isSelected ? cat.bg : "rgba(255,255,255,0.04)",
                border: isSelected ? `2px solid ${cat.border}` : "2px solid rgba(255,255,255,0.07)",
                boxShadow: isSelected ? `0 8px 32px ${cat.bg}, 0 0 20px ${cat.bg}` : "none",
                transform: isSelected ? "translateY(-4px) scale(1.03)" : "none",
                animationDelay: `${i * 0.06}s`,
                animation: "slideUp 0.5s ease both",
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.background = cat.bg;
                  e.currentTarget.style.transform = "translateY(-4px) scale(1.03)";
                  e.currentTarget.style.border = `2px solid ${cat.border}`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.border = "2px solid rgba(255,255,255,0.07)";
                }
              }}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                  style={{ background: cat.color, color: "#0a0a1a", boxShadow: `0 0 12px ${cat.color}` }}>
                  ✓
                </div>
              )}
              <span className="text-4xl transition-transform duration-300"
                style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))" }}>
                {cat.icon}
              </span>
              <span className="text-sm font-bold text-white">{cat.name}</span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ color: cat.color, background: cat.bg, border: `1px solid ${cat.border}` }}>
                {cat.id}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center gap-4" style={{ animation: "slideUp 0.6s 0.4s ease both" }}>
        <p className="text-xs" style={{ color: "#606080" }}>ℹ️ Minimum 3 categories required to continue</p>
        <button
          onClick={handleContinue}
          disabled={selected.length < 3}
          className="px-16 py-4 rounded-2xl text-base font-bold tracking-wide transition-all duration-300"
          style={{
            background: selected.length >= 3
              ? "linear-gradient(135deg,#6c63ff,#8b5cf6)"
              : "rgba(255,255,255,0.07)",
            color: selected.length >= 3 ? "white" : "#606080",
            border: selected.length >= 3 ? "none" : "1px solid rgba(255,255,255,0.1)",
            cursor: selected.length < 3 ? "not-allowed" : "pointer",
            boxShadow: selected.length >= 3 ? "0 8px 32px rgba(108,99,255,0.4)" : "none",
          }}
          onMouseEnter={(e) => {
            if (selected.length >= 3) {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 16px 48px rgba(108,99,255,0.55)";
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            if (selected.length >= 3)
              e.target.style.boxShadow = "0 8px 32px rgba(108,99,255,0.4)";
          }}
        >
          {selected.length >= 3 ? "Continue to Dashboard →" : `Select ${3 - selected.length} more`}
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
}