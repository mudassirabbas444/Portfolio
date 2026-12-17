# Portfolio

Personal developer portfolio website for Mudassir Abbas, a full-stack, React Native and AI engineer, built with React and Vite.

Live demo: https://mudassir-abbas-portfolio.vercel.app

## Overview

A single-page portfolio that presents skills, selected projects, work experience and contact details. Project cards combine a hand-curated list with data pulled from the owner's GitHub account by a sync script, grouping frontend and backend repositories into one project and showing private repositories without source links.

## Features

- Single-page layout with Home, Skills, Projects, Experience and Contact sections and scroll-aware navigation.
- Typed headline effect, animated counters and scroll-reveal animations (custom hooks in `src/hooks.js`).
- Projects section with category filters and tiered ordering (flagship products first, then newest push).
- GitHub sync script (`npm run sync`) that reads repositories through the GitHub CLI, detects languages and technologies, and writes `src/projects.generated.json`.
- Per-project overrides in `src/overrides.json` for descriptions, category, icon and technology tags.
- Mailto and GitHub contact links.

## Tech stack

- React 18
- Vite 5 with `@vitejs/plugin-react`
- Plain CSS (`src/styles.css`, `src/index.css`, `src/App.css`)
- Oxlint configuration (`.oxlintrc.json`)
- GitHub CLI (`gh`) for the sync script

## Project structure

```
index.html                    Vite entry HTML and page metadata
vite.config.js                Vite configuration
public/                       Static assets (favicon, icon sprite)
scripts/sync-github.mjs       Generates project data from GitHub repositories
src/
  main.jsx                    React entry point
  App.jsx                     Page sections and components
  data.js                     Curated projects, skills, experience, tiers
  hooks.js                    Reveal, typed text and counter hooks
  overrides.json              Manual overrides for synced projects
  projects.generated.json     Output of the sync script
  *.css                       Styles
```

## Prerequisites

- Node.js 18 or later and npm
- For `npm run sync` only: GitHub CLI authenticated with `gh auth login`

## Setup & installation

```bash
git clone https://github.com/mudassirabbas444/Portfolio.git
cd Portfolio
npm install
```

Environment variables: none are read by the code. The sync script uses your local `gh` authentication and does not bundle any token.

## Running locally

```bash
npm run dev       # start the Vite dev server
npm run sync      # refresh src/projects.generated.json from GitHub
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Build and deploy

`npm run build` outputs a static site to `dist/`, which can be hosted on any static host. The live site is hosted on Vercel.

## License

No license file is included in this repository.
