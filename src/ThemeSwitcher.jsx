import { useState } from "react";

function ThemeSwitcher() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      style={{
        backgroundColor: darkMode ? "black" : "white",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h2>Mini Project 3: Theme Switcher</h2>

      <h3>
        Current Theme: {darkMode ? "Dark Theme" : "Light Theme"}
      </h3>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Switch to Light" : "Switch to Dark"}
      </button>
    </div>
  );
}

export default ThemeSwitcher;