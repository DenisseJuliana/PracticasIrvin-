import styles from "../../App.module.css";

function Modal({ message }) {
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default Modal;
