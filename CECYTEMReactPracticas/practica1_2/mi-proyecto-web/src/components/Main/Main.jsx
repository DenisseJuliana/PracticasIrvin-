
import styles from './Main.module.css'; // Importamos el archivo CSS Module
export function Main() {
return (
<main className={styles.main}>
<section className={styles.hero}>...</section>
<div className={styles.grid}>
<article className={styles.card}>...</article>
</div>
</main>
 );
}