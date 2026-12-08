import styles from './loading.module.css';

export default function Loading() {
  return (
    <main className={styles.loading}>
      <div className={styles.spinner} aria-hidden="true"></div>
      <h1>Carregando usuários...</h1>
      <p>Consultando os perfis na API DummyJSON.</p>
    </main>
  );
}
