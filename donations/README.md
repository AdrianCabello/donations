# Donaciones - Evento Solidario

Sistema web para gestionar donaciones de un evento solidario con proyección en pantalla y panel de administración.

## Características

- **Pantalla de Proyección** (`/screen`): Muestra QR para donaciones, total recaudado y notificaciones en vivo
- **Panel de Administración** (`/admin`): Gestión completa de donaciones, configuración del QR y monto inicial
- **Sincronización en tiempo real**: Usa BroadcastChannel para sincronizar entre pestañas/ventanas
- **Persistencia**: Todos los datos se guardan en localStorage
- **Signals de Angular**: Implementado con Angular Signals para reactividad

## Requisitos

- Node.js 18+
- npm o yarn

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## Rutas

- `/screen` - Pantalla de proyección para mostrar al público
- `/admin` - Panel de administración para gestionar donaciones

## Tecnologías

- Angular 19 (Standalone)
- Angular Signals
- Tailwind CSS
- TypeScript (strict mode)

## Deploy (GitHub Pages)

Hay un workflow de GitHub Actions en `.github/workflows/deploy-donations.yml` que hace build y deploy a GitHub Pages en cada push a `main`/`master` (solo si cambia algo en `donations/`).

**Para activarlo:**

1. En el repo → **Settings** → **Pages**
2. **Source**: elegí **GitHub Actions**
3. El workflow sube el artifact y hace deploy; la URL quedará en **Environments** → **github-pages**

Las rutas `/`, `/screen` y `/admin` funcionan al refrescar gracias al `404.html` (copia de `index.html`) que se genera en el build.

## Uso

1. Abre `/admin` en una pestaña para gestionar las donaciones
2. Abre `/screen` en otra pestaña (o proyecta en pantalla) para mostrar al público
3. Las donaciones agregadas en `/admin` se reflejarán automáticamente en `/screen`
