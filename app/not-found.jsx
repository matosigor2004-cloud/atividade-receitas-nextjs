import Link from 'next/link';
import RecipeHeader from '../components/RecipeHeader';
import RecipeFooter from '../components/RecipeFooter';

export default function PaginaNaoEncontrada() {
  return (
    <>
      <RecipeHeader />
      <main style={{ minHeight: '65vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 30 }}>
        <h1 style={{ font: '500 55px Georgia,serif', margin: '0 0 14px' }}>Receita não encontrada.</h1>
        <p style={{ color: '#697f70', lineHeight: 1.7 }}>Não encontramos a receita solicitada.</p>
        <Link href="/receitas" style={{ background: '#294834', color: 'white', padding: '15px 20px', borderRadius: 7, textDecoration: 'none', marginTop: 23 }}>Ver todas as receitas</Link>
      </main>
      <RecipeFooter />
    </>
  );
}
