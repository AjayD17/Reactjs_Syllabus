import { useState, useEffect } from "react";

function Secondtype() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component first render !");
  }, []);   // Empty dependency array []

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Secondtype;
