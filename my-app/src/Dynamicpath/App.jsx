import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import User from "./User";

function Appsss() {
  return (
    <BrowserRouter>
      <div>
        <h1>Dynamic Routing Example</h1>
        <nav>
          <Link to="/user/1">User 1</Link> | 
          <Link to="/user/2">User 2</Link> | 
          <Link to="/user/3">User 3</Link>
        </nav>

        <Routes>
          {/* Dynamic Path */}
          <Route path="/user/:id" element={<User />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default Appsss;
