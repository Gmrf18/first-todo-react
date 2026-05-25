# Astro · Patrones de React, Angular y Vue

Scaffold en [Astro](https://astro.build) que muestra los tres patrones más
usados de los frameworks de UI modernos — **props**, **manejo de estado** y
**estructura de archivos** — comparando React, Angular y Vue lado a lado.

La **capa visual funcional** es un tablero tipo Trello hecho con **React** e
hidratado como _island_ de Astro. El código de **Angular** y **Vue** se muestra
como referencia en bloques de código (no se renderiza, porque Astro no tiene
renderer oficial para Angular).

## Scripts

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # build de producción a dist/
npm run preview  # previsualizar el build
npm run check    # type-check de Astro + TS
```

## Estructura

```
src/
├── pages/                 # Rutas de Astro: index.astro + patterns/{props,state,structure}.astro
├── layouts/               # BaseLayout.astro (shell y navegación)
├── components/
│   ├── board/             # Island React (la app visual): Board, Column, Card, AddCardForm
│   └── FrameworkCompare.astro   # Muestra el mismo patrón en los 3 frameworks
├── store/                 # boardStore.tsx — estado con Context + useReducer
├── types/                 # board.ts — contratos del dominio
├── data/                  # initialBoard.ts — estado inicial
└── snippets/              # Código de referencia React/Angular/Vue (importado con ?raw)
```

## Qué demuestra cada parte

| Patrón | Dónde verlo funcionando | Comparación de código |
| --- | --- | --- |
| Props | `components/board/Column.tsx`, `Card.tsx` | `/patterns/props` |
| Manejo de estado | `store/boardStore.tsx` | `/patterns/state` |
| Estructura | este árbol | `/patterns/structure` |

## Por qué solo React se renderiza

Astro tiene integraciones oficiales (renderers) para React, Vue, Svelte, Solid y
Preact, pero **no para Angular**. Para mantener una sola capa visual coherente,
el scaffold renderiza React y presenta Angular y Vue como código de referencia
idiomático y equivalente.
