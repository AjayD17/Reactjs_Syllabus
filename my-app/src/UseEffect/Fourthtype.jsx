import { useState, useEffect } from "react";

function Fourthtype() {
  const [count, setCount] = useState(0);

  useEffect(() => {         // It's using strict mode first print the component cleanup... (mount (return outside) -> unmount (return inside) -> mount (return outside))
    const timer = setInterval(() => {
        console.log("Timer running...");     // Empty dependency array ([]) is meaned to the timer running...
    }, 1000); 

    return () => {
        clearInterval(timer);
        console.log("Component Cleanup!");   // cleanup is meaned to the component cleanup...  (cleanup msg only inside the return function)....
    };
    }, []);   // Empty dependency array ([]) + cleanup = Productive  (It's using productive mode only mount using not unmount, mount)....

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Fourthtype;

// Note:
// Key Points:
//     Scenario	useEffect([]) behavior
//     Production + StrictMode off	Runs 1 time
//     Development + StrictMode on	Runs 2 times (mount → unmount → mount)
// 

// How to identify ?
//   Local server (npm start) → development
//   Build folder / deployed app → production

// StrictMode = Development-only
// Production mode = Real behavior (so, not accepted strictmode...)

