// Trazado de una estrella de cinco puntas centrada en (cx, cy).
// R es el radio de las puntas y r el de los vértices interiores.
export function estrella(cx, cy, R, r = R * 0.44, puntas = 5) {
  const pts = [];
  for (let i = 0; i < puntas * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / puntas;
    const rad = i % 2 ? r : R;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')}Z`;
}
