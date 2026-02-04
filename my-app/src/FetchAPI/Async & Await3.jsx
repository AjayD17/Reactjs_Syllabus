import { useEffect, useState } from "react";

function SequentialTasks() {
  const [logs, setLogs] = useState([]);  // Store task logs
  const [running, setRunning] = useState(true);

  // Helper function that returns a Promise to create a delay
  const delay = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  // Async function to run tasks sequentially
  const example3 = async () => {
    setLogs((prev) => [...prev, "Task 1 starting..."]);
    await delay(1000); // Wait 1 second
    setLogs((prev) => [...prev, "✅ Task 1 done!"]);

    setLogs((prev) => [...prev, "Task 2 starting..."]);
    await delay(1500); // Wait 1.5 seconds
    setLogs((prev) => [...prev, "✅ Task 2 done!"]);

    setLogs((prev) => [...prev, "All tasks completed 🎉"]);
    setRunning(false);
  };

  // Run example3 when component mounts
  useEffect(() => {
    example3();
  }, []);

  return (
    <div>
      <h2>Sequential Tasks Example ⏳</h2>
      {running && <p>Running tasks...</p>}
      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

export default SequentialTasks;
