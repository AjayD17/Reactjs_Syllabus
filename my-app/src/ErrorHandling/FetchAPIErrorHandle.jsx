import { useState, useEffect } from "react";

function Applications() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null); // error store

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        let res = await fetch("https://wrong-url.com/users"); // ❌ wrong url
        if (!res.ok) {
          throw new Error("Network response not ok!");
        }
        let data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message); // error update
      }
    };
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>Users List</h2>
      {error ? (
        <p style={{ color: "red" }}>Error: {error}</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Applications;
