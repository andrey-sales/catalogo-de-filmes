# Catálogo de Filmes

![Catálogo de Filmes](public/thumbnail.png)

Catálogo de filmes feito em React, com página de detalhes, comentários e planos. Nasceu na disciplina de Desenvolvimento Web Avançado da faculdade.

**[Abrir o site](https://andrey-sales.github.io/catalogo-de-filmes/)**

## Como rodar

Requer Node 22.22 ou superior.

```bash
npm install
npm start
```

Abra http://localhost:3000.

## Páginas

- `/`: catálogo de filmes
- `/detalhes/:filme`: sinopse, nota e comentários
- `/planos`: planos disponíveis
- `/sobre/:name`: sobre a Netflix

Os dados são fixos no código, e os botões de login, cadastro e compra são apenas ilustrativos.

## Testes

```bash
npm test
npm run lint
```

## Publicação

Cada push na `main` testa o projeto e publica o site no GitHub Pages.

## Aviso

Projeto de estudo, sem vínculo com a Netflix. Pôsteres e marcas pertencem aos seus respectivos donos.
