import React, { useState } from "react";
import { ThemeContext } from "./ThemeContext";
import Page from "./Page";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  );
}

export default App;
