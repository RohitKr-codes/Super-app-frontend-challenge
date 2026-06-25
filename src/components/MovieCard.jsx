import React from "react";

const MovieCard = ({ movie, onClick }) => {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : `https://picsum.photos/seed/${movie.imdbID}/300/450`;

  return (
    <div 
      className="movie-card" 
      onClick={() => onClick(movie)}
      style={{
        cursor: "pointer",
        perspective: "1000px",
        fontFamily: "'Inter', system-ui, sans-serif"
      }}
    >
      <div 
        className="movie-card-inner"
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderRadius: "20px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
          transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(229, 9, 20, 0.2), 0 0 30px rgba(255,255,255,0.05)";
          e.currentTarget.style.borderColor = "rgba(229, 9, 20, 0.4)";
          if(e.currentTarget.querySelector('.movie-overlay')) {
            e.currentTarget.querySelector('.movie-overlay').style.opacity = "1";
          }
          if(e.currentTarget.querySelector('.movie-poster')) {
            e.currentTarget.querySelector('.movie-poster').style.transform = "scale(1.08)";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)";
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
          if(e.currentTarget.querySelector('.movie-overlay')) {
            e.currentTarget.querySelector('.movie-overlay').style.opacity = "0";
          }
          if(e.currentTarget.querySelector('.movie-poster')) {
            e.currentTarget.querySelector('.movie-poster').style.transform = "scale(1)";
          }
        }}
      >
        {/* Poster Media Block */}
        <div 
          className="movie-poster-wrap" 
          style={{ 
            position: "relative", 
            width: "100%", 
            height: "360px", 
            overflow: "hidden",
            background: "#0d0d1a"
          }}
        >
          <img
            src={poster}
            alt={movie.Title}
            className="movie-poster"
            loading="lazy"
            onError={(e) => {
              e.target.src = `https://picsum.photos/seed/${movie.imdbID}/300/450`;
            }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)"
            }}
          />
          
          {/* Immersive Dark Shadow Overlay */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,26,0.95) 0%, transparent 40%)", zIndex: 1 }} />

          {/* Premium Dynamic Action Hover Mask Overlay */}
          <div 
            className="movie-overlay"
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(229, 9, 20, 0.75), rgba(13, 13, 26, 0.9))",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0,
              gap: "12px",
              zIndex: 2,
              transition: "opacity 0.3s ease"
            }}
          >
            <div 
              className="movie-play-btn"
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                background: "#ffffff",
                color: "#e50914",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                paddingLeft: "4px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
                transform: "scale(1)",
                transition: "transform 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.15)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              ▶
            </div>
            <span 
              className="movie-view-text"
              style={{
                color: "#ffffff",
                fontSize: "0.82rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "2px",
                textShadow: "0 2px 10px rgba(0,0,0,0.5)"
              }}
            >
              View Details
            </span>
          </div>
        </div>

        {/* Info Layout */}
        <div className="movie-info" style={{ padding: "16px", background: "#0d0d1a" }}>
          <div 
            className="movie-title"
            style={{
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "#ffffff",
              marginBottom: "6px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {movie.Title}
          </div>
          <div className="movie-year" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px" }}>
            📅 {movie.Year}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;