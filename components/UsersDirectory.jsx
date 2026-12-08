'use client';

import { useMemo, useState } from 'react';
import UserCard from './UserCard';
import styles from './UsersDirectory.module.css';

export default function UsersDirectory({ usuarios }) {
  const [busca, setBusca] = useState('');
  const [papel, setPapel] = useState('todos');
  const [ordem, setOrdem] = useState('nome');

  const usuariosVisiveis = useMemo(() => {
    const consulta = busca.trim().toLocaleLowerCase('pt-BR');

    return usuarios
      .filter((usuario) => {
        const nome = `${usuario.firstName} ${usuario.lastName}`.toLocaleLowerCase('pt-BR');
        const informacoes = `${nome} ${usuario.email} ${usuario.city}`.toLocaleLowerCase('pt-BR');
        const correspondeBusca = informacoes.includes(consulta);
        const correspondePapel = papel === 'todos' || usuario.role === papel;
        return correspondeBusca && correspondePapel;
      })
      .sort((a, b) => ordem === 'idade'
        ? a.age - b.age
        : `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`));
  }, [usuarios, busca, papel, ordem]);

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.searchGroup}>
          <span className={styles.searchIcon} aria-hidden="true">⌕</span>
          <input
            type="search"
            aria-label="Buscar por nome, e-mail ou cidade"
            placeholder="Buscar nome, e-mail ou cidade..."
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
          />
        </div>
        <div className={styles.filters}>
          <select value={papel} onChange={(evento) => setPapel(evento.target.value)} aria-label="Filtrar por perfil">
            <option value="todos">Todos os perfis</option>
            <option value="admin">Administradores</option>
            <option value="moderator">Moderadores</option>
            <option value="user">Usuários</option>
          </select>
          <select value={ordem} onChange={(evento) => setOrdem(evento.target.value)} aria-label="Ordenar usuários">
            <option value="nome">Ordenar por nome</option>
            <option value="idade">Ordenar por idade</option>
          </select>
        </div>
      </div>
      <div className={styles.resultsLine} aria-live="polite">
        <strong>{usuariosVisiveis.length}</strong> de {usuarios.length} perfis carregados
        <span>↗ Consumindo a API DummyJSON</span>
      </div>
      {usuariosVisiveis.length > 0 ? (
        <div className={styles.grid}>
          {usuariosVisiveis.map((usuario) => (
            <UserCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <strong>Nenhum usuário encontrado.</strong>
          <p>Experimente mudar a busca ou o filtro selecionado.</p>
          <button onClick={() => { setBusca(''); setPapel('todos'); }}>Limpar filtros</button>
        </div>
      )}
    </div>
  );
}
