import { useEffect } from "react";

function WaitExample() {
  // Helper function that returns a Promise
  const wait = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  // Async function to demonstrate 'await'
  const example1 = async () => {
    console.log("Start waiting...");
    await wait(2000); // waits for 2 seconds ⏸️
    console.log("✅ Done waiting after 2 seconds!");
  };

  // useEffect to call it when component mounts
  useEffect(() => {
    example1();
  }, []);

  return (
    <div>
      <h2>Await Example ⏳</h2>
      <p>Check the console to see how async/await works!</p>
    </div>
  );
}

export default WaitExample;


// Note:

    // Component mounts
    //        ↓
    // useEffect runs
    //        ↓
    // example1() (async) starts
    //        ↓
    // console.log("Start waiting...")
    //        ↓
    // await wait(2000) ⏸️ → Promise timer starts
    //        ↓
    // 2 seconds pass…
    //        ↓
    // Promise resolves → resume ▶️
    //        ↓
    // console.log("✅ Done waiting after 2 seconds!")
    //        ↓
    // Function ends

// Detailed Views:
// Workflow (Step by Step):
// Step 1 — Component Mounts
    // React renders <WaitExample />.
    // Component function executes.

    // At this stage:
    // wait function is defined in memory
    // example1 async function is defined
    // Nothing runs yet, just definitions.

// Step 2 — useEffect Runs
    // After the first render:
    // useEffect(() => {
    //   example1();
    // }, []);

    // Since dependency array [] is empty → runs once
    // Calls the async function example1()

// Step 3 — example1() Starts
    // Inside example1:
    // console.log("Start waiting...");
    // await wait(2000);
    // console.log("✅ Done waiting after 2 seconds!");

    // Logs first line: "Start waiting..."
    // Encounters await wait(2000) → pauses here
    // Needs a Promise to await → enters wait function

// Step 4 — wait(ms) Executes
    // const wait = (ms) => {
    //   return new Promise((resolve) => setTimeout(resolve, ms));
    // };

    // Creates a Promise object
    // setTimeout(resolve, 2000) → schedules a 2-second timer
    // Promise does not resolve immediately, it will resolve after 2 seconds

// Step 5 — await Pauses example1()
    // example1() pauses at await wait(2000)
    // JavaScript does not block the whole program, just this async function
    // React can still render UI, handle other effects, etc.

    // Role of wait here:
    // It’s the thing await is waiting on. Without wait, await cannot pause.

// Step 6 — Timer Ends
    // After 2 seconds:
    // setTimeout calls resolve() → Promise resolves
    // await resumes execution of example1()

// Step 7 — Async Function Continues
    // console.log("✅ Done waiting after 2 seconds!");
    // This line runs after the 2-second pause
    // Async function example1() completes

// Step 8 — Component Continues
    // Component stays mounted
    // useEffect has finished
    // React UI is unchanged (console logs show the workflow)
