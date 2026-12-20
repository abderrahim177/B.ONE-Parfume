# B.ONE PARFUMS — React + Tailwind

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Required images
Copy your original images to `public/assets/` using these exact filenames:
- `hero-1.jpg`
- `hero-2.jpg`
- `hero-3.jpg`
- `lid.jpg`

## Structure
- `src/App.jsx`: React Router routes
- `src/pages/HomePage.jsx`: assembles the complete landing page
- `src/components/`: separate reusable sections and UI components
- `src/index.css`: Tailwind import and the custom brand styling

Tailwind is enabled through the Vite plugin. Custom CSS is kept for exact brand colors, fonts, decorative patterns, slider effects and responsive behavior to preserve the supplied design as closely as possible.
