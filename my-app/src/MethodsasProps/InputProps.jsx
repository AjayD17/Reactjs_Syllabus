import React, { useState } from "react";

// -------- Child Component --------
function Child({ sendInput }) {
  return (
    <input 
      type="text" 
      onChange={(e) => sendInput(e.target.value)} 
      placeholder="Type something"
    />
  );
}

// -------- Parent Component --------
function ParentInput() {
  const [value, setValue] = useState(""); // state to hold child input

  return (
    <div>
      <h3>Value from Child: {value}</h3>
      <Child sendInput={setValue} />
    </div>
  );
}

// Export Parent as default
export default ParentInput;
