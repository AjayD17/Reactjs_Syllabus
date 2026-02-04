import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
  return <h2>🏠 Home</h2>;
}
function NotFound() {
  return <h2>❌ Page Not Found</h2>;
}

function App400() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} /> {/* Default fallback */}
      </Routes>
    </BrowserRouter>
  );
}

export default App400;
  