import Link from 'next/link';
import styles from './CardReceita.module.css';


export default function CardReceita({ receita }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={receita.image}
          alt={`Foto da receita: ${receita.name}`}
          className={styles.image}
          loading="lazy"
        />
      </div>
      <div className={styles.content}>
        <h3>{receita.name}</h3>
        <Link href={`/receitas/${receita.id}`} className={styles.link}>
          Saiba mais <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
