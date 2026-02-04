import React, { useState } from "react";

function NameInput() {
  const [name, setName] = useState("");

  return (
    <div>
      <h3>Enter your name:</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Your name: {name}</p>
    </div>
  );
}

export default NameInput;
