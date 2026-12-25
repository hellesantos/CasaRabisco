import { Html, html } from "../html.js";

// Esboços de construção, como os que artistas fazem antes de desenhar. Ficam no lugar das artes
// nos exemplos: quando houver arte de verdade, entra uma imagem no lugar.

const pixels = ["...22.22...", "....222....", "..1121211..", ".111111111.", "11311131111", "11111111131", ".131113111.", ".111111111.", "..1131111..", "...11111...", "....111....", ".....1....."];
const cores: Record<string, string> = { "1": "#D98D9C", "2": "#654333", "3": "#FFF5E8" };
const quadradinhos = pixels
  .flatMap((linha, y) => [...linha].map((c, x) => (cores[c] ? `<rect x="${34 + x * 12}" y="${28 + y * 12}" width="12" height="12" fill="${cores[c]}"/>` : "")))
  .join("");
const grade = Array.from({ length: 17 }, (_, i) => `M${4 + i * 12} 0V200M0 ${4 + i * 12}H200`).join("");

const boneco = (x: number, y: number, e: number) =>
  `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 -72C6 -30 -8 10 4 78" stroke-width="1.5" opacity=".6"/><ellipse cx="0" cy="-62" rx="13" ry="16"/><path d="M-12 -60Q0 -56 12 -60M1 -78Q3 -62 0 -46" opacity=".7"/><path d="M-1 -46V-38M-20 -36Q0 -44 21 -34"/><path d="M-15 -34C-20 -14 -12 -4 -1 -3C12 -4 18 -16 14 -33"/><path d="M-13 8C-10 0 9 0 13 9C10 20 -9 21 -13 8Z"/><path d="M-20 -36C-30 -20 -32 -10 -30 0L-22 22M21 -34C32 -22 30 -12 24 -4L13 4"/><path d="M-8 18C-14 34 -10 44 -9 50L-13 82M8 18C15 34 11 46 11 52L17 82M-13 82L-22 86M17 82L27 85"/><circle cx="-30" cy="0" r="3"/><circle cx="24" cy="-4" r="3"/><circle cx="-9" cy="50" r="3.500"/><circle cx="11" cy="52" r="3.500"/></g>`;

const riscos = {
  busto: `<circle cx="100" cy="74" r="44"/><path d="M57 70Q100 88 143 70M107 30Q121 74 108 122" opacity=".7"/><path d="M58 84C62 112 84 132 106 133C126 128 139 108 143 84"/><path d="M60 58C66 28 134 22 142 62M60 58C80 62 100 52 112 36C118 50 130 58 142 62"/><path d="M84 126V146M122 124V146M84 146C60 152 38 162 30 196M122 146C146 152 166 164 172 196M84 146Q104 162 122 146"/><path d="M76 86Q86 78 96 87M116 86Q126 79 134 86M104 112Q112 116 119 111"/><path d="M40 20L52 34M34 34L48 40" opacity=".5"/>`,
  corpo: `${boneco(100, 100, 1.05)}<path d="M50 190H152" opacity=".6"/>`,
  ficha: `${boneco(58, 92, 0.84)}${boneco(112, 92, 0.84)}<path d="M18 172H140" opacity=".6"/><circle cx="168" cy="46" r="11" fill="#E8A1AD"/><circle cx="168" cy="76" r="11" fill="#FFF5E8"/><circle cx="168" cy="106" r="11" fill="#BDA58D"/><circle cx="168" cy="136" r="11" fill="#654333"/><path d="M150 166H186M150 176H176"/>`,
  cenario: `<path d="M0 92H200" /><path d="M118 92L0 190M118 92L52 200M118 92L128 200M118 92L200 176M118 92L200 28M118 92L0 14" opacity=".45"/><path d="M22 44V166L70 134V66ZM70 66L88 72V120L70 134M34 74L52 80V104L34 104Z"/><path d="M150 78V112L190 138V50ZM162 80L178 74V106L162 100Z"/><circle cx="112" cy="40" r="15"/><path d="M104 26L98 16M128 32L138 26M96 46L85 50" opacity=".6"/>`,
  banner: `<rect x="14" y="46" width="172" height="104" rx="4"/><path d="M71 46V150M129 46V150M14 81H186M14 115H186" opacity=".4"/><circle cx="66" cy="96" r="29"/><circle cx="66" cy="88" r="11"/><path d="M45 116C48 103 84 103 87 116"/><path d="M110 80H172M110 96H160M110 112H168" stroke-width="5"/><path d="M14 46L4 36M186 150L196 160M186 46L196 36M14 150L4 160"/>`,
  pixel: `<path d="${grade}" stroke-width=".7" opacity=".45"/><g stroke="none">${quadradinhos}</g>`,
  animacao: `<path d="M10 158H190"/><path d="M24 60C44 40 60 90 66 142C80 60 116 56 128 142C138 96 158 92 176 122" stroke-dasharray="5 5"/><circle cx="24" cy="60" r="15"/><circle cx="50" cy="82" r="14" opacity=".55"/><ellipse cx="66" cy="146" rx="19" ry="11"/><circle cx="98" cy="78" r="15" opacity=".7"/><ellipse cx="128" cy="146" rx="18" ry="11"/><circle cx="176" cy="122" r="14"/><path d="M14 182H34M58 182H78M102 182H122M146 182H166" stroke-width="5"/>`,
} as const;

export type Desenho = keyof typeof riscos;

// Dois riscos quase iguais, um pouco fora do lugar, para parecer lápis.
export const esboco = (desenho: Desenho): Html => html`<svg class="esboco" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <g class="esboco-leve" transform="rotate(.8 100 100) translate(1.6 -1.2)">${desenho !== "pixel" && new Html(riscos[desenho])}</g>
  <g>${new Html(riscos[desenho])}</g>
</svg>`;
