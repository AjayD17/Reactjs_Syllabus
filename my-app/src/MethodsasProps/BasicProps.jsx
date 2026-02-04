import React, { useState } from "react";

function Parent() {
  const [msg, setMsg] = useState("");

  const updateMessage = (text) => {      // Stored the values...
    setMsg(text);                     // State updation...   {/* setMsg("Hello from Child ✅") */}
  };

  return (
    <div>
      <h2>Parent Message: {msg}</h2>      {/* State value UI */}
      <Child sendMsg={updateMessage} />    {/* Child props function */}  {/* updateMessage("Hello from Child ✅") */}
    </div>
  );
}

function Child({ sendMsg }) {
  return (
    <div>
      <button onClick={() => sendMsg("Hello from Child ✅")}>
        Send Message
      </button>
    </div>
);
}

export default Parent;
