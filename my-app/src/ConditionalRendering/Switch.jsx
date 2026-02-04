import React from "react";

function SwitchExample({ status }) {
  switch (status) {
    case "loading":
      return <h1>Loading... ⏳</h1>;
    case "success":
      return <h1>Data Loaded Successfully ✅</h1>;
    case "error":
      return <h1>Error Occurred ❌</h1>;
    default:
      return <h1>Unknown Status 🤔</h1>;
  }
}

export default SwitchExample;
