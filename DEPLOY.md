# Deploy (GitHub Pages)

El workflow `.github/workflows/deploy.yml` hace build y deploy a GitHub Pages en cada push a `main`/`master`.

**Activar Pages:** Settings → Pages → Source: **GitHub Actions**.

La URL queda en **Environments** → **github-pages**. Rutas `/`, `/screen` y `/admin` funcionan al refrescar gracias al `404.html` generado en el build.
