import React from "react";

// -------- Child Component --------
function Childrens({ sendMsg }) {
  return (
    <div
      style={{
        border: "2px solid gray",
        borderRadius: "10px",
        padding: "20px",
        margin: "20px auto",
        width: "250px",
        textAlign: "center",
      }}
    >
      <h3>Child Component</h3>
      <button
        onClick={() => sendMsg("Hi 👋")}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        Say Hi
      </button>
      
      <button
        onClick={() => sendMsg("Bye 👋")}
        style={{
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Say Bye
      </button>
    </div>
  );
}

// -------- Parent Component --------
function Parentmeeting() {
  const handleMessage = (msg) => {
    console.log("Child says:", msg);
    alert(`Child says: ${msg}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Parent Component</h2>
      {/* Passing parent function to child */}
      <Childrens sendMsg={handleMessage} />
    </div>
  );
}

// ✅ Default Export (Main Component)
export default Parentmeeting;
