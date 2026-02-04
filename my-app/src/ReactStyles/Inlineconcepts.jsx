import React from "react";

function InlineStyleExample() {
  const headingStyle = {
    color: "blue",
    fontSize: "24px",
    textAlign: "center",
  };

  return (
    <div>
      <h1 style={headingStyle}>Hello Inline Style! 🎨</h1>
      <h1 style={{ backgroundColor: "green", color: "white", padding: "10px" }}>
        Hello Inline Styling! 🌿
      </h1>
    </div>
  );
}

export default InlineStyleExample;
