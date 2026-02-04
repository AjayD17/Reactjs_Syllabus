import { useState, useEffect } from "react";

function FetchPosts() {
  const [posts, setPosts] = useState([]);   // state create

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")  // API call
      .then((res) => res.json())   // JSON convert
      .then((data) => setPosts(data));  // state update
  }, []);  // once mount

  return (
    <div>
      <h2>Posts List</h2>
      <ul>
        {posts.slice(0, 10).map((p) => (   // first 10 only
          <li key={p.id}>
            <strong>{p.title}</strong>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchPosts;
