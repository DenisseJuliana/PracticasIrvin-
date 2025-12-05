import { useState } from 'react';
import styles from './ProductCard.module.css';

const ProductCard = () => {
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity(prev => prev + 1);
  const decrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className={styles.card}>
      <img src="..." alt="Producto" className={styles.image} />
      <h2 className={styles.name}>Audífonos Bluetooth</h2>
      <p className={styles.price}>$499.00 MXN</p>

      <div className={styles.counter}>
        <button className={styles.button} onClick={decrease}>−</button>
        <span className={styles.quantity}>{quantity}</span>
        <button className={styles.button} onClick={increase}>+</button>
      </div>

      <button className={styles.addToCart}>Agregar al carrito</button>
    </div>
  );
};

export default ProductCard;
