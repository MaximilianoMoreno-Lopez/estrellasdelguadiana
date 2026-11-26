# Estrellas del Guadiana

Web de la Asociación Sociocultural Estrellas del Guadiana (Mérida, Extremadura). Está hecha con
[Astro](https://astro.build) y se publica sola en GitHub Pages.

- Web: https://maximilianomoreno-lopez.github.io/estrellasdelguadiana/

## Trabajar en local

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:4321/estrellasdelguadiana/
npm run build    # genera la web en dist/
```

## Publicar

Cada push a `main` construye y publica la web con GitHub Actions (`.github/workflows/deploy.yml`) en unos 2 minutos.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Datos de la asociación (NIF, registro, correo), junta y menú | `src/lib/site.js` |
| Páginas | `src/pages/` |
| Noticias (un `.md` por noticia) | `src/content/noticias/` |
| Colores y tipografía | `src/styles/global.css` |
| Logo | `src/lib/marca.js` (geometría y colores), `src/components/Logo.astro` y los PNG de `public/` |

## Cuando llegue el NIF, la inscripción o el correo

Rellenar `nif`, `registro` o `email` en `src/lib/site.js`. Transparencia, aviso legal, privacidad y todos los
botones de contacto se actualizan solos.

## Añadir una noticia

Crear `src/content/noticias/mi-noticia.md` con este encabezado.

```markdown
---
title: "Título"
date: "2027-03-15"
description: "Una o dos frases para la tarjeta y para Google."
---

Texto en Markdown.
```

## Logo

El logo lleva los colores de la bandera de Extremadura y va siempre sobre el azul #2F75B5, porque las puntas
blancas no se ven sobre fondo claro. Los PNG se regeneran con `bash scripts/marca.sh` (Windows con Chrome instalado).

| Archivo | Uso |
| --- | --- |
| `public/logo.png` | Logo horizontal sobre el azul de marca |
| `public/logo-cuadrado.png` | Perfil de redes sociales |
| `public/icono-512.png` | Solo la marca, para avatares pequeños |
| `public/og-image.png` | Imagen que sale al compartir la web |

## Dominio

Si algún día hay dominio propio, cambiar `SITE` y `BASE` en `astro.config.mjs`, la URL de `public/robots.txt` y
configurarlo en Settings → Pages → Custom domain.
