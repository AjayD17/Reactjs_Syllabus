import React from "react";
import { BrowserRouter, Routes, Route, Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div>
      <header style={{ background: "#eee", padding: "10px" }}>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </header>
      <Outlet />
      <footer style={{ background: "#eee", padding: "10px" }}>Footer Area</footer>
    </div>
  );
}

function Home() {
  return <h2>Home Page Content</h2>;
}
function About() {
  return <h2>About Us Section</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
