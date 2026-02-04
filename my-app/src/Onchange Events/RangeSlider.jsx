import React, { useState } from "react";

function VolumeControl() {
  const [volume, setVolume] = useState(50);

  return (
    <div>
      <h3>Volume Control</h3>
      <input
        type="range"
        min="0"
        max="100"
        value={volume}
        onChange={(e) => setVolume(e.target.value)}
      />
      <p>Volume: {volume}%</p>
    </div>
  );
}

export default VolumeControl;
