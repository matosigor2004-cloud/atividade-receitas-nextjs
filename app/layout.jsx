import './globals.css';

export const metadata = {
  title: 'Receitário | Receitas da DummyJSON',
  description: 'Explore receitas, ingredientes e modos de preparo usando a API DummyJSON no Next.js.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
