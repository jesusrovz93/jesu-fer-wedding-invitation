# Jesu & Fer Wedding Invitation

Invitación digital de boda construida como SPA estática con Vite + Alpine.js y backend serverless en Firebase (Firestore + Hosting).

> Objetivo de portfolio: mostrar una implementación real (UX, contenido personalizado, RSVP persistente, despliegue productivo y reglas de seguridad).

## Click here to see
https://jesu-and-fer-wedding.web.app/


## Demo

- **Repositorio**: https://github.com/jesusrovz93/jesu-fer-wedding-invitation
- **Producción (Hosting)**: _agrega aquí tu URL final de Firebase Hosting_

## Stack técnico

- **Frontend**: HTML + CSS + Alpine.js
- **Build Tool**: Vite
- **Animaciones**: GSAP + Lenis
- **Backend as a Service**: Firebase (Auth + Firestore + Hosting)
- **Fuente de contenido**: `src/content/siteContent.js` (contenido centralizado)

## Arquitectura (visión rápida)

```text
src/
  main.js                  # bootstrap app + estado UI principal
  style.css                # sistema visual/responsive completo
  content/siteContent.js   # contenido editorial de la invitación
  animations/initAnimations.js
  firebase/
    config.js              # inicializa Firebase con VITE_ env vars
    rsvp.js                # operaciones de confirmación RSVP

public/
  portrail/, img/, audio/, fonts/  # assets estáticos

firebase.json              # configuración de Hosting/headers/rewrites
firestore.rules            # reglas de acceso de Firestore
```

## Features principales

- Página principal editorial de boda con navegación por secciones.
- Cuenta regresiva al evento.
- Dress code con guía visual.
- Galería fotográfica.
- Formulario RSVP persistido en Firestore.
- Vista administrativa (`admin.html`) para lectura/gestión RSVP (según permisos).
- Configuración de cache headers y rewrites en Firebase Hosting.

## Setup local

### 1) Instalar dependencias

```bash
npm install
```

### 2) Variables de entorno

Copiar `.env.example` a `.env.local` y completar:

```bash
cp .env.example .env.local
```

Variables requeridas:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

### 3) Desarrollo local

```bash
npm run dev
```

## Scripts útiles

```bash
npm run dev                # entorno local
npm run build              # build de producción
npm run preview            # preview local del build
npm run deploy:hosting     # build + deploy solo hosting
npm run deploy             # build + deploy completo firebase
npm run hosting:prune      # limpia versiones antiguas de hosting
npm run hosting:prune:dry  # simulación de limpieza
```

## Seguridad y publicación

- ✅ `.env.local` está ignorado por Git.
- ✅ `.firebaserc` y `.firebase/` están ignorados para no filtrar estado local.
- ✅ Config Firebase en frontend se inyecta por variables de entorno.
- ⚠️ Revisar periódicamente reglas de Firestore y permisos admin antes de producción.

## Calidad de implementación (enfoque real)

Este proyecto prioriza:

1. **Contenido desacoplado del layout** (fuente única en `siteContent.js`).
2. **Deploy reproducible** en Firebase Hosting.
3. **Reglas de seguridad explícitas** en Firestore.
4. **Evolución iterativa de UI responsive** validada en breakpoints reales.

## Performance roadmap

Los assets visuales son deliberadamente de alta calidad (contexto boda), pero hay margen de optimización.

Ver checklist: [`docs/asset-optimization-checklist.md`](docs/asset-optimization-checklist.md)

## Licencia

Uso personal/portfolio. Ajusta la licencia si querés abrir contribuciones públicas formales.
