# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

# My Product Table App

## Setup & Run Instructions

1. Clone repository
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. Open your browser at the URL shown in the terminal (usually http://localhost:5173)

## Architecture Overview

The project is organized into folders for better scalability and maintainability:

- **api** – contains API functions for fetching data
- **components** – reusable UI components
- **features** – feature-specific components and logic
- **hooks** – custom hooks for shared functionality

### Styling

- **CSS Modules**: each component has its own CSS module for scoped styling.
- **Centralized variables.scss**: used for consistent design tokens across the app.

### Typing

- Centralized types are stored separately.
- Component-specific props are typed within their respective components.

### Data Flow/Component Boundaries

- **ProductContainer**: wrapper component that manages state for `skip`, `query`, and `category`. These values are passed down to child components.
- **useProducts hook**: consumes `skip`, `query`, and `category` to fetch products, which are displayed in the **ProductTable** component.
- **DetailDrawer**: fetches product details via `useProductDetail` when a row is clicked (receives `productId` as a prop).
- **AiStyleSummary**: fetches quotes data when the "Generate Summary" button is clicked; each product's generated summary is stored in `localStorage`.
- **Loader / EmptyState / ErrorState**: shared presentational components, not tied to any specific feature
- **Global helper hooks**: for shared functionality

### Trade-offs

- Styling was kept basic for speed; responsive design on smaller devices is not fully optimized.
- Centralized design variables were partially used (mainly colors); spacing, shadows, and other tokens were not fully integrated.
- The **DetailDrawer** component is functional but could be refactored to use a structured array of labels, keys, and classes for rendering data, which would make it cleaner and more maintainable.
- **AiStyleSummary** currently only has a generate button; no cancel/reset functionality is implemented.

### What I’d Do With More Time

- Improve responsive styling for all screen sizes.
- Expand and fully utilize centralized design variables (spacing, shadows, typography).
- Refactor **DetailDrawer** to map over a structured data array and enhance UX (e.g., star ratings).
- Add a cancel/reset button for **AiStyleSummary**.
- I would go through the app more thoroughly, focusing on edge cases, and potentially optimize certain parts of the implementation where needed.
