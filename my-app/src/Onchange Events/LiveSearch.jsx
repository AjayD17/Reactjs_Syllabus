import React, { useState } from "react";

function SearchFilter() {
  const [search, setSearch] = useState("");
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];

  return (
    <div>
      <h3>Search Fruit</h3>
      <input
        type="text"
        placeholder="Type to search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {fruits
          .filter((fruit) =>
            fruit.toLowerCase().includes(search.toLowerCase())
          )
          .map((fruit) => (
            <li key={fruit}>{fruit}</li>
          ))}
      </ul>
    </div>
  );
}

export default SearchFilter;
