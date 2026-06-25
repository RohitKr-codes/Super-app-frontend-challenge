import React, { useState } from "react";
import { useStore } from "../store/useStore";

const NotesWidget = () => {
  // Destructuring safely. Fallback to empty string if notes state is undefined.
  const { notes = "", setNotes } = useStore();
  const [saved, setSaved] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e) => setNotes(e.target.value);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear your premium workspace?")) {
      setNotes("");
      localStorage.removeItem("super_app_notes");
    }
  };

  // Calculating quick dynamic metrics
  const charCount = notes.length;
  const wordCount = notes.trim() === "" ? 0 : notes.trim().split(/\s+/).length;

  return (
    <div
      className="widget notes-widget"
      style={{
        background: "rgba(255, 255, 255, 0.07)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRadius: "24px",
        padding: "24px",
        border: isFocused ? "1px solid rgba(245, 158, 11, 0.4)" : "1px solid rgba(255, 255, 255, 0.15)",
        boxShadow: isFocused 
          ? "0 30px 60px rgba(0, 0, 0, 0.35), 0 0 30px rgba(245, 158, 11, 0.1)" 
          : "0 20px 40px rgba(0, 0, 0, 0.2)",
        color: "#ffffff",
        maxWidth: "420px",
        minHeight: "340px",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
      }}
    >
      {/* Dynamic Background Amber Accent Aura */}
      <div style={{
        position: "absolute",
        top: "-40px",
        left: "-40px",
        width: "150px",
        height: "150px",
        background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, rgba(0,0,0,0) 70%)",
        zIndex: 0,
        pointerEvents: "none"
      }} />

      {/* Header Container */}
      <div className="widget-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", zIndex: 1 }}>
        <div className="widget-title" style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.3px" }}>
          <div className="widget-icon" style={{ fontSize: "1.25rem", background: "rgba(255,255,255,0.08)", padding: "8px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>📝</div>
          Quick Notes
        </div>
        
        {/* Sync / Autosave Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#f59e0b", boxShadow: "0 0 8px #f59e0b", animation: "pulseDot 2s infinite" }} />
          <span style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>
            Live Sync
          </span>
        </div>
      </div>

      {/* Modern Premium Textarea Canvas */}
      <textarea
        className="notes-textarea"
        placeholder="Type, paste, or scribble your elite ideas here..."
        value={notes}
        onChange={handleChange}
        spellCheck={false}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          flex: 1,
          width: "100%",
          minHeight: "160px",
          background: "rgba(0, 0, 0, 0.15)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          borderRadius: "16px",
          padding: "16px",
          color: "rgba(255, 255, 255, 0.95)",
          fontSize: "0.95rem",
          lineHeight: "1.6",
          resize: "none",
          outline: "none",
          fontFamily: "inherit",
          zIndex: 1,
          transition: "all 0.3s ease",
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.2)"
        }}
      />

      {/* Refined Control Footer */}
      <div className="notes-footer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "18px", zIndex: 1 }}>
        
        {/* Interactive Workspace Metrics */}
        <div className="notes-char-count" style={{ display: "flex", gap: "10px", fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
          <span><strong>{wordCount}</strong> words</span>
          <span style={{ color: "rgba(255,255,255,0.15)" }}>|</span>
          <span><strong>{charCount}</strong> chars</span>
        </div>

        {/* Action Button Controls */}
        <div className="notes-actions" style={{ display: "flex", gap: "10px" }}>
          
          {/* Clear Button */}
          <button 
            className="notes-btn clear" 
            onClick={handleClear}
            style={{
              background: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              color: "#f87171",
              padding: "8px 14px",
              borderRadius: "12px",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.color = "#ffffff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(239, 68, 68, 0.1)"; e.currentTarget.style.color = "#f87171"; }}
          >
            🗑️ Clear
          </button>

          {/* Save Button */}
          <button 
            className="notes-btn save" 
            onClick={handleSave}
            style={{
              background: "linear-gradient(135deg, #f59e0b, #d97706)",
              border: "none",
              color: "#ffffff",
              padding: "8px 18px",
              borderRadius: "12px",
              fontSize: "0.82rem",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(245, 158, 11, 0.25)",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 16px rgba(245, 158, 11, 0.4)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(245, 158, 11, 0.25)"; }}
          >
            💾 Save
          </button>

        </div>
      </div>

      {/* Floating Glass Toast Alert Notification */}
      {saved && (
        <div 
          className="notes-saved-toast"
          style={{
            position: "absolute",
            bottom: "80px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(16, 185, 129, 0.15)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            color: "#34d399",
            padding: "8px 16px",
            borderRadius: "30px",
            fontSize: "0.85rem",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
            animation: "toastFlyIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            zIndex: 10
          }}
        >
          ✨Save Successful!
        </div>
      )}

      {/* Isolated Keyframe CSS Injector */}
      <style>{`
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.5; }
        }
        @keyframes toastFlyIn {
          from { bottom: 60px; opacity: 0; transform: translateX(-50%) scale(0.9); }
          to { bottom: 80px; opacity: 1; transform: translateX(-50%) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default NotesWidget;