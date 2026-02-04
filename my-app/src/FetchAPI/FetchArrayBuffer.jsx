import { useEffect, useState } from "react";

function FetchArrayBuffer() {
  const [audioSize, setAudioSize] = useState(0);

  useEffect(() => {
    fetch("https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3")
      .then((res) => res.arrayBuffer())
      .then((buffer) => setAudioSize(buffer.byteLength))
      .catch((err) => console.error("Error fetching audio:", err));
  }, []);

  return (
    <div>
      <h3>4️⃣ ArrayBuffer (Audio File)</h3>
      <p>Audio File Size: {audioSize.toLocaleString()} bytes</p>
    </div>
  );
}

export default FetchArrayBuffer;
