import { useEffect, useState } from "react";

function FetchBlob() {
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetch("https://picsum.photos/150")
      .then((res) => res.blob())
      .then((blob) => {
        if (isMounted) setImageUrl(URL.createObjectURL(blob));
      })
      .catch((err) => console.error("Error fetching image:", err));

    return () => {
      isMounted = false;
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, []);

  return (
    <div>
      <h3>3️⃣ Blob (Image)</h3>
      {imageUrl ? (
        <div style={{ textAlign: "center", margin: "10px 0" }}>
          <img src={imageUrl} alt="Fetched Blob" width="150" />
        </div>
      ) : (
        <p>Loading image...</p>
      )}
    </div>
  );
}

export default FetchBlob;
