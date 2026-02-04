import React from "react";

function SortExample() {
  const numbers = [20, 5, 15, 40, 10, 25, 35];

  const ascending = [...numbers].sort((a, b) => a - b);   // small → big    (...numbers → original array copy create)
  const descending = [...numbers].sort((a, b) => b - a); // big → small

  return (
    <div>
      <h2>Ascending Order:</h2>
      <p>{ascending.join(", ")}</p>

      <h2>Descending Order:</h2>
      <p>{descending.join(", ")}</p>
    </div>
  );
}

export default SortExample;
