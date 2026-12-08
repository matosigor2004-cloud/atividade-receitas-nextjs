# Atividade Next.js — Receitas DummyJSON

Projeto acadêmico com duas partes: **listagem de receitas** e **detalhes individuais**, com dados de uma API REST real.

## Como executar

1. Extraia o ZIP e abra a pasta que contém `package.json` no VS Code.
2. Execute:

```bash
npm install
npm run dev
```

3. Abra `http://localhost:3000` ou `http://localhost:3000/receitas`.
4. Clique em **Saiba mais** para acessar a rota dinâmica `http://localhost:3000/receitas/1` (ou qualquer ID válido).

## Parte 01 — Listagem

- `app/page.jsx` faz `fetch('https://dummyjson.com/recipes?limit=24')` diretamente.
- `app/receitas/page.jsx` disponibiliza a mesma listagem na URL `/receitas`.
- `components/CardReceita.jsx` é o componente reutilizável, exibindo **somente foto, título e link Saiba mais**.
- Os componentes são renderizados por `receitas.map()`.

## Parte 02 — Detalhes

- `app/receitas/[id]/page.jsx` lê o parâmetro dinâmico `id` por `await params`.
- Faz `fetch('https://dummyjson.com/recipes/' + id)` para carregar **apenas a receita clicada**, sem usar um array fixo.
- Exibe imagem, título, ingredientes, modo de preparo e **10 propriedades adicionais**: tempo de preparo, tempo de cozimento, porções, dificuldade, culinária, calorias por porção, nota, número de avaliações, tipos de refeição e ID. Também exibe tags.
- Há página de não encontrado para IDs inválidos e feedback de erro da API.

## Página anterior preservada

A atividade de usuários do último projeto continua acessível em **`/usuarios`**.

## Estrutura

```text
app/
  page.jsx                     # Listagem de receitas (home)
  page.module.css
  receitas/
    page.jsx                   # Mesmo catálogo em /receitas
    [id]/
      page.jsx                 # Detalhes por ID
      page.module.css
  usuarios/
    page.jsx                   # Atividade anterior de usuários
    page.module.css
  layout.jsx
  globals.css
  not-found.jsx
components/
  CardReceita.jsx
  CardReceita.module.css
  RecipeHeader.jsx
  RecipeHeader.module.css
  RecipeFooter.jsx
  RecipeFooter.module.css
  UserCard.jsx                # Arquivos preservados
  UsersDirectory.jsx
package.json
next.config.mjs
.gitignore
```

## Entrega via GitHub

1. Crie um repositório **novo e vazio**, chamado por exemplo `atividade-receitas-nextjs`, em https://github.com/new.
2. Execute na raiz deste projeto:

```bash
git init
git add .
git commit -m "Atividade: página de receitas DummyJSON"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/atividade-receitas-nextjs.git
git push -u origin main
```

3. No Google Classroom, anexe **o link real do repositório**. Substitua `SEU-USUARIO` no comando antes de executar. Não use o repositório Auren/TechAssistPro para essa atividade.

**Importante:** não envie `node_modules` nem `.next`. O `.gitignore` já exclui essas pastas. O site precisa de internet para buscar receitas da DummyJSON. Os ingredientes e passos vêm da API em inglês.

Documentação oficial: https://dummyjson.com/docs/recipes
