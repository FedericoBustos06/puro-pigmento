# Puro Pigmento

Página web de Puro Pigmento: servicios profesionales de maquillaje, peinado y clases.

Diseñada **mobile first**: los estilos base son para celular y se amplían para pantallas más grandes con `@media (min-width: ...)`.

## Tecnologías

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para la navegación entre páginas
- CSS Modules para los estilos

## Cómo correrlo

Requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
npm install
npm run dev
```

Después abrí la dirección que muestra la terminal (normalmente `http://localhost:5173`).

### Variables de entorno

Copiá `.env.example` como `.env` y completá los valores. El archivo `.env` no se sube a GitHub.

## Publicación

El sitio está publicado en [Vercel](https://vercel.com/), conectado a este repositorio:

- Cada vez que se suma algo a `main`, Vercel publica la nueva versión automáticamente.
- Cada Pull Request recibe su propia dirección de prueba (preview), para ver los cambios antes de mergearlos.
- `vercel.json` hace que cualquier dirección (por ejemplo `/about`) cargue la página, aunque se abra directo o se recargue el navegador. Sin eso, React Router no podría mostrarla y Vercel devolvería un error 404.

## Scripts

| Comando           | Qué hace                                  |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Levanta el servidor de desarrollo         |
| `npm run build`   | Genera la versión final en `dist/`        |
| `npm run preview` | Muestra la versión final de forma local   |
| `npm run lint`    | Revisa el código en busca de errores      |

## Estructura

```
src/
├── assets/       → fuentes, imágenes y videos
├── components/   → piezas reutilizables (Header, Footer, botones…)
├── constants/    → rutas, categorías del portfolio y datos del sitio
├── hooks/        → lógica reutilizable de React
├── pages/        → una por ruta (Inicio, Servicios, Contacto…)
├── styles/       → fuentes, variables de diseño (tokens) y estilos base
├── App.jsx       → define las rutas
├── main.jsx      → punto de entrada
└── index.css     → importa los estilos globales
```

## Convenciones

Todos los nombres del código y de GitHub van en **inglés**.

### Git

- `main` siempre tiene una versión que funciona.
- Cada cambio se hace en su propia rama y se suma a `main` con un Pull Request.
- Ramas: `feature/…`, `fix/…`, `chore/…`, `docs/…` en kebab-case. Ej: `feature/mobile-menu`, `fix/footer-spacing`.
- Commits con [Conventional Commits](https://www.conventionalcommits.org/), en inglés y en imperativo:
  - `feat: add mobile navigation menu`
  - `fix: correct footer spacing on small screens`
  - `style: update color variables`
  - `chore: update dependencies`
  - `docs: update README`

### Código

| Qué                     | Formato        | Ejemplo                       |
| ----------------------- | -------------- | ----------------------------- |
| Componentes y páginas   | PascalCase     | `Header.jsx`, `ContactPage.jsx` |
| CSS Modules             | igual al componente | `Header.module.css`      |
| Clases de CSS Modules   | camelCase      | `.navLinks`, `.isOpen`        |
| Hooks                   | camelCase con `use` | `useScrollPosition.js`   |
| Variables y funciones   | camelCase      | `isMenuOpen`, `handleSubmit`  |
| Constantes              | UPPER_SNAKE_CASE | `HOME_ROUTE`                |
| Variables CSS           | kebab-case     | `--color-primary`, `--space-md` |
| Carpetas y assets       | kebab-case     | `img/digital-services/`       |
| Rutas (URLs)            | kebab-case     | `/services`, `/portfolio/social-glam` |

El texto que ve el usuario en la página sigue en español.
