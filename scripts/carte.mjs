// Génère la carte du bocage (SVG statique) : parcelles de Voronoi bordées de haies.
import { Delaunay } from 'd3-delaunay';
import { writeFileSync } from 'node:fs';

const W = 1600, H = 2000;
let s = 41; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);

const pts = [];
for (let y = -60; y < H + 60; y += 130) for (let x = -60; x < W + 60; x += 160)
  pts.push([x + (rnd() - .5) * 120, y + (rnd() - .5) * 100]);
const vor = Delaunay.from(pts).voronoi([-80, -80, W + 80, H + 80]);

const fields = ['#e3e7d8', '#dfe3d3', '#e6e9dc', '#dde2d0', '#e8ebe0', '#eceee4'];
const shrink = (poly, k = .93) => {
  const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length, cy = poly.reduce((a, p) => a + p[1], 0) / poly.length;
  return poly.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]);
};
let parcels = '', hedges = '', trees = '', built = '';
const poly2d = (poly) => 'M' + poly.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
pts.forEach((_, i) => {
  const poly = vor.cellPolygon(i); if (!poly) return;
  parcels += `<path d="${poly2d(poly)}" fill="${fields[Math.floor(rnd() * fields.length)]}"/>`;
  if (rnd() < .07) { const c = shrink(poly, .16); built += `<path d="${poly2d(c)}"/>`; }
});
// Haies : chaque arête de Voronoi une seule fois, avec des arbres en chapelet (convention IGN).
const seen = new Set();
const { halfedges, triangles } = vor.delaunay;
for (let e = 0; e < halfedges.length; e++) {
  const o = halfedges[e]; if (o < 0 || seen.has(o)) continue; seen.add(e);
  const a = vor.circumcenters.subarray(2 * Math.floor(e / 3), 2 * Math.floor(e / 3) + 2);
  const b = vor.circumcenters.subarray(2 * Math.floor(o / 3), 2 * Math.floor(o / 3) + 2);
  if (rnd() < .14) continue; // quelques haies arrachées : champs ouverts
  const [x1, y1, x2, y2] = [a[0], a[1], b[0], b[1]];
  const len = Math.hypot(x2 - x1, y2 - y1); if (len < 1 || len > 600) continue;
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len, bow = (rnd() - .5) * len * .12;
  const cx = (x1 + x2) / 2 + nx * bow, cy = (y1 + y2) / 2 + ny * bow;
  hedges += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  for (let t = 0.04; t < 1; t += 15 / len) {
    const u = 1 - t, x = u * u * x1 + 2 * u * t * cx + t * t * x2, y = u * u * y1 + 2 * u * t * cy + t * t * y2;
    trees += `<circle cx="${(x + (rnd() - .5) * 4).toFixed(1)}" cy="${(y + (rnd() - .5) * 4).toFixed(1)}" r="${(4 + rnd() * 3).toFixed(1)}"/>`;
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice">
<g>${parcels}</g>
<g fill="none" stroke="#9aa88e" stroke-width="1.6" stroke-linecap="round">${hedges}</g>
<g fill="#b4bfa8">${trees}</g>
<path d="M-20 820 C220 760 380 880 640 830 S1040 700 1260 770 S1520 860 1640 820" fill="none" stroke="#a9bfd3" stroke-width="10" stroke-linecap="round"/>
<g fill="none" stroke-linecap="round"><path d="M980 -20 C940 220 1010 420 930 620 S880 900 920 1020 S960 1600 900 2020" stroke="#f7f7f2" stroke-width="14"/><path d="M980 -20 C940 220 1010 420 930 620 S880 900 920 1020 S960 1600 900 2020" stroke="#e3a27c" stroke-width="7"/></g>
<g fill="#e8d3c8" stroke="#a58e82" stroke-width="1">${built}</g>
</svg>`;
writeFileSync(new URL('../public/carte-bocage.svg', import.meta.url), svg);
// Fond à plat sous la scène 3D : mêmes parcelles et haies, sans rivière ni route,
// pour qu'il n'y ait qu'une seule rivière et une seule route à l'écran (celles de la carte 3D).
const fond = svg.replace(/<path d="M-20 820[^>]*\/>/, '').replace(/<g fill="none" stroke-linecap="round"><path d="M980[\s\S]*?<\/g>/, '');
writeFileSync(new URL('../public/carte-fond.svg', import.meta.url), fond);
console.log('carte-bocage.svg', (svg.length / 1024).toFixed(0), 'Ko');
