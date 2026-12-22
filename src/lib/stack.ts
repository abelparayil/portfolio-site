import type { Art, Layer } from '../data/stacks.ts';

const GAP = 88; // vertical distance between plates
const THICK = 14;
const HEIGHT = 200 + 4 * GAP + THICK;

const rect = (x: number, y: number, w: number, h: number, c = 'd', q = 4) =>
  `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/>`;
const dot = (x: number, y: number, s: number, c = 'd') =>
  `<circle class="${c}" cx="${x}" cy="${y}" r="${s}"/>`;

// Flat 200 x 200 drawings; the plate transform tilts them into place.
const art: Record<Art, string> = {
  win:
    rect(66, 18, 68, 164, 'd', 12) +
    rect(74, 34, 52, 128, 'm', 4) +
    rect(82, 46, 36, 14) +
    rect(82, 70, 36, 8) +
    rect(82, 86, 24, 8) +
    rect(82, 136, 36, 16),
  ui:
    rect(16, 16, 168, 22) +
    rect(16, 48, 44, 136, 'm') +
    rect(70, 48, 114, 58, 'm') +
    rect(80, 84, 12, 14) +
    rect(98, 70, 12, 28) +
    rect(116, 60, 12, 38) +
    rect(134, 76, 12, 22) +
    rect(152, 66, 12, 32) +
    rect(70, 116, 52, 68) +
    rect(132, 116, 52, 68, 'm'),
  api: [0, 1, 2]
    .map(
      (i) =>
        rect(16, 22 + i * 56, 46, 42) +
        rect(72, 22 + i * 56, 112, 42, 'm') +
        rect(84, 38 + i * 56, 60 + i * 12, 9),
    )
    .join(''),
  graph:
    '<path class="s" d="M36 100H92L148 48M92 100L148 152"/>' +
    dot(36, 100, 20) +
    dot(94, 100, 20, 'd') +
    dot(152, 46, 20) +
    dot(152, 154, 20) +
    dot(94, 100, 9, 'm'),
  ai: [...Array(25)]
    .map((_, i) =>
      dot(28 + (i % 5) * 36, 28 + Math.floor(i / 5) * 36, 4 + ((i * 7) % 5) * 2.6, i % 3 ? 'd' : 'm'),
    )
    .join(''),
  db:
    rect(16, 16, 168, 26) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          rect(16, 52 + i * 34, 48, 24, 'm') +
          rect(72, 52 + i * 34, 54, 24, 'm') +
          rect(134, 52 + i * 34, 50, 24, i % 2 ? 'd' : 'm'),
      )
      .join(''),
};

/** Markup for one isometric stack: the plates (drawn bottom up) and a button beside each. */
export function renderStack(name: string, layers: Layer[], selected: number): string {
  const plates = layers
    .map((layer, i) => ({ layer, i }))
    .reverse()
    .map(
      ({ layer, i }) => `<g class="pl${i === selected ? ' on' : ''}" data-i="${i}">
<g class="a" style="--c:${(2 - i) * GAP * 0.75}px"><g transform="translate(173 ${i * GAP})">
<path class="l" d="M-173 100L0 200V${200 + THICK}L-173 ${100 + THICK}Z"/><path class="r" d="M173 100L0 200V${200 + THICK}L173 ${100 + THICK}Z"/>
<g transform="matrix(.865 .5 -.865 .5 0 0)"><rect class="top" width="200" height="200"/>${art[layer.art]}</g></g></g></g>`,
    )
    .join('');
  const labels = layers
    .map(
      (layer, i) =>
        `<button type="button" class="lay" data-i="${i}" aria-pressed="${i === selected}" style="top:${((100 + i * GAP) / HEIGHT) * 100}%">${layer.name}</button>`,
    )
    .join('');
  const label = `${name}: ${layers.map((l) => l.name).join(', ')}`;
  return `<svg viewBox="-6 0 352 ${HEIGHT}" role="img" aria-label="${label}">${plates}</svg>${labels}`;
}
