import React from "react";
import UserContext from "./CreateContext";
import Dashboard from "./Dashboard";

function App() {
  const user = "Mohamed Thowfeek";

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

export default App;




