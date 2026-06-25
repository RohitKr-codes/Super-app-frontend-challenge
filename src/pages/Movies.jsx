import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import { searchMoviesByGenre } from "../services/movieApi";
import { useStore } from "../store/useStore";
import "../styles/movies.css";

const CATEGORY_META = {
  action:   { icon: "💥", color: "#ff6b35" },
  comedy:   { icon: "😂", color: "#f7c948" },
  drama:    { icon: "🎭", color: "#a78bfa" },
  music:    { icon: "🎵", color: "#34d399" },
  sports:   { icon: "⚽", color: "#38bdf8" },
  thriller: { icon: "😱", color: "#f87171" },
  fantasy:  { icon: "🧙", color: "#c084fc" },
  romance:  { icon: "💖", color: "#fb7185" },
};

const Movies = () => {
  const { categories } = useStore();
  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const results = {};
      await Promise.all(
        categories.map(async (cat) => {
          const movies = await searchMoviesByGenre(cat);
          results[cat] = movies.slice(0, 8);
        })
      );
      setMoviesByCategory(results);
      setLoading(false);
    };
    if (categories.length > 0) fetchAll();
  }, [categories]);

  return (
    <div className="movies-page" style={{ background: "#050510", minHeight: "100vh", color: "#ffffff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      
      <div className="movies-content" style={{ padding: "40px 24px", maxWidth: "1400px", margin: "0 auto" }}>
        
        {/* Luxury Typography Hero Banner header */}
        <div className="movies-header" style={{ marginBottom: "48px", position: "relative" }}>
          <h1 style={{ fontSize: "2.4rem", fontWeight: 900, letterSpacing: "-1px", marginBottom: "8px", color: "#ffffff" }}>
            🎬 <span style={{ background: "linear-gradient(135deg, #6c63ff, #ff6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Entertainment</span> Discovery
          </h1>
          <p style={{ fontSize: "0.95rem", color: "rgba(255, 255, 255, 0.45)", fontWeight: 500 }}>
            Movies curated based on your selected interests
          </p>
          <div style={{ position: "absolute", top: "-50px", left: "-20px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        </div>

        {/* ─── PREMIUM LOAD MASK PRELOAD SKELETON ───────────────────── */}
        {loading && (
          <div className="movies-loading" style={{ display: "flex", flexDirection: "column", gap: "30px", padding: "40px 0" }}>
            {[1, 2].map((group) => (
              <div key={group} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "180px", height: "24px", borderRadius: "6px", background: "rgba(255,255,255,0.04)", animation: "movieShimmer 1.5s infinite" }} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
                  {[1, 2, 4, 5].map((card) => (
                    <div key={card} style={{ width: "100%", height: "340px", borderRadius: "20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", animation: "movieShimmer 1.5s infinite" }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ─── DYNAMIC STREAM CATEGORY LOOP RENDER ──────────────────── */}
        {!loading &&
          categories.map((cat, idx) => {
            const movies = moviesByCategory[cat] || [];
            const meta = CATEGORY_META[cat];
            return (
              <div
                key={cat}
                className="movie-category-section"
                style={{ 
                  marginBottom: "48px",
                  opacity: 0,
                  transform: "translateY(20px)",
                  animation: `sectionFadeIn 0.6s cubic-bezier(0.165, 0.84, 0.44, 1) forwards`,
                  animationDelay: `${idx * 0.15}s`
                }}
              >
                {/* Modern Strip Header Title Row */}
                <div className="category-section-header" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <span className="category-section-icon" style={{ fontSize: "1.25rem", padding: "6px 10px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px" }}>
                    {meta?.icon}
                  </span>
                  <span
                    className="category-section-title"
                    style={{ color: meta?.color || "#ffffff", fontSize: "1.25rem", fontWeight: 800, letterSpacing: "-0.2px" }}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </span>
                  
                  {/* Neon Micro Line Rule divider */}
                  <div className="category-section-line" style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, ${meta?.color || "rgba(255,255,255,0.15)"} 0%, rgba(255,255,255,0.02) 100%)`, opacity: 0.4 }} />
                  
                  <span className="category-section-count" style={{ fontSize: "0.78rem", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "1px" }}>
                    {movies.length} films available
                  </span>
                </div>

                {/* Empty Array Vector Alternative */}
                {movies.length === 0 ? (
                  <div className="movies-empty" style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.08)", padding: "40px", textCenter: "center", borderRadius: "16px", color: "rgba(255,255,255,0.35)", fontSize: "0.9rem", fontWeight: 500 }}>
                    No movies found for this category.
                  </div>
                ) : (
                  /* High performance Grid Array Container Layout */
                  <div className="movies-row" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "24px" }}>
                    {movies.map((movie, i) => (
                      <div
                        key={movie.imdbID}
                        style={{
                          opacity: 0,
                          transform: "scale(0.95)",
                          animation: `cardPopIn 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards`,
                          animationDelay: `${(idx * 0.1) + (i * 0.04)}s`
                        }}
                      >
                        <MovieCard
                          movie={movie}
                          onClick={setSelectedMovie}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
      </div>

      {/* Render Portal Target Modal Frame Overlay */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {/* Hardware-Accelerated Dynamic Animation Rules */}
      <style>{`
        @keyframes sectionFadeIn {
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes cardPopIn {
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes movieShimmer {
          0% { opacity: 0.3; }
          50% { opacity: 0.65; }
          100% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default Movies;