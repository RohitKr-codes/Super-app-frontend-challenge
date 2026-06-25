import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const features = [
  { icon: "🌤️", text: "Live Weather Updates" },
  { icon: "📰", text: "Real-Time News Feed" },
  { icon: "🎬", text: "Movie Recommendations" },
  { icon: "📝", text: "Persistent Smart Notes" },
  { icon: "⏱️", text: "Countdown Timer" },
];

const fields = [
  { name: "name",     label: "Full Name",     icon: "👤", type: "text",  placeholder: "John Doe" },
  { name: "username", label: "Username",      icon: "🆔", type: "text",  placeholder: "johndoe_99" },
  { name: "email",    label: "Email Address", icon: "✉️", type: "email", placeholder: "john@email.com" },
  { name: "mobile",   label: "Mobile Number", icon: "📱", type: "text",  placeholder: "10-digit number" },
];

export default function Register() {
  const { setUser } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", username: "", email: "", mobile: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (data) => {
    const e = {};
    if (!data.name.trim()) e.name = "Name is required";
    else if (!/^[a-zA-Z\s]+$/.test(data.name)) e.name = "Only alphabets allowed";
    if (!data.username.trim()) e.username = "Username is required";
    else if (!/^[a-zA-Z0-9_]+$/.test(data.username)) e.username = "Alphanumeric & underscore only";
    if (!data.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Enter a valid email";
    if (!data.mobile.trim()) e.mobile = "Mobile is required";
    else if (!/^\d{10}$/.test(data.mobile)) e.mobile = "Exactly 10 digits required";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...formData, [name]: value });
      setErrors((p) => ({ ...p, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    const errs = validate(formData);
    setErrors((p) => ({ ...p, [name]: errs[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = { name: true, username: true, email: true, mobile: true };
    setTouched(allTouched);
    const errs = validate(formData);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitting(true);
      await new Promise((r) => setTimeout(r, 800));
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0a0a1a 0%,#0f0f2e 50%,#0a0a1a 100%)" }}>

      {/* BG Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle,#6c63ff,transparent)", filter: "blur(80px)" }} />
      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle,#ff6584,transparent)", filter: "blur(80px)" }} />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl"
        style={{ border: "1px solid rgba(255,255,255,0.08)" }}>

        {/* ── LEFT PANEL ── */}
        <div className="hidden lg:flex flex-col justify-center p-12 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg,#1a1a3e,#2d1b69,#111128)" }}>
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 70% 20%,rgba(108,99,255,0.25),transparent 60%)" }} />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8"
              style={{ background: "rgba(108,99,255,0.2)", border: "1px solid rgba(108,99,255,0.4)", color: "#a89cff" }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Super App
            </div>

            <h1 className="text-4xl font-black leading-tight mb-5 font-sans">
              Your Personal<br />
              <span style={{ background: "linear-gradient(135deg,#a89cff,#ff6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Super Dashboard
              </span>
            </h1>

            <p className="text-sm leading-relaxed mb-10" style={{ color: "#a0a0c0" }}>
              Weather, news, movies, notes and timer — all in one beautiful app. Built for you.
            </p>

            <div className="flex flex-col gap-4">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: "rgba(108,99,255,0.2)", border: "1px solid rgba(108,99,255,0.3)" }}>
                    {f.icon}
                  </div>
                  <span className="text-sm font-medium" style={{ color: "#c0c0e0" }}>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT FORM PANEL ── */}
        <div className="flex flex-col justify-center p-8 lg:p-12" style={{ background: "#13132b" }}>
          <div className="mb-8">
            <h2 className="text-3xl font-black mb-2">Create Account ✨</h2>
            <p className="text-sm" style={{ color: "#a0a0c0" }}>Fill in your details to get started</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {fields.map((field, idx) => (
              <div key={field.name} className="flex flex-col gap-2"
                style={{ animation: `slideUp 0.5s ${idx * 0.1}s ease both` }}>
                <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "#7070a0" }}>
                  {field.label}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg pointer-events-none z-10">
                    {field.icon}
                  </span>
                  <input
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="off"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl text-sm font-medium outline-none transition-all duration-300"
                    style={{
                      background: errors[field.name] && touched[field.name]
                        ? "rgba(255,101,132,0.08)" : "rgba(255,255,255,0.05)",
                      border: errors[field.name] && touched[field.name]
                        ? "1.5px solid rgba(255,101,132,0.6)" : "1.5px solid rgba(255,255,255,0.1)",
                      color: "#fff",
                      boxShadow: "none",
                    }}
                    onFocus={(e) => {
                      if (!(errors[field.name] && touched[field.name])) {
                        e.target.style.borderColor = "rgba(108,99,255,0.7)";
                        e.target.style.boxShadow = "0 0 0 3px rgba(108,99,255,0.15)";
                        e.target.style.background = "rgba(108,99,255,0.07)";
                      }
                    }}
                    onBlurCapture={(e) => {
                      e.target.style.boxShadow = "none";
                      if (!(errors[field.name] && touched[field.name])) {
                        e.target.style.borderColor = "rgba(255,255,255,0.1)";
                        e.target.style.background = "rgba(255,255,255,0.05)";
                      }
                    }}
                  />
                </div>
                {errors[field.name] && touched[field.name] && (
                  <span className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: "#ff6584", animation: "slideUp 0.3s ease" }}>
                    ⚠️ {errors[field.name]}
                  </span>
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full py-4 rounded-xl text-base font-bold tracking-wide transition-all duration-300 relative overflow-hidden group"
              style={{
                background: submitting ? "rgba(108,99,255,0.4)" : "linear-gradient(135deg,#6c63ff,#8b5cf6)",
                border: "none",
                color: "white",
                cursor: submitting ? "not-allowed" : "pointer",
                boxShadow: submitting ? "none" : "0 8px 32px rgba(108,99,255,0.4)",
              }}
              onMouseEnter={(e) => {
                if (!submitting) {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 16px 48px rgba(108,99,255,0.55)";
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 8px 32px rgba(108,99,255,0.4)";
              }}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Setting up...
                </span>
              ) : (
                "Get Started →"
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}