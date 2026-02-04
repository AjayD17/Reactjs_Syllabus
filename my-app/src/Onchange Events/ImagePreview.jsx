import React, { useState } from "react";

function ImagePreview() {
  const [preview, setPreview] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  return (
    <div>
      <h3>Upload and Preview Image</h3>
      <input type="file" accept="image/*" onChange={handleImage} />
      {preview && <img src={preview} alt="Preview" width="200" />}
    </div>
  );
}

export default ImagePreview;
