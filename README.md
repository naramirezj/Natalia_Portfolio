# Natalia Portfolio

Personal portfolio for Natalia Ramirez Jimenez, showcasing software engineering experience, community involvement, writing, visual art, photography, and recognition.

**Website:** [nataliaramirezjimenez.com](https://nataliaramirezjimenez.com/)

## Overview

The frontend is a React single-page application built with Vite and Tailwind CSS. React Router provides separate pages for each portfolio area. Shared navigation, typography, and a dark blue, purple, and pink visual theme connect the pages.

Features include interactive project filters, hover effects, an image gallery with enlarged artwork views, downloadable writing, race results, and an interactive essay about trustworthy AI evaluation. A separate TypeScript service powers the portfolio chatbot.

## Technology

- **Frontend:** React 18, React Router, Vite, Tailwind CSS, and React Markdown.
- **Backend:** Node.js, TypeScript, Express, and Google GenAI.
- **Hosting:** Static frontend on Hostinger; chatbot API on Render.

## Project structure

```text
src/
  App.jsx                 Application shell and routes
  pages/                  Home, Engineering, Writing, Art, Awards, About, and Essay
  components/             Shared interface and interactive components
    layout/               Page headers and route scroll behavior
  data/                   Navigation and portfolio content records
  constants/              Project and technology data
  assets/                 Bundled images and icons
  index.css               Global styles and responsive layouts
public/
  .htaccess               Apache/LiteSpeed fallback for client-side routes
  about/                  About and recognition images
  gallery/                Artwork, photographs, and gallery manifest
  writing/                Downloadable papers
agent-server/
  src/                    Chat API and backend implementation
  knowledge/              Portfolio context used by the chatbot
scripts/                  Local asset import utilities
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Introduction, chatbot, portfolio overview, and selected skills |
| `/engineering` | Professional experience, projects, and technical toolkit |
| `/writing` | Community & Writing: college papers, conference talks, and research notebook |
| `/writing/beyond-accuracy` | Interactive draft on trustworthy AI agent evaluation |
| `/art` | Paintings and photography with category filters and an image viewer |
| `/awards` | Technical recognition, academic honors, leadership, publications, and running |
| `/about` | Background and interests in engineering, art, and photography |

## Local setup

Requirements: Node.js 22.12 or later and npm.

From the repository root:

```sh
npm ci
npm run dev
```

Vite prints the local preview URL, normally `http://localhost:5173`.

### Chat API

The frontend can run independently. Live chatbot responses require the backend service and a Google GenAI API key.

Create `agent-server/.env` with:

```dotenv
GEMINI_API_KEY=your-api-key
PORT=8080
FRONTEND_ORIGIN=http://localhost:5173
```

Then start the service in a separate terminal:

```sh
cd agent-server
npm ci
npm run dev
```

The frontend uses `http://localhost:8080` by default. To connect to another backend, set `VITE_AGENT_API_URL` in a root `.env.local` file and restart Vite. The backend's default port is `10000` when `PORT` is not specified; the local configuration above aligns it with the frontend default.

Environment files are excluded from version control. Only the public API URL belongs in frontend configuration; provider credentials remain on the backend.

## Production build

```sh
npm run build
npm run preview
```

`npm run build` generates the static website in `dist/`. `npm run preview` serves that output locally for review. Vite embeds frontend environment variables at build time, so `VITE_AGENT_API_URL` must contain the production HTTPS API URL before building for deployment.

The backend has its own build and start commands in `agent-server/`:

```sh
npm run build
npm start
```

## Deployment

For static hosting, deploy the **contents** of `dist/` to the domain's document root. On Hostinger's File Manager hosting, this is typically `public_html`. The directory must contain `index.html`, `assets/`, and the copied public asset folders directly, without an extra `dist` directory.

The build includes `public/.htaccess` for Apache/LiteSpeed client-side routing. Preserve that hidden file when packaging or uploading the build, and retain any existing domain or HTTPS redirect rules. Other hosting platforms need an equivalent fallback to `index.html` for routes that do not match a file or directory.

The frontend and chatbot API are deployed separately. Production API access requires the backend's `FRONTEND_ORIGIN` to match the frontend origin. After deployment, verify direct page navigation, refreshes on nested routes, gallery images, PDF links, and chatbot connectivity.

Hostinger references: [File Manager](https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/) and [.htaccess configuration](https://www.hostinger.com/support/1583307-how-to-create-an-htaccess-file-at-hostinger/).
