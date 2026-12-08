import Link from 'next/link';
import styles from './RecipeFooter.module.css';

export default function RecipeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Link href="/receitas" className={styles.brand}>receitário<span>.</span></Link>
          <p>Receitas e inspirações para o dia a dia.</p>
        </div>
        <div className={styles.right}>
          <span>Atividade Next.js • Dados de demonstração</span>
          <a href="https://dummyjson.com/docs/recipes" target="_blank" rel="noopener noreferrer">API DummyJSON ↗</a>
        </div>
      </div>
    </footer>
  );
}
