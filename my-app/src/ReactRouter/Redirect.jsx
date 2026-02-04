import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function OldPage() {
  return <Navigate to="/new-page" replace />;
}

function NewPage() {
  return <h2>✅ This is the New Page</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/old-page" element={<OldPage />} />
        <Route path="/new-page" element={<NewPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
