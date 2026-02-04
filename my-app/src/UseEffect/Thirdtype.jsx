import { useState, useEffect } from "react";

function Thirdtype() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counting!");
  }, [count]);  // Dependency Given ([count])


  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Thirdtype;
