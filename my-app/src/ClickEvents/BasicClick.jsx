import React from "react";

function ClickExample() {
  function handleClick() {
    alert("Button clicked! 🚀");
  }

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default ClickExample;
