import { useState } from "react";
import styles from "../../App.module.css";

function LoginModal({ onLogin, onRegister, onClose }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (email && password) {
      isRegistering ? onRegister(email, password) : onLogin(email, password);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.loginModalContent}>
        <h2>{isRegistering ? "Registrarse" : "Iniciar Sesión"}</h2>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {isRegistering ? "Registrarse" : "Entrar"}
        </button>

        <button
          onClick={() => setIsRegistering(!isRegistering)}
          style={{ backgroundColor: "#eee", color: "#333" }}
        >
          {isRegistering
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "¿No tienes cuenta? Regístrate"}
        </button>

        <button onClick={onClose} style={{ backgroundColor: "#aaa" }}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

export default LoginModal;
