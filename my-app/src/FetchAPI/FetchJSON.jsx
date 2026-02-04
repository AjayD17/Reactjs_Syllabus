import { useEffect, useState } from "react";

function FetchingJSON() {
  const [jsonData, setJsonData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((res) => res.json())
      .then((data) => setJsonData(data.slice(0, 3)))
      .catch((err) => console.error("Error fetching JSON:", err));
  }, []);

  return (
    <div>
      <h3>1️⃣ JSON Data (photos)</h3>
      <ul>
        {jsonData.map((item) => (
          <li key={item.id}>
            {item.id}. {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchingJSON;
