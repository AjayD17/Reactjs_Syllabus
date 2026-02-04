import React, { useState } from "react";

function AgeChecker() {
  const [age, setAge] = useState("");

  return (
    <div>
      <h3>Enter your age:</h3>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <p>{age >= 18 ? "Adult ✅" : age ? "Minor ❌" : ""}</p>
    </div>
  );
}

export default AgeChecker;
