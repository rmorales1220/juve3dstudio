import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Warm architectural placeholder palette (matches the dark/terracotta theme)
const palettes = [
  ["#1b1814", "#c06e4f", "#a97b53"],
  ["#15130f", "#a97b53", "#c39a72"],
  ["#1b1814", "#9c543a", "#c06e4f"],
  ["#12100d", "#c39a72", "#a97b53"],
  ["#1b1814", "#c06e4f", "#d98d6f"],
  ["#15130f", "#a97b53", "#9c543a"],
];

function projectSVG(title, [bg, a1, a2], seed) {
  // Simple geometric "architecture" composition: horizon + building volumes
  const bars = Array.from({ length: 6 }, (_, i) => {
    const x = 120 + i * 130;
    const h = 120 + ((seed * (i + 3)) % 5) * 60;
    const y = 600 - h;
    const fill = i % 2 === 0 ? a1 : a2;
    const op = 0.35 + (i % 3) * 0.2;
    return `<rect x="${x}" y="${y}" width="90" height="${h}" fill="${fill}" opacity="${op}" />`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="750" viewBox="0 0 1000 750" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${bg}"/>
      <stop offset="1" stop-color="#0e0d0b"/>
    </linearGradient>
    <radialGradient id="s" cx="30%" cy="18%" r="60%">
      <stop offset="0" stop-color="${a1}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${a1}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1000" height="750" fill="url(#g)"/>
  <rect width="1000" height="750" fill="url(#s)"/>
  ${bars}
  <line x1="0" y1="600" x2="1000" y2="600" stroke="${a2}" stroke-opacity="0.5" stroke-width="2"/>
  <circle cx="820" cy="150" r="60" fill="${a1}" opacity="0.5"/>
</svg>`;
}

function portraitSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000" role="img" aria-label="Diego de Leon">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1b1814"/>
      <stop offset="1" stop-color="#0e0d0b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#pg)"/>
  <circle cx="400" cy="380" r="150" fill="#a97b53" opacity="0.55"/>
  <rect x="250" y="560" width="300" height="360" rx="150" fill="#c06e4f" opacity="0.5"/>
  <text x="400" y="960" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#cfc7ba">Diego de Leon</text>
</svg>`;
}

function ogSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="juve3dstudio">
  <defs>
    <linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#15130f"/>
      <stop offset="1" stop-color="#0e0d0b"/>
    </linearGradient>
    <radialGradient id="ogr" cx="18%" cy="10%" r="70%">
      <stop offset="0" stop-color="#c06e4f" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#c06e4f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#og)"/>
  <rect width="1200" height="630" fill="url(#ogr)"/>
  <text x="90" y="250" font-family="Georgia, serif" font-size="72" fill="#f2ede4">juve<tspan fill="#c06e4f">3d</tspan>studio</text>
  <text x="92" y="330" font-family="Georgia, serif" font-size="40" font-style="italic" fill="#d98d6f">Construccion y arquitectura, sin rodeos</text>
  <text x="94" y="400" font-family="system-ui, sans-serif" font-size="26" fill="#8f887c">Diego de Leon · @juve3dstudio · 3.2M</text>
  <g opacity="0.5">
    <rect x="760" y="360" width="70" height="180" fill="#a97b53"/>
    <rect x="850" y="300" width="70" height="240" fill="#c06e4f"/>
    <rect x="940" y="240" width="70" height="300" fill="#c39a72"/>
    <rect x="1030" y="330" width="70" height="210" fill="#9c543a"/>
  </g>
</svg>`;
}

const projects = [
  ["casa-terracota", "Casa Terracota"],
  ["refugio-madera", "Refugio en Madera"],
  ["atico-urbano", "Reforma Atico Urbano"],
  ["pabellon-hormigon", "Pabellon de Hormigon"],
  ["vivienda-patio", "Vivienda Patio"],
  ["estudio-obra", "Estudio de Obra"],
];

function save(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log("wrote", path);
}

projects.forEach(([slug, title], i) => {
  save(`public/projects/${slug}.svg`, projectSVG(title, palettes[i], i + 2));
});
save("public/portrait.svg", portraitSVG());
save("public/og-image.svg", ogSVG());
