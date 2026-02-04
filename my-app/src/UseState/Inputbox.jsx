import React, { useState } from "react";

function NameBox() {
  const [name, setName] = useState("");   // initial value empty string

  return (
    <div>
      {/* component re-render */}
      <h2>Hello, {name}</h2>        

      <input 
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => {
          console.log(e.target.value);
          console.log("Typed value:", e.target.value); // live value check
          setName(e.target.value);  // state update
        }}   
      />
      {/* Update => Component re-render */}
    </div>
  );
}
export default NameBox;
