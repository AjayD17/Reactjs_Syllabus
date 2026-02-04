import React from "react";

// -------- Child Component --------
function Childs({ sendData }) {
  const user = { id: 1, name: "Ajay" };

  return (
    <div style={{ border: "2px solid gray", padding: "20px", borderRadius: "10px", margin: "20px" }}>
      <h3>Child Component</h3>
      <button
        onClick={() => sendData(user)}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Send User Data
      </button>
    </div>
  );
}

// -------- Parent Component --------
function Parents() {
  // Function to receive data from child
  const handleData = (data) => {
    console.log("Child sent:", data);
    alert(`Child sent data: ${data.name} (ID: ${data.id})`); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Parent Component</h2>
      {/* Pass the function to child */}
      <Childs sendData={handleData} />   {/* sendData(user) */}  
    </div>
  );
}

// ✅ Default Export (Main Component)
export default Parents;
