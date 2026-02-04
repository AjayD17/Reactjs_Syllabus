import React, { useEffect, useState } from "react";

function ApiCleanup() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    })
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => {
        if (err.name !== "AbortError") {
          console.log(err);
        }
      });

    // ✅ Cleanup
    return () => {
      controller.abort();
      console.log("API request cancelled");
    };
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default ApiCleanup;
