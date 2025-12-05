import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import styles from "../../App.module.css";

function Cart({ cart, user, showModal }) {
  const handleSave = async () => {
    if (!user) {
      showModal("Debes iniciar sesión para guardar");
      return;
    }

    try {
      await addDoc(collection(db, "carritos"), {
        uid: user.uid,
        items: cart,
        timestamp: new Date(),
      });
      showModal("Carrito guardado");
    } catch (error) {
      console.error("Error al guardar", error);
      showModal("Error al guardar en Firestore");
    }
  };

  return (
    <div>
      <h2>Carrito</h2>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        cart.map((item, index) => (
          <div className={styles.card} key={index}>
            {item.name} - ${item.price}
          </div>
        ))
      )}
      <button onClick={handleSave}>Guardar en Firestore</button>
    </div>
  );
}

export default Cart;
