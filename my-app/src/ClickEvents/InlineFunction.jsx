import React from "react";

function InlineClick() {
  return (
    <div>
      <button onClick={() => alert("Inline Button Clicked! ⚡")}>
        Click Inline
      </button>
    </div>
  );
}

export default InlineClick;
