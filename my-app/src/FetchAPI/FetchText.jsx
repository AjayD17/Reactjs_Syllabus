import { useEffect, useState } from "react";

function FetchText() {
  const [textData, setTextData] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((res) => res.text())
      .then((text) => {
        const data = JSON.parse(text);
        const filtered = data.filter((item) => item.id < 10);
        setTextData(JSON.stringify(filtered, null, 2));
      })
      .catch((err) => console.error("Error fetching text:", err));
  }, []);

  return (
    <div>
      <h3>2️⃣ Text Data</h3>
      <pre>{textData}</pre>
    </div>
  );
}

export default FetchText;
