import React from "react";
import { BrowserRouter, Routes, Route, useSearchParams, Link } from "react-router-dom";

function Filter() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  return <h2>Showing results for: {category || "All"}</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/filter?category=fruits">Fruits</Link> |{" "}
        <Link to="/filter?category=vegetables">Vegetables</Link>
      </nav>

      <Routes>
        <Route path="/filter" element={<Filter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
