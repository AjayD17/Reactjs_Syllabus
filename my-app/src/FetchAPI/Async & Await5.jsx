import { useEffect, useState } from "react";

function MultiplePosts() {
  const [posts, setPosts] = useState([]);       // To store fetched posts
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null);     // Error handling

  // Async function to fetch multiple posts in parallel
  const example5 = async () => {
    try {
      console.log("Fetching multiple posts...");
      
      const [post1, post2] = await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/posts/1").then(r => r.json()),
        fetch("https://jsonplaceholder.typicode.com/posts/2").then(r => r.json())
      ]);

      console.log("✅ Post 1:", post1.title);
      console.log("✅ Post 2:", post2.title);

      setPosts([post1, post2]); // Store in state
      setLoading(false);
    } catch (err) {
      console.error("❌ Error fetching posts:", err);
      setError(err.message);
      setLoading(false);
    }
  };

  // Call example5 on component mount
  useEffect(() => {
    example5();
  }, []);

  return (
    <div>
      <h2>Multiple Posts Example 📄</h2>

      {loading && <p>⏳ Loading posts...</p>}
      {error && <p style={{ color: "red" }}>❌ Error: {error}</p>}

      {posts.map((post) => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          <h3>✅ {post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default MultiplePosts;
