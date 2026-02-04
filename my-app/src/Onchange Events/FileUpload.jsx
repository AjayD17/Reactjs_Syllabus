import React, { useState } from "react";

function FileUpload() {
  const [fileName, setFileName] = useState("");

  const handleFile = (e) => {
    setFileName(e.target.files[0].name);
  };

  return (
    <div>
      <h3>Upload a File:</h3>
      <input type="file" onChange={handleFile} />
      <p>Uploaded File: {fileName}</p>
    </div>
  );
}

export default FileUpload;
