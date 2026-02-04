import { useState, useEffect } from "react";

function FetchAPI() {
  const [users, setUsers] = useState([]); // data store

  useEffect(() => {    // Free API: (https://jsonplaceholder.typicode.com)
    fetch("https://jsonplaceholder.typicode.com/photos") // API call
      .then((res) => res.json()) // response -> JSON (JavaScript Object Notation)
      .then((data) => setUsers(data)); // state update
  }, []); // once mount...

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map((u) => (
              <li key={u.url}>"Key:" {u.thumbnailUrl}, "Value:" {u.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default FetchAPI;

// Note:
//   Component mounts  ⬇
//   useEffect runs once  ⬇
//   fetch() → gets data from API  ⬇
//   .then(res.json()) → parse data  ⬇
//   .then(setUsers(data)) → store data in state  ⬇
//   React re-renders → shows data on screen ✅

