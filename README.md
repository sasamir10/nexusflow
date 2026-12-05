# NexusFlow

A modern, responsive landing page for NexusFlow, a fictional developer platform designed around AI-powered engineering workflows, sprint management, edge previews, and automated delivery pipelines.

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/license/mit)

![NexusFlow Preview](public/nexusflow-preview.png)

**Live Preview:** [NexusFlow](https://nexusflow-lab.vercel.app)

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Data & Component Architecture](#data--component-architecture)
- [Styling & Design System](#styling--design-system)
- [Testing](#testing)
- [License](#license)
- [Author](#author)

## Features

### Page Sections

- **Sticky Header:** A translucent, blurred navigation bar with the logo, version badge, desktop links, and call-to-action buttons.
- **Hero:** An announcement badge, a gradient headline, a CLI command box, a primary call to action, a social proof strip with avatars, and a terminal-style deployment preview.
- **Logo Cloud:** A "trusted by" row of partner logos.
- **Capabilities Grid:** Six feature cards in a seamless bordered grid with hover effects.
- **Spotlight Showcases:** Two alternating two-column sections, one with an automated release pipeline visual and one with a sprint velocity dashboard.
- **Stats:** Four headline metrics such as uptime, developer count, and satisfaction score.
- **Testimonials:** Three customer quote cards with avatars, names, and roles.
- **Pricing:** Three plans (Hobby, Pro, Enterprise), with the Pro plan highlighted by a border and a "POPULAR" badge.
- **FAQ:** A list of four common questions and answers.
- **Call to Action Banner:** A closing banner with a soft gradient glow and two action buttons.
- **Footer:** A brand column with social icons, three link columns (Product, Solutions, Company), and a system status bar.

### Reusable Components & Data-Driven UI

- **Component Composition:** The page is split into small section components that are assembled in `App.jsx`.
- **Grid and Card Pattern:** Features, testimonials, and pricing each have a grid component and a card component.
- **Data Mapping:** Feature cards, testimonials, pricing plans, and FAQ items are stored in `src/data/` and rendered with `Array.map()`.
- **Conditional Styling:** A `featured` flag on a pricing plan switches on the highlighted card style and the "POPULAR" badge.
- **Asset Imports:** Icons, logos, and avatars are SVG files imported as modules and passed through the data files.

## Tech Stack

- **Library:** React 19 (function components and ES modules)
- **Build Tool:** Vite 8 with `@vitejs/plugin-react`
- **Language:** JavaScript (JSX, no TypeScript)
- **Styling:** Tailwind CSS 4 through the `@tailwindcss/vite` plugin, with design tokens defined in CSS using `@theme`
- **Code Quality:** ESLint with the React Hooks and React Refresh plugins
- **Development Tools:** Node.js, npm, Git, GitHub

## Getting Started

### Prerequisites

- A current Node.js LTS release
- npm

No database, API keys, or environment variables are needed to run this project.

### Installation

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/sasamir10/nexusflow.git
cd nexusflow
```

Install dependencies:

```bash
npm install
```

### Run Locally

Start the development server:

```bash
npm run dev
```

Open the application in your browser (Vite prints the exact address in the terminal; the default is shown below):

```text
http://localhost:5173
```

## Project Structure

The following is a high-level overview of the main application directories and files:

```text
nexusflow/
├── public/               # Favicon
├── src/
│   ├── assets/           # SVG icons, logos, and avatars
│   ├── components/       # Section components (Hero, Header, Footer...)
│   │   ├── feature/      # Feature grid and card
│   │   ├── pricing-card/ # Pricing grid and card
│   │   └── testimonials/ # Testimonials grid and card
│   ├── data/             # Content arrays rendered with map()
│   ├── App.jsx           # Assembles all sections
│   ├── index.css         # Tailwind theme tokens and custom CSS
│   └── main.jsx          # App entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Data & Component Architecture

### Page Composition

NexusFlow is a single-page site with no client-side router. `main.jsx` mounts `App`, and `App.jsx` renders the sections in order. Navigation uses in-page anchor links such as `#features`.

| Order | Component          | Purpose                                                 |
| ----- | ------------------ | ------------------------------------------------------- |
| 1     | `Header`           | Sticky navigation bar                                   |
| 2     | `Hero`             | Headline, CLI box, call to action, and terminal preview |
| 3     | `LogoCloud`        | Partner logos                                           |
| 4     | `FeatureGrid`      | Section heading and the grid of feature cards           |
| 5     | `Features`         | Two spotlight showcase blocks                           |
| 6     | `Stats`            | Four headline metrics                                   |
| 7     | `TestimonialsGrid` | Section heading and the grid of testimonial cards       |
| 8     | `PricingGrid`      | Section heading, billing toggle, and the pricing cards  |
| 9     | `FAQ`              | Questions and answers                                   |
| 10    | `CTABanner`        | Closing call to action                                  |
| 11    | `Footer`           | Link columns, socials, and status bar                   |

### Data Files

Content that repeats is kept in `src/data/` as arrays of objects, so a section can be updated without touching its markup.

| File                 | Used by           | Fields                                                                                                     |
| -------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------- |
| `featureData.js`     | Feature cards     | `id`, `title` (small label), `type` (card heading), `description`, `image`                                 |
| `pricingData.js`     | Pricing cards     | `title`, `featured`, `details`, `price`, `time`, `benefit` (array), `plan`, plus the check and arrow icons |
| `testimonialData.js` | Testimonial cards | `name`, `designation`, `description`, `image`                                                              |
| `faqData.js`         | FAQ list          | `title`, `description`, `image`                                                                            |

### Rendering Pattern

Each repeated section follows the same idea: a section component owns the heading and layout, and the list items are produced from a data array with `map()`.

```jsx
{
    featureData.map((card) => <div key={card.id}>...</div>);
}
```

Static content that appears only once, such as the Hero, Header, and Footer, is written directly in its component.

## Styling & Design System

Styling is done entirely with Tailwind CSS 4 utility classes. Shared tokens and a few custom effects are defined once in `src/index.css`.

## Testing

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Author

**Sabbir Ahmed Samir**

- GitHub: [@your-username](https://github.com/sasamir10)
- LinkedIn: [Your Name](https://www.linkedin.com/in/sabbirahmed10)
