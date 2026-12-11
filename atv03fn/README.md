# Mini Pokédex com React Router (atv03fn)

Esse é o meu projeto da atividade 03. É um app com várias páginas feito com React Router e Tailwind, onde dá pra navegar entre as telas sem a página recarregar.

## Como rodar

```bash
npm install
npm run dev
```

Pra rodar os testes: `npm test`

## Rotas

| Rota | Página |
|------|--------|
| `/` | Home |
| `/listagem` | Listagem dos Pokémon |
| `/item/:id` | Detalhes (ex: `/item/25`) |
| qualquer outra | Página não encontrada |

## O que eu fiz

**Parte 1:** instalei o `react-router-dom` e configurei o `BrowserRouter` no `main.jsx`. No `App.jsx` usei o `Routes` e o `Route` pra definir as páginas.

**Parte 2:** criei as páginas Home, Listagem e Detalhes. A NavBar fica fixa no topo (`fixed` do Tailwind) e usa o `NavLink`, que me dá o `isActive` pra mudar a cor do link da página atual. Também fiz um `Layout` com a NavBar e o footer, e usei o `Outlet` pra trocar só o conteúdo do meio. Assim não precisei repetir o Header e o Footer em cada página. A NavBar quebra linha em telas pequenas, então funciona no celular.

**Parte 3:** fiz a rota dinâmica `/item/:id`. Na página de Detalhes uso o `useParams` pra pegar o ID da URL e mostrar na tela, e também uso ele pra achar o Pokémon certo. Se o ID não existe (tipo `/item/999`), aparece uma mensagem avisando. Também coloquei uma rota `*` pra quando a pessoa digitar um endereço que não existe.

## Parte 4 – Reflexão

**Qual a diferença entre o roteamento tradicional do HTML e o de uma SPA com React Router?**

No jeito tradicional, cada página é um arquivo `.html` diferente (`index.html`, `sobre.html`...). Quando clico num link, o navegador pede o outro arquivo pro servidor, e a página inteira é recarregada: ele baixa tudo de novo e refaz o HTML, o CSS e o JS, e a tela pisca.

Na SPA (Single Page Application) só existe um HTML, e o React carrega uma vez só. Quando clico num link do React Router (`Link` ou `NavLink`), ele não pede uma página nova pro servidor. Ele muda a URL usando a History API do navegador e o React troca só o componente que aparece na tela. Por isso a navegação é mais rápida e fluida, e dá pra manter o que não muda (como a NavBar). Outra vantagem é que dá pra passar parâmetros pela URL, tipo o `:id`, e usar o mesmo componente de Detalhes pra vários itens, em vez de criar um arquivo pra cada um.

Uma coisa que descobri é que, se eu publicar o site, o servidor precisa estar configurado pra sempre devolver o `index.html`. Senão, se alguém abrir direto `/item/25`, o servidor vai procurar um arquivo que não existe e dar 404.

## Arquivos

- `src/main.jsx`: `BrowserRouter`
- `src/App.jsx`: as rotas
- `src/components/`: `Layout` (com o `Outlet`) e `NavBar` (com o `NavLink`)
- `src/pages/`: Home, Listagem, Detalhes e NaoEncontrada
- `src/data.js`: os dados dos Pokémon
- `src/App.test.jsx`: testes que eu fiz pra conferir tudo
