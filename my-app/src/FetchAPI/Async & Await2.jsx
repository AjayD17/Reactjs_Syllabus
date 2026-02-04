import { useEffect, useState } from "react";

function FetchPostExample() {
  const [post, setPost] = useState(null); // To store fetched post
  const [loading, setLoading] = useState(true); // Loading state

  // Async function to fetch a post
  const example2 = async () => {
    console.log("Fetching posts...");
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const data = await res.json();
      console.log("✅ Data received:", data.title);
      setPost(data);        // Store post in state
      setLoading(false);    // Stop loading
    } catch (error) {
      console.error("❌ Error fetching data:", error);
      setLoading(false);
    }
  };

  // Call example2 on component mount
  useEffect(() => {
    example2();
  }, []);

  return (
    <div>
      <h2>Fetch Post Example 📄</h2>
      {loading ? (
        <p>⏳ Loading post...</p>
      ) : (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}

export default FetchPostExample;
