# Brazil Plus, site e cardápio digital

Prévia gratuita desenvolvida pela E.F Solutions para a Brazil Plus (by Bella's Brasil),
mercearia brasileira em Spring, TX.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção (tsc + vite)
npm test         # testes da lógica do carrinho
```

## Stack

React + TypeScript + Vite + styled-components. Sem imagens geradas: identidade
construída com tipografia, formas CSS/SVG e blocos de cor por categoria.

## O que foi feito

- Hero com parallax, formas flutuantes animadas, iluminação nas cores da marca
  (verde Brasil, amarelo dourado, roxo açaí de apoio) e H1 centrado.
- Skeleton loading inicial breve, fade-in com scroll animations
  (IntersectionObserver) e respeito a prefers-reduced-motion.
- Header fixo e drawer do carrinho com backdrop-filter.
- Catálogo real com preços do catálogo do WhatsApp da loja, busca com
  normalização de acentos e filtros por categoria.
- Carrinho personalizado: efeito sonoro ao adicionar e remover (WebAudio, sem
  arquivo externo), quantidades, total e finalização pelo WhatsApp
  (+1 346 531-8555) com itens e total codificados na mensagem.
- SEO: title, meta description, canonical, Open Graph, schema.org GroceryStore,
  favicon SVG próprio e um único H1.
- Mobile-first e responsivo, sem botões pílula, sem gradiente roxo, sem
  avaliações ou métricas inventadas, sem travessões no texto.
- Crédito discreto no rodapé: Prévia desenvolvida pela E.F Solutions.

## Estrutura

- `src/data/products.ts`: catálogo real e preços
- `src/cart.ts`: lógica pura do carrinho (testada em `src/cart.test.ts`)
- `src/components/`: Header, Hero, Catalog, CartDrawer, Sections, Skeleton, Reveal
- `src/hooks/`: useReveal/useParallax e sons via WebAudio
- `src/styles/`: tema e estilos globais
