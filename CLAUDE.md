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
Estrella de cinco puntas dibujada como cinco V sueltas (misma construcción que la marca de Estrella del Rif),
con los colores de la bandera de Extremadura: verde arriba, blanco en los brazos y negro abajo, y dos ondas
blancas del Guadiana en el centro. Va SIEMPRE sobre el azul río de marca #3D7896 (`--marca`, con un degradado suave `--marca-fondo`), sin bordes ni sello:
por eso la cabecera y el pie de la web son de ese azul. "EXTREMADURA" se reparte al ancho exacto del nombre. Lo eligió la junta a partir de un boceto propio
(noviembre de 2026); no sustituirlo.
- Geometría y colores en `src/lib/marca.js` (fuente única). `Logo.astro` y `MarcaOrnamento.astro` la usan.
- `bash scripts/marca.sh` regenera `public/favicon.svg` y los PNG (logo, logo-cuadrado, icono-512,
  apple-touch-icon, og-image) desde `scripts/marca.html`.
- La estrella dorada del paisaje de la portada es ilustración, no la marca.

## Estilo de los textos
Sin guiones largos, sin emojis decorativos y sin abusar de los dos puntos. Español cercano.

## Deploy
Push a `main` → GitHub Actions → Pages (~2 min). Comprobar con `gh run list`.
