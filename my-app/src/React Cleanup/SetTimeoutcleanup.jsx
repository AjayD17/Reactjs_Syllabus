import React, { useEffect } from "react";

function TimeoutExample() {
  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Executed after 3 seconds");
    }, 3000);

    // ✅ Cleanup
    return () => {
      clearTimeout(timeout);
      console.log("Timeout cleared");
    };
  }, []);

  return <h2>Timeout Example</h2>;
}

export default TimeoutExample;
