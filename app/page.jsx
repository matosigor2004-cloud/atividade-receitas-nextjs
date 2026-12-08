import CardReceita from '../components/CardReceita';
import RecipeHeader from '../components/RecipeHeader';
import RecipeFooter from '../components/RecipeFooter';
import styles from './page.module.css';

async function carregarReceitas() {
  const resposta = await fetch('https://dummyjson.com/recipes?limit=24', {
    cache: 'no-store'
  });

  if (!resposta.ok) {
    throw new Error(`Não foi possível carregar as receitas (${resposta.status}).`);
  }

  const dados = await resposta.json();
  if (!Array.isArray(dados.recipes)) {
    throw new Error('A API retornou um formato inesperado.');
  }
  return dados.recipes;
}

export default async function PaginaInicial() {
  let receitas = [];
  let erro = false;

  try {
    receitas = await carregarReceitas();
  } catch (e) {
    console.error('Erro na consulta de receitas:', e);
    erro = true;
  }

  return (
    <>
      <RecipeHeader />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}><span className={styles.kickerLine} /> COZINHA & IDEIAS</p>
              <h1>Receitas para <em>sair do óbvio.</em></h1>
              <p className={styles.subtitle}>Boas ideias começam com ingredientes simples. Encontre um prato, descubra os detalhes e experimente algo novo.</p>
              <a href="#explorar" className={styles.heroLink}>Explorar receitas <span aria-hidden="true">↓</span></a>
            </div>
            <div className={styles.heroDecor} aria-hidden="true">
              <span className={styles.decorRing}></span>
              <span className={styles.decorCenter}>R.</span>
              <span className={styles.decorText}>COMIDA • IDEIAS • SABORES</span>
            </div>
          </div>
        </section>

        <section id="explorar" className={styles.section} aria-labelledby="titulo-lista">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionKicker}>NOSSA SELEÇÃO</p>
              <h2 id="titulo-lista">Escolha sua próxima receita<span>.</span></h2>
              <p className={styles.sectionDesc}>Veja as opções e clique em “Saiba mais” para consultar ingredientes e preparo.</p>
            </div>
            {!erro && <div className={styles.count}><strong>{receitas.length}</strong><span>receitas exibidas</span></div>}
          </div>

          {erro ? (
            <div className={styles.message} role="alert">
              <h3>Não foi possível carregar as receitas.</h3>
              <p>Confira sua conexão com a internet e atualize a página para tentar novamente.</p>
              <a href="/receitas">Recarregar receitas ↗</a>
            </div>
          ) : receitas.length ? (
            <div className={styles.grid}>
              {receitas.map((receita) => (
                <CardReceita key={receita.id} receita={receita} />
              ))}
            </div>
          ) : (
            <p className={styles.empty}>Nenhuma receita disponível no momento.</p>
          )}
        </section>
      </main>
      <RecipeFooter />
    </>
  );
}
