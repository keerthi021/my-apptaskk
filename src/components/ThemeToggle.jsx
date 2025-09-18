import React, { useState, useEffect } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme === "true") {
      setDarkMode(true);
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#fff";
    } else {
      setDarkMode(false);
      document.body.style.backgroundColor = "#fff";
      document.body.style.color = "#000";
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.body.style.backgroundColor = "#fff";
      document.body.style.color = "#000";
    } else {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#fff";
    }
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", !darkMode);
  };

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "8px 15px",
        borderRadius: "5px",
        border: "none",
        cursor: "pointer",
        backgroundColor: darkMode ? "#facc15" : "#333",
        color: darkMode ? "#000" : "#fff",
        fontWeight: "bold",
        marginBottom: "20px",
      }}
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
};

export default ThemeToggle;
