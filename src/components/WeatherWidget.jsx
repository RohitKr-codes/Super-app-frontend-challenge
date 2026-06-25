import React, { useState, useEffect } from "react";
import axios from "axios";

const API_KEY = "4d8fb5b93d4af21d66a2948a50748dc5";

const ICONS = {
  Clear: "☀️", Clouds: "☁️", Rain: "🌧️", Drizzle: "🌦️",
  Thunderstorm: "⛈️", Snow: "❄️", Mist: "🌫️", Fog: "🌫️",
  Haze: "🌫️", default: "🌤️",
};

const fetchByCity = (city) =>
  axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);

const fetchByCoords = (lat, lon) =>
  axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);

const MOCK = {
  name: "Mumbai", sys: { country: "IN" },
  main: { temp: 32, feels_like: 36, humidity: 78, pressure: 1008 },
  weather: [{ main: "Clear", description: "clear sky" }],
  wind: { speed: 4.2 },
};

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const load = async (city) => {
    setLoading(true); setError("");
    try {
      const { data } = await fetchByCity(city);
      setWeather(data);
    } catch {
      setError(`"${city}" not found. Loading local fallback.`);
      setWeather(MOCK);
    } finally { setLoading(false); }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          try {
            const { data } = await fetchByCoords(coords.latitude, coords.longitude);
            setWeather(data);
          } catch { setWeather(MOCK); }
          finally { setLoading(false); }
        },
        () => load("Mumbai")
      );
    } else { load("Mumbai"); }
  }, []);

  const icon = weather ? (ICONS[weather.weather[0].main] || ICONS.default) : ICONS.default;

  const stats = weather ? [
    { label: "Humidity",   value: `${weather.main.humidity}%`,                icon: "💧", color: "#38bdf8" },
    { label: "Wind Speed", value: `${(weather.wind.speed * 3.6).toFixed(1)} km/h`, icon: "💨", color: "#34d399" },
    { label: "Barometer",  value: `${weather.main.pressure} hPa`,               icon: "📊", color: "#a78bfa" },
    { label: "Feels Like", value: `${Math.round(weather.main.feels_like)}°C`,    icon: "🌡️", color: "#fb7185" },
  ] : [];

  return (
    <div
      className="h-full rounded-2xl p-6 flex flex-col"
      style={{
        background: "rgba(255, 255, 255, 0.07)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: isFocused ? "1px solid rgba(56, 189, 248, 0.4)" : "1px solid rgba(255, 255, 255, 0.15)",
        position: "relative",
        overflow: "hidden",
        boxShadow: isFocused 
          ? "0 30px 60px rgba(0, 0, 0, 0.35), 0 0 30px rgba(56, 189, 248, 0.1)" 
          : "0 20px 40px rgba(0, 0, 0, 0.25)",
        color: "#ffffff",
        maxWidth: "380px",
        fontFamily: "'Inter', system-ui, sans-serif",
        transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
      }}
      onMouseEnter={(e) => {
        if (!isFocused) {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 30px 60px rgba(0, 0, 0, 0.35), 0 0 40px rgba(56, 189, 248, 0.1)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isFocused) {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.25)";
        }
      }}
    >
      {/* Dynamic Animated Status Indicator Border Strip */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ 
          background: loading ? "linear-gradient(90deg, #38bdf8, #a78bfa)" : "linear-gradient(90deg, #38bdf8, #0ea5e9)", 
          transition: "all 0.5s ease" 
        }} 
      />

      {/* Deep Neon Atmospheric Radial Blur Glow */}
      <div style={{
        position: "absolute",
        top: "-40px",
        left: "-40px",
        width: "160px",
        height: "160px",
        background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(0,0,0,0) 70%)",
        zIndex: 0,
        pointerEvents: "none"
      }} />

      {/* Header Container Layout */}
      <div className="flex items-center gap-2 mb-5" style={{ zIndex: 1 }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
          style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.05)" }}>🌤️</div>
        <span className="text-xs font-black uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)", letterSpacing: "1.5px" }}>Climate Forecast</span>
      </div>

      {/* High-End Search Input Field Group */}
      <div className="flex gap-2 mb-5" style={{ zIndex: 1 }}>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && input.trim() && load(input.trim())}
          placeholder="Lookup city matrix..."
          className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
          style={{ 
            background: "rgba(0, 0, 0, 0.15)", 
            border: "1px solid rgba(255,255,255,0.05)", 
            color: "#fff",
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.2)"
          }}
          onFocus={(e) => { 
            setIsFocused(true);
            e.target.style.borderColor = "rgba(56,189,248,0.5)"; 
            e.target.style.background = "rgba(56,189,248,0.03)";
          }}
          onBlur={(e) => { 
            setIsFocused(false);
            e.target.style.borderColor = "rgba(255,255,255,0.05)"; 
            e.target.style.background = "rgba(0, 0, 0, 0.15)";
          }}
        />
        <button 
          onClick={() => input.trim() && load(input.trim())}
          className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95"
          style={{ 
            background: "linear-gradient(135deg, #38bdf8, #0284c7)", 
            border: "none", 
            color: "white", 
            cursor: "pointer",
            fontWeight: "700",
            boxShadow: "0 4px 12px rgba(56,189,248,0.25)"
          }}
          onMouseEnter={(e) => { e.currentTarget.style.filter = "brightness(1.12)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.filter = "none"; }}
        >
          Go
        </button>
      </div>

      {/* ─── LOADING SKELETON STATE RENDER ────────────────────────── */}
      {loading && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-6">
          <div className="w-10 h-10 rounded-full border-2 border-dashed animate-spin"
            style={{ borderColor: "rgba(255,255,255,0.1)", borderTopColor: "#38bdf8" }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "1px" }}>Locating Satellite Feeds...</span>
        </div>
      )}

      {/* ─── ACTIVE DATA VIEW LAYOUT ───────────────────────────────── */}
      {!loading && weather && (
        <div style={{ display: "flex", flexDirection: "column", flex: 1, animation: "fadeInUp 0.4s ease-out" }}>
          
          {error && (
            <p className="text-xs mb-4 px-3 py-2.5 rounded-xl border" style={{ color: "#f59e0b", background: "rgba(245,158,11,0.06)", borderColor: "rgba(245,158,11,0.15)", fontWeight: 500 }}>
              ⚠️ {error}
            </p>
          )}

          {/* Centralized Primary Weather Presentation */}
          <div className="text-center mb-5" style={{ zIndex: 1 }}>
            <span className="text-5xl block mb-2" style={{ filter: "drop-shadow(0 8px 16px rgba(56,189,248,0.35))", animation: "premiumFloat 4s ease-in-out infinite" }}>
              {icon}
            </span>
            <div className="text-4xl font-extrabold mb-1 tracking-tighter"
              style={{ background: "linear-gradient(135deg, #ffffff 30%, #a78bfa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {Math.round(weather.main.temp)}°C
            </div>
            <div className="text-xs font-bold capitalize mb-1" style={{ color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "1px" }}>
              {weather.weather[0].description}
            </div>
            <div className="text-sm font-semibold tracking-wide mt-2" style={{ color: "#ffffff" }}>
              📍 {weather.name}<span style={{ color: "rgba(255,255,255,0.35)", fontWeight: 400 }}>, {weather.sys.country}</span>
            </div>
          </div>

          {/* Dynamic 2x2 Macro Weather Attribute Metric Grid */}
          <div className="grid grid-cols-2 gap-3 mt-auto" style={{ zIndex: 1 }}>
            {stats.map((s) => (
              <div 
                key={s.label} 
                className="flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300"
                style={{ 
                  background: "rgba(0, 0, 0, 0.12)", 
                  border: "1px solid rgba(255,255,255,0.04)" 
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = `${s.color}35`;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(0, 0, 0, 0.12)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span className="text-base" style={{ filter: `drop-shadow(0 2px 6px ${s.color}40)` }}>{s.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>{s.label}</span>
                <span className="text-sm font-bold" style={{ color: s.color, tracking: "-0.2px" }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Component Specific CSS Keyframe Matrix */}
      <style>{`
        @keyframes premiumFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}