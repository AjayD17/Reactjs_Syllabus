import React from "react";

function FilterExample() {
  const numbers = [2, 4, 6, 8, 10];

  // filter condition → only > 5
  const filtered = numbers.filter((num) => num > 5);

  return (
    <div>
      <h2>Numbers greater than 5:</h2>
      <ul>
        {filtered.map((n, i) => (
          <li key={i}>{n}</li>    
        ))}
      </ul>
    </div>
  );
}

export default FilterExample;

// Note:
// n → represents the current element of the array (for example: 'Apple', 'Mango', 'Orange').
// i → represents the index (for example: 0, 1, 2).
