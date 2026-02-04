import React, { useState } from "react";

function SubscribeBox() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={subscribed}
          onChange={(e) => setSubscribed(e.target.checked)}
        />
        Subscribe to Newsletter
      </label>
      <p>{subscribed ? "✅ Subscribed!" : "❌ Not Subscribed"}</p>
    </div>
  );
}

export default SubscribeBox;
