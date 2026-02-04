import React from "react";

function ParamClick() {
  function greet(name) {
    alert("Hello, " + name + " 😎");
  }

  return (
    <div>
      <button onClick={() => greet("Ajay")}>Greet Ajay</button>
      <button onClick={() => greet("Thowfeek")}>Greet Thowfeek</button>
    </div>
  );
}

export default ParamClick;
