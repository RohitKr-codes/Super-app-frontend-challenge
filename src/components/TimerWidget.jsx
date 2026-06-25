import React, { useState, useEffect, useRef, useCallback } from "react";

export default function TimerWidget() {
  const [h, setH] = useState(0);
  const [m, setM] = useState(5);
  const [s, setS] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [totalSecs, setTotalSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [expired, setExpired] = useState(false);
  const ref = useRef(null);

  const stop = useCallback(() => { clearInterval(ref.current); ref.current = null; }, []);

  useEffect(() => {
    if (running && remaining > 0) {
      ref.current = setInterval(() => {
        setRemaining((p) => {
          if (p <= 1) { stop(); setRunning(false); setExpired(true); return 0; }
          return p - 1;
        });
      }, 1000);
    }
    return stop;
  }, [running, stop]);

  const handleStart = () => {
    if (expired) {
      const t = h * 3600 + m * 60 + s;
      if (!t) return;
      setExpired(false); setTotalSecs(t); setRemaining(t);
      setTimeout(() => setRunning(true), 30);
      return;
    }
    if (remaining === 0) {
      const t = h * 3600 + m * 60 + s;
      if (!t) return;
      setTotalSecs(t); setRemaining(t);
      setTimeout(() => setRunning(true), 30);
    } else { setRunning(true); }
  };

  const handlePause = () => { stop(); setRunning(false); };
  const handleReset = () => { stop(); setRunning(false); setExpired(false); setRemaining(0); setTotalSecs(0); };

  const fmt  = (n) => String(n).padStart(2, "0");
  const dh   = fmt(Math.floor(remaining / 3600));
  const dm   = fmt(Math.floor((remaining % 3600) / 60));
  const ds   = fmt(remaining % 60);
  const R    = 54; // Slightly increased for better layout balance
  const CIRC = 2 * Math.PI * R;
  const pct  = totalSecs > 0 ? remaining / totalSecs : 1;
  const dash = CIRC * (1 - pct);

  return (
    <div 
      className="h-full rounded-2xl p-6 flex flex-col"
      style={{ 
        background: "rgba(255, 255, 255, 0.07)", 
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.15)", 
        position: "relative", 
        overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.25)",
        maxWidth: "380px",
        fontFamily: "'Inter', system-ui, sans-serif",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 30px 60px rgba(0, 0, 0, 0.35), 0 0 40px rgba(52, 211, 153, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.25)";
      }}
    >
      {/* Top Gradient Active Border Indicator */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ background: running ? "linear-gradient(90deg, #34d399, #60a5fa)" : "linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.1))", transition: "all 0.5s ease" }} />

      {/* Subtle Dynamic Ambient Backlight Glow */}
      <div style={{
        position: "absolute",
        bottom: "-60px",
        left: "-60px",
        width: "160px",
        height: "160px",
        background: expired 
          ? "radial-gradient(circle, rgba(239,68,68,0.2) 0%, rgba(0,0,0,0) 70%)" 
          : running 
            ? "radial-gradient(circle, rgba(52,211,153,0.15) 0%, rgba(0,0,0,0) 70%)"
            : "radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 70%)",
        zIndex: 0,
        pointerEvents: "none",
        transition: "all 0.5s ease"
      }} />

      {/* Header */}
      <div className="flex items-center gap-2 mb-6" style={{ zIndex: 1 }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
          style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(5px)", border: "1px solid rgba(255,255,255,0.08)" }}>⏱️</div>
        <span className="text-xs font-black uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px" }}>Timer</span>
        
        {expired && (
          <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: "rgba(52,211,153,0.2)", color: "#34d399", border: "1px solid rgba(52,211,153,0.3)", animation: "pulseGlow 1.5s infinite" }}>
            🎉 Finished!
          </span>
        )}
        {running && (
          <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: "rgba(96,165,250,0.15)", color: "#60a5fa", border: "1px solid rgba(96,165,250,0.2)" }}>
            ⚡ Live
          </span>
        )}
      </div>

      {/* Progress Ring & Countdown Display */}
      <div className="flex flex-col items-center mb-6" style={{ zIndex: 1 }}>
        <div className="relative" style={{ width: 140, height: 140 }}>
          <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
            <defs>
              <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="expiredG" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
            </defs>
            {/* Outer shadow/track ring */}
            <circle cx="70" cy="70" r={R} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="7" />
            {/* Active animated progress ring */}
            <circle 
              cx="70" 
              cy="70" 
              r={R} 
              fill="none" 
              stroke={expired ? "url(#expiredG)" : "url(#tg)"} 
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={dash}
              style={{ transition: "stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease" }} 
            />
          </svg>
          
          {/* Central Time Typography */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span 
              className="text-2xl font-bold tracking-wider font-mono"
              style={{ 
                color: expired ? "#ef4444" : "#ffffff",
                textShadow: expired ? "0 0 15px rgba(239,68,68,0.5)" : "0 2px 10px rgba(0,0,0,0.2)",
                animation: expired ? "timeBlip 0.8s infinite" : "none",
                fontSize: "1.65rem",
                letterSpacing: "0.5px"
              }}
            >
              {remaining > 0 || running
                ? `${dh}:${dm}:${ds}`
                : `${fmt(h)}:${fmt(m)}:${fmt(s)}`}
            </span>
          </div>
        </div>
      </div>

      {/* Configurable Numerical Inputs (Hidden smoothly during countdown) */}
      {!running && !expired && (
        <div className="grid grid-cols-3 gap-3 mb-6" style={{ zIndex: 1, animation: "fadeIn 0.3s ease" }}>
          {[
            { label: "Hours", val: h, set: setH, max: 23 },
            { label: "Mins", val: m, set: setM, max: 59 },
            { label: "Secs", val: s, set: setS, max: 59 },
          ].map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)" }}>{f.label}</label>
              <input 
                type="number" 
                min={0} 
                max={f.max} 
                value={f.val}
                onChange={(e) => f.set(Math.min(f.max, Math.max(0, +e.target.value || 0)))}
                className="w-full text-center py-2.5 rounded-xl text-lg font-bold outline-none transition-all"
                style={{ 
                  background: "rgba(255,255,255,0.05)", 
                  border: "1px solid rgba(255,255,255,0.1)", 
                  color: "#fff",
                  fontFamily: "monospace"
                }}
                onFocus={(e) => { 
                  e.target.style.borderColor = "#34d399"; 
                  e.target.style.background = "rgba(52,211,153,0.05)";
                  e.target.style.boxShadow = "0 0 15px rgba(52,211,153,0.15)"; 
                }}
                onBlur={(e) => { 
                  e.target.style.borderColor = "rgba(255,255,255,0.1)"; 
                  e.target.style.background = "rgba(255,255,255,0.05)";
                  e.target.style.boxShadow = "none"; 
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Interactive Action Control Grid */}
      <div className="flex gap-2.5 mt-auto" style={{ zIndex: 1 }}>
        {!running ? (
          <button 
            onClick={handleStart}
            className="flex-1 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95"
            style={{ 
              background: expired ? "linear-gradient(135deg, #f87171, #ef4444)" : "linear-gradient(135deg, #34d399, #059669)", 
              border: "none", 
              color: "white", 
              cursor: "pointer",
              fontWeight: "700",
              boxShadow: expired ? "0 6px 20px rgba(239,68,68,0.3)" : "0 6px 20px rgba(52,211,153,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = "brightness(1.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = "none"; }}
          >
            {expired ? "🔄 Restart" : remaining > 0 ? "▶ Resume" : "🚀 Start Timer"}
          </button>
        ) : (
          <button 
            onClick={handlePause}
            className="flex-1 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95"
            style={{ 
              background: "linear-gradient(135deg, #f59e0b, #d97706)", 
              border: "none", 
              color: "white", 
              cursor: "pointer",
              fontWeight: "700",
              boxShadow: "0 6px 20px rgba(245,158,11,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = "brightness(1.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = "none"; }}
          >
            ⏸ Pause
          </button>
        )}
        
        {/* Reset Utility Button */}
        <button 
          onClick={handleReset}
          className="px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95"
          style={{ 
            background: "rgba(255,255,255,0.06)", 
            border: "1px solid rgba(255,255,255,0.12)", 
            color: "rgba(255,255,255,0.6)", 
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
        >
          Reset
        </button>
      </div>

      {/* Component-isolated Animation Styles */}
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 1; box-shadow: 0 0 5px rgba(52,211,153,0.2); }
          50% { transform: scale(1.03); opacity: 0.8; box-shadow: 0 0 15px rgba(52,211,153,0.5); }
        }
        @keyframes timeBlip {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.97); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}