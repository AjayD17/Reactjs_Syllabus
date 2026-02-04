import React from "react";

// -------- Child Component --------
function Child({ action }) {
  return <button onClick={action}>Call Parent Method</button>;
}

// -------- Parent Component --------
function Parentsmeeting() {
  const sayHello = () => {
    alert("Hello from Parent 🚀");
  };

  return <Child action={sayHello} />;
}

// Export Parent as default
export default Parentsmeeting;
