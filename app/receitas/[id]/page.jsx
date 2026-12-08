import Link from 'next/link';
import { notFound } from 'next/navigation';
import RecipeHeader from '../../../components/RecipeHeader';
import RecipeFooter from '../../../components/RecipeFooter';
import styles from './page.module.css';


export default async function DetalhesReceita({ params }) {
  const { id } = await params; // Em Next.js 15/16, params é assíncrono.
  const numero = Number(id);
  if (!Number.isInteger(numero) || numero <= 0) notFound();

  let receita;
  try {
    const resposta = await fetch(`https://dummyjson.com/recipes/${numero}`, {
      cache: 'no-store'
    });
    if (resposta.status === 404) notFound();
    if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`);
    receita = await resposta.json();
    if (!receita.id || !receita.name) notFound();
  } catch (erro) {
   
    if (erro?.digest === 'NEXT_HTTP_ERROR_FALLBACK;404') throw erro;
    console.error('Erro ao carregar a receita:', erro);
    throw new Error('Não foi possível carregar essa receita.');
  }

  const campos = [
    ['Tempo de preparo', `${receita.prepTimeMinutes} min`],
    ['Tempo de cozimento', `${receita.cookTimeMinutes} min`],
    ['Porções', `${receita.servings}`],
    ['Dificuldade', receita.difficulty],
    ['Culinária', receita.cuisine],
    ['Calorias / porção', `${receita.caloriesPerServing} kcal`],
    ['Avaliação', `${receita.rating} / 5`],
    ['Avaliações recebidas', `${receita.reviewCount}`],
    ['Tipos de refeição', (receita.mealType || []).join(', ') || 'Não informado'],
    ['ID da receita', `#${receita.id}`]
  ];

  return (
    <>
      <RecipeHeader />
      <main>
        <div className={styles.breadcrumb}>
          <Link href="/receitas">Receitas</Link><span aria-hidden="true">/</span><span>{receita.name}</span>
        </div>

        <section className={styles.intro}>
          <div className={styles.cover}>
            <img src={receita.image} alt={`Prato pronto: ${receita.name}`} className={styles.photo} />
          </div>
          <div className={styles.introText}>
            <p className={styles.kicker}>DETALHES DA RECEITA</p>
            <h1>{receita.name}</h1>
            <p className={styles.lead}>Ingredientes, modo de preparo e informações sobre o prato — tudo em um só lugar.</p>
            <div className={styles.keyFacts}>
              <div><span>PREPARO</span><strong>{receita.prepTimeMinutes} min</strong></div>
              <div><span>COZIMENTO</span><strong>{receita.cookTimeMinutes} min</strong></div>
              <div><span>PORÇÕES</span><strong>{receita.servings}</strong></div>
            </div>
            <div className={styles.tagList}>
              {(receita.tags || []).map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </section>

        <div className={styles.content}>
          <div className={styles.mainColumns}>
            <section className={styles.ingredients} aria-labelledby="titulo-ingredientes">
              <p className={styles.kicker}>O QUE VOCÊ VAI PRECISAR</p>
              <h2 id="titulo-ingredientes">Ingredientes</h2>
              <ul>
                {(receita.ingredients || []).map((item, index) => (
                  <li key={`${index}-${item}`}>{item}</li>
                ))}
              </ul>
            </section>

            <section className={styles.instructions} aria-labelledby="titulo-preparo">
              <p className={styles.kicker}>PASSO A PASSO</p>
              <h2 id="titulo-preparo">Modo de preparo</h2>
              <ol>
                {(receita.instructions || []).map((etapa, index) => (
                  <li key={index}>
                    <span className={styles.stepNumber}>{String(index + 1).padStart(2,'0')}</span>
                    <p>{etapa}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className={styles.details} aria-labelledby="titulo-info">
            <div className={styles.detailsHeading}>
              <div><p className={styles.kicker}>FICHA COMPLETA</p><h2 id="titulo-info">Informações da receita</h2></div>
              <span>10 PROPRIEDADES</span>
            </div>
            <dl className={styles.detailsGrid}>
              {campos.map(([rotulo, valor]) => (
                <div key={rotulo}><dt>{rotulo}</dt><dd>{valor}</dd></div>
              ))}
            </dl>
            <p className={styles.credit}>Os textos dos ingredientes e do preparo são fornecidos pela API DummyJSON em inglês.</p>
          </section>

          <div className={styles.backSection}><Link href="/receitas">← Voltar para todas as receitas</Link></div>
        </div>
      </main>
      <RecipeFooter />
    </>
  );
}
