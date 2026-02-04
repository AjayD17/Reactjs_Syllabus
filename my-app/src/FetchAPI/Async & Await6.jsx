import { useEffect, useState } from "react";

function ErrorHandlingExample() {
  const [data, setData] = useState(null);        // To store API data (if any)
  const [error, setError] = useState(null);      // To store error message
  const [loading, setLoading] = useState(true);  // Loading state

  // Async function to demonstrate error handling
  const example6 = async () => {
    try {
      console.log("Fetching data from an incorrect URL...");
      const res = await fetch("https://wrongurl.typicode.com/data"); // ❌ Wrong URL
      if (!res.ok) {
        throw new Error(`HTTP Error! Status: ${res.status}`);
      }
      const result = await res.json();
      console.log("✅ Data:", result);
      setData(result);
    } catch (err) {
      console.log("❌ Error occurred:", err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // useEffect → run once on mount
  useEffect(() => {
    example6();
  }, []);

  return (
    <div>
      <h2>Error Handling Example ⚠️</h2>

      {loading && <p>⏳ Trying to fetch data...</p>}
      {error && <p style={{ color: "red" }}>❌ Error: {error}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default ErrorHandlingExample;
