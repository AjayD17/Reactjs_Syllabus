import React from "react";

function AndExample({ showMessage }) {       // And (Only one true is satisfied), Or (Only one false is satisfied), Not (Only one false is satisfied...)
  return (
    <div>
      {showMessage && <h1>Hello! This message is visible only if true ✨</h1>}   
      {showMessage || <h1>Hello! This message is visible only if trues ✨</h1>}
      {!showMessage && <h1>Hello! This shows when showMessage is false 🚫</h1>}
    </div>
  );
}

export default AndExample;
