# Estrellas del Guadiana, contexto para Claude Code

Web de la Asociación Sociocultural Estrellas del Guadiana (Mérida, Extremadura). Astro 6 estático en GitHub Pages.
Comparte tecnología con Horizonte Rioja, EstrellasDelSur, EstrellaDelRif y EstrellasEuropa, pero es otra entidad.
No mezclar identidades ni atribuirle proyectos, cifras o membresías de las otras asociaciones.

## Dominio y rutas
De momento vive en https://maximilianomoreno-lopez.github.io/estrellasdelguadiana/ (subdirectorio, `BASE` en
`astro.config.mjs`). En `.astro` usar siempre `${base}/ruta/` con
`base = import.meta.env.BASE_URL.replace(/\/$/, '')`. Cuando haya dominio propio, cambiar `SITE` y `BASE`
en `astro.config.mjs` y la URL de `public/robots.txt`.

## Datos
- Datos legales, junta y menú en `src/lib/site.js`. Fuentes: acta fundacional y estatutos firmados en Mérida
  el 13/11/2026. Fines en el art. 3 y actividades en el art. 4 de los estatutos.
- `ORG.nif`, `ORG.registro` y `ORG.email` están vacíos hasta que existan. Las páginas los muestran solos en
  cuanto se rellenan; mientras tanto dicen "pendiente". Los enlaces de contacto pasan por `contactoHref()`.
- Nunca publicar DNI, teléfonos ni domicilios particulares. El domicilio social es una vivienda, así que la
  web solo dice "Mérida (Badajoz)". Por eso tampoco se publica el PDF de los estatutos tal cual ni el acta.
- Sin proyectos europeos concedidos todavía: no poner el emblema de la UE hasta que haya uno.

## Logo
Estrella dorada sobre dos ondas (azul Guadiana y verde dehesa) con su reflejo dorado entre ellas, y
"Estrellas del" en Fraunces cursiva sobre "Guadiana" en Bricolage Grotesque 800. Vector en
`src/components/Logo.astro`; colores #E3A83A, #2B7397, #4E7A3A, #1D4E6B, #142E40. Favicon en
`public/favicon.svg`. Los PNG de `public/` (logo, logo-oscuro, logo-cuadrado, icono-512, apple-touch-icon,
og-image) se regeneran con `bash scripts/marca.sh` desde `scripts/marca.html`.

## Estilo de los textos
Sin guiones largos, sin emojis decorativos y sin abusar de los dos puntos. Español cercano.

## Deploy
Push a `main` → GitHub Actions → Pages (~2 min). Comprobar con `gh run list`.
