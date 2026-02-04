import React from "react";

function TernaryExample({ isOnline }) {    
  return (
    <div>
      {isOnline ? (
        <h1>User is Online 🟢</h1>
      ) : (
        <h1>User is Offline 🔴</h1>
      )}
    </div>
  );
}

export default TernaryExample;
