import React, { createContext, useContext } from "react";

const UserContext = createContext();

function Dashboard() {
  const user = useContext(UserContext);
  return <h2>Welcome {user}</h2>;
}

export default function App() {
  const user = "Mohamed Thowfeek";

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}
