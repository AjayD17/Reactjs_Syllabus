import React from "react";

function Greeting({ hour }) {
  const getMessage = () => {
    if (hour < 12) return "Good Morning 🌅";
    else if (hour < 18) return "Good Afternoon ☀️";
    else return "Good Evening 🌙";
  };

  return <h1>{getMessage()}</h1>;
}

export default Greeting;
