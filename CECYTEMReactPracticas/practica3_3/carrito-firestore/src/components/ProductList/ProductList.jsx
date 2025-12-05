import styles from "../../App.module.css";

const products = [
  { id: "1", name: "Laptop", price: 1000 },
  { id: "2", name: "Mouse", price: 20 },
];

function ProductList({ cart, setCart }) {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2>Productos</h2>
      {products.map((product) => (
        <div className={styles.card} key={product.id}>
          {product.name} - ${product.price}
          <button onClick={() => addToCart(product)}>Agregar al carrito</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
