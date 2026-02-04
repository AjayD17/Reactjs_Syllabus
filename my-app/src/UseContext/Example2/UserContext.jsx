import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Page() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  );
}

export default Page;
