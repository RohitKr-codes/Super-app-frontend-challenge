import React, { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/movieApi";
import "../styles/modal.css"; // Keep your existing stylesheet link active safely

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    fetchMovieDetails(movie.imdbID).then((data) => {
      setDetails(data);
      setLoading(false);
    });
    return () => { document.body.style.overflow = ""; };
  }, [movie.imdbID]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : `https://picsum.photos/seed/${movie.imdbID}/300/450`;

  return (
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(5, 5, 10, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "'Inter', system-ui, sans-serif",
        animation: "modalFadeIn 0.3s ease-out"
      }}
    >
      <div 
        className="modal-box"
        style={{
          background: "rgba(20, 20, 35, 0.75)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "28px",
          width: "100%",
          maxWidth: "840px",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: "0 30px 70px rgba(0, 0, 0, 0.6), 0 0 100px rgba(229, 9, 20, 0.15)",
          color: "#ffffff",
          display: "flex",
          flexDirection: window.innerWidth < 640 ? "column" : "row",
          animation: "modalSlideUp 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)"
        }}
      >
        {/* Luxury Corner Close Button */}
        <button 
          className="modal-close" 
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#ffffff",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            fontSize: "0.9rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#e50914"; e.currentTarget.style.borderColor = "#e50914"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
        >
          ✕
        </button>

        {/* ─── LOADING MATRIX STATE ──────────────────────────────────── */}
        {loading ? (
          <div className="modal-loading" style={{ width: "100%", minHeight: "400px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px" }}>
            <div className="modal-spinner" style={{ width: "40px", height: "40px", borderRadius: "50%", border: "3px solid rgba(255,255,255,0.05)", borderTopColor: "#e50914", animation: "modalSpin 1s linear infinite" }} />
            <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px" }}>Loading Metadata...</span>
          </div>
        ) : (
          <>
            {/* ─── LEFT DUAL-PANE COLUMN: POSTER CANVAS ────────────────── */}
            <div 
              className="modal-poster-wrap"
              style={{
                flex: "0 0 320px",
                position: "relative",
                overflow: "hidden",
                borderRight: "1px solid rgba(255,255,255,0.08)"
              }}
            >
              {/* Diffused Background Ambient Backdrop Poster */}
              <div
                className="modal-poster-bg"
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url(${poster})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: "blur(30px) brightness(0.4)",
                  transform: "scale(1.2)"
                }}
              />
              {/* Sharp Front Projection Image Container */}
              <div style={{ position: "relative", padding: "30px", display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                <img 
                  className="modal-poster-img" 
                  src={poster} 
                  alt={movie.Title} 
                  style={{
                    width: "100%",
                    borderRadius: "16px",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
                    objectFit: "cover"
                  }}
                />
              </div>
            </div>

            {/* ─── RIGHT DUAL-PANE COLUMN: SCHEDULER DETAILS ────────────── */}
            <div className="modal-body" style={{ flex: 1, padding: "40px 35px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <div className="modal-title" style={{ fontSize: "1.85rem", fontWeight: 900, lineHeight: "1.2", letterSpacing: "-0.5px", marginBottom: "8px", color: "#ffffff" }}>
                  {details?.Title || movie.Title}
                </div>
                <div className="modal-year" style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>
                  📅 {details?.Year} &nbsp;·&nbsp; 🌐 {details?.Language || "English"}
                </div>
              </div>

              {/* Badges Bar Row */}
              <div className="modal-badges" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {details?.imdbRating && details.imdbRating !== "N/A" && (
                  <span className="modal-badge badge-rating" style={{ background: "rgba(245, 158, 11, 0.15)", border: "1px solid rgba(245, 158, 11, 0.25)", color: "#fbbf24", padding: "6px 14px", borderRadius: "12px", fontSize: "0.78rem", fontWeight: 700 }}>
                    ⭐ {details.imdbRating} / 10
                  </span>
                )}
                {details?.Runtime && details.Runtime !== "N/A" && (
                  <span className="modal-badge badge-runtime" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)", padding: "6px 14px", borderRadius: "12px", fontSize: "0.78rem", fontWeight: 700 }}>
                    🕐 {details.Runtime}
                  </span>
                )}
                {details?.Genre &&
                  details.Genre.split(",").slice(0, 3).map((g) => (
                    <span key={g} className="modal-badge badge-genre" style={{ background: "rgba(229, 9, 20, 0.12)", border: "1px solid rgba(229, 9, 20, 0.25)", color: "#f87171", padding: "6px 14px", borderRadius: "12px", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {g.trim()}
                    </span>
                  ))}
              </div>

              {/* Plot Section Container */}
              {details?.Plot && details.Plot !== "N/A" && (
                <div>
                  <div className="modal-section-title" style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1.5px", fontWeight: 800, color: "rgba(255,255,255,0.3)", marginBottom: "6px" }}>Plot Blueprint</div>
                  <div className="modal-plot" style={{ fontSize: "0.92rem", lineHeight: "1.6", color: "rgba(255,255,255,0.75)" }}>{details.Plot}</div>
                </div>
              )}

              {/* Actors Deck */}
              {details?.Actors && details.Actors !== "N/A" && (
                <div>
                  <div className="modal-section-title" style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1.5px", fontWeight: 800, color: "rgba(255,255,255,0.3)", marginBottom: "8px" }}>Starring Cast</div>
                  <div className="modal-cast" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {details.Actors.split(",").map((a) => (
                      <span 
                        key={a} 
                        className="cast-chip"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#ffffff",
                          padding: "6px 12px",
                          borderRadius: "10px",
                          fontSize: "0.82rem",
                          fontWeight: 500
                        }}
                      >
                        {a.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Director Credits */}
              {details?.Director && details.Director !== "N/A" && (
                <div style={{ marginTop: "auto", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="modal-section-title" style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1.5px", fontWeight: 800, color: "rgba(255,255,255,0.3)", marginBottom: "4px" }}>Director</div>
                  <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem", fontWeight: 600 }}>
                    🎬 {details.Director}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Embedded High Fidelity Keyframes */}
      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes modalSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default MovieModal;