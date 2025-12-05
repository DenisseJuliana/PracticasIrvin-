// src/App.jsx
import { useTheme } from "./components/ThemeToggle/ThemeToggle";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { SalesChart } from "./components/Chart/Chart";
import styles from "./styles/App.module.css";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.app}>
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      <main className={styles.mainContent}>
        <h1>Sistema DEO con REACT</h1>
        <SalesChart />
      </main>
    </div>
  );
}
