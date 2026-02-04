import React, { useEffect, useState } from "react";

function FetchExamples() {
  const [jsonData, setJsonData] = useState([]);
  const [textData, setTextData] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [audioSize, setAudioSize] = useState(0);
  const [formDataEntries, setFormDataEntries] = useState([]);

  // 1️⃣ JSON Example
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((res) => res.json())
      .then((data) => setJsonData(data.slice(0, 3)))
      .catch((err) => console.error("Error fetching JSON:", err));
  }, []);

  // 2️⃣ TEXT Example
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

  // 3️⃣ BLOB (Binary Large Object) Example (image) - aligned and with fallback
  useEffect(() => {
    let isMounted = true;
    fetch("https://picsum.photos/150")
      .then((res) => res.blob())
      .then((blob) => {
        if (isMounted) {
          const imgUrl = URL.createObjectURL(blob);
          setImageUrl(imgUrl);
        }
      })
      .catch((err) => console.error("Error fetching image:", err));

    // Cleanup: revoke old object URLs
    return () => {
      isMounted = false;
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, []);

  // 4️⃣ ARRAYBUFFER Example (audio)
  useEffect(() => {
    fetch("https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3")
      .then((res) => res.arrayBuffer())
      .then((buffer) => setAudioSize(buffer.byteLength))
      .catch((err) => console.error("Error fetching audio:", err));
  }, []);

  // 5️⃣ FORMDATA Example (simulated)
  useEffect(() => {
    const form = new FormData();
    form.append("username", "Ajay");
    form.append("email", "ajay@example.com");
    setFormDataEntries(Array.from(form.entries()));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🧠 Fetch API - All Response Methods Example</h2>

      <h3>1️⃣ JSON Data (photos)</h3>
      <ul>
        {jsonData.map((item) => (
          <li key={item.id}>
            {item.id}. {item.title}
          </li>
        ))}
      </ul>

      <h3>2️⃣ Text Data</h3>
      <pre>{textData}</pre>

      <h3>3️⃣ Blob (Image)</h3>
      {imageUrl ? (
        <div style={{ textAlign: "center", margin: "10px 0" }}>
          <img src={imageUrl} alt="Fetched Blob" width="150" />
        </div>
      ) : (
        <p>Loading image...</p>
      )}

      <h3>4️⃣ ArrayBuffer (Audio File)</h3>
      <p>Audio File Size: {audioSize.toLocaleString()} bytes</p>

      <h3>5️⃣ FormData</h3>
      <ul>
        {formDataEntries.map(([key, value], i) => (
          <li key={i}>
            {key}: {value}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchExamples;
