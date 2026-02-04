import React from "react";

function DynamicMessage({ hour }) {
  const message = hour < 12 ? "Good Morning 🌅" : "Good Evening 🌙";

  return <h1>{message}</h1>;
}

export default DynamicMessage;
