import React from "react";
import styles from "./gopi.module.css";  // ✅ correct import (Important line...)

function CSSModuleExample() {
  return (
    <div>
      <h1 className={styles.paragraph}>Hello HTML Module! 💜</h1>
      <h1 className={styles.heading}>Hello, World</h1>
    </div>
  );
}

export default CSSModuleExample;
