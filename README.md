# MAXAE workspace

Este repositorio contiene la documentación de estrategia (`docs/`) y la base del sitio de marketing en `maxae-site/` (Vite + React + TypeScript).

## Sitio (`maxae-site`)

```bash
cd maxae-site
npm install
npm run dev
```

- **Build:** `npm run build` → salida en `maxae-site/dist`
- **Preview local del build:** `npm run preview`

### Metraje hero (`oldcitynew.mp4`)

- **Estado en este entorno:** el archivo se copió desde `D:\vlogs\maxae\oldcitynew.mp4` a `maxae-site/public/video/oldcitynew.mp4` (~5,4 MB). Es servido como estático en `/video/oldcitynew.mp4`.
- **Si el origen no existiera o hubiera error de permisos:** coloca manualmente el MP4 en `maxae-site/public/video/oldcitynew.mp4` y vuelve a ejecutar `npm run build`.
- **Archivos muy grandes (>80–90 MB):** evita versionarlos en git sin [Git LFS](https://git-lfs.com/) o alojamiento externo (Vercel Blob, CDN, YouTube/Vimeo no listado, etc.). Mantén en el hero `<video poster="...">` y un fallback estático para `prefers-reduced-motion`.

### Despliegue en Vercel

1. Crea el repositorio en GitHub (p. ej. `maxae-web` o `maxae-site`) y sube este árbol.
2. En [Vercel](https://vercel.com) → **Add New Project** → importa el repo.
3. **Root Directory:** `maxae-site` (el `package.json` del sitio está ahí; el repo también incluye `docs/` en la raíz).
4. **Framework Preset:** Vite (detección automática suele bastar).
5. **Build Command:** `npm run build`
6. **Output Directory:** `dist`
7. No hace falta `vercel.json` para un SPA estático con Vite; solo añádelo si más adelante necesitas headers, rewrites o redirects.

No subas secretos (`.env`, tokens). El proyecto no requiere variables de entorno para esta base estática.

## Brief de diseño

Ver `docs/MAXAE_REDESIGN_BRIEF.md` para IA, tono trust-forward, uso del acento `#FF006E` y papel del metraje / Vaexh como mnemónico. Para patrones y `DESIGN.md` de referencia sin Mobbin, usa el submódulo en `reference/awesome-design-md` y `docs/DESIGN_REFERENCE.md`.
