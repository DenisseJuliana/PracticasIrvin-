// src/components/Sidebar/Sidebar.jsx
import { motion } from "framer-motion";
import { FiHome, FiTrendingUp, FiSettings, FiUser } from "react-icons/fi";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import styles from "./Sidebar.module.css";

export const Sidebar = ({ theme, toggleTheme }) => {
  // Animación de entrada suave del sidebar
  const sidebarVariants = {
    hidden: { x: -300, opacity: 0 }, // fuera de la pantalla y transparente
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 50 }, // efecto rebote
    },
  };

  return (
    <motion.div
      className={styles.sidebar}
      initial="hidden"
      animate="visible"
      variants={sidebarVariants}
    >
      {/* Logo con efecto hover */}
      <motion.div className={styles.logo} whileHover={{ scale: 1.05 }}>
        3D Dashboard
      </motion.div>

      {/* Menú de navegación */}
      <nav className={styles.nav}>
        <ul>
          <motion.li whileHover={{ x: 5 }}>
            <FiHome className={styles.icon} /> Inicio
          </motion.li>
          <motion.li whileHover={{ x: 5 }}>
            <FiTrendingUp className={styles.icon} /> Analytics
          </motion.li>
          <motion.li whileHover={{ x: 5 }}>
            <FiSettings className={styles.icon} /> Configuración
          </motion.li>
          <motion.li whileHover={{ x: 5 }}>
            <FiUser className={styles.icon} /> Perfil
          </motion.li>
        </ul>
      </nav>

      {/* Botón de cambio de tema */}
      <div className={styles.footer}>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </motion.div>
  );
};
