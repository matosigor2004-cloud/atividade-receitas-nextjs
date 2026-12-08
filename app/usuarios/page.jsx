import UsersDirectory from '../../components/UsersDirectory';
import styles from './page.module.css';


async function buscarUsuarios() {
  const resposta = await fetch('https://dummyjson.com/users?limit=18', {
    cache: 'no-store'
  });

  if (!resposta.ok) {
    throw new Error(`Não foi possível consultar a DummyJSON (${resposta.status}).`);
  }

  const dados = await resposta.json();

  if (!Array.isArray(dados.users)) {
    throw new Error('A API retornou um formato inesperado.');
  }

  
  const usuarios = dados.users.map((usuario) => ({
    id: usuario.id,
    firstName: usuario.firstName,
    lastName: usuario.lastName,
    age: usuario.age,
    email: usuario.email,
    phone: usuario.phone,
    image: usuario.image,
    role: usuario.role,
    city: usuario.address?.city || 'Não informado',
    companyTitle: usuario.company?.title || 'Não informado'
  }));

  return { usuarios, total: dados.total ?? usuarios.length };
}

export default async function HomePage() {
  let resultado;
  let mensagemErro = '';

  try {
    resultado = await buscarUsuarios();
  } catch (erro) {
    console.error('Erro ao buscar usuários:', erro);
    mensagemErro = 'Não foi possível carregar os usuários agora. Verifique sua internet e tente atualizar a página.';
  }

  return (
    <main>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <a href="/" className={styles.brand} aria-label="Página inicial de Pessoas">
            <span className={styles.brandSymbol}>P</span>
            <span>PESSOAS<span className={styles.brandDot}>.</span></span>
          </a>
          <div className={styles.topbarRight}>
            <span className={styles.statusDot}></span>
            <span>Projeto Next.js</span>
          </div>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}><span className={styles.eyebrowLine}></span> API EXTERNA • DUMMYJSON</div>
          <h1>Conheça as pessoas<span className={styles.heroAccent}> por trás dos dados.</span></h1>
          <p>Um diretório de perfis com informações fornecidas pela API de demonstração DummyJSON, exibidas em componentes reutilizáveis.</p>
          <div className={styles.heroMeta}>
            <span><span className={styles.metaCheck}>✓</span> Dados da API</span>
            <span><span className={styles.metaCheck}>✓</span> Next.js App Router</span>
            <span><span className={styles.metaCheck}>✓</span> Cards responsivos</span>
          </div>
        </div>
        <div className={styles.heroDecoration} aria-hidden="true"><span>01</span><span>PEOPLE / DIRECTORY</span></div>
      </section>

      <section className={styles.content} aria-labelledby="titulo-diretorio">
        <div className={styles.contentIntro}>
          <div>
            <div className={styles.sectionEyebrow}>DIRETÓRIO</div>
            <h2 id="titulo-diretorio">Explorar usuários</h2>
            <p>Informações organizadas de forma simples e acessível.</p>
          </div>
          {resultado && (
            <div className={styles.totalBox}>
              <strong>{resultado.total}</strong>
              <span>usuários na API</span>
            </div>
          )}
        </div>

        {resultado ? (
          <UsersDirectory usuarios={resultado.usuarios} />
        ) : (
          <div className={styles.errorBox} role="alert">
            <strong>Falha na conexão</strong>
            <p>{mensagemErro}</p>
            <a href="/">Tentar novamente</a>
          </div>
        )}
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© Atividade Next.js — Diretório de usuários</span>
          <a href="https://dummyjson.com/docs/users" target="_blank" rel="noopener noreferrer">Documentação DummyJSON ↗</a>
        </div>
      </footer>
    </main>
  );
}
