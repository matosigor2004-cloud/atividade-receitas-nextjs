import Image from 'next/image';
import styles from './UserCard.module.css';

export default function UserCard({ usuario }) {
  const nomeCompleto = `${usuario.firstName} ${usuario.lastName}`;
  const papel = {
    admin: 'Administrador',
    moderator: 'Moderador',
    user: 'Usuário'
  }[usuario.role] || 'Usuário';

  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.identifier}>PERFIL #{String(usuario.id).padStart(3, '0')}</span>
        <span className={styles.role}>{papel}</span>
      </div>

      <div className={styles.identity}>
        <div className={styles.avatarWrap}>
          <Image
            src={usuario.image}
            alt={`Foto de ${nomeCompleto}`}
            width={88}
            height={88}
            unoptimized
            className={styles.avatar}
          />
        </div>
        <h3>{nomeCompleto}</h3>
        <p>{usuario.companyTitle}</p>
      </div>

      <div className={styles.fields}>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>IDADE</span>
          <span className={styles.fieldValue}>{usuario.age} anos</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>CIDADE</span>
          <span className={styles.fieldValue}>{usuario.city}</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>E-MAIL</span>
          <a className={styles.fieldValue} title={usuario.email} href={`mailto:${usuario.email}`}>{usuario.email}</a>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>TELEFONE</span>
          <a className={styles.fieldValue} href={`tel:${usuario.phone}`}>{usuario.phone}</a>
        </div>
      </div>

      <a href={`mailto:${usuario.email}`} className={styles.contactButton}>
        Entrar em contato <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
