import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0a1a] text-white font-inter">
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;