import { useState, useEffect } from "react";

function Firsttype() {                      
  const [count, setCount] = useState(0);

  console.log("Component render/update000000!");
  <p>Hello, World</p>  // Only return call... show didn't visible in DOM...

  useEffect(() => {
    console.log("Componenting render/update1!");
    console.log("Componenting render/update2!");
  });   // No Dependency array

  return (  // always 1 time per render cycle, just JSX expression evaluate.. OR (React reconciliation skip duplicates)
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <p>Hello, World</p>
    </div>
  );
}

export default Firsttype;
