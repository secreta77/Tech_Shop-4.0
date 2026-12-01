# STEP TECH

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8)
![Deploy](https://img.shields.io/badge/deploy-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

Online electronics shop built with Angular 21. It is a front-end clone of the STEP Academy demo shop, built to practice real-world patterns: authentication, a product catalog, cart, favorites, orders, reviews, an installable PWA and an AI shopping assistant.

**Live demo:** https://secreta77.github.io/Tech_Shop-4.0/

## Highlights

- **Installable PWA.** Install it on desktop or phone and open it in its own window. An Angular service worker caches the app shell and the product catalog, an offline banner appears when the connection drops, and the app asks you to reload when a new version is ready.
- **AI shopping assistant.** A floating chatbot that can search products, manage the cart and favorites, and place an order after you confirm it. The API key never reaches the browser: requests go through a Cloudflare Worker proxy.
- **Modern Angular.** Standalone components, zoneless change detection, OnPush, signals, new control flow and Signal Forms.
- **Automatic deployment.** Every push to `main` is built and published by GitHub Actions.

## Features

- Sign in, register, email verification, forgot and reset password
- Catalog with URL-driven filters, search, sorting, pagination and loading skeletons
- Friendly empty state and a toast when no products match the filters
- Product page with gallery, tabs (description, specifications, reviews) and related products
- Reviews: rating summary, write and edit your own review
- Cart (slide-in drawer and full page) with quantity editing and checkout
- Order confirmation page with a summary of what was bought
- Favorites with optimistic updates
- Profile area: personal information, change password, delete account
- Chatbot with product search, cart and favorites tools

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Angular 21 (standalone, zoneless, OnPush, signals) |
| Language | TypeScript |
| Forms | Signal Forms (experimental) |
| Async | RxJS (`switchMap`, `mergeMap`, `exhaustMap`, `forkJoin`) |
| Styling | SCSS with shared design tokens, Bootstrap Icons |
| PWA | `@angular/service-worker`, web app manifest |
| Chatbot proxy | Cloudflare Worker |
| CI/CD | GitHub Actions, GitHub Pages |
| Testing | Vitest |

## Architecture

```
src/app
  core/        interceptors, guards, shared services and models
  layout/      header, footer, toast container
  shared/      reusable dumb components (pagination, empty state)
  features/    auth, home, products, categories, cart, favorites,
               orders, profile, reviews, chatbot, pwa
               each feature has: pages (smart), components (dumb),
               models, data-access (services)
chatbot-proxy/ Cloudflare Worker that forwards chat messages to the AI model
```

The code follows a simple rule: **smart components** (`pages/`) talk to services and hold state, **dumb components** (`components/`) only receive inputs and emit outputs.

## PWA

- `public/manifest.webmanifest` describes the app: name, icons, theme color and `display: standalone`.
- `ngsw-config.json` sets the caching rules: the app shell is prefetched, product API responses use a freshness strategy, and product images are cached for a week.
- `InstallService` handles the install button, `ConnectionService` powers the offline banner and `UpdateService` checks for new versions every 30 minutes and offers a reload.
- The service worker runs only in production builds. To try it locally, build the app and serve the `dist` folder over HTTP.

## Run locally

```bash
npm install
ng serve
```

Open http://localhost:4200/. Use port 4200: the chatbot proxy only accepts requests from `http://localhost:4200` and from the live GitHub Pages site.

The shop API address and key are in `src/environments/environment.ts`, so no extra setup is needed.

## Chatbot proxy

The chatbot sends messages to a Cloudflare Worker (`chatbot-proxy/worker.js`). The Worker checks the request origin, limits the size and number of messages, adds the secret API key and forwards the request to the model. The key is stored as a Worker secret and is never part of the repository. The Worker address is `chatProxyUrl` in `src/environments/environment.ts`.

To deploy your own copy:

```bash
cd chatbot-proxy
npx wrangler deploy
npx wrangler secret put ANTHROPIC_API_KEY
```

## Deployment

Every push to `main` builds the app and publishes it to GitHub Pages through `.github/workflows/deploy.yml`. In the repository settings, Pages must use **GitHub Actions** as the source.

## Scripts

| Command | What it does |
| --- | --- |
| `ng serve` | Development server on port 4200 |
| `ng build` | Production build into `dist/` |
| `ng test` | Unit tests |

## Author

Giorgi Qoqashvili, frontend developer in training. Open to junior roles and internships.

GitHub: https://github.com/secreta77
