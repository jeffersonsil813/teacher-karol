# Teacher Karol

Teacher Karol is a bilingual landing page for Karol's private English lessons. It explains how the one-on-one online lessons work, introduces her teaching approach, and directs prospective students to WhatsApp for pricing and questions. It also links to a Fillout questionnaire for requesting a personalized study planner.

The page opens in Brazilian Portuguese and can switch to American English. The WhatsApp button pre-fills a message in the selected language.

## Technologies

- **React 19** for the interface and language switching
- **TypeScript 5** for type checking
- **Vite 8** for local development and production builds
- **Tailwind CSS 4 and custom CSS** for responsive layouts, styling, and transitions
- **Intersection Observer** for scroll-triggered animations
- **Google Fonts** for Roboto and Dancing Script
- **WebP** for the transparent hero portrait

The site is a static frontend. Fillout and WhatsApp are external services.

## Run locally

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```sh
npm run build
```

This command runs the TypeScript checks and writes the production build to `dist/`.

## License

[MIT](LICENSE)
