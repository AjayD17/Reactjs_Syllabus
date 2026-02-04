import React, { useState } from "react";

function FeedbackBox() {
  const [feedback, setFeedback] = useState("");

  return (
    <div>
      <h3>Your Feedback:</h3>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <p>Preview: {feedback}</p>
    </div>
  );
}

export default FeedbackBox;
