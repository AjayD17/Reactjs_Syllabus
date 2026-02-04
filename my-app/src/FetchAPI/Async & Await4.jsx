import { useEffect, useState } from "react";

function UserAndPosts() {
  const [user, setUser] = useState(null);       // To store user data
  const [post, setPost] = useState(null);       // To store first post
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null);     // Error handling

  // Async function to fetch user and their first post
  const example4 = async () => {
    try {
      console.log("Getting user info...");
      const userRes = await fetch("https://jsonplaceholder.typicode.com/users/1");
      const userData = await userRes.json();
      console.log("👤 User:", userData.name);
      setUser(userData);

      console.log("Getting that user’s posts...");
      const postsRes = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
      const postsData = await postsRes.json();
      console.log("📝 First post:", postsData[0].title);
      setPost(postsData[0]);

      setLoading(false);
    } catch (err) {
      console.error("❌ Error fetching data:", err);
      setError(err.message);
      setLoading(false);
    }
  };

  // Run on component mount
  useEffect(() => {
    example4();
  }, []);

  return (
    <div>
      <h2>User and First Post Example 📄</h2>

      {loading && <p>⏳ Loading data...</p>}
      {error && <p style={{ color: "red" }}>❌ Error: {error}</p>}

      {user && (
        <div>
          <h3>👤 User Name: {user.name}</h3>
          <p>Email: {user.email}</p>
        </div>
      )}

      {post && (
        <div>
          <h4>📝 First Post Title: {post.title}</h4>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}

export default UserAndPosts;
