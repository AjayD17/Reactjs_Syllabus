import { useState, useEffect } from "react";

function FetchPost() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      let res = await fetch("https://jsonplaceholder.typicode.com/posts");
      let data = await res.json();
      setPosts(data);
    };
    fetchPosts();
  }, []);

  return (
    <div>
      <h2>Posts</h2>
      {posts.slice(0, 5).map((p) => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FetchPost;


// Note:

//     async is a function defining keyword (to make the function asynchronous)...
//     await is a keyword used inside an async function...

//     Start
//     ↓
//     async function call
//     ↓
//     await fetch() → pause here ⏸️ (API response wait)
//     ↓
//     Get API response ▶️ resume
//     ↓
//     await res.json() → pause again till conversion complete
//     ↓
//     JSON ready → next steps continue
//     ↓
//     async function complete ✅

//     Arrow flow: [ API → Promise → await → resume ]

