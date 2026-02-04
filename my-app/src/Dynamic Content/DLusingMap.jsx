import React from "react";

function UserList() {
  const users = ["Ajay", "Thowfeek", "Gokul"];

  return (
    <ul>
      {users.map((user, index) => (
        <li key={index}>Hello {user} 👋</li>
      ))}
    </ul>
  );
}

export default UserList;

// Optional:
// {users.map((user) => (
//   <li>Hello {user} 👋</li>
// ))}

