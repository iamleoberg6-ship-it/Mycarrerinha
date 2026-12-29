// Camisa vista de costas, para o armário de camisas do perfil: cores e padrão do clube, nome e número.
// Mesmo acabamento do personagem (degradê suave, sem contorno grosso). Apagada = a que ainda falta.
import { fonteCamisa, attrFonte } from "./fontes-camisa";
let seq = 0;
const f1 = (n: number) => Math.round(n * 10) / 10;

function hex(c: string): [number, number, number] { return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) || 0) as [number, number, number]; }
function mistura(a: string, b: string, t: number) {
  const x = hex(a), y = hex(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
const luz = (c: string) => { const [r, g, b] = hex(c); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };

const CORPO = "M30 8 C36 12 44 12 50 8 L66 13 L79 33 L68 41 L63 33 L63 92 C49 95 31 95 17 92 L17 33 L12 41 L1 33 L14 13 Z";

function padrao(modelo: string, c2: string, c3: string, faixas?: string[]): string {
  switch (modelo) {
    /** três faixas horizontais, cada uma numa cor (Quadricolor do Vale); posição e espessura do uniforme do campo, na escala do armário */
    case "tresFaixasH": return (faixas ?? [c2, c3, c2]).map((cor, i) => `<rect x="0" y="${38.9 + i * 8.1}" width="80" height="5.1" fill="${cor}"/>`).join("");
    /** listras finas, no mesmo ritmo do uniforme do campo (uma listra a cada 8 unidades) */
    case "listrasV": return Array.from({ length: 10 }, (_, i) => `<rect x="${4 + i * 8}" y="0" width="4" height="104" fill="${c2}"/>`).join("");
    case "listrasH": return Array.from({ length: 11 }, (_, i) => `<rect x="0" y="${14.9 + i * 8}" width="80" height="4" fill="${c2}"/>`).join("");
    /** listras verticais grossas com um filete branco fininho entre cada uma (Grêmio Gaúcho) */
    case "listrasVG": return Array.from({ length: 5 }, (_, i) => `<rect x="${8 + i * 16}" y="0" width="8" height="104" fill="${c2}"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<rect x="${7.7 + i * 8}" y="0" width=".6" height="104" fill="#FFFFFF"/>`).join("");
    /** listras grossas horizontais (Fortaleza): cinco faixas, a primeira logo abaixo do ombro */
    case "listrasHG": return Array.from({ length: 5 }, (_, i) => `<rect x="0" y="${9.8 + i * 20.4}" width="80" height="10.2" fill="${c2}"/>`).join("");
    /** listras grossas horizontais com filete branco entre elas (Cobra Coral) */
    case "listrasHGB": return Array.from({ length: 5 }, (_, i) => `<rect x="0" y="${9.8 + i * 20.4}" width="80" height="10.2" fill="${c2}"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<rect x="0" y="${9.35 + i * 10.2}" width="80" height=".9" fill="#FFFFFF"/>`).join("");
    case "faixa": return `<path d="M10 12 L24 8 L70 92 L56 96 Z" fill="${c2}"/>`;
    case "faixaH": return `<rect x="0" y="44" width="80" height="14" fill="${c2}"/>`;
    /** duas faixas verticais no meio (Leão do Pici) */
    case "duasFaixasV": { const [f1, f2] = faixas ?? [c2, c3]; return `<rect x="29" y="0" width="11" height="104" fill="${f1}"/><rect x="40" y="0" width="11" height="104" fill="${f2}"/>`; }
    /** cruz no peito (Cruz Azulada) */
    case "cruz": return `<rect x="35" y="0" width="10" height="104" fill="${c2}"/><rect x="0" y="33" width="80" height="10" fill="${c2}"/>`;
    /** faixa vertical no meio (Paris) */
    case "faixaV": return `<rect x="34" y="0" width="12" height="104" fill="${c2}"/>`;
    /** duas faixas cruzando o meio: a de cima na cor 2, a de baixo na cor 3 (ex.: vermelha e preta sobre o branco) */
    case "duasFaixasH": { const [f1, f2] = faixas ?? [c2, c3]; return `<rect x="0" y="42.6" width="80" height="5.1" fill="${f1}"/><rect x="0" y="51.3" width="80" height="5.1" fill="${f2}"/>`; }
    case "metade": return `<rect x="40" y="0" width="40" height="100" fill="${c2}"/>`;
    /** corte diagonal do ombro à barra (Mônaco): a metade direita na cor 2, como no uniforme do campo */
    case "metadeDiagonal": return `<path d="M8 0 L90 0 L90 104 L70 104 Z" fill="${c2}"/>`;
    /** faixas diagonais largas (Athletico): três faixas grossas, inclinadas, sobre o fundo */
    case "diagonais": return [12, 46, 80].map((y) => `<path d="M-10 ${y + 32} L90 ${y - 6} L90 ${y + 6} L-10 ${y + 44} Z" fill="${c2}"/>`).join("");
    case "centro": return `<rect x="0" y="0" width="22" height="100" fill="${c2}"/><rect x="58" y="0" width="22" height="100" fill="${c2}"/>`;
    default: return "";
  }
}

export interface DadosCamisa { cores: [string, string]; modelo: string; /** cor do número, quando o clube usa outra (Vasco) */ numeroCor?: string; /** terceira cor (faixa de baixo do padrão duasFaixasH) */ terceira?: string; /** três cores das faixas (tresFaixasH) */ faixas?: string[]; numero?: string; /** clube (id ou nome): escolhe a fonte de nome e número */ chave?: string }

/** SVG (viewBox 0 0 80 104) da camisa pendurada, de costas, com nome e número. */
export function camisaCostas(c: DadosCamisa, nome: string, apagada = false): string {
  const id = `cm${(seq++).toString(36)}`;
  if (apagada) {
    return `<svg viewBox="0 0 80 104" aria-hidden="true"><path d="M40 2 V7" stroke="#4a5a52" stroke-width="2"/><path d="${CORPO}" fill="#1c2d26" stroke="#3a4c44" stroke-width="1.4" stroke-dasharray="3 3"/>`
      + `<text x="40" y="62" text-anchor="middle" font-family="'Big Shoulders Display',sans-serif" font-weight="900" font-size="26" fill="#3a4c44">?</text></svg>`;
  }
  const [a, b0] = c.cores, b = b0 && b0.toLowerCase() !== a.toLowerCase() ? b0 : luz(a) > 0.6 ? "#1A1A1A" : "#FFFFFF";
  // nome e número com a cor que mais contrasta com a cor principal
  const tinta = c.modelo === "listrasV" || c.modelo === "listrasVG" || c.modelo === "listrasH" || c.modelo === "listrasHG" || c.modelo === "listrasHGB" || c.modelo === "centro"
    ? (luz(a) > 0.55 && luz(b) > 0.55 ? "#1A1A1A" : "#FFFFFF")
    : luz(a) > 0.55 ? (luz(b) < 0.45 ? b : "#1A1A1A") : (luz(b) > 0.55 ? b : "#FFFFFF");
  const borda = luz(tinta) > 0.5 ? mistura(a, "#000000", 0.55) : mistura(a, "#FFFFFF", 0.6);
  const sobrenome = (nome.trim().split(/\s+/).pop() ?? "").toUpperCase().slice(0, 11);
  const fonte = fonteCamisa(c.chave ?? `${c.cores.join("")}${c.modelo}`);
  const fs = Math.min(9, 40 / Math.max(1, sobrenome.length * 0.66 * fonte.escala));
  return `<svg viewBox="0 0 80 104" aria-hidden="true"><defs>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
    <clipPath id="${id}c"><path d="${CORPO}"/></clipPath><clipPath id="${id}m"><path d="M65.4 13.6 L78.6 33 L68 40.6 L63.4 33 Z"/></clipPath></defs>
    <path d="M40 1 C44 1 45 5 41 7 L40 8 M33 9 L40 5 L47 9" stroke="#9aa5a0" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="${CORPO}" fill="${a}"/>
    <g clip-path="url(#${id}c)">${padrao(c.modelo, b, c.terceira ?? (c.modelo === "duasFaixasH" ? b : "#111111"), c.faixas)}
      <rect width="80" height="104" fill="url(#${id}g)"/><rect width="80" height="104" fill="url(#${id}l)"/>
      <path d="M1.5 34 L12 41.5 M68 41.5 L78.5 34" stroke="${b}" stroke-width="3" fill="none" opacity=".9"/>
      <path d="M30 8 C36 12 44 12 50 8" stroke="${b}" stroke-width="3.2" fill="none"/>
      <path d="M17 33 C20 50 19 70 17 92 M63 33 C60 50 61 70 63 92" stroke="#000" stroke-opacity=".12" stroke-width="1.2" fill="none"/>
    </g>
    ${sobrenome ? `<text ${attrFonte(fonte, fs, true)} x="40" y="35" text-anchor="middle" fill="${c.numeroCor ?? tinta}" stroke="${borda}" stroke-width=".5" paint-order="stroke">${sobrenome}</text>` : ""}
    ${c.numero ? `<text x="40" y="${f1(sobrenome ? 74 : 70)}" text-anchor="middle" ${attrFonte(fonte, c.numero.length > 2 ? 24 : 32)} fill="${c.numeroCor ?? tinta}" stroke="${borda}" stroke-width="1" paint-order="stroke">${c.numero}</text>` : ""}
  </svg>`;
}

/** Peças por cima da camisa de frente (SVG já pronto): escudo (quadro 26×30), nome do master (100×44), logos (40×40). */
export interface PecasFrente { escudo?: string; master?: string; fornecedor?: string; manga?: string; /** nome deitado na manga (quadro 40×12) no lugar do logo */ mangaNome?: string }
/** SVG (viewBox 0 0 80 104) da camisa de frente, com escudo no peito esquerdo, fornecedor no direito, master no meio e o logo na manga. */
export function camisaFrente(c: DadosCamisa, p: PecasFrente = {}): string {
  const id = `cf${(seq++).toString(36)}`;
  const [a, b0] = c.cores, b = b0 && b0.toLowerCase() !== a.toLowerCase() ? b0 : luz(a) > 0.6 ? "#1A1A1A" : "#FFFFFF";
  return `<svg viewBox="0 0 80 104" aria-hidden="true"><defs>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
    <clipPath id="${id}c"><path d="${CORPO}"/></clipPath></defs>
    <path d="${CORPO}" fill="${a}"/>
    <g clip-path="url(#${id}c)">${padrao(c.modelo, b, c.terceira ?? (c.modelo === "duasFaixasH" ? b : "#111111"), c.faixas)}
      <rect width="80" height="104" fill="url(#${id}g)"/>
      <path d="M1.5 34 L12 41.5 M68 41.5 L78.5 34" stroke="${b}" stroke-width="3" fill="none" opacity=".9"/>
      <path d="M30 8 L40 18 L50 8" stroke="${b}" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <path d="M30 8 L40 17 L50 8 Z" fill="${mistura(a, "#000000", 0.35)}"/>
    </g>
    ${p.escudo ? `<g transform="translate(45.5 18.5) scale(.3)">${p.escudo}</g>` : ""}
    ${p.fornecedor ? `<g transform="translate(27.5 20) scale(.16)">${p.fornecedor}</g>` : ""}
    ${p.master ? `<g transform="translate(22 40) scale(.36)">${p.master}</g>` : ""}
    ${p.mangaNome || p.manga ? `<g clip-path="url(#${id}m)">${p.mangaNome ? `<g transform="translate(69.4 27.4) rotate(62) scale(.4) translate(-20 -6)">${p.mangaNome}</g>` : `<g transform="translate(69.2 28.2) scale(.18) translate(-20 -20)">${p.manga}</g>`}</g>` : ""}
  </svg>`;
}
