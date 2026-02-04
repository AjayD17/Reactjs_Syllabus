import React, { useState } from "react";

function UppercaseInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <h3>Type Anything:</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value.toUpperCase())}
      />
      <p>{text}</p>
    </div>
  );
}

export default UppercaseInput;
