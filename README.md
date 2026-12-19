# Jason Chang's personal website

A React portfolio site with an animated introduction, About Me carousel, work and project highlights, and contact links. It is built with Create React App and deployed to GitHub Pages.

## Run locally

```bash
npm install
npm start
```

The development server is available at `http://localhost:3000`.

## Build and deploy

```bash
npm run build
npm run deploy
```

The deploy script builds the site and publishes the `build` directory with `gh-pages`.

## Project layout

- `src/components/Homepage.jsx` contains the landing page and About Me content.
- `src/components/HorizontalScroll.jsx` implements the horizontal card and photo carousels.
- `src/components/Project.jsx` and `Contact.jsx` contain portfolio and contact sections.
- `public/images` and `public/resume` hold the site's image and CV assets.
