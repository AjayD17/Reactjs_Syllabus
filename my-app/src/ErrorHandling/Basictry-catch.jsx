import React, { useEffect } from "react";

function JsonParseExample() {
  useEffect(() => {
    try {
      // valid JSON (double quotes required for key & value)
      let a = { "name": "Ajay" };
      console.log("Parsed object:", a);
      console.log("Name value:", a.name); // access property
    } catch (error) {
      console.log("Error handle:", error.message);
    }
  }, []);

  return (
    <div>
      <h2>Check the console for JSON parsing output 👇</h2>
    </div>
  );
}

export default JsonParseExample;
