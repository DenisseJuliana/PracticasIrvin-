import { useState } from "react";
import styles from "./App.module.css";
import ProductList from "./components/ProductList/ProductList";
import Cart from "./components/Cart/Cart";
import Modal from "./components/Modal/Modal";
import LoginModal from "./components/LoginModal/LoginModal";
import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [modalMessage, setModalMessage] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);

  const showModal = (msg) => {
    setModalMessage(msg);
    setTimeout(() => setModalMessage(""), 3000);
  };

  const handleLogin = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      setShowLoginModal(false);
      showModal("Sesión iniciada con éxito");
    } catch {
      showModal("Error al iniciar sesión");
    }
  };

  const handleRegister = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      setShowLoginModal(false);
      showModal("Cuenta creada exitosamente");
    } catch {
      showModal("Error al registrarse");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    showModal("Sesión cerrada");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🛒 Tienda React + Firestore</h1>

      {user ? (
        <>
          <p>
            Bienvenido, <strong>{user.email.split("@")[0]}</strong>
          </p>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </>
      ) : (
        <button onClick={() => setShowLoginModal(true)}>Iniciar sesión</button>
      )}

      <div className={styles.section}>
        <ProductList cart={cart} setCart={setCart} />
      </div>

      <div className={styles.section}>
        <Cart cart={cart} user={user} showModal={showModal} />
      </div>

      {modalMessage && <Modal message={modalMessage} />}

      {showLoginModal && (
        <LoginModal
          onLogin={handleLogin}
          onRegister={handleRegister}
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </div>
  );
}

export default App;
