// src/components/ThemeToggle/ThemeToggle.jsx
import { useState, useEffect, useRef } from "react";
import styles from "./ThemeToggle.module.css";

// Hook personalizado para manejar el tema
export const useTheme = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return { theme, toggleTheme };
};

// Componente visual para alternar tema
export const ThemeToggle = ({ theme, toggleTheme }) => {
  const [animate, setAnimate] = useState(false);
  const timeoutRef = useRef();

  const handleClick = () => {
    setAnimate(true);          // activa la animación
    toggleTheme();             // cambia el tema
    clearTimeout(timeoutRef.current); // evita solapamiento de animaciones
    timeoutRef.current = setTimeout(() => setAnimate(false), 500); // termina la animación después de 500ms
  };

  return (
    <div className={styles.toggleContainer}>
      <div
        className={`${styles.switch} ${animate ? styles["theme-animate"] : ""}`}
        data-theme={theme}
        onClick={handleClick}
        tabIndex={0}
        role="button"
        aria-pressed={theme === "dark"}
      >
        <div className={styles["switchKnob"]}>
          {theme === "light" ? "🌞" : "🌚"}
        </div>
      </div>
    </div>
  );
};
