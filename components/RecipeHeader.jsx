import Link from 'next/link';
import styles from './RecipeHeader.module.css';

export default function RecipeHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/receitas" aria-label="Receitário - início">
          <span className={styles.mark}>R<span>.</span></span>
          <span>receitário<span className={styles.period}>.</span></span>
        </Link>
        <nav className={styles.nav} aria-label="Navegação principal">
          <Link href="/receitas">Receitas</Link>
          <Link href="/usuarios">Usuários</Link>
          <a href="https://dummyjson.com/docs/recipes" target="_blank" rel="noopener noreferrer">Sobre a API <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
