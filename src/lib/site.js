// Datos de la asociación. Todo lo que aparece en varias páginas sale de aquí.
// Fuentes: acta fundacional y estatutos firmados en Mérida el 13/11/2026.
// Cuando llegue la inscripción registral y el NIF, se rellenan `registro` y `nif` y la web los muestra sola.

export const ORG = {
  nombre: 'Estrellas del Guadiana',
  nombreLegal: 'Asociación Sociocultural Estrellas del Guadiana',
  nif: '', // pendiente de asignar por la Agencia Tributaria
  registro: '', // pendiente de inscripción en el Registro de Asociaciones de Extremadura
  fechaConstitucion: '13 de noviembre de 2026',
  ciudad: 'Mérida (Badajoz)',
  email: '', // pendiente: en cuanto exista, todos los botones de contacto se activan solos
};

export const JUNTA = [
  { nombre: 'Paula Arroyo Martín', cargo: 'Presidencia' },
  { nombre: 'Maximiliano Moreno López', cargo: 'Secretaría' },
  { nombre: 'Pablo Sánchez Ruiz', cargo: 'Tesorería' },
];

export const NAV = [
  { href: '/quienes-somos/', label: 'Quiénes somos' },
  { href: '/que-hacemos/', label: 'Qué hacemos' },
  { href: '/actualidad/', label: 'Actualidad' },
  { href: '/transparencia/', label: 'Transparencia' },
  { href: '/contacto/', label: 'Contacto' },
];

// Enlace de contacto: el correo si ya existe y, si no, la página de contacto.
export function contactoHref(base, asunto) {
  if (!ORG.email) return `${base}/contacto/`;
  return asunto ? `mailto:${ORG.email}?subject=${encodeURIComponent(asunto)}` : `mailto:${ORG.email}`;
}
