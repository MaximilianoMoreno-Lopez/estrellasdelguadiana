// Marca de Estrellas del Guadiana: estrella de cinco puntas dibujada como cinco V sueltas
// (la misma construcción que la marca de Estrella del Rif), con los colores de la bandera de
// Extremadura y dos ondas del Guadiana en el centro. Va SIEMPRE sobre el azul río de marca (#3D7896):
// el blanco de los brazos no se ve sobre fondos claros, y por eso no lleva bordes ni sello.
//
// Geometría en una caja de 100 x 100: centro (50, 53), radio a las puntas 46, a los vértices
// interiores 19,5. Cada V va del vértice interior a la punta y vuelve al siguiente, recortada 3,2
// en los extremos interiores para que la estrella se lea como cinco brazos y no como un contorno.

const cx = 50, cy = 53, R = 46, r = 19.5, recorte = 3.2;
const punto = (rad, a) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / 5;
const f = (p) => p.map((n) => n.toFixed(2)).join(' ');

function uve(i) {
  const punta = punto(R, ang(i));
  const recortar = (p) => {
    const dx = punta[0] - p[0], dy = punta[1] - p[1], L = Math.hypot(dx, dy);
    return [p[0] + (dx / L) * recorte, p[1] + (dy / L) * recorte];
  };
  const a = recortar(punto(r, ang(i) - Math.PI / 5));
  const b = recortar(punto(r, ang(i) + Math.PI / 5));
  return `M${f(a)} L${f(punta)} L${f(b)}`;
}

export const COLORES = {
  fondo: '#3D7896',  // azul río, fondo obligatorio de la marca
  verde: '#0A7A3D',  // bandera de Extremadura
  blanco: '#FFFFFF',
  negro: '#161A1D',
};

// Puntas en orden: arriba, derecha alta, derecha baja, izquierda baja, izquierda alta.
const color = [COLORES.verde, COLORES.blanco, COLORES.negro, COLORES.negro, COLORES.blanco];
export const PUNTAS = [0, 1, 2, 3, 4].map((i) => ({ d: uve(i), color: color[i] }));
export const ONDAS = ['M38 49 q3 -3.2 6 0 t6 0 t6 0 t6 0', 'M38 58 q3 -3.2 6 0 t6 0 t6 0 t6 0'];
export const TRAZO = { puntas: 6.2, ondas: 4.4 };

// Caja ajustada a la estrella. Las puntas acaban en inglete y sobresalen unos 10 del radio
// (medio trazo / seno de la mitad del ángulo de 36°), así que la caja va de -4 a 104 en horizontal
// y de -4 a 100 en vertical. Con una caja más justa las puntas salen recortadas.
export const VIEWBOX = '-4 -4 108 104';

// SVG completo como texto, para el favicon y las exportaciones.
export function marcaSVG({ fondo = true, radio = 22 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
    (fondo ? `<rect width="100" height="100" rx="${radio}" fill="${COLORES.fondo}"/><g transform="translate(14 15.5) scale(.72)">` : '<g>') +
    `<g fill="none" stroke-width="${TRAZO.puntas}" stroke-linejoin="miter" stroke-miterlimit="10">` +
    PUNTAS.map((p) => `<path d="${p.d}" stroke="${p.color}"/>`).join('') +
    `</g><g fill="none" stroke="${COLORES.blanco}" stroke-width="${TRAZO.ondas}" stroke-linecap="round">` +
    ONDAS.map((d) => `<path d="${d}"/>`).join('') + `</g></g></svg>`;
}
