import styles from './Main.module.css';
import ProductCard from '../ProductCard/ProductCard';

const Main = () => (
  <main className={styles.main}>
    <ProductCard
      image="https://via.placeholder.com/200x150.png?text=Producto+1"
      title="Producto 1"
      price="19.99"
    />
    <ProductCard
      image="https://via.placeholder.com/200x150.png?text=Producto+2"
      title="Producto 2"
      price="24.99"
    />
    <ProductCard
      image="https://via.placeholder.com/200x150.png?text=Producto+3"
      title="Producto 3"
      price="15.00"
    />
  </main>
);

export default Main;
