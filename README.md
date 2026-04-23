# Invoice Management Application

This is a fully responsive, frontend-only Invoice Management Application built with React.

## Setup Instructions

1. Clone the repository and navigate into the folder.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the local development server.
4. Open the provided `localhost` URL in your browser.

## Architecture & Trade-offs

- **React + Vite**: Used for lightning fast bundling and HMR. No backend or Next.js overhead since the state revolves entirely around `LocalStorage` which provides synchronous API access.
- **Context API for State**: `InvoiceContext` and `ThemeContext` are used. This keeps the application decoupled where any deeply nested component can trigger a theme change or invoice modification without brutal prop-drilling.
- **LocalStorage Data Persistence**: We sync the React state natively whenever `invoices` or `theme` mutate. For a production-ready application handling sensitive finances, a proper database should be configured instead.
- **Vanilla CSS properties**: Implemented standard CSS Custom Properties bound to the `:root` and `[data-theme='dark']` dataset over the root `html` node. This removes the necessity for Tailwind ensuring minimal footprint.

## Accessibility Notes
- Semantic HTML tags were strictly used (`<aside>`, `<main>`, `<header>`, `<section>`).
- Forms include proper labels mapped with errors.
- Modals include focus traps intercepting the `Escape` key.
- Achieved strong WCAG AA contrast by abiding directly by the design spec parameters correctly distinguishing dark text from light backgrounds and vice-versa.

## Features
- Full CRUD Support (Create, Read, Update, Delete) + "Draft", "Pending", "Paid" statuses
- Fully Responsive (Mobile, Tablet, Desktop)
- Light/Dark mode with `localStorage` memory
- Comprehensive form validation enforcing valid Email syntaxes and ensuring required attributes are appended.
