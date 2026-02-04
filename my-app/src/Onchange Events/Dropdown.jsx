import React, { useState } from "react";

function ColorSelector() {
  const [color, setColor] = useState("");

  return (
    <div>
      <h3>Select a color:</h3>
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        <option value="">--Choose--</option>
        <option value="Red">Red</option>
        <option value="Green">Green</option>
        <option value="Blue">Blue</option>
      </select>
      <p>Selected color: {color}</p>
    </div>
  );
}

export default ColorSelector;
