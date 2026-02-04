import React, { useEffect } from "react";

function Timer() {
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Timer running...");
    }, 1000);

    // ✅ Cleanup
    return () => {
      clearInterval(interval);
      console.log("Timer stopped");
    };
  }, []);

  return <h2>Timer Component</h2>;
}

export default Timer;


// WrongCleanup:
// import { useEffect } from "react";

// function Timer() {
//   useEffect(() => {
//     setInterval(() => {
//       console.log("Running...");
//     }, 1000);
//   }, []);

//   return <h2>Timer Running</h2>;
// }

// export default Timer;

