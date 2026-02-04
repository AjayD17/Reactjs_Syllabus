import { useState, useEffect } from "react";

// ✅ Custom Hook
function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch");
        let result = await res.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchData();
  }, [url]);

  return { data, error };
}

export default useFetch;
