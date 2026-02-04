import React, { useState } from "react";

function DatePicker() {
  const [date, setDate] = useState("");

  return (
    <div>
      <h3>Select a Date:</h3>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <p>Selected Date: {date}</p>
    </div>
  );
}

export default DatePicker;
