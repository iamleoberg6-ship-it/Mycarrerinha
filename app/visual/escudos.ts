import { bandeiraSvg } from "../../src/bandeiras";
import { emblemaTouros } from "./peito";
// Escudos genéricos (nada de escudo real): cada clube ganha, de forma fixa, um formato e um desenho interno,
// sorteados pelo id do clube, sempre com as cores dele. Desenhados num quadro de 26 × 30.
const TINTA = "#0A0A0A";
const hash = (t: string) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

/** Formatos do contorno. */
const FORMAS: string[] = [
  "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", // escudo clássico
  "M13 1.5 A12 12 0 1 1 12.99 1.5 Z", // redondo
  "M2 2 H24 V12 L13 29 L2 12 Z", // pontudo
  "M2 2 H24 V18 Q24 26.5 13 29 Q2 26.5 2 18 Z", // base arredondada
  "M13 1 L25 7.5 V21.5 L13 29 L1 21.5 V7.5 Z", // hexágono
  "M2 2 H24 V23 L13 29 L2 23 Z", // retângulo com ponta
  "M13 1.5 C21 1.5 25 7.5 25 15.5 C25 23.5 20 28.5 13 28.5 C6 28.5 1 23.5 1 15.5 C1 7.5 5 1.5 13 1.5 Z", // oval
  "M1 4 Q7 1 13 4 Q19 1 25 4 V15 Q25 24 13 29 Q1 24 1 15 Z", // topo ondulado
  "M4 1 H22 L25 4 V16 Q25 24 13 29 Q1 24 1 16 V4 Z", // cantos cortados
];
/** Desenhos internos (recortados pelo formato). c1 = cor principal, c2 = segunda cor. */
const DESENHOS: ((c1: string, c2: string, letra: string) => string)[] = [
  (_a, b) => `<rect x="0" y="12" width="26" height="5" fill="${b}"/>`, // faixa horizontal
  (_a, b) => `<rect x="5" y="0" width="4" height="30" fill="${b}"/><rect x="17" y="0" width="4" height="30" fill="${b}"/>`, // listras verticais
  (_a, b) => `<path d="M-2 4 L6 -2 L28 22 L20 30 Z" fill="${b}"/>`, // faixa diagonal
  (_a, b) => `<rect x="13" y="0" width="13" height="30" fill="${b}"/>`, // meio a meio
  (_a, b) => `<path d="M0 8 L13 18 L26 8 V14 L13 24 L0 14 Z" fill="${b}"/>`, // chevron
  (_a, b) => `<rect x="11" y="0" width="4" height="30" fill="${b}"/><rect x="0" y="11" width="26" height="4" fill="${b}"/>`, // cruz
  (_a, b) => `<rect x="13" y="0" width="13" height="15" fill="${b}"/><rect x="0" y="15" width="13" height="15" fill="${b}"/>`, // quartelado
  (_a, b, l) => `<circle cx="13" cy="15.5" r="7" fill="${b}"/><text x="13" y="19" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="10" fill="${TINTA}" opacity=".85">${l}</text>`, // círculo com a inicial
  (_a, b) => `<rect x="0" y="0" width="26" height="9" fill="${b}"/><path d="M13 12 L14.6 16.2 L19 16.4 L15.6 19.2 L16.8 23.5 L13 21 L9.2 23.5 L10.4 19.2 L7 16.4 L11.4 16.2 Z" fill="${b}"/>`, // topo e estrela
  (_a, b) => `${[0, 1, 2, 3, 4].map((i) => `<rect x="0" y="${3 + i * 6}" width="26" height="3" fill="${b}"/>`).join("")}`, // listras horizontais
  (_a, b, l) => `<path d="M0 0 H26 V10 H0 Z" fill="${b}"/><text x="13" y="24" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="12" fill="${b}">${l}</text>`, // faixa no topo e a inicial
  (_a, b) => `<path d="M13 0 L26 15 L13 30 L0 15 Z" fill="${b}"/>`, // losango
];
export const N_FORMAS = FORMAS.length, N_DESENHOS = DESENHOS.length;
/** O modelo do clube: formato e desenho (fixos para o mesmo id). */
export function modeloEscudo(chave: string): { forma: number; desenho: number } {
  const h = hash(`escudo|${chave}`);
  return { forma: h % FORMAS.length, desenho: Math.floor(h / FORMAS.length) % DESENHOS.length };
}
const inicial = (nome?: string) => {
  const p = (nome ?? "").replace(/^(CR|SC|EC|SE|FC|AC|CA|AA|CD|RC|GE|AD|SA|EC)\s+/i, "").trim();
  return (p[0] ?? "").toUpperCase().replace(/[^A-ZÀ-Ú]/g, "");
};
/** O desenho do escudo no quadro 26 × 30 (sem o <svg>): contorno, desenho interno recortado e a borda. */
/** Uma bandeira listrada na horizontal, flamulando (as listras acompanham a onda). */
function bandeiraFlamula(cores: string[], x0: number, x1: number, y0: number, y1: number, canto?: string, contorno = "#0A0A0A"): string {
  const n = cores.length, h = (y1 - y0) / n, w = x1 - x0;
  const linha = (y: number) => `C${(x0 + w * 0.33).toFixed(2)} ${(y - 1.6).toFixed(2)} ${(x0 + w * 0.66).toFixed(2)} ${(y + 1.6).toFixed(2)} ${x1} ${y.toFixed(2)}`;
  const volta = (y: number) => `C${(x0 + w * 0.66).toFixed(2)} ${(y + 1.6).toFixed(2)} ${(x0 + w * 0.33).toFixed(2)} ${(y - 1.6).toFixed(2)} ${x0} ${y.toFixed(2)}`;
  const faixas = cores.map((c, k) => { const a = y0 + k * h, b = a + h + 0.05; return `<path d="M${x0} ${a.toFixed(2)} ${linha(a)} V${b.toFixed(2)} ${volta(b)} Z" fill="${c}"/>`; }).join("");
  const q = canto ? (() => { const a = y0, b = y0 + (y1 - y0) * 0.45, xm = x0 + w * 0.4; return `<path d="M${x0} ${a} C${(x0 + w * 0.2).toFixed(2)} ${(a - 1).toFixed(2)} ${(xm - 1).toFixed(2)} ${(a - 0.9).toFixed(2)} ${xm.toFixed(2)} ${(a - 0.2).toFixed(2)} V${(b + 0.3).toFixed(2)} C${(xm - 1).toFixed(2)} ${(b - 0.6).toFixed(2)} ${(x0 + w * 0.2).toFixed(2)} ${(b - 1).toFixed(2)} ${x0} ${b.toFixed(2)} Z" fill="${canto}"/>`; })() : "";
  const borda = `<path d="M${x0} ${y0} ${linha(y0)} V${y1} ${volta(y1)} Z" fill="none" stroke="${contorno}" stroke-width="${contorno === "#0A0A0A" ? 0.45 : 0.7}" stroke-linejoin="round"/>`;
  return `<rect x="${x0 - 1.2}" y="${y0 - 1.4}" width=".9" height="${y1 - y0 + 6}" rx=".4" fill="#5A3E0E"/>${faixas}${q}${borda}`;
}
/** A cabeça de leão de frente (juba, orelhas, focinho), centrada em (13, 15). */
const cabecaLeao = (j: string, r: string, f: string, t: string) => `<g fill="${j}" stroke="${t}" stroke-width=".45"><circle cx="18.20" cy="15.20" r="2"/><circle cx="17.50" cy="17.80" r="2"/><circle cx="15.60" cy="19.70" r="2"/><circle cx="13.00" cy="20.40" r="2"/><circle cx="10.40" cy="19.70" r="2"/><circle cx="8.50" cy="17.80" r="2"/><circle cx="7.80" cy="15.20" r="2"/><circle cx="8.50" cy="12.60" r="2"/><circle cx="10.40" cy="10.70" r="2"/><circle cx="13.00" cy="10.00" r="2"/><circle cx="15.60" cy="10.70" r="2"/><circle cx="17.50" cy="12.60" r="2"/></g><circle cx="13" cy="15.2" r="5.4" fill="${j}"/>`
    + `<circle cx="10.4" cy="12.1" r="1.1" fill="${r}" stroke="${t}" stroke-width=".4"/><circle cx="15.6" cy="12.1" r="1.1" fill="${r}" stroke="${t}" stroke-width=".4"/>`
    + `<ellipse cx="13" cy="15.6" rx="3.7" ry="4" fill="${r}" stroke="${t}" stroke-width=".45"/><ellipse cx="13" cy="17.6" rx="2" ry="1.4" fill="${f}"/>`
    + `<path d="M10.8 14.4 Q11.5 13.9 12.1 14.4 M13.9 14.4 Q14.5 13.9 15.2 14.4" fill="none" stroke="${t}" stroke-width=".55" stroke-linecap="round"/><path d="M12.2 16.6 H13.8 L13 17.5 Z" fill="${t}"/>`
    + `<path d="M13 17.5 V18.2 M12 18.5 Q13 19.1 14 18.5" fill="none" stroke="${t}" stroke-width=".38" stroke-linecap="round"/>`;
/** A águia de asas abertas em cima do escudo (Benfica, Lazio): asas, corpo, cabeça de perfil e as garras segurando o escudo. */
function aguiaAberta(cor: string, traco = "#5A3E0E"): string {
  const asa = "M12.2 7.2 C9.4 3.4 5.4 2.2 1 3.6 L3 4.9 L1.2 6 L3.8 6.9 L2.4 8.2 L5.6 8.5 L4.8 10 C7.8 9.8 10.4 9.2 12.2 8.6 Z";
  return `<g fill="${cor}" stroke="${traco}" stroke-width=".4" stroke-linejoin="round"><path d="${asa}"/><path d="${asa}" transform="translate(26 0) scale(-1 1)"/>`
    + `<ellipse cx="13" cy="7.6" rx="1.9" ry="3"/><circle cx="13" cy="3.7" r="1.5"/><path d="M11.7 3.9 L10.4 4.6 L11.8 4.7 Z"/><path d="M11.4 10 L10.6 11.2 M14.6 10 L15.4 11.2" fill="none" stroke-width=".7" stroke-linecap="round"/></g><circle cx="12.6" cy="3.4" r=".3" fill="#0A0A0A"/>`;
}
// símbolos dos escudos próprios (quadro 26 × 30)
const T = TINTA;
/** Ave preta de perfil, em pé, virada para a esquerda (cabe no círculo de raio 7 em 13,15.5). */
const simave = (cor = T) => `<path fill="${cor}" d="M8.2 12.9 L10.3 12.3 Q10.8 10.6 12.4 10.5 Q14 10.5 14.3 12 Q16.6 12.6 18 14.4 Q19.2 15.8 20.6 16.3 Q18.9 16.9 17.6 16.6 Q16.8 18.2 15.1 18.7 L15.3 20.6 L16.4 21 L14.3 21 L14.4 18.8 L13.6 18.8 L13.7 20.6 L14.7 21 L12.7 21 L12.8 18.6 Q11 17.8 10.7 15.8 Q10.6 14.4 11.2 13.4 Z"/><circle cx="12.3" cy="11.7" r=".42" fill="#FFFFFF"/>`;
/** Navio de três velas, de lado. */
const simnavio = (casco: string, vela: string) => `<g stroke="${T}" stroke-width=".4" stroke-linejoin="round"><path d="M3.6 6.4 H22.4 L20.2 9.4 H5.8 Z" fill="${casco}"/><path d="M8 6.2 V0.8 M13 6.2 V0.2 M18 6.2 V1" fill="none" stroke-width=".5"/><path d="M8.2 1.2 Q11.4 3.4 8.2 5.8 Z M13.2 0.6 Q17 3.2 13.2 5.8 Z M18.2 1.4 Q21 3.6 18.2 5.8 Z M7.8 1.6 Q5.6 3.6 7.8 5.6 Z M12.8 1 Q9.6 3.2 12.8 5.6 Z M17.8 1.8 Q15.6 3.8 17.8 5.6 Z" fill="${vela}"/></g>`;
/** Tridente. */
const simtridente = (cor: string, filete: string) => `<path d="M12.2 26 V12.6 Q9.4 12.4 8.6 9.6 V5.4 L7.6 6.6 L8.6 3.6 L9.6 6.6 L8.6 5.4 V9.4 Q9.4 11 12.2 11.2 V5.6 L11.2 6.8 L13 3 L14.8 6.8 L13.8 5.6 V11.2 Q16.6 11 17.4 9.4 V5.4 L16.4 6.6 L17.4 3.6 L18.4 6.6 L17.4 5.4 V9.6 Q16.6 12.4 13.8 12.6 V26 Z" fill="${cor}" stroke="${filete}" stroke-width=".55" stroke-linejoin="round"/>`;
/** Dragão de perfil, asa aberta, virado para a esquerda. */
const simdragao = (cor: string, filete: string) => `<g fill="${cor}" stroke="${filete}" stroke-width=".5" stroke-linejoin="round"><path d="M12.6 13.4 L13.8 4.2 L15.4 7 L17 3.2 L18 6.6 L20.2 4.4 L19.8 8.6 L22.2 8 L19.6 12.6 Q17 14.6 13.8 14.4 Z"/><path d="M4.4 9.8 L6.2 8.6 L6.6 6.8 L7.6 8 L8.6 6.6 L8.8 8.4 Q10.2 9 10.4 10.8 Q10.6 12.6 11.8 13.6 Q14.6 12.8 17.6 13.8 Q20 14.8 20.4 17.4 Q22.6 17.6 23.6 19.6 Q24.4 21.6 22.4 22.4 Q23.2 20.8 21.6 20 Q20.6 21.4 18.8 21.6 L19.2 23.6 L17.4 23.6 L17.2 21.8 Q14.8 22 12.8 21.2 L12.8 23.6 L11 23.6 L11.2 20.4 Q9.6 19.2 9.4 17 Q9 14.4 8.2 12.4 Q7.2 11.2 6.2 11.4 L4.4 11.2 Z"/></g><circle cx="7.6" cy="9.4" r=".38" fill="${filete}"/><path d="M5 10.4 H6.4" stroke="${filete}" stroke-width=".35"/>`;
/** Elmo grego de perfil com o penacho, virado para a esquerda. */
const simelmo = (metal: string, penacho: string, filete: string) => `<path fill="${penacho}" stroke="${filete}" stroke-width=".45" d="M9 8.4 Q11 2.6 17.6 3.6 Q22.4 4.6 23 10.6 Q21 7.2 17.4 6.8 Q12.6 6.6 10.4 9.2 Z"/><path fill="${metal}" stroke="${filete}" stroke-width=".6" stroke-linejoin="round" d="M7.4 13.2 Q7.8 7.2 14 6.8 Q20.4 6.8 20.8 12.6 L21 20.6 Q19.8 22.8 16.8 22.6 L16.6 18.8 L14.4 18.8 L14 22.6 L10.2 22.6 Q8.2 20.8 8.2 18.6 L9.4 17.2 L7.6 15.8 Z"/><path fill="${filete}" d="M7.6 12.6 H14.4 V14.2 H11.4 V17.8 H9.8 V14.2 H7.6 Z"/><path d="M15.4 9.6 Q18.6 9.8 19 13" fill="none" stroke="#FFFFFF" stroke-width=".55" opacity=".7"/>`;
/** Coelho sentado de perfil, virado para a esquerda. */
const simcoelho = (cor: string, filete: string) => `<path fill="${cor}" stroke="${filete}" stroke-width=".55" stroke-linejoin="round" d="M9.6 9.6 Q8.8 5.4 9.8 3 Q11.4 4.8 11.2 9 Q11.6 4.6 13.4 3.4 Q13.8 6.4 12.4 10.2 Q13.6 11.6 13.2 13.2 Q16.8 13.4 18.4 16.6 Q19.4 18.8 18.6 21 Q20 20.8 20.4 21.6 Q19.8 23 18 22.8 L10.4 22.8 L10.6 21.6 L12 21.6 Q11.2 20 11.4 18 Q9.8 17.4 9 15.8 L7.4 15.4 Q6.8 13.8 7.6 12.2 Q8.4 10.6 9.6 9.6 Z"/><circle cx="9.3" cy="12.4" r=".45" fill="${filete}"/>`;
/** Submarino amarelo, de lado. */
const simsubmarino = (cor: string, filete: string) => `<g stroke="${filete}" stroke-width=".4" stroke-linejoin="round"><path d="M11.2 4.2 H14.6 V2.2 H15.6 V4.2 L16 5.2 H11 Z" fill="${cor}"/><path d="M4.4 7.6 Q4.4 5.2 8 5.2 H19 Q22.2 5.2 22.6 7.2 L24 6.2 V9 L22.6 8 Q22.2 9.8 19 9.8 H8 Q4.4 9.8 4.4 7.6 Z" fill="${cor}"/></g><g fill="${filete}"><circle cx="9.2" cy="7.5" r=".75"/><circle cx="12.6" cy="7.5" r=".75"/><circle cx="16" cy="7.5" r=".75"/></g>`;
/** Bola branca com o losango amarelo no meio. */
const simbolaLosango = (amarelo: string, azul: string) => `<circle cx="13" cy="19" r="10" fill="#FFFFFF" stroke="${T}" stroke-width=".9"/><g fill="none" stroke="${T}" stroke-width=".35" opacity=".45"><path d="M5 14.4 Q8 15.6 7.6 19.6 Q6.6 23 4.4 23.4"/><path d="M21 14.4 Q18 15.6 18.4 19.6 Q19.4 23 21.6 23.4"/><path d="M9.4 9.8 Q13 12 16.6 9.8"/><path d="M8.6 28 Q13 25.8 17.4 28"/></g><path d="M13 12.2 L19.8 19 L13 25.8 L6.2 19 Z" fill="${amarelo}" stroke="${azul}" stroke-width="1.2" stroke-linejoin="round"/>`;

// ramo de oliveira: um galho curvo na diagonal, folhas finas alternadas e três azeitonas
const ramoOliveira = () => {
  const P = (t: number): [number, number] => [8 + 10 * t, 22 - 13 * t + 3.2 * Math.sin(Math.PI * t)];
  let f = "";
  for (let k = 0; k < 9; k++) {
    const t = 0.1 + k * 0.1, [x, y] = P(t), [x2, y2] = P(t + 0.01), ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, lado = k % 2 ? 1 : -1;
    const a = ang + lado * 48, cx = x + Math.cos(a * Math.PI / 180) * 1.7, cy = y + Math.sin(a * Math.PI / 180) * 1.7;
    f += `<ellipse cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" rx="1.85" ry=".62" transform="rotate(${a.toFixed(1)} ${cx.toFixed(2)} ${cy.toFixed(2)})" fill="#4E7A2E" stroke="${TINTA}" stroke-width=".22"/>`;
  }
  const [tx, ty] = P(1), pts = Array.from({ length: 21 }, (_, i) => P(i / 20)).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join("");
  const az = [[0.35, -1], [0.55, 1], [0.72, -1]].map(([t, l]) => { const [x, y] = P(t); return `<ellipse cx="${(x + l * 1.1).toFixed(2)}" cy="${(y + 1.4).toFixed(2)}" rx=".85" ry="1.05" fill="#2B2F1E" stroke="${TINTA}" stroke-width=".2"/>`; }).join("");
  return `<path d="${pts}" fill="none" stroke="#6B4A22" stroke-width=".7" stroke-linecap="round"/>${f}<ellipse cx="${(tx + .9).toFixed(2)}" cy="${(ty - .5).toFixed(2)}" rx="1.8" ry=".6" transform="rotate(-50 ${(tx + .9).toFixed(2)} ${(ty - .5).toFixed(2)})" fill="#4E7A2E" stroke="${TINTA}" stroke-width=".22"/>${az}`;
};
export function corpoEscudo(chave: string, c1: string, c2r?: string, nome?: string, borda = 1.6): string {
  // Lazio: o escudo do clube um pouco menor, com a águia de asas abertas em cima segurando ele (como no Benfica)
  if (chave === "IT-LAZ") return `<g transform="translate(4.6 8.2) scale(.66)">${corpoEscudo("IT-LAZ|base", c1, c2r, nome, borda / 0.66)}</g>${aguiaAberta("#D9A93A")}`;
  // Manchester Celeste: o escudo um pouco menor, com um navio dourado de velas brancas em cima
  if (chave === "EN-MCI") return `<g transform="translate(3 7.6) scale(.77)">${corpoEscudo("EN-MCI|base", c1, c2r, nome, borda / 0.77)}</g>${simnavio("#C9A14A", "#FFFFFF")}`;
  // Villareal: uma bola branca com o losango amarelo dentro e o submarino amarelo em cima
  if (chave === "ES-VIL") return `${simbolaLosango(c1 || "#FFE667", c2r || "#005187")}${simsubmarino(c1 || "#FFE667", TINTA)}`;
  // Bétis Real: triângulo verde de cabeça para baixo, coroa amarela em cima e o ramo de oliveira dentro
  if (chave === "ES-BET") {
    const v = c1 || "#00954C", TRI = "M2.2 9 H23.8 Q24.2 9 24 9.6 L13.6 28.6 Q13 29.6 12.4 28.6 L2 9.6 Q1.8 9 2.2 9 Z";
    const coroa = `<path d="M6.6 8 L5.6 2.6 L9 5 L13 1 L17 5 L20.4 2.6 L19.4 8 Z" fill="#F2C200" stroke="${TINTA}" stroke-width=".6" stroke-linejoin="round"/><rect x="6.4" y="7.4" width="13.2" height="1.6" rx=".4" fill="#F2C200" stroke="${TINTA}" stroke-width=".5"/>`
      + `<circle cx="5.6" cy="2.4" r=".8" fill="#F2C200" stroke="${TINTA}" stroke-width=".4"/><circle cx="13" cy="1" r=".9" fill="#F2C200" stroke="${TINTA}" stroke-width=".4"/><circle cx="20.4" cy="2.4" r=".8" fill="#F2C200" stroke="${TINTA}" stroke-width=".4"/>`;
    return `<path d="${TRI}" fill="${v}" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/><circle cx="13" cy="15.4" r="5.6" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".5"/>`
      + `<g transform="translate(13 15.4) scale(.56) translate(-13 -15.2)">${ramoOliveira()}</g>${coroa}`;
  }
  // River Prata: o mesmo formato do Boca, branco com a faixa vermelha na diagonal
  if (chave === "AR-RIV") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    return `<defs><clipPath id="escRIV"><path d="${E}"/></clipPath></defs><path d="${E}" fill="#FFFFFF"/><g clip-path="url(#escRIV)"><path d="M-2 5.4 L3.4 0 L29 25.6 L23.6 31 Z" fill="#D7172F"/></g><path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Evertão: escudo azul com contorno branco, uma torre só em traços brancos e a faixa amarela embaixo com o nome
  if (chave === "EN-EVE") {
    const E = "M1.6 1 H24.4 V13.6 Q24.4 23 13 28.4 Q1.6 23 1.6 13.6 Z", az = c1 || "#003399";
    const torre = `<g fill="none" stroke="#FFFFFF" stroke-width=".7" stroke-linejoin="round" stroke-linecap="round">`
      + `<path d="M8.6 19.6 V10.4 H17.4 V19.6"/><path d="M8 10.4 V7.4 H9.6 V8.6 H11.2 V7.4 H12.4 V8.6 H13.6 V7.4 H14.8 V8.6 H16.4 V7.4 H18 V10.4"/>`
      + `<path d="M11.4 19.6 V16.4 Q13 14.4 14.6 16.4 V19.6"/><path d="M10.4 11.8 V13.8 M15.6 11.8 V13.8"/><path d="M7.4 19.6 H18.6"/><path d="M9.8 3.4 V7.4 M9.8 3.4 L12.2 4.3 L9.8 5.2"/></g>`;
    const faixa = `<path d="M2.2 19.6 H23.8 L22.6 21.6 L23.8 23.6 H2.2 L3.4 21.6 Z" fill="#F2C200" stroke="${TINTA}" stroke-width=".5" stroke-linejoin="round"/>`
      + `<text x="13" y="22.85" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.4" letter-spacing=".25" fill="${az}">${(nome ?? "Evertão").toUpperCase()}</text>`;
    return `<path d="${E}" fill="${az}" stroke="#FFFFFF" stroke-width="${borda * 0.9}" stroke-linejoin="round"/><path d="${E}" fill="none" stroke="${TINTA}" stroke-width=".35" transform="translate(13 14.6) scale(1.07) translate(-13 -14.6)"/>${torre}${faixa}`;
  }
  // Braiton: bola branca com uma bola azul dentro e uma ave branca voando
  if (chave === "EN-BHA") return `<circle cx="13" cy="15" r="12.4" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.8}"/><circle cx="13" cy="15" r="9.8" fill="${c1 || "#0057B8"}"/>`
    + `<g fill="#FFFFFF" stroke="${TINTA}" stroke-width=".35" stroke-linejoin="round"><path d="M13.4 15.6 Q14.6 10.8 18.8 8.6 Q18 12.4 16.6 15.4 Z"/><path d="M5.4 16.6 Q8.6 15.4 11.8 15.8 Q15 15.8 17.6 14.6 Q18.8 13.8 20 14.2 L21.6 14.4 L20.1 15.1 Q19.3 16.9 17 17.7 Q13.6 18.9 10.4 18 L7 19.2 L7.6 17.7 Q6 17.4 5.4 16.6 Z"/><path d="M10.6 16 Q9.4 11 12.6 6.8 Q13.8 10.6 14.8 15.4 Z"/></g><circle cx="19.4" cy="14.7" r=".3" fill="${TINTA}"/>`;
  // Notingã Floresta: o formato do Evertão, vermelho com contorno branco e uma árvore só em traços brancos
  if (chave === "EN-NFO") {
    const E = "M1.6 1 H24.4 V13.6 Q24.4 23 13 28.4 Q1.6 23 1.6 13.6 Z";
    const arvore = `<g fill="none" stroke="#FFFFFF" stroke-width=".7" stroke-linejoin="round" stroke-linecap="round">`
      + `<path d="M8.2 13.6 Q5.4 13.2 5.8 10.4 Q5.6 7.8 8.2 7.4 Q8.6 4.4 11.6 4.6 Q13 3 14.8 4.2 Q17.8 3.8 18.2 6.8 Q20.8 7.4 20.4 10.2 Q20.8 13.2 17.8 13.6 Q16.4 15 13 14.6 Q9.6 15 8.2 13.6 Z"/>`
      + `<path d="M12.2 22.4 L12.6 17.2 Q12.4 15.4 10.6 13.6 M12.6 17.2 Q13 15.2 13 12.4 M13.6 22.4 L13.4 17.4 Q14 15.4 16 13.8 M13 12.4 L11.2 9.6 M13 12.4 L15.2 9.4 M13 12.4 V8.6"/>`
      + `<path d="M8.6 22.4 Q10.6 21.4 12.2 22.4 H13.6 Q15.4 21.4 17.4 22.4"/></g>`;
    return `<path d="${E}" fill="${c1 || "#DD0000"}" stroke="#FFFFFF" stroke-width="${borda * 0.9}" stroke-linejoin="round"/><path d="${E}" fill="none" stroke="${TINTA}" stroke-width=".35" transform="translate(13 14.6) scale(1.07) translate(-13 -14.6)"/>${arvore}`;
  }
  // Palácio de Cristal: escudo meio azul, meio vermelho, com uma águia branca segurando uma bola vermelha nas garras
  if (chave === "EN-CRY") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", az = c1 || "#1B458F", vm = c2r || "#C4122E";
    return `<defs><clipPath id="escCRY"><path d="${E}"/></clipPath></defs><path d="${E}" fill="${az}"/><g clip-path="url(#escCRY)"><rect x="13" y="0" width="13" height="30" fill="${vm}"/></g>`
      + `<g transform="translate(13 13.6) scale(.96) translate(-13 -7.4)">${aguiaAberta("#FFFFFF", "#0A0A0A")}<circle cx="13" cy="12.6" r="1.8" fill="${vm}" stroke="#FFFFFF" stroke-width=".45"/><path d="M13 11.9 L13.7 12.4 L13.4 13.2 H12.6 L12.3 12.4 Z" fill="#FFFFFF"/><path d="M10.6 11.2 Q11.2 11.8 11.4 12.4 M15.4 11.2 Q14.8 11.8 14.6 12.4" fill="none" stroke="#0A0A0A" stroke-width=".55" stroke-linecap="round"/></g>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // PSV Eindhovense: a bola listrada achatada, com PSV em preto no meio
  if (chave === "NL-PSV") {
    const vm = c1 || "#ED1C24";
    return `<defs><clipPath id="escPSV"><ellipse cx="13" cy="15" rx="12.4" ry="9.2"/></clipPath></defs><ellipse cx="13" cy="15" rx="12.4" ry="9.2" fill="${vm}"/>`
      + `<g clip-path="url(#escPSV)"><rect x="5" y="0" width="4" height="30" fill="#FFFFFF"/><rect x="17" y="0" width="4" height="30" fill="#FFFFFF"/></g>`
      + `<text x="13" y="17.9" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="7.6" textLength="14.4" lengthAdjust="spacingAndGlyphs" fill="#0A0A0A" stroke="#FFFFFF" stroke-width=".8" paint-order="stroke">PSV</text>`
      + `<ellipse cx="13" cy="15" rx="12.4" ry="9.2" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Ipisuiche: o formato do Braga (topo de torre com ameias), contorno vermelho, azul por dentro e ondinhas vermelhas
  if (chave === "EN-IPS") {
    const esc = "M2.4 6 V2 H6 V4.2 H8.6 V2 H12 V4.2 H14 V2 H17.4 V4.2 H20 V2 H23.6 V6 V17.4 Q23.6 25 13 29 Q2.4 25 2.4 17.4 Z";
    const onda = (y: number) => `<path d="M2 ${y} q1.75 -1.6 3.5 0 t3.5 0 t3.5 0 t3.5 0 t3.5 0 t3.5 0 t3.5 0" fill="none" stroke="#E30613" stroke-width="1.1" stroke-linecap="round"/>`;
    return `<defs><clipPath id="cIPS"><path d="${esc}"/></clipPath></defs><path d="${esc}" fill="${c1 || "#0044A9"}"/><g clip-path="url(#cIPS)">${[11.4, 16.2, 21].map(onda).join("")}</g>`
      + `<path d="${esc}" fill="none" stroke="#E30613" stroke-width="${borda * 0.9}" stroke-linejoin="round"/>`;
  }
  // Clube Bruges: bola branca e, dentro dela, uma bola listrada de preto e azul na diagonal
  if (chave === "BE-BRU") return `<defs><clipPath id="escBRU"><circle cx="13" cy="15" r="9.4"/></clipPath></defs><circle cx="13" cy="15" r="12.4" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`
    + `<circle cx="13" cy="15" r="9.4" fill="${c1 || "#0B4EA2"}"/><g clip-path="url(#escBRU)" transform="rotate(-40 13 15)">${[-6, 0, 6, 12, 18, 24, 30].map((x) => `<rect x="${x}" y="-6" width="2.4" height="42" fill="${c2r || "#111111"}"/>`).join("")}</g>`
    + `<circle cx="13" cy="15" r="9.4" fill="none" stroke="${TINTA}" stroke-width=".6"/>`;
  // Mirasol: bola amarela com um M verde; Bugre de Campinas: bola verde com um G branco
  if (chave === "MIR" || chave === "C-GUA") {
    const [fundo, letra, l] = chave === "MIR" ? [c1 || "#FFD100", c2r || "#00843D", "M"] : [c1 || "#006B3F", "#FFFFFF", "G"];
    return `<circle cx="13" cy="15" r="12.4" fill="${fundo}" stroke="${TINTA}" stroke-width="${borda * 0.8}"/><circle cx="13" cy="15" r="10.6" fill="none" stroke="${letra}" stroke-width=".6"/>`
      + `<text x="13" y="20.8" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="16" fill="${letra}">${l}</text>`;
  }
  // Sevilha Andaluz: listras verticais vermelhas e brancas e uma bola de capotão no centro, num disco branco
  if (chave === "ES-SEV") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", cx = 13, cy = 14.6, r = 4.8, vm = c2r || "#D21F2C";
    const bola = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#B5743A" stroke="${TINTA}" stroke-width=".5"/>`
      + `<path d="M${cx - r} ${cy} Q${cx} ${cy - r * 0.55} ${cx + r} ${cy} M${cx - r} ${cy} Q${cx} ${cy + r * 0.55} ${cx + r} ${cy} M${cx} ${cy - r} Q${cx - r * 0.5} ${cy} ${cx} ${cy + r} M${cx} ${cy - r} Q${cx + r * 0.5} ${cy} ${cx} ${cy + r}" fill="none" stroke="#5A3418" stroke-width=".4"/>`
      + `<path d="M${cx - r * 0.25} ${cy - r * 0.62} h${r * 0.5} M${cx - r * 0.25} ${cy - r * 0.42} h${r * 0.5}" stroke="#F3E3C8" stroke-width=".35"/><circle cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" r="${r * 0.18}" fill="#ffffff55"/>`;
    return `<defs><clipPath id="escSEV"><path d="${E}"/></clipPath></defs><path d="${E}" fill="#FFFFFF"/><g clip-path="url(#escSEV)">${[0, 2, 4, 6].map((k) => `<rect x="${(k * 26 / 7).toFixed(2)}" y="0" width="${(26 / 7).toFixed(2)}" height="30" fill="${vm}"/>`).join("")}</g>`
      + `<circle cx="${cx}" cy="${cy}" r="6.4" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".6"/>${bola}<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Sanderlande: um quadrado de xadrez (4 casas vermelhas e brancas) com filetes dourados, um cavalo preto de cada lado segurando e a faixa vermelha com o nome
  if (chave === "EN-SUN") {
    const OURO = "#D4A537", vm = c1 || "#EB172B";
    const cavaloP = `<path d="M6.2 1.2 C7.4 1.6 8.6 2.6 8.8 3.4 L8.4 4.2 C7.6 4.4 6.8 4 6.4 3.8 C6 4.8 6.2 5.8 6.6 6.4 L8.6 6.2 L8.4 7.8 L7.8 7.6 L7.8 6.9 L6.2 8.2 C5.6 9.6 5 10.2 4.6 10.4 L5.2 13.6 L4.2 13.6 L3.8 11.6 L3.2 13.6 L2.2 13.6 L2.6 11 C1.6 10.4 1.4 9 1.8 8 C.4 8.4 -.2 10.2 .4 11.4 C-1 10.6 -.6 7.6 1.6 7 C2.6 5.8 3.6 4 4.4 2.6 L5.2 .2 L5.6 1 L5.8 .4 Z" fill="#141414" stroke="#000000" stroke-width=".35" stroke-linejoin="round"/>`
      + `<path d="M5 1.4 C4.3 2.6 3.7 3.8 3 5.2" fill="none" stroke="#000000" stroke-width=".7" stroke-linecap="round"/><circle cx="6.9" cy="2.3" r=".3" fill="#EFEFEF"/><circle cx="8.3" cy="3.6" r=".18" fill="#EFEFEF"/>`;
    const x0 = 7.8, y0 = 8.2, L = 10.4, m = L / 2;
    const casas = `<rect x="${x0}" y="${y0}" width="${m}" height="${m}" fill="${vm}"/><rect x="${x0 + m}" y="${y0}" width="${m}" height="${m}" fill="#FFFFFF"/><rect x="${x0}" y="${y0 + m}" width="${m}" height="${m}" fill="#FFFFFF"/><rect x="${x0 + m}" y="${y0 + m}" width="${m}" height="${m}" fill="${vm}"/>`;
    const filetes = `<rect x="${x0}" y="${y0}" width="${L}" height="${L}" fill="none" stroke="${OURO}" stroke-width="1"/><path d="M${x0 + m} ${y0} V${y0 + L} M${x0} ${y0 + m} H${x0 + L}" stroke="${OURO}" stroke-width=".6"/>`;
    return casas + filetes + `<g transform="translate(.6 7.4)">${cavaloP}</g><g transform="translate(25.4 7.4) scale(-1 1)">${cavaloP}</g>`
      + `<path d="M1 21.4 H25 L24 23.4 L25 25.4 H1 L2 23.4 Z" fill="${vm}" stroke="#5A0A12" stroke-width=".35" stroke-linejoin="round"/>`
      + `<text x="13" y="24.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.2" textLength="18" lengthAdjust="spacingAndGlyphs" fill="#FFFFFF">${(nome ?? "Sanderlande").toUpperCase()}</text>`;
  }
  // Santanpton: uma bola de futebol com um cachecol listrado vermelho e branco e uma auréola de anjo em cima
  if (chave === "EN-SOU") {
    const vm = c1 || "#D71920", cx = 13, cy = 16.4, r = 8.6;
    const gomos = `<path d="M13 12.6 L15.6 14.5 L14.6 17.5 H11.4 L10.4 14.5 Z" fill="#0A0A0A"/><path d="M13 12.6 V8.6 M15.6 14.5 L19.8 13.2 M14.6 17.5 L17 21 M11.4 17.5 L9 21 M10.4 14.5 L6.2 13.2" stroke="#0A0A0A" stroke-width=".55"/>`
      + `<path d="M6.2 13.2 L5 10.6 M19.8 13.2 L21 10.6 M17 21 L19.2 22.4 M9 21 L6.8 22.4" stroke="#0A0A0A" stroke-width=".5"/><path d="M4.6 16.8 L5.8 19.6 L4.8 19.2 Z M21.4 16.8 L20.2 19.6 L21.2 19.2 Z" fill="#0A0A0A"/>`;
    const listra = (x0: number, y0: number, x1: number, y1: number, w: number, n: number) => Array.from({ length: n }, (_, i) => { const t0 = i / n, t1 = (i + 1) / n; return `<path d="M${x0 + (x1 - x0) * t0} ${y0 + (y1 - y0) * t0} L${x0 + (x1 - x0) * t1} ${y0 + (y1 - y0) * t1}" stroke="${i % 2 ? "#FFFFFF" : vm}" stroke-width="${w}"/>`; }).join("");
    const cachecol = `<path d="M5.2 20.4 Q13 25.4 20.8 20.4" fill="none" stroke="${TINTA}" stroke-width="3.4" stroke-linecap="round"/>`
      + `<path d="M5.2 20.4 Q13 25.4 20.8 20.4" fill="none" stroke="${vm}" stroke-width="2.6" stroke-linecap="round"/>`
      + `<path d="M5.2 20.4 Q13 25.4 20.8 20.4" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-dasharray="1.6 1.6"/>`
      + `<g><path d="M16.4 22.2 L19.4 28.2" stroke="${TINTA}" stroke-width="3.2" stroke-linecap="round"/>${listra(16.4, 22.2, 19.4, 28.2, 2.4, 5)}<path d="M18.2 28.6 L18.6 29.6 M19.2 28.4 L19.8 29.4 M20.2 28 L20.8 28.8" stroke="${vm}" stroke-width=".4"/></g>`;
    const aureola = `<ellipse cx="13" cy="4.6" rx="6.2" ry="1.7" fill="none" stroke="#0A0A0A" stroke-width="1.7"/><ellipse cx="13" cy="4.6" rx="6.2" ry="1.7" fill="none" stroke="#F2C200" stroke-width="1.1"/>`;
    return `${aureola}<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.7}"/><g transform="translate(0 1.2)">${gomos}</g>${cachecol}`;
  }
  // Burnlei: o mesmo formato (topo ondulado), só vinho e branco, com uma mão de "pare" no meio e um cavalo branco em pé de cada lado
  if (chave === "EN-BUR") {
    const E = "M1 4 Q7 1 13 4 Q19 1 25 4 V15 Q25 24 13 29 Q1 24 1 15 Z", vinho = c1 || "#6C1D45";
    const cavaloB = `<path d="M6.2 1.2 C7.4 1.6 8.6 2.6 8.8 3.4 L8.4 4.2 C7.6 4.4 6.8 4 6.4 3.8 C6 4.8 6.2 5.8 6.6 6.4 L8.6 6.2 L8.4 7.8 L7.8 7.6 L7.8 6.9 L6.2 8.2 C5.6 9.6 5 10.2 4.6 10.4 L5.2 13.6 L4.2 13.6 L3.8 11.6 L3.2 13.6 L2.2 13.6 L2.6 11 C1.6 10.4 1.4 9 1.8 8 C.4 8.4 -.2 10.2 .4 11.4 C-1 10.6 -.6 7.6 1.6 7 C2.6 5.8 3.6 4 4.4 2.6 L5.2 .2 L5.6 1 L5.8 .4 Z" fill="#FFFFFF" stroke="#2A0A18" stroke-width=".35" stroke-linejoin="round"/>`
      + `<path d="M5 1.4 C4.3 2.6 3.7 3.8 3 5.2" fill="none" stroke="#2A0A18" stroke-width=".7" stroke-linecap="round"/><circle cx="6.9" cy="2.3" r=".3" fill="#1A1A1A"/><circle cx="8.3" cy="3.6" r=".18" fill="#1A1A1A"/>`;
    const partes = `<rect x="10.3" y="10.6" width="1.25" height="5" rx=".62"/><rect x="11.65" y="9.4" width="1.25" height="6" rx=".62"/><rect x="13" y="9.6" width="1.25" height="6" rx=".62"/><rect x="14.35" y="10.4" width="1.2" height="5.2" rx=".6"/>`
      + `<path d="M10.3 14.6 H15.55 V18.4 Q15.55 20.6 13 20.6 Q10.3 20.6 10.3 18.4 Z"/><path d="M15.2 16.6 L17.4 14.4 Q18.2 13.8 18.6 14.6 Q18.8 15.2 18.2 15.8 L15.8 18.6 Z"/>`;
    const mao = `<g fill="${TINTA}" stroke="${TINTA}" stroke-width=".9" stroke-linejoin="round">${partes}</g><g fill="#FFFFFF">${partes}</g>`;
    return `<defs><clipPath id="escBUR"><path d="${E}"/></clipPath></defs><path d="${E}" fill="${vinho}"/><g clip-path="url(#escBUR)"><rect x="0" y="0" width="26" height="8.2" fill="#FFFFFF"/><rect x="0" y="8.2" width="26" height=".5" fill="${TINTA}"/></g>`
      + `<g transform="translate(2.6 10.2) scale(.64)">${cavaloB}</g><g transform="translate(23.4 10.2) scale(-.64 .64)">${cavaloB}</g>${mao}`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}" stroke-linejoin="round"/>`;
  }
  // Coventre: bola branca e azul, a silhueta de um elefante preto em cima, uma águia prata (esquerda) e uma dourada (direita)
  // subindo com as garras na bola, e a faixa com o nome embaixo, com uma sombra vermelha leve
  if (chave === "EN-COV") {
    const az = c1 || "#59CBE8", cx = 13, cy = 16.6, r = 5.4;
    const bola = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".6"/><g transform="translate(0 1)"><path d="M13 13.4 L15 14.9 L14.2 17.2 H11.8 L11 14.9 Z" fill="${az}" stroke="${TINTA}" stroke-width=".3"/>`
      + `<path d="M13 13.4 V10.2 M15 14.9 L18.2 13.8 M14.2 17.2 L16 20.4 M11.8 17.2 L10 20.4 M11 14.9 L7.8 13.8" stroke="${TINTA}" stroke-width=".35"/></g>`;
    const elefante = `<g fill="#141414" stroke="#BFC5CC" stroke-width=".3" stroke-linejoin="round"><path d="M19 6.6 Q19.9 7 19.8 8.4" fill="none" stroke="#141414" stroke-width=".5"/><path d="M10.4 4.6 Q12.6 3 16 3.4 Q18.8 3.8 19 6.4 Q19.2 7.6 18.6 8.4 L18.6 10.2 L17.3 10.2 L17.1 8.9 L16.3 8.9 L16.1 10.2 L14.8 10.2 L14.8 8.8 L13 8.8 L12.8 10.2 L11.5 10.2 L11.5 8.4 Q10.8 8.2 10.4 7.6 Q10.2 8.8 9.6 9.8 Q9.2 10.6 8.4 10.4 Q8.1 10 8.6 9.7 Q9.2 8.8 9.2 7.6 Q8.6 6.8 8.8 5.8 Q9.2 4.8 10.4 4.6 Z"/></g><path d="M11.2 5 Q13.2 4.6 13.4 6.4 Q13.2 8 11.4 7.8" fill="none" stroke="#BFC5CC" stroke-width=".35"/><circle cx="9.9" cy="6" r=".26" fill="#FFFFFF"/><path d="M9.4 7.6 L8.6 8" stroke="#FFFFFF" stroke-width=".3"/>`;
    const aguia = (cor: string, traco: string) => `<g fill="${cor}" stroke="${traco}" stroke-width=".35" stroke-linejoin="round"><path d="M5.6 13 L1.2 5.6 L3 6.4 L2.2 4 L4.2 5.4 L4.2 3 L6.2 6 Q7.2 8.8 7.2 11.8 Z"/>`
      + `<path d="M5 12.6 Q5.8 10.2 7.6 10 Q8.2 8.6 9.2 8.8 L10.6 9.2 L9.4 9.8 Q9.2 11 8.6 12 Q8.4 14.2 7.2 15.6 L6.4 17.2 L5 18 L5.2 16.2 Q4.4 14.6 5 12.6 Z"/></g>`
      + `<circle cx="9.1" cy="9.4" r=".25" fill="#0A0A0A"/><path d="M7.4 15 L8.4 16.6 M6.9 15.4 L7.8 17.4" stroke="${traco}" stroke-width=".5" stroke-linecap="round"/>`;
    const faixa = `<path d="M3.2 23.8 H23.2 L22.2 25.8 L23.2 27.8 H3.2 L4.2 25.8 Z" fill="#E03A3E" opacity=".35"/>`
      + `<path d="M2.6 23 H22.6 L21.6 25 L22.6 27 H2.6 L3.6 25 Z" fill="${az}" stroke="${TINTA}" stroke-width=".4" stroke-linejoin="round"/>`
      + `<text x="12.6" y="26.2" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.3" textLength="14" lengthAdjust="spacingAndGlyphs" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".3" paint-order="stroke">${(nome ?? "Coventre").toUpperCase()}</text>`;
    return `<g transform="translate(0 .2)">${elefante}</g>${bola}${aguia("#C9CED4", "#4A5058")}<g transform="translate(26 0) scale(-1 1)">${aguia("#E2B53A", "#6B4E12")}</g>${faixa}`;
  }
  // Los Anjos FC: escudo preto com um LA dourado grandão e uma auréola dourada em cima
  if (chave === "US-LAF") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", ouro = c2r || "#C39E6D";
    return `<path d="${E}" fill="${c1 || "#000000"}"/><path d="M2.8 2.8 H23.2 V14 Q23.2 22.6 13 26.8 Q2.8 22.6 2.8 14 Z" fill="none" stroke="${ouro}" stroke-width=".5"/>`
      + `<ellipse cx="13" cy="6.4" rx="5.2" ry="1.4" fill="none" stroke="${ouro}" stroke-width="1"/>`
      + `<text x="13" y="20.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="12.5" textLength="15" lengthAdjust="spacingAndGlyphs" fill="${ouro}">LA</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Feyenorde: bola preta e, dentro dela, uma bola dividida ao meio, metade vermelha e metade branca
  if (chave === "NL-FEY") return `<circle cx="13" cy="15" r="12.4" fill="#0A0A0A"/><circle cx="13" cy="15" r="9.4" fill="#FFFFFF"/><path d="M13 5.6 A9.4 9.4 0 0 0 13 24.4 Z" fill="${c1 || "#E30613"}"/><circle cx="13" cy="15" r="9.4" fill="none" stroke="#FFFFFF" stroke-width=".4"/>`;
  // Lusa do Canindé: fundo branco com uma cruz verde e o contorno vermelho
  if (chave === "D-PORTUGSP") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    return `<path d="${E}" fill="#FFFFFF"/><path d="M10.6 5 H15.4 V11.4 H21.6 V16.2 H15.4 V24.4 H10.6 V16.2 H4.4 V11.4 H10.6 Z" fill="${c2r || "#00843D"}" stroke="${TINTA}" stroke-width=".35" stroke-linejoin="round"/>`
      + `<path d="${E}" fill="none" stroke="${c1 || "#E2231A"}" stroke-width="${borda * 1.1}" stroke-linejoin="round"/>`;
  }
  // Celta de Vigu: bolinha azul-clara com uma espada vermelha passando por trás e um C branco fininho acompanhando a borda
  if (chave === "ES-CEL") {
    const az = c1 || "#8AC3EE", cx = 13, cy = 15, r = 8.6, rc = 6.9, a0 = 50 * Math.PI / 180, a1 = 310 * Math.PI / 180;
    const p = (a: number) => `${(cx + rc * Math.cos(a)).toFixed(2)} ${(cy - rc * Math.sin(a)).toFixed(2)}`;
    const espada = `<g fill="#D7172F" stroke="${TINTA}" stroke-width=".4" stroke-linejoin="round"><path d="M12.1 5 L13.9 5 L13.9 26.2 L13 28.8 L12.1 26.2 Z"/><rect x="7.6" y="4.2" width="10.8" height="1.6" rx=".6"/><rect x="12.2" y="0.8" width="1.6" height="3.4" rx=".5"/><circle cx="13" cy="0.9" r="1"/></g>`;
    return `${espada}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${az}" stroke="${TINTA}" stroke-width="${borda * 0.7}"/>`
      + `<path d="M${p(a0)} A${rc} ${rc} 0 1 0 ${p(a1)}" fill="none" stroke="#FFFFFF" stroke-width=".9" stroke-linecap="round"/>`;
  }
  // Gerona: bola vermelha; dentro, uma bola listrada de branco e vermelho na diagonal; dentro, um losango xadrez amarelo e vermelho;
  // e no meio do losango, um quadradinho com ondinhas brancas e vermelhas
  if (chave === "ES-GIR") {
    const vm = c1 || "#E30613", cx = 13, cy = 15;
    const listras = `<g clip-path="url(#escGIR)" transform="rotate(-40 ${cx} ${cy})">${Array.from({ length: 12 }, (_, i) => `<rect x="${-3 + i * 3}" y="-6" width="1.5" height="42" fill="${vm}"/>`).join("")}</g>`;
    const n = 6, L = 11, x0 = cx - L / 2, y0 = cy - L / 2, q = L / n;
    const xadrez = Array.from({ length: n * n }, (_, k) => { const i = k % n, j = Math.floor(k / n); return `<rect x="${(x0 + i * q).toFixed(2)}" y="${(y0 + j * q).toFixed(2)}" width="${q.toFixed(2)}" height="${q.toFixed(2)}" fill="${(i + j) % 2 ? vm : "#F2C200"}"/>`; }).join("");
    const Lq = 4.4, xq = cx - Lq / 2, yq = cy - Lq / 2;
    const ondas = [0, 1, 2, 3].map((k) => `<path d="M${xq - .4} ${(yq + .7 + k * 1.05).toFixed(2)} q.55 -.5 1.1 0 t1.1 0 t1.1 0 t1.1 0 t1.1 0" fill="none" stroke="${vm}" stroke-width=".42"/>`).join("");
    return `<defs><clipPath id="escGIR"><circle cx="${cx}" cy="${cy}" r="9.2"/></clipPath><clipPath id="escGIRq"><rect x="${xq}" y="${yq}" width="${Lq}" height="${Lq}"/></clipPath></defs>`
      + `<circle cx="${cx}" cy="${cy}" r="12.4" fill="${vm}" stroke="${TINTA}" stroke-width="${borda * 0.8}"/><circle cx="${cx}" cy="${cy}" r="9.2" fill="#FFFFFF"/>${listras}<circle cx="${cx}" cy="${cy}" r="9.2" fill="none" stroke="${TINTA}" stroke-width=".4"/>`
      + `<g transform="rotate(45 ${cx} ${cy})"><g>${xadrez}</g><rect x="${x0}" y="${y0}" width="${L}" height="${L}" fill="none" stroke="${TINTA}" stroke-width=".4"/></g>`
      + `<rect x="${xq}" y="${yq}" width="${Lq}" height="${Lq}" fill="#FFFFFF"/><g clip-path="url(#escGIRq)">${ondas}</g><rect x="${xq}" y="${yq}" width="${Lq}" height="${Lq}" fill="none" stroke="${TINTA}" stroke-width=".35"/>`;
  }
  // Real Sociedade: uma bola de capotão na frente de uma bandeira tremulando, com listras horizontais nas cores do clube
  if (chave === "ES-RSO") {
    const az = c1 || "#0067B1", cx = 13.6, cy = 18.2, r = 6.2;
    const bola = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#B5743A" stroke="${TINTA}" stroke-width=".55"/>`
      + `<path d="M${cx - r} ${cy} Q${cx} ${cy - r * 0.55} ${cx + r} ${cy} M${cx - r} ${cy} Q${cx} ${cy + r * 0.55} ${cx + r} ${cy} M${cx} ${cy - r} Q${cx - r * 0.5} ${cy} ${cx} ${cy + r} M${cx} ${cy - r} Q${cx + r * 0.5} ${cy} ${cx} ${cy + r}" fill="none" stroke="#5A3418" stroke-width=".45"/>`
      + `<path d="M${cx - r * 0.25} ${cy - r * 0.62} h${r * 0.5} M${cx - r * 0.25} ${cy - r * 0.42} h${r * 0.5}" stroke="#F3E3C8" stroke-width=".4"/><circle cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" r="${r * 0.18}" fill="#ffffff55"/>`;
    return `${bandeiraFlamula([az, "#FFFFFF", az, "#FFFFFF", az], 4.6, 23.6, 3.4, 15.4)}${bola}`;
  }
  // Raio Vallecano: escudo branco com um raio vermelho cruzando na diagonal, um ramo de louro e um quadrado vermelho com duas pás pretas cruzadas
  if (chave === "ES-RAY") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", vm = c2r && c2r !== "#FFFFFF" ? c2r : "#E30613";
    const raio = `<path d="M3.4 3.2 L11.2 10.6 L9.6 11.6 L18.6 19.8 L16.8 20.8 L23.2 27 L13.4 21.4 L15.4 20.4 L6.6 13.6 L8.4 12.6 Z" fill="${vm}" stroke="${TINTA}" stroke-width=".4" stroke-linejoin="round"/>`;
    const pa = `<path d="M-.3 -3.6 H.3 V1.2 H-.3 Z" fill="#0A0A0A"/><path d="M-1.1 1 H1.1 L1 3.2 Q0 4.2 -1 3.2 Z" fill="#0A0A0A"/><path d="M-.9 -4.2 H.9 V-3.4 H-.9 Z" fill="#0A0A0A"/>`;
    const quadrado = `<rect x="15.2" y="3.4" width="7.6" height="7.6" fill="${vm}" stroke="${TINTA}" stroke-width=".4"/><g transform="translate(19 7.2) rotate(40)">${pa}</g><g transform="translate(19 7.2) rotate(-40)">${pa}</g>`;
    return `<defs><clipPath id="escRAY"><path d="${E}"/></clipPath></defs><path d="${E}" fill="#FFFFFF"/><g clip-path="url(#escRAY)">${raio}</g>${quadrado}`
      + `<g transform="translate(7.4 18.6) scale(.55) translate(-13 -15.2)">${ramoOliveira()}</g><path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Elxe: escudo em três faixas (branco em cima, vermelho no meio, azul embaixo), uma casa dourada e o nome em verde
  if (chave === "ES-ELC") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", verde = c2r || "#05642C", ouro = "#E2B53A";
    const casa = `<g fill="${ouro}" stroke="#6B4E12" stroke-width=".4" stroke-linejoin="round"><path d="M7.6 15.2 L13 10.6 L18.4 15.2 Z"/><rect x="8.6" y="15.2" width="8.8" height="6.4"/><rect x="15.4" y="11.2" width="1.4" height="2.6"/></g>`
      + `<rect x="11.9" y="17.6" width="2.2" height="4" fill="#6B4E12"/><rect x="9.6" y="16.4" width="1.6" height="1.6" fill="#6B4E12"/><rect x="14.8" y="16.4" width="1.6" height="1.6" fill="#6B4E12"/>`;
    return `<defs><clipPath id="escELC"><path d="${E}"/></clipPath></defs><g clip-path="url(#escELC)"><rect x="0" y="0" width="26" height="9.4" fill="#FFFFFF"/><rect x="0" y="9.4" width="26" height="9.6" fill="#D7172F"/><rect x="0" y="19" width="26" height="11" fill="#1B4E9B"/></g>`
      + `<text x="13" y="7.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="5.4" letter-spacing=".4" fill="${verde}">${(nome ?? "Elxe").toUpperCase()}</text>${casa}`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Malhorca: bola vermelha com um M amarelo fino que acompanha a curva da bola, e uma coroa amarela encaixada na curvatura de cima
  if (chave === "ES-MLL") {
    const vm = c1 || "#E20613", am = "#F2C200", cx = 13, cy = 17.4, R = 10, rm = 7;
    const P = (r: number, g: number): string => `${(cx + r * Math.cos(g * Math.PI / 180)).toFixed(2)} ${(cy - r * Math.sin(g * Math.PI / 180)).toFixed(2)}`;
    const M = `M${P(rm, 235)} A${rm} ${rm} 0 0 1 ${P(rm, 118)} L${cx} ${(cy + 2.4).toFixed(2)} L${P(rm, 62)} A${rm} ${rm} 0 0 1 ${P(rm, -55)}`;
    const R1 = R + 0.3, R2 = R + 2.1;
    const base = `M${P(R1, 134)} A${R1} ${R1} 0 0 1 ${P(R1, 46)} L${P(R2, 46)} A${R2} ${R2} 0 0 0 ${P(R2, 134)} Z`;
    const pontas = [128, 109, 90, 71, 52].map((g, i) => { const h = i % 2 ? 2.2 : 3.2, b = R2 - 0.2, t = R2 + h, d = 6; return `M${P(b, g - d)} L${P(t, g)} L${P(b, g + d)} Z`; }).join(" ");
    const perolas = [128, 109, 90, 71, 52].map((g, i) => `<circle cx="${P(R2 + (i % 2 ? 2.2 : 3.2) + .3, g).split(" ")[0]}" cy="${P(R2 + (i % 2 ? 2.2 : 3.2) + .3, g).split(" ")[1]}" r=".55" fill="${am}" stroke="#6B4E12" stroke-width=".25"/>`).join("");
    return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${vm}" stroke="${TINTA}" stroke-width="${borda * 0.7}"/><path d="${M}" fill="none" stroke="${am}" stroke-width=".95" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<g fill="${am}" stroke="#6B4E12" stroke-width=".3" stroke-linejoin="round"><path d="${pontas}"/><path d="${base}"/></g>${perolas}`;
  }
  // Deportivo Corunha: um anel branco (a bola) com coroa branca em cima e uma bandeira triangular com cruz roxa entrando no anel
  if (chave === "ES-DEP") {
    const az = c1 || "#0055A4", cx = 13, cy = 17.6, R = 9.4, r = 6.2, roxo = "#6B2A8A";
    const coroa = `<g fill="#FFFFFF" stroke="${TINTA}" stroke-width=".4" stroke-linejoin="round"><path d="M7.4 7.8 L6.6 3.2 L9.4 5.2 L13 1.2 L16.6 5.2 L19.4 3.2 L18.6 7.8 Z"/><rect x="7.2" y="7.2" width="11.6" height="1.6" rx=".5"/></g>`
      + `<g fill="#FFFFFF" stroke="${TINTA}" stroke-width=".3"><circle cx="6.6" cy="3" r=".6"/><circle cx="13" cy="1.1" r=".7"/><circle cx="19.4" cy="3" r=".6"/></g><circle cx="13" cy="5.6" r=".6" fill="${az}"/>`;
    const anel = `<path fill-rule="evenodd" d="M${cx - R} ${cy} a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0 Z M${cx - r} ${cy} a${r} ${r} 0 1 1 ${2 * r} 0 a${r} ${r} 0 1 1 ${-2 * r} 0 Z" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".5"/>`;
    const fundo = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${az}"/>`;
    // a bandeira sai de dentro do anel (passa por trás do lado esquerdo) e se abre para a direita
    const band = `<path d="M5.6 13.4 L22.6 18 L5.6 22.6 Z" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".45" stroke-linejoin="round"/><path d="M8.6 15.4 L15.4 20 M8.6 20.6 L15.4 16" stroke="${roxo}" stroke-width="1.3" stroke-linecap="round"/>`;
    return `${coroa}${fundo}${band}${anel}<path d="M${cx + r * 0.95} ${cy - 1.2} L22.6 18 L${cx + r * 0.95} ${cy + 1.6}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".45" stroke-linejoin="round"/>`;
  }
  // Espanhol: bola vermelha com uma bola listrada de azul e branco na diagonal dentro, e uma coroa dourada encaixada em cima
  if (chave === "ES-ESP") {
    const az = c1 || "#007FC8", cx = 13, cy = 17.4, R = 10, ri = 7.4, am = "#F2C200";
    const P = (r: number, g: number): string => `${(cx + r * Math.cos(g * Math.PI / 180)).toFixed(2)} ${(cy - r * Math.sin(g * Math.PI / 180)).toFixed(2)}`;
    const R1 = R + 0.3, R2 = R + 2.1;
    const base = `M${P(R1, 134)} A${R1} ${R1} 0 0 1 ${P(R1, 46)} L${P(R2, 46)} A${R2} ${R2} 0 0 0 ${P(R2, 134)} Z`;
    const pontas = [128, 109, 90, 71, 52].map((g, i) => { const h = i % 2 ? 2.2 : 3.2, b = R2 - 0.2, t = R2 + h; return `M${P(b, g - 6)} L${P(t, g)} L${P(b, g + 6)} Z`; }).join(" ");
    const perolas = [128, 109, 90, 71, 52].map((g, i) => { const [x, y] = P(R2 + (i % 2 ? 2.2 : 3.2) + .3, g).split(" "); return `<circle cx="${x}" cy="${y}" r=".55" fill="${am}" stroke="#6B4E12" stroke-width=".25"/>`; }).join("");
    const listras = `<g clip-path="url(#escESP)" transform="rotate(-40 ${cx} ${cy})">${Array.from({ length: 12 }, (_, i) => `<rect x="${-4 + i * 3}" y="-6" width="1.5" height="46" fill="${az}"/>`).join("")}</g>`;
    return `<defs><clipPath id="escESP"><circle cx="${cx}" cy="${cy}" r="${ri}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R}" fill="#D7172F" stroke="${TINTA}" stroke-width="${borda * 0.7}"/>`
      + `<circle cx="${cx}" cy="${cy}" r="${ri}" fill="#FFFFFF"/>${listras}<circle cx="${cx}" cy="${cy}" r="${ri}" fill="none" stroke="${TINTA}" stroke-width=".45"/>`
      + `<g fill="${am}" stroke="#6B4E12" stroke-width=".3" stroke-linejoin="round"><path d="${pontas}"/><path d="${base}"/></g>${perolas}`;
  }
  // Getafê: bola azul com um quadrado dentro (à esquerda, cruz amarela no vermelho; à direita, xizinhos brancos no verde)
  // e uma bola de futebol em cima do quadrado, passando da borda da bola azul
  if (chave === "ES-GET") {
    const az = c1 || "#005999", cx = 13, cy = 17.6, R = 10.4, L = 9.6, x0 = cx - L / 2, y0 = cy - L / 2 + .8, m = L / 2;
    const cruz = `<path d="M${x0 + m / 2 - .6} ${y0 + 1.2} h1.2 v${L / 2 - 1.8} h${m / 2 - 1.2} v1.2 h${-(m / 2 - 1.2)} v${L / 2 - 1.8} h-1.2 v${-(L / 2 - 1.8)} h${-(m / 2 - 1.2)} v-1.2 h${m / 2 - 1.2} Z" fill="#F2C200"/>`;
    const xs = [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => { const x = x0 + m + 0.9 + i * 1.4, y = y0 + 1.1 + j * 3.1 + (i % 2) * 1.5; return `<path d="M${x - .45} ${y - .45} L${x + .45} ${y + .45} M${x + .45} ${y - .45} L${x - .45} ${y + .45}" stroke="#FFFFFF" stroke-width=".35" stroke-linecap="round"/>`; })).join("");
    const bx = cx, by = y0 - 5.2, br = 3.4;
    const bola = `<circle cx="${bx}" cy="${by}" r="${br}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".5"/><path d="M${bx} ${by - 1.1} L${bx + 1.05} ${by - .35} L${bx + .65} ${by + .9} H${bx - .65} L${bx - 1.05} ${by - .35} Z" fill="${TINTA}"/>`
      + `<path d="M${bx} ${by - 1.1} V${by - br} M${bx + 1.05} ${by - .35} L${bx + br} ${by - 1} M${bx + .65} ${by + .9} L${bx + 1.8} ${by + 2.7} M${bx - .65} ${by + .9} L${bx - 1.8} ${by + 2.7} M${bx - 1.05} ${by - .35} L${bx - br} ${by - 1}" stroke="${TINTA}" stroke-width=".35"/>`;
    return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${az}" stroke="${TINTA}" stroke-width="${borda * 0.7}"/>`
      + `<rect x="${x0}" y="${y0}" width="${m}" height="${L}" fill="#D7172F"/>${cruz}<rect x="${x0 + m}" y="${y0}" width="${m}" height="${L}" fill="#1E8A3E"/>${xs}`
      + `<rect x="${x0}" y="${y0}" width="${L}" height="${L}" fill="none" stroke="#FFFFFF" stroke-width=".6"/>${bola}`;
  }
  // Eibarra: triângulo branco fino de cabeça para baixo com um X vermelho, uma faixa azul acompanhando a lateral direita e uma bola dourada em cima
  if (chave === "ES-EIB") {
    const az = c1 || "#003DA5", T0 = [6.6, 9.2], T1 = [19.4, 9.2], T2 = [13, 29];
    const tri = `M${T0[0]} ${T0[1]} H${T1[0]} L${T2[0]} ${T2[1]} Z`;
    const faixa = `M${T1[0]} ${T1[1]} L${T1[0] + 2.2} ${T1[1]} L${T2[0] + .9} ${T2[1] - .2} L${T2[0]} ${T2[1]} Z`;
    const bx = 13, by = 5.4, br = 3.6;
    const bola = `<circle cx="${bx}" cy="${by}" r="${br}" fill="#E2B53A" stroke="#6B4E12" stroke-width=".45"/><path d="M${bx} ${by - 1.2} L${bx + 1.15} ${by - .4} L${bx + .7} ${by + 1} H${bx - .7} L${bx - 1.15} ${by - .4} Z" fill="#8A6414"/>`
      + `<path d="M${bx} ${by - 1.2} V${by - br} M${bx + 1.15} ${by - .4} L${bx + br} ${by - 1.1} M${bx + .7} ${by + 1} L${bx + 2} ${by + 2.9} M${bx - .7} ${by + 1} L${bx - 2} ${by + 2.9} M${bx - 1.15} ${by - .4} L${bx - br} ${by - 1.1}" stroke="#6B4E12" stroke-width=".35"/>`;
    return `<defs><clipPath id="escEIB"><path d="${tri}"/></clipPath></defs><path d="${tri}" fill="#FFFFFF"/>`
      + `<g clip-path="url(#escEIB)"><path d="M6.6 9.2 L19.4 28 M19.4 9.2 L6.6 28" stroke="#D7172F" stroke-width="1.8"/></g>`
      + `<path d="${tri}" fill="none" stroke="${TINTA}" stroke-width=".6" stroke-linejoin="round"/><path d="${faixa}" fill="${az}" stroke="${TINTA}" stroke-width=".4" stroke-linejoin="round"/>${bola}`;
  }
  // Levantino: topo preto, listras nas cores do clube, uma faixa na diagonal com o nome; contorno dourado embaixo e preto em cima
  if (chave === "ES-LEV") {
    const E = "M1.4 1.4 H24.6 V14 Q24.6 23.8 13 28.6 Q1.4 23.8 1.4 14 Z", gr = c1 || "#B4053F", az = c2r || "#004F9F", ouro = "#D4A537";
    const listras = Array.from({ length: 7 }, (_, k) => `<rect x="${(k * 26 / 7).toFixed(2)}" y="0" width="${(26 / 7 + .05).toFixed(2)}" height="30" fill="${k % 2 ? az : gr}"/>`).join("");
    return `<defs><clipPath id="escLEV"><path d="${E}"/></clipPath></defs><g clip-path="url(#escLEV)">${listras}<rect x="0" y="0" width="26" height="6.2" fill="#0A0A0A"/><rect x="0" y="6.2" width="26" height=".5" fill="${ouro}"/>`
      + `<g transform="rotate(-32 13 16.6)"><rect x="-4" y="14.4" width="34" height="4.4" fill="#FFFFFF" stroke="${ouro}" stroke-width=".4"/><text x="13" y="17.85" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.2" textLength="16.4" lengthAdjust="spacingAndGlyphs" fill="${gr}">${(nome ?? "Levantino").toUpperCase()}</text></g></g>`
      + `<path d="${E}" fill="none" stroke="${ouro}" stroke-width="${borda}" stroke-linejoin="round"/><path d="M1.4 14 V1.4 H24.6 V14" fill="none" stroke="#0A0A0A" stroke-width="${borda}" stroke-linejoin="round"/>`;
  }
  // Andorra Pirenaica: bola azul, dourada, vermelha e azul por dentro, com três "A" finos, grandes e bem abertos, um dentro da perna do outro
  if (chave === "ES-AND") {
    const az = c1 || "#0037A5", ouro = c2r || "#FEDF00", cx = 13, cy = 15;
    const A = (ax: number, ay: number, w: number, h: number) => `<path d="M${ax - w / 2} ${ay + h} L${ax} ${ay} L${ax + w / 2} ${ay + h} M${ax - w * 0.2} ${ay + h * 0.6} H${ax + w * 0.2}" fill="none" stroke="#FFFFFF" stroke-width=".55" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<defs><clipPath id="escAND"><circle cx="${cx}" cy="${cy}" r="7.9"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="12.4" fill="${az}" stroke="${TINTA}" stroke-width="${borda * 0.7}"/><circle cx="${cx}" cy="${cy}" r="10.7" fill="${ouro}"/><circle cx="${cx}" cy="${cy}" r="9.3" fill="#D7172F"/><circle cx="${cx}" cy="${cy}" r="7.9" fill="${az}"/>`
      + `<g clip-path="url(#escAND)">${A(10.2, 8.2, 11.6, 13.4)}${A(13, 10.4, 10.6, 11.2)}${A(15.8, 12.6, 9.4, 9)}</g>`;
  }
  // Hamburguês: um quadrado com um losango azul e, dentro dele, um losango xadrez preto e branco
  if (chave === "DE-HSV") {
    const az = c2r && c2r !== "#FFFFFF" ? c2r : "#0A3F86", cx = 13, cy = 15;
    const los = (r: number) => `M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy} Z`;
    const q = 4.2;
    const xadrez = `<g transform="rotate(45 ${cx} ${cy})"><rect x="${cx - q}" y="${cy - q}" width="${q}" height="${q}" fill="#0A0A0A"/><rect x="${cx}" y="${cy - q}" width="${q}" height="${q}" fill="#FFFFFF"/><rect x="${cx - q}" y="${cy}" width="${q}" height="${q}" fill="#FFFFFF"/><rect x="${cx}" y="${cy}" width="${q}" height="${q}" fill="#0A0A0A"/><rect x="${cx - q}" y="${cy - q}" width="${2 * q}" height="${2 * q}" fill="none" stroke="${TINTA}" stroke-width=".35"/></g>`;
    return `<rect x="1.6" y="2.6" width="22.8" height="22.8" rx="1.2" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.8}"/><path d="${los(10.6)}" fill="${az}" stroke="${TINTA}" stroke-width=".45" stroke-linejoin="round" transform="translate(0 -1)"/><g transform="translate(0 -1)">${xadrez}</g>`;
  }
  // Estugarda: escudo branco com contorno vermelho, 1893 em vermelho em cima e, embaixo, um escudinho amarelo
  // acompanhando o formato, com três cobras pretas bem finas
  if (chave === "DE-VFB") {
    const E = "M1.6 1.6 H24.4 V14 Q24.4 23.6 13 28.4 Q1.6 23.6 1.6 14 Z", vm = c2r && c2r !== "#FFFFFF" ? c2r : "#E32219";
    const I = "M5.2 11.4 H20.8 V15.6 Q20.8 22 13 25.4 Q5.2 22 5.2 15.6 Z";
    const cobra = (y: number) => `<path d="M7.2 ${y} q1.1 -1.2 2.2 0 t2.2 0 t2.2 0 t2.2 0 t1.6 -.4" fill="none" stroke="#0A0A0A" stroke-width=".6" stroke-linecap="round"/><ellipse cx="18.3" cy="${y - .45}" rx="1" ry=".62" fill="#0A0A0A"/><path d="M19.2 ${y - .45} l.7 -.25 M19.2 ${y - .45} l.7 .25" stroke="#D7172F" stroke-width=".18"/>`;
    return `<path d="${E}" fill="#FFFFFF"/><text x="13" y="8.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="5.6" letter-spacing=".3" fill="${vm}">1893</text>`
      + `<path d="${I}" fill="#F2C200" stroke="${TINTA}" stroke-width=".45"/>${cobra(14.2)}${cobra(17.4)}${cobra(20.6)}`
      + `<path d="${E}" fill="none" stroke="${vm}" stroke-width="${borda * 1.1}" stroke-linejoin="round"/>`;
  }
  // Mônaco Principesco: escudo magrinho listrado de vermelho e branco, com uma coroa amarela em cima
  if (chave === "FR-ASM") {
    const vm = c1 || "#E31B23", E = "M6 9.2 H20 V17.6 Q20 25 13 29 Q6 25 6 17.6 Z";
    const listras = Array.from({ length: 5 }, (_, k) => `<rect x="${(6 + k * 2.8).toFixed(2)}" y="9" width="2.85" height="21" fill="${k % 2 ? "#FFFFFF" : vm}"/>`).join("");
    const coroa = `<g fill="#F2C200" stroke="#6B4E12" stroke-width=".4" stroke-linejoin="round"><path d="M7.2 8 L6.4 3.4 L9.4 5.4 L13 1.6 L16.6 5.4 L19.6 3.4 L18.8 8 Z"/><rect x="7" y="7.4" width="12" height="1.4" rx=".4"/><circle cx="6.4" cy="3.2" r=".6"/><circle cx="13" cy="1.5" r=".7"/><circle cx="19.6" cy="3.2" r=".6"/></g><circle cx="13" cy="5.8" r=".55" fill="#D7172F"/>`;
    return `${coroa}<defs><clipPath id="escASM"><path d="${E}"/></clipPath></defs><g clip-path="url(#escASM)">${listras}</g><path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>`;
  }
  // Vovô Alvinegro: escudo todo preto com três listras brancas bem fininhas embaixo, uma faixa branca na diagonal e,
  // em cima da faixa (sem as listras), cinco estrelinhas brancas
  if (chave === "CEA") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    const estrela = (x: number, y: number, r: number) => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; return `${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`; }).join(" ")}" fill="#FFFFFF"/>`;
    const est = [[4.6, 4.4], [8.4, 3.6], [12.2, 3.2], [5.6, 8.2], [9.6, 7]].map(([x, y]) => estrela(x, y, 1.15)).join("");
    return `<defs><clipPath id="escCEA"><path d="${E}"/></clipPath><clipPath id="escCEAb"><path d="M0 17.6 L26 5.4 V30 H0 Z"/></clipPath></defs><path d="${E}" fill="#0A0A0A"/>`
      + `<g clip-path="url(#escCEA)"><g clip-path="url(#escCEAb)">${[8.2, 13, 17.8].map((x) => `<rect x="${x - .3}" y="0" width=".6" height="30" fill="#FFFFFF"/>`).join("")}</g>`
      + `<path d="M-1 14.6 L27 1.6 L27 5.2 L-1 18.2 Z" fill="#FFFFFF"/></g>${est}<path d="${E}" fill="none" stroke="#5A5A5A" stroke-width="${borda * 0.7}"/>`;
  }
  // Santos: escudo com uma faixa diagonal; embaixo dela, 11 listras (branca, preta, branca...); em cima, uma bola de basquete;
  // e uma coroinha em cima do escudo, do lado de fora
  if (chave === "SAN") {
    const E = "M3.4 7.6 H22.6 V17.4 Q22.6 25.4 13 29 Q3.4 25.4 3.4 17.4 Z", w = 19.2 / 11;
    const listras = Array.from({ length: 11 }, (_, k) => `<rect x="${(3.4 + k * w).toFixed(2)}" y="7" width="${(w + .04).toFixed(2)}" height="23" fill="${k % 2 ? "#0A0A0A" : "#FFFFFF"}"/>`).join("");
    const bx = 8.4, by = 11.2, br = 2.6;
    const basquete = `<circle cx="${bx}" cy="${by}" r="${br}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".45"/><path d="M${bx - br} ${by} H${bx + br} M${bx} ${by - br} V${by + br} M${bx - 1.8} ${by - 1.9} Q${bx - .7} ${by} ${bx - 1.8} ${by + 1.9} M${bx + 1.8} ${by - 1.9} Q${bx + .7} ${by} ${bx + 1.8} ${by + 1.9}" fill="none" stroke="${TINTA}" stroke-width=".3"/>`;
    const coroa = `<g fill="#FFFFFF" stroke="${TINTA}" stroke-width=".45" stroke-linejoin="round"><path d="M8.4 6.6 L7.6 2.6 L10.2 4.4 L13 1.2 L15.8 4.4 L18.4 2.6 L17.6 6.6 Z"/><circle cx="7.6" cy="2.4" r=".55"/><circle cx="13" cy="1.1" r=".6"/><circle cx="18.4" cy="2.4" r=".55"/></g>`;
    return `${coroa}<defs><clipPath id="escSAN"><path d="${E}"/></clipPath></defs><path d="${E}" fill="#FFFFFF"/><g clip-path="url(#escSAN)"><g clip-path="url(#escSANb)">${listras}</g><path d="M2 21.4 L24 9.6 L24 12.6 L2 24.4 Z" fill="#0A0A0A"/></g>`
      + `<defs><clipPath id="escSANb"><path d="M2 22.9 L24 11.1 V30 H2 Z"/></clipPath></defs>${basquete}<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Cobra Coral do Recife: uma cobra coral enrolada em S, listrada de vermelho, preto e branco, com a cabeça erguida e a língua de fora
  if (chave === "C-SCR") {
    const corpo = "M5.6 25.4 Q2.6 22 6.2 19.8 Q10.4 17.6 15.4 19.6 Q21 21.8 21.6 17.2 Q22 13 17.2 12.6 Q12 12.4 9.8 11.4 Q7.4 10 8.8 7.6";
    const listras = (cor: string, off: number) => `<path d="${corpo}" fill="none" stroke="${cor}" stroke-width="3.4" stroke-dasharray="1.3 4.6" stroke-dashoffset="${off}"/>`;
    return `<path d="${corpo}" fill="none" stroke="${TINTA}" stroke-width="4.4" stroke-linecap="round"/><path d="${corpo}" fill="none" stroke="#E2231A" stroke-width="3.4" stroke-linecap="round"/>`
      + listras("#0A0A0A", 0) + listras("#FFFFFF", -1.3) + listras("#0A0A0A", -2.6)
      + `<path d="M8.4 8.2 Q7 6.4 8.6 4.6 Q10.4 3.2 12.6 4 Q13.6 4.8 12.8 6 Q11.6 7.4 10 8 Z" fill="#E2231A" stroke="${TINTA}" stroke-width=".5" stroke-linejoin="round"/>`
      + `<path d="M8.4 5.6 Q9.6 4.6 11 4.8" fill="none" stroke="#0A0A0A" stroke-width=".9"/><circle cx="11.4" cy="5.2" r=".42" fill="#FFFFFF"/><circle cx="11.5" cy="5.2" r=".2" fill="#0A0A0A"/>`
      + `<path d="M12.8 5.6 L14.6 6.2 M14.6 6.2 L15.4 5.6 M14.6 6.2 L15.3 6.9" fill="none" stroke="#D7172F" stroke-width=".3" stroke-linecap="round"/>`
      + `<path d="M5.6 25.4 Q4.4 26.6 3 26.4" fill="none" stroke="${TINTA}" stroke-width="1.2" stroke-linecap="round"/>`;
  }
  // Locomotiva Grená: uma bola achatada grená com contorno branco e LOC em branco ocupando quase toda a largura
  if (chave === "C-FER") {
    const gr = c1 || "#8B1A1A";
    return `<ellipse cx="13" cy="15" rx="12.4" ry="8.8" fill="${TINTA}"/><ellipse cx="13" cy="15" rx="11.6" ry="8" fill="${gr}" stroke="#FFFFFF" stroke-width="1"/>`
      + `<ellipse cx="13" cy="15" rx="9.8" ry="6.4" fill="none" stroke="#FFFFFF" stroke-width=".35"/>`
      + `<text x="13" y="18.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="10" textLength="17.6" lengthAdjust="spacingAndGlyphs" fill="#FFFFFF">LOC</text>`;
  }
  // Palermô FC: escudo dividido na diagonal, rosa e preto, com uma águia dourada voando no meio
  if (chave === "I2-PAL") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    return `<defs><clipPath id="escPLM"><path d="${E}"/></clipPath></defs><g clip-path="url(#escPLM)"><rect width="26" height="30" fill="#F4A6C6"/><path d="M26 0 V30 H0 Z" fill="#0A0A0A"/></g>`
      + `<g transform="translate(13 14.6) scale(.96) translate(-13 -7.4)">${aguiaAberta("#E2B53A", "#5A3E0E")}</g>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Monza Brianzola: escudo todo vermelho, três sinais de mais brancos em cima e uma espada branca de ponta para baixo
  if (chave === "IT-MON") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", vm = c1 || "#E30613";
    const mais = (x: number, y: number) => `<path d="M${x - .55} ${y - 1.9} h1.1 v1.35 h1.35 v1.1 h-1.35 v1.35 h-1.1 v-1.35 h-1.35 v-1.1 h1.35 Z" fill="#FFFFFF"/>`;
    const espada = `<g fill="#FFFFFF" stroke="${TINTA}" stroke-width=".35" stroke-linejoin="round"><rect x="12.3" y="7.4" width="1.4" height="3.2" rx=".4"/><circle cx="13" cy="7.2" r=".9"/><rect x="8.6" y="10.4" width="8.8" height="1.4" rx=".6"/><path d="M12.1 11.8 H13.9 V23.6 L13 26.4 L12.1 23.6 Z"/></g>`;
    return `<path d="${E}" fill="${vm}"/>${mais(6.4, 5.4)}${mais(13, 3.8)}${mais(19.6, 5.4)}${espada}<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Sassuolo Neroverde: embaixo e no canto de cima à direita, listras pretas e verdes; no meio, uma faixa verde com o nome;
  // no canto de cima à esquerda, branco com dois girassóis brancos (contornados)
  if (chave === "IT-SAS") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", vd = "#00A752";
    const listras = (x0: number, x1: number, y0: number, y1: number) => { const n = Math.round((x1 - x0) / 2.4); const w = (x1 - x0) / n; return Array.from({ length: n }, (_, k) => `<rect x="${(x0 + k * w).toFixed(2)}" y="${y0}" width="${(w + .03).toFixed(2)}" height="${y1 - y0}" fill="${k % 2 ? vd : "#0A0A0A"}"/>`).join(""); };
    const girassol = (x: number, y: number, r: number) => `<g fill="#FFFFFF" stroke="#7A7A7A" stroke-width=".25">${Array.from({ length: 10 }, (_, i) => { const g = i * 36; return `<ellipse cx="${x}" cy="${y - r * .78}" rx="${r * .26}" ry="${r * .5}" transform="rotate(${g} ${x} ${y})"/>`; }).join("")}<circle cx="${x}" cy="${y}" r="${r * .42}" stroke="#5A5A5A"/></g><circle cx="${x}" cy="${y}" r="${r * .2}" fill="none" stroke="#9A9A9A" stroke-width=".2"/>`;
    return `<defs><clipPath id="escSAS"><path d="${E}"/></clipPath></defs><g clip-path="url(#escSAS)">${listras(0, 26, 15.6, 30)}<rect x="0" y="0" width="13" height="11.6" fill="#FFFFFF"/>${listras(13, 26, 0, 11.6)}`
      + `<rect x="0" y="11.2" width="26" height="4.6" fill="${vd}" stroke="${TINTA}" stroke-width=".35"/></g>`
      + `${girassol(5.2, 5.4, 2.1)}${girassol(9.6, 8.4, 1.8)}`
      + `<text x="13" y="14.75" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.5" textLength="18" lengthAdjust="spacingAndGlyphs" fill="#FFFFFF">SASSUOLO</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Parmesão: escudo dividido ao meio; à esquerda, branco com uma cruz preta; à direita, listras amarelas e azuis
  if (chave === "IT-PAR") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    const listras = Array.from({ length: 5 }, (_, k) => `<rect x="${(13 + k * 2.6).toFixed(2)}" y="0" width="2.64" height="30" fill="${k % 2 ? "#1B4E9B" : "#F2C200"}"/>`).join("");
    return `<defs><clipPath id="escPAR"><path d="${E}"/></clipPath></defs><g clip-path="url(#escPAR)"><rect width="13" height="30" fill="#FFFFFF"/>${listras}</g>`
      + `<path d="M6 5 H8 V10.4 H11.2 V12.4 H8 V22 H6 V12.4 H2.8 V10.4 H6 Z" fill="#0A0A0A"/><path d="M13 1 V28.6" stroke="${TINTA}" stroke-width=".5"/>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Friburgo: um oval cortado na diagonal; em cima e à esquerda, branco com a cabeça de um urubu preta; embaixo e à direita, preto com um F branco bem fino
  if (chave === "DE-SCF") {
    const cx = 13, cy = 15, rx = 10.4, ry = 13;
    const urubu = `<g fill="#0A0A0A"><path d="M5.2 18.4 Q6.4 14.4 7.8 12.2 Q8.6 9.4 10.4 8 Q12 7 13 8 Q13.6 8.6 13.4 9.4 Q15 9.4 15.6 10.8 Q15.7 12 14.8 12.2 Q14.9 11.2 14.2 11 Q13.6 11.2 13 11 Q12 11.6 11 11.6 Q9.8 12.8 9.6 14.6 Q9.3 16.8 8.6 18.4 Z"/>`
      + `<path d="M3.4 20.2 L4.2 17.8 L5 19 L5.6 16.8 L6.6 18.6 L7.4 16.6 L8.2 18.6 L9.2 17 L9.4 18.8 L10.4 18 L10 20 Z"/></g><circle cx="11.8" cy="8.7" r=".42" fill="#FFFFFF"/>`;
    return `<defs><clipPath id="escSCF"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs><g clip-path="url(#escSCF)"><rect width="26" height="30" fill="#FFFFFF"/><path d="M26 8.6 V30 H0 V26.4 Z" fill="#0A0A0A"/></g>`
      + `${urubu}<text x="17.6" y="25.6" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="300" font-size="8.4" fill="#FFFFFF">F</text>`
      + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#5A5A5A" stroke-width="${borda * 0.7}"/>`;
  }
  // Gênova Grifone: escudo retangular com contorno dourado; em cima, uma faixa achatada branca com a cruz vermelha;
  // embaixo, metade vermelha e metade azul, com um grifo dourado em pé segurando uma bolinha
  if (chave === "IT-GEN") {
    const ouro = "#E2B53A", tr = "#6B4E12", E = "M2.2 2 H23.8 V24.4 Q23.8 27.4 13 28.8 Q2.2 27.4 2.2 24.4 Z";
    const grifo = `<g fill="${ouro}" stroke="${tr}" stroke-width=".35" stroke-linejoin="round">`
      + `<path d="M14.2 14.8 Q17.4 12 20.6 11.6 Q19.6 12.8 20.4 13.2 Q19 13.8 19.8 14.4 Q18.2 14.8 18.6 15.6 Q16.8 16 15.4 17 Z"/>`
      + `<path d="M10.8 12.6 Q9.6 12.4 9.2 11.6 Q9.4 10.8 10.4 11 Q11.2 9.8 12.6 10.2 L13.4 9.2 L13.6 10.6 Q13.8 10.8 13.8 12 Q15.2 13.6 15.4 16 Q15.8 18.4 15 20 L16.2 23.6 L14.8 23.6 L14 21.2 L13.4 23.6 L12 23.6 L12.4 20.6 Q11.4 19.4 11.6 17.6 L10 17.4 Q9.6 16.6 10.4 16.4 L11.8 16.4 Q12.4 14.6 11.6 13.4 Q11 13 10.6 12.4 Z"/>`
      + `<path d="M15.6 21 Q17.6 21.4 17.8 23.4 Q17 22 15.6 22.2 Z"/></g><circle cx="12.3" cy="11.3" r=".3" fill="#0A0A0A"/>`
      + `<circle cx="9.2" cy="17" r="1.2" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".35"/><path d="M8.6 16.6 L9.2 16.2 L9.8 16.6 L9.6 17.4 H8.8 Z" fill="#0A0A0A"/>`;
    return `<defs><clipPath id="escGEN"><path d="${E}"/></clipPath></defs><g clip-path="url(#escGEN)"><rect x="0" y="0" width="13" height="30" fill="${c1 || "#A2001D"}"/><rect x="13" y="0" width="13" height="30" fill="#0A2A66"/>`
      + `<rect x="0" y="0" width="26" height="7.6" fill="#FFFFFF"/><rect x="11.8" y="0" width="2.4" height="7.6" fill="#D7172F"/><rect x="0" y="3.9" width="26" height="1.9" fill="#D7172F"/><rect x="0" y="7.6" width="26" height=".6" fill="${ouro}"/></g>`
      + `${grifo}<path d="${E}" fill="none" stroke="${ouro}" stroke-width="${borda}" stroke-linejoin="round"/>`;
  }
  // Bolonha: um oval; à esquerda, branco com uma cruz vermelha contornada de azul; à direita, listras verticais finas vermelhas e azuis
  if (chave === "IT-BOL") {
    const vm = c1 || "#A21C26", az = c2r || "#1A2F48", cx = 13, cy = 15, rx = 10.4, ry = 13;
    const listras = Array.from({ length: 10 }, (_, k) => `<rect x="${(13 + k * 1.1).toFixed(2)}" y="0" width="1.13" height="30" fill="${k % 2 ? az : vm}"/>`).join("");
    const cruz = `<path d="M5.9 2 H8.1 V13.9 H13 V16.1 H8.1 V28 H5.9 V16.1 H0 V13.9 H5.9 Z" fill="${vm}" stroke="${az}" stroke-width=".6" stroke-linejoin="round"/>`;
    return `<defs><clipPath id="escBOL"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs><g clip-path="url(#escBOL)"><rect width="13" height="30" fill="#FFFFFF"/>${cruz}${listras}<rect x="12.8" y="0" width=".4" height="30" fill="${TINTA}"/></g>`
      + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Udinense: bola cinza com uma coroa de louros dourada em volta, um quadrado branco no meio e um V preto de cabeça para baixo
  if (chave === "IT-UDI") {
    const cx = 13, cy = 15.4, R = 8.6, rl = 10.8;
    const folhas = [-1, 1].map((lado) => Array.from({ length: 10 }, (_, i) => {
      const a = (-68 + i * 15.5) * Math.PI / 180, x = cx + lado * rl * Math.cos(a), y = cy - rl * Math.sin(a);
      const ang = Math.atan2(-Math.cos(a), -lado * Math.sin(a)) * 180 / Math.PI + lado * 18;
      return `<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="1.45" ry=".6" transform="rotate(${ang.toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})" fill="#E2B53A" stroke="#6B4E12" stroke-width=".22"/>`;
    }).join("")).join("");
    const q = 9.2;
    return `${folhas}<circle cx="${cx}" cy="${cy}" r="${R}" fill="#9AA0A6" stroke="${TINTA}" stroke-width=".6"/>`
      + `<rect x="${cx - q / 2}" y="${cy - q / 2}" width="${q}" height="${q}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".4"/>`
      + `<path d="M${cx - 3.2} ${cy + 3.2} L${cx} ${cy - 3} L${cx + 3.2} ${cy + 3.2}" fill="none" stroke="#0A0A0A" stroke-width="1.5" stroke-linejoin="miter"/>`;
  }
  // Lece: escudo azul com contorno dourado fininho, o nome em cima grifado por duas linhas finas (amarela e vermelha)
  // e, embaixo, a silhueta delicada de uma árvore dourada
  if (chave === "IT-LEC") {
    const E = "M1.6 1.6 H24.4 V14 Q24.4 23.6 13 28.4 Q1.6 23.6 1.6 14 Z", ouro = "#E2B53A";
    const arvore = `<g fill="none" stroke="${ouro}" stroke-linecap="round" stroke-linejoin="round"><path d="M13 25 V17.4 M13 19.6 Q11.4 18.4 10.2 16.4 M13 18.8 Q14.8 17.6 15.8 15.6 M13 17.4 Q12.6 15.6 12 14.4 M13 17.4 Q13.6 15.8 14.2 14.4 M11.2 17.4 Q10 17.2 9 16.6 M14.8 17 Q15.8 16.8 16.8 16.4" stroke-width=".5"/><path d="M10.6 25 Q13 24.2 15.4 25" stroke-width=".45"/></g>`
      + `<g fill="${ouro}">${[[10, 15.8, 1.5], [9, 16.6, 1.1], [12, 14, 1.4], [14.2, 14, 1.4], [15.8, 15.4, 1.5], [16.9, 16.3, 1.1], [13, 13.2, 1.3], [11, 14.8, 1.1], [15, 14.6, 1.1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
    return `<path d="${E}" fill="${c2r === "#E30613" ? "#1B4E9B" : "#1B4E9B"}"/>`
      + `<text x="13" y="9.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="6" letter-spacing=".5" fill="#FFFFFF">${(nome ?? "Lece").toUpperCase()}</text>`
      + `<path d="M6.4 10.8 H19.6" stroke="${c1 || "#FFE200"}" stroke-width=".45"/><path d="M6.4 11.7 H19.6" stroke="${c2r || "#E30613"}" stroke-width=".45"/>`
      + `<g transform="translate(13 25) scale(.92) translate(-13 -23.6)">${arvore}</g><path d="${E}" fill="none" stroke="${ouro}" stroke-width=".6" stroke-linejoin="round"/>`;
  }
  // Cálhari: escudo metade vermelha e metade azul, com gradiente na divisão; dentro, um escudo branco com uma cruz fininha
  // (de traços quase curvos, sem tocar as bordas) e uma carinha feliz azul-marinho em cada quadrante; o nome em cima
  if (chave === "IT-CAG") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", I = "M5 7.6 H21 V15.4 Q21 22 13 25.6 Q5 22 5 15.4 Z", nv = "#0B1F4D";
    const cara = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="1.55" fill="none" stroke="${nv}" stroke-width=".35"/><circle cx="${x - .5}" cy="${y - .35}" r=".2" fill="${nv}"/><circle cx="${x + .5}" cy="${y - .35}" r=".2" fill="${nv}"/><path d="M${x - .75} ${y + .3} Q${x} ${y + 1} ${x + .75} ${y + .3}" fill="none" stroke="${nv}" stroke-width=".3" stroke-linecap="round"/>`;
    return `<defs><linearGradient id="gCAG" x1="0" x2="1"><stop offset="0" stop-color="${c1 || "#A6192E"}"/><stop offset=".42" stop-color="${c1 || "#A6192E"}"/><stop offset=".58" stop-color="#0B2A6B"/><stop offset="1" stop-color="#0B2A6B"/></linearGradient></defs>`
      + `<path d="${E}" fill="url(#gCAG)"/><path d="${I}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".35"/>`
      + `<path d="M13 9.4 Q12.7 15.6 13 23.4 M6.8 14.4 Q13 14.1 19.2 14.4" fill="none" stroke="${nv}" stroke-width=".45" stroke-linecap="round"/>`
      + `${cara(9.2, 11.3)}${cara(16.8, 11.3)}${cara(9.6, 17.6)}${cara(16.4, 17.6)}`
      + `<text x="13" y="6.2" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.8" letter-spacing=".4" fill="#FFFFFF">${(nome ?? "Cálhari").toUpperCase()}</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Modéna FC: um passarinho amarelo de perfil, em pé, de asas fechadas, com contorno azul, e o nome embaixo
  if (chave === "I2-MOD") {
    const am = "#FFD200", az = "#1B4E9B";
    const passaro = `<g stroke="${az}" stroke-width=".7" stroke-linejoin="round" stroke-linecap="round">`
      + `<path d="M10.4 18.6 L8.4 21.4 L7.2 21 L9.2 18" fill="${am}"/>`
      + `<path d="M9.4 13 Q9.2 9.4 11.8 8 Q14.6 6.8 16.4 8.8 Q17.2 9.8 17 11 Q18.6 13.2 18 16 Q17.2 19.2 13.8 19.6 Q11 19.8 10 18 Q9.2 16 9.6 14 Z" fill="${am}"/>`
      + `<path d="M17 9.6 L19.4 10.2 L17.2 11.2 Z" fill="#F28C1E"/>`
      + `<path d="M11.2 13.6 Q13.6 12.6 16 14.6 Q15.6 17.4 13 18 Q11.4 17.4 11.2 13.6 Z" fill="#F2C200"/>`
      + `<path d="M13 19.6 L12.6 22.4 M15.2 19.4 L15.4 22.4 M11.8 22.4 H13.4 M14.6 22.4 H16.2" fill="none" stroke-width=".55"/></g>`
      + `<circle cx="15.4" cy="9.8" r=".55" fill="${az}"/>`;
    return `${passaro}<text x="13" y="26.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.6" textLength="16" lengthAdjust="spacingAndGlyphs" fill="${am}" stroke="${az}" stroke-width=".5" paint-order="stroke">${(nome ?? "Modéna FC").toUpperCase()}</text>`;
  }
  // Gladebaque: o mesmo formato redondo, listrado na vertical em preto e branco, contorno preto e um B preto
  // bem grande com contorno branco
  if (chave === "DE-BMG") {
    const E = FORMAS[1];
    const listras = Array.from({ length: 9 }, (_, k) => `<rect x="${(1 + k * 24 / 9).toFixed(2)}" y="0" width="${(24 / 9 + .04).toFixed(2)}" height="30" fill="${k % 2 ? "#0A0A0A" : "#FFFFFF"}"/>`).join("");
    return `<defs><clipPath id="escBMG"><path d="${E}"/></clipPath></defs><g clip-path="url(#escBMG)">${listras}</g>`
      + `<text x="13" y="22.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Black, sans-serif" font-weight="900" font-size="19" fill="#0A0A0A" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round" paint-order="stroke">B</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Hanôver 96: uma bola verde com um 96 preto dentro
  if (chave === "G2-H96") {
    return `<circle cx="13" cy="15" r="12" fill="#00873E" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`
      + `<text x="13" y="20.2" text-anchor="middle" font-family="Big Shoulders Display, Arial Black, sans-serif" font-weight="900" font-size="14" fill="#0A0A0A">96</text>`;
  }
  // Schalque 04: bola branca, bola azul dentro, outra bola branca dentro dela e, no meio, um losango azul sem contorno
  // com um S em cima e o 0 e o 4 encaixadinhos embaixo
  if (chave === "DE-S04") {
    const az = "#004D9D", F = `font-family="Big Shoulders Display, Arial Black, sans-serif" font-weight="900" fill="#FFFFFF" text-anchor="middle"`;
    return `<circle cx="13" cy="15" r="12.4" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.7}"/><circle cx="13" cy="15" r="11" fill="${az}"/><circle cx="13" cy="15" r="9.3" fill="#FFFFFF"/>`
      + `<path d="M13 6.4 L21.2 15 L13 23.6 L4.8 15 Z" fill="${az}"/>`
      + `<text x="13" y="14.6" ${F} font-size="7">S</text>`
      + `<text x="11.1" y="20" ${F} font-size="4.8">0</text><text x="14.9" y="20" ${F} font-size="4.8">4</text>`;
  }
  // Augsburgo: escudo dividido no meio, vermelho de um lado e branco do outro, com um vaso dourado e uma planta verde saindo
  if (chave === "DE-AUG") {
    const E = FORMAS[8], vm = c1 || "#BA3733", ouro = "#D9A82E", vd = "#2E8B3A";
    const planta = `<g fill="${vd}" stroke="#1E5E27" stroke-width=".3" stroke-linejoin="round">`
      + `<path d="M13 15.2 Q12.6 11 13 6.6 Q13.5 11 13 15.2 Z"/>`
      + `<path d="M12.9 13.6 Q9.8 12.6 8.6 9.2 Q11.6 10 12.9 13.6 Z"/><path d="M13.1 13.6 Q16.2 12.6 17.4 9.2 Q14.4 10 13.1 13.6 Z"/>`
      + `<path d="M12.9 11 Q10.6 9.6 10.4 7 Q12.4 8.4 12.9 11 Z"/><path d="M13.1 11 Q15.4 9.6 15.6 7 Q13.6 8.4 13.1 11 Z"/></g>`;
    const vaso = `<g fill="${ouro}" stroke="#8A6512" stroke-width=".4" stroke-linejoin="round">`
      + `<path d="M9.6 15.2 H16.4 V16.4 H9.6 Z"/>`
      + `<path d="M10.4 16.4 H15.6 Q17.4 19.4 15.4 22.4 H10.6 Q8.6 19.4 10.4 16.4 Z"/>`
      + `<path d="M11.2 22.4 H14.8 L15.4 23.8 H10.6 Z"/></g>`
      + `<path d="M10.2 19.2 H15.8" stroke="#8A6512" stroke-width=".35"/>`;
    return `<defs><clipPath id="escAUG"><path d="${E}"/></clipPath></defs><path d="${E}" fill="#FFFFFF"/><g clip-path="url(#escAUG)"><rect x="0" y="0" width="13" height="30" fill="${vm}"/></g>`
      + `${planta}${vaso}<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Hoffenhaim: escudo dividido na diagonal, azul em cima e branco embaixo, com o nome em azul na diagonal,
  // logo abaixo da divisão, na parte branca
  if (chave === "DE-TSG") {
    const E = FORMAS[0], az = c1 || "#1C63B7";
    return `<defs><clipPath id="escTSG"><path d="${E}"/></clipPath></defs><path d="${E}" fill="#FFFFFF"/>`
      + `<g clip-path="url(#escTSG)"><path d="M0 0 H26 V2.2 L0 26 Z" fill="${az}"/></g>`
      + `<text transform="translate(14.6 16.9) rotate(-42.5)" x="0" y="0" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.6" textLength="17" lengthAdjust="spacingAndGlyphs" fill="${az}">${(nome ?? "Hoffenhaim").toUpperCase()}</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Paderborna: um círculo branco em cima e azul embaixo, com um traço preto no meio que passa do círculo à direita;
  // "SC" em preto em cima e "07" em branco embaixo
  if (chave === "DE-SCP") {
    const az = c1 || "#005EA8", cx = 12, cy = 15, r = 10.6, F = `font-family="Big Shoulders Display, Arial Black, sans-serif" font-weight="900" text-anchor="middle"`;
    return `<defs><clipPath id="escSCP"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>`
      + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/><g clip-path="url(#escSCP)"><rect x="0" y="${cy}" width="26" height="15" fill="${az}"/></g>`
      + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`
      + `<rect x="${cx - r}" y="${cy - .7}" width="${25.4 - (cx - r)}" height="1.4" fill="${TINTA}"/>`
      + `<text x="${cx}" y="${cy - 2.4}" ${F} font-size="8" fill="${TINTA}">SC</text>`
      + `<text x="${cx}" y="${cy + 8.4}" ${F} font-size="8" fill="#FFFFFF">07</text>`;
  }
  // Mogúncia 05: bola branca com um M vermelho grandão acompanhando a curva da bola (como o do Malhorca) e, ao lado
  // das pernas do M, um 0 e um 5 vermelhos estilizados, inclinados seguindo as pernas
  if (chave === "DE-M05") {
    const vm = c1 || "#C3141E", cx = 13, cy = 15, R = 12.2, rm = 6.6;
    const P = (r: number, g: number): string => `${(cx + r * Math.cos(g * Math.PI / 180)).toFixed(2)} ${(cy - r * Math.sin(g * Math.PI / 180)).toFixed(2)}`;
    const M = `M${P(rm, 232)} A${rm} ${rm} 0 0 1 ${P(rm, 118)} L${cx} ${(cy + 2.2).toFixed(2)} L${P(rm, 62)} A${rm} ${rm} 0 0 1 ${P(rm, -52)}`;
    const F = `font-family="Big Shoulders Display, Arial Black, sans-serif" font-weight="900" font-style="italic" fill="${vm}" text-anchor="middle"`;
    const pos = (g: number) => P(9.6, g).split(" ");
    const [x0, y0] = pos(203), [x5, y5] = pos(-23);
    return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.7}"/>`
      + `<path d="${M}" fill="none" stroke="${vm}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<text transform="translate(${x0} ${y0}) rotate(-28)" x="0" y="1.8" ${F} font-size="5.4">0</text>`
      + `<text transform="translate(${x5} ${y5}) rotate(28)" x="0" y="1.8" ${F} font-size="5.4">5</text>`;
  }
  // Darmestádio 98: bola branca, bola azul dentro e, no meio, a flor-de-lis (a mesma da Fiorentina) em branco
  if (chave === "G2-D98") {
    const az = "#0A4C9A";
    const petala = "M13.6 13.2 C14.8 10 18.6 9.4 19.8 11.6 C20.6 13.4 19 15.2 17.4 14.3 C18.4 13.5 17.9 12.3 16.8 12.5 C15.6 12.7 14.7 13.8 14.3 15.2 Z";
    const flor = `<g fill="#FFFFFF"><path d="M13 4.8 C15.2 7.4 15.8 10 13 13.8 C10.2 10 10.8 7.4 13 4.8 Z"/><path d="${petala}"/><path d="${petala}" transform="translate(26 0) scale(-1 1)"/>`
      + `<path d="M12.1 16.4 L11.2 21 L13 19.6 L14.8 21 L13.9 16.4 Z"/><rect x="9.2" y="14.6" width="7.6" height="1.9" rx=".5"/></g>`;
    return `<circle cx="13" cy="15" r="12.4" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.7}"/><circle cx="13" cy="15" r="10.4" fill="${az}"/>`
      + `<g transform="translate(13 15.6) scale(.95) translate(-13 -12.9)">${flor}</g>`;
  }
  // Ponte Pretinha: escudo listrado na vertical em preto e branco, com uma faixa diagonal branca escrita "MACACA"
  if (chave === "PON") {
    const E = FORMAS[0];
    const listras = Array.from({ length: 9 }, (_, k) => `<rect x="${(1 + k * 24 / 9).toFixed(2)}" y="0" width="${(24 / 9 + .04).toFixed(2)}" height="30" fill="${k % 2 ? "#0A0A0A" : "#FFFFFF"}"/>`).join("");
    return `<defs><clipPath id="escPON"><path d="${E}"/></clipPath></defs><g clip-path="url(#escPON)">${listras}`
      + `<path d="M-2 21.6 L28 6.4 L28 11.6 L-2 26.8 Z" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".45"/></g>`
      + `<text transform="translate(13 16.9) rotate(-26.9)" x="0" y="1.35" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="4" textLength="15" lengthAdjust="spacingAndGlyphs" fill="#0A0A0A">MACACA</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Colônia Bode: uma bola vermelha com a silhueta de um castelo preto dentro e, em cima, um bode todo branco de pé,
  // de perfil, com as duas patas da frente apoiadas na bola
  if (chave === "DE-KOE") {
    const vm = "#ED1C24", cx = 13, cy = 21, r = 8, br = "#FFFFFF", ct = TINTA;
    const g = `fill="${br}" stroke="${ct}" stroke-width=".45" stroke-linejoin="round" stroke-linecap="round"`;
    // corpo erguido, atrás da bola
    const corpo = `<ellipse cx="15.6" cy="11.2" rx="5" ry="3" transform="rotate(28 15.6 11.2)" ${g}/>`;
    // cabeça olhando para a esquerda, com chifres curvos para trás, orelha, barbicha e olho
    const cabeca = `<path d="M13.4 8.2 Q12 5.6 10.6 4.2 Q9.2 3.8 8.2 4.4 Q6.8 5.4 5.9 6.7 Q5.6 7.5 6.4 7.7 Q7.4 7.8 8.6 7.7 Q10.4 8.2 11.4 10 Z" ${g}/>`
      + `<path d="M10.1 4.4 Q10.9 1.3 14 1.5 Q15.7 1.7 15.9 3.6 Q14.7 2.6 13.2 2.9 Q11.8 3.3 11.4 4.7 Z" ${g}/>`
      + `<path d="M11 5.2 Q13.2 4.9 13.8 6 Q12.4 6.4 11.2 6 Z" ${g}/>`
      + `<path d="M6.8 7.7 L6.5 9.6 L7.9 7.8 Z" ${g}/>`
      + `<circle cx="8.7" cy="5.4" r=".35" fill="${ct}"/>`;
    // as duas patas da frente, apoiadas em cima da bola (desenhadas por cima dela)
    const patas = `<path d="M12.4 9.2 L9.6 11.4 L9.1 13.5 L10.1 13.6 L10.5 12 L13.2 10.4 Z" ${g}/>`
      + `<path d="M13.8 10 L12 11.9 L11.8 13.2 L12.8 13.2 L13 12.3 L14.6 11 Z" ${g}/>`
      + `<path d="M9.1 13.5 L10.1 13.6 L10 14.1 L9 14 Z M11.8 13.2 L12.8 13.2 L12.75 13.7 L11.75 13.7 Z" fill="${ct}"/>`;
    const castelo = `<path d="M7.6 25 V19 H8.8 V17.6 H9.9 V19 H10.8 V16 H11.6 V14.8 H12.4 V16 H13.6 V14.8 H14.4 V16 H15.2 V19 H16.1 V17.6 H17.2 V19 H18.4 V25 H14.2 V22.6 Q13 21 11.8 22.6 V25 Z" fill="${ct}"/>`;
    return `${corpo}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${vm}" stroke="${ct}" stroke-width="${borda * 0.7}"/>`
      + `<g transform="translate(13 21.4) scale(.78) translate(-13 -19.9)">${castelo}</g>${cabeca}${patas}`;
  }
  // Volfsburgo: bola branca com um W verde; as duas pontas de fora do W terminam no topo de uma torre de castelo (ameias)
  if (chave === "G2-WOB") {
    const vd = "#65B32E", cx = 13, cy = 15;
    const W = `<path d="M7.4 9.8 L9.9 20.2 L13 12.8 L16.1 20.2 L18.6 9.8" fill="none" stroke="${vd}" stroke-width="2.6" stroke-linejoin="miter" stroke-miterlimit="3.2"/>`;
    const torre = (x: number) => `<path d="M${x - 2.1} 10.4 V8 H${x - 2.1} V6.6 H${x - 1.3} V7.6 H${x - .4} V6.6 H${x + .4} V7.6 H${x + 1.3} V6.6 H${x + 2.1} V10.4 Z" fill="${vd}"/>`;
    return `<circle cx="${cx}" cy="${cy}" r="12.2" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.7}"/><g transform="translate(0 1.5)">${W}${torre(7.4)}${torre(18.6)}</g>`;
  }
  // Céltic: bola branca com um trevo verde de quatro folhas dentro
  if (chave === "SC-CEL") {
    const vd = "#018749", cx = 13, cy = 14;
    // folha em forma de coração, apontando para o centro (desenhada para cima e girada)
    const folha = `M0 0 C-1.2 -1.4 -4.6 -2.6 -4.4 -5.2 C-4.2 -7 -1.8 -7.4 0 -5.6 C1.8 -7.4 4.2 -7 4.4 -5.2 C4.6 -2.6 1.2 -1.4 0 0 Z`;
    const folhas = [45, 135, 225, 315].map((g) => `<path d="${folha}" transform="translate(${cx} ${cy}) rotate(${g})" fill="${vd}" stroke="#FFFFFF" stroke-width=".35" stroke-linejoin="round"/>`).join("");
    return `<circle cx="13" cy="15" r="12.2" fill="#FFFFFF" stroke="${TINTA}" stroke-width="${borda * 0.7}"/>`
      + `<path d="M${cx} ${cy} Q${cx + .8} ${cy + 5} ${cx + 3} ${cy + 9.4}" fill="none" stroke="${vd}" stroke-width="1.1" stroke-linecap="round"/>${folhas}`;
  }
  // Bréste: escudo todo vermelho, com "SB" em cima e "29" embaixo, em letras brancas bem fininhas de fonte clássica
  if (chave === "FR-BRE") {
    const E = FORMAS[7], F = `font-family="Didot, 'Bodoni 72', 'Times New Roman', Georgia, 'Noto Serif', 'Noto Serif CJK JP', serif" font-weight="300" fill="#FFFFFF" stroke="none" text-anchor="middle"`;
    return `<path d="${E}" fill="${c1 || "#E30613"}"/>`
      + `<text x="13" y="13.2" ${F} font-size="9.6" letter-spacing=".3">SB</text>`
      + `<text x="13" y="22.6" ${F} font-size="8">29</text>`
      + `<path d="${E}" fill="none" stroke="#FFFFFF" stroke-width="${borda}"/>`;
  }
  // Lense: escudo dividido na diagonal, amarelo em cima e vermelho embaixo; na parte vermelha o nome bem grande
  // acompanhando a diagonal e, na parte amarela, duas torres brancas
  if (chave === "FR-LEN") {
    const E = FORMAS[0], am = "#FFE600", vm = "#E30613";
    const torre = (x: number, y: number) => `<path d="M${x - 1.7} ${y} V${y - 4.4} H${x - 2.1} V${y - 6} H${x - 1.3} V${y - 5.2} H${x - .4} V${y - 6} H${x + .4} V${y - 5.2} H${x + 1.3} V${y - 6} H${x + 2.1} V${y - 4.4} H${x + 1.7} V${y} Z" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".35" stroke-linejoin="round"/>`
      + `<path d="M${x - .5} ${y} V${y - 1.4} Q${x} ${y - 2.1} ${x + .5} ${y - 1.4} V${y} Z" fill="${TINTA}"/>`;
    return `<defs><clipPath id="escLEN"><path d="${E}"/></clipPath></defs><path d="${E}" fill="${am}"/>`
      + `<g clip-path="url(#escLEN)"><path d="M26 0 V30 H0 V27 Z" fill="${vm}"/></g>`
      + `${torre(6.2, 14.2)}${torre(11.2, 10.8)}`
      + `<text transform="translate(16.2 20.4) rotate(-46)" x="0" y="0" text-anchor="middle" font-family="Big Shoulders Display, Arial Black, sans-serif" font-weight="900" font-size="6.4" textLength="17.5" lengthAdjust="spacingAndGlyphs" fill="${am}">${(nome ?? "Lense").toUpperCase()}</text>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Nissa: escudo listrado em vermelho e preto na frente de uma águia dourada de asas abertas; embaixo do escudo
  // aparecem as garras da águia segurando uma faixa com o nome do clube
  if (chave === "FR-NIC") {
    const ouro = "#D9A82E", tr = "#7A5A12", vm = "#E30613", pr = "#0A0A0A";
    const asa = "M11 9 C8.6 4.6 4.8 2.6 .6 3.4 L2.4 4.8 L.4 5.8 L2.8 6.8 L.8 8 L3.6 8.6 L1.8 10 L4.8 10.4 L3.4 11.8 L6.6 11.8 L5.8 13.2 C7.8 13 9.6 12.4 11 11.6 Z";
    const aguia = `<g fill="${ouro}" stroke="${tr}" stroke-width=".4" stroke-linejoin="round"><path d="${asa}"/><path d="${asa}" transform="translate(26 0) scale(-1 1)"/>`
      + `<path d="M11.4 6.2 Q11.6 3.4 13 2.6 Q14.6 2.2 15.2 3.4 Q14.6 3.6 14.4 4.4 Q14.4 5.6 14.6 6.6 Z"/>`
      + `<path d="M15.1 3.3 L16.6 3.9 L15.2 4.6 Z"/></g><circle cx="13.9" cy="3.5" r=".3" fill="${pr}"/>`;
    const E = "M7.4 6 H18.6 V13.6 Q18.6 18.6 13 21.2 Q7.4 18.6 7.4 13.6 Z";
    const listras = Array.from({ length: 5 }, (_, k) => `<rect x="${(7.4 + k * 2.24).toFixed(2)}" y="5" width="2.28" height="17" fill="${k % 2 ? pr : vm}"/>`).join("");
    const garra = (x: number) => `<path d="M${x} 20 L${x} 22 M${x} 22 L${x - .9} 23.4 M${x} 22 L${x} 23.6 M${x} 22 L${x + .9} 23.4" fill="none" stroke="${ouro}" stroke-width=".7" stroke-linecap="round"/>`;
    const faixa = `<path d="M3.4 22.8 Q13 25.4 22.6 22.8 L23.6 26.2 Q13 28.8 2.4 26.2 Z" fill="#FFFFFF" stroke="${pr}" stroke-width=".4" stroke-linejoin="round"/>`
      + `<path id="fxNIC" d="M4 25.4 Q13 27.6 22 25.4" fill="none"/>`
      + `<text font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="2.9" fill="${pr}" text-anchor="middle"><textPath href="#fxNIC" startOffset="50%">${(nome ?? "Nissa").toUpperCase()}</textPath></text>`;
    return `${aguia}${garra(10.6)}${garra(15.4)}<defs><clipPath id="escNIC"><path d="${E}"/></clipPath></defs><g clip-path="url(#escNIC)">${listras}</g>`
      + `<path d="${E}" fill="none" stroke="${pr}" stroke-width=".7"/>${faixa}`
      + `<path d="M9.7 23.6 L10.6 22.6 L11.5 23.6 M14.5 23.6 L15.4 22.6 L16.3 23.6" fill="none" stroke="${ouro}" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  // Nantês FC: um quadrado amarelo com um N verde grandão que vai até as bordas do quadrado e, dentro do N verde,
  // um N amarelo mais fino
  if (chave === "F2-NTS") {
    const am = c1 || "#F5D200", vd = c2r || "#0B7A3B";
    const N = "M5.4 28 V4.6 L20.6 25.4 V2";
    return `<defs><clipPath id="nNTS"><rect x="1.4" y="2.4" width="23.2" height="25.2"/></clipPath><clipPath id="nNTSi"><rect x="3.4" y="4.2" width="19.2" height="21.6"/></clipPath></defs>`
      + `<rect x="1.4" y="2.4" width="23.2" height="25.2" rx=".6" fill="${am}"/>`
      + `<g clip-path="url(#nNTS)"><path d="${N}" fill="none" stroke="${vd}" stroke-width="5.6" stroke-linejoin="miter" stroke-miterlimit="10"/></g>`
      + `<g clip-path="url(#nNTSi)"><path d="${N}" fill="none" stroke="${am}" stroke-width="1.4" stroke-linejoin="miter" stroke-miterlimit="10"/></g>`
      + `<rect x="1.4" y="2.4" width="23.2" height="25.2" rx=".6" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Loriã: a parte de cima dividida no meio — à esquerda um peixe preto e branco, à direita listras pretas e brancas —
  // e a parte de baixo toda laranja
  if (chave === "FR-LOR") {
    const E = FORMAS[0], la = c1 || "#F58220", pr = "#0A0A0A", meio = 13.4;
    const listras = Array.from({ length: 5 }, (_, k) => `<rect x="${(13 + k * 2.4).toFixed(2)}" y="0" width="2.44" height="${meio}" fill="${k % 2 ? pr : "#FFFFFF"}"/>`).join("");
    // peixe de perfil, nadando para a esquerda: corpo branco com contorno preto, cauda e barbatanas pretas, olho e guelra
    const peixe = `<g stroke="${pr}" stroke-width=".45" stroke-linejoin="round">`
      + `<path d="M9.6 7.4 L11.8 5.4 L11.4 7.6 L11.8 9.8 Z" fill="${pr}"/>`
      + `<path d="M2.6 7.6 Q4.6 4.8 7.6 5.6 Q9.2 6.2 10 7.6 Q9.2 9 7.6 9.6 Q4.6 10.4 2.6 7.6 Z" fill="#FFFFFF"/>`
      + `<path d="M5.4 5.4 Q6.6 3.8 8.2 5.8 Z M6 9.8 L7.2 11 L7.8 9.6 Z" fill="${pr}"/></g>`
      + `<circle cx="4" cy="7.2" r=".42" fill="${pr}"/><path d="M5.1 6.3 Q5.6 7.6 5.1 8.8" fill="none" stroke="${pr}" stroke-width=".35"/>`;
    return `<defs><clipPath id="escLOR"><path d="${E}"/></clipPath></defs><g clip-path="url(#escLOR)">`
      + `<rect x="0" y="0" width="26" height="30" fill="${la}"/><rect x="0" y="0" width="13" height="${meio}" fill="#FFFFFF"/>${listras}`
      + `<path d="M0 ${meio} H26 M13 0 V${meio}" stroke="${pr}" stroke-width=".6"/></g>`
      + `<g transform="translate(7.3 7.4) scale(1.02) translate(-7.2 -7.6)">${peixe}</g>`
      + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Boca Juniores: escudo azul com uma faixa amarela na horizontal, no meio
  if (chave === "AR-BOC") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    return `<defs><clipPath id="escBOC"><path d="${E}"/></clipPath></defs><path d="${E}" fill="${c1 || "#0033A0"}"/><g clip-path="url(#escBOC)"><rect x="0" y="11.6" width="26" height="6.4" fill="${c2r || "#FFD700"}"/></g><path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  if (chave.endsWith("|base")) chave = chave.slice(0, -5);
  // seleção: a bandeira do país no lugar do escudo
  if (chave.startsWith("NAT-")) return bandeiraSvg(chave.slice(4), "").replace("<svg ", '<svg x="2" y="2" width="26" height="30" ');
  // Marselha: só um M azul, sem escudo
  if (chave === "FR-OM") return `<text x="13" y="23" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="26" fill="${c2r ?? "#2FAEE0"}" stroke="#0A0A0A" stroke-width=".8" paint-order="stroke">M</text>`;
  // escudo de clube americano (forma comum a Galáxia, Náxvil e Orlândia)
  const ESC_US = "M2 3 Q13 0.2 24 3 V15 Q24 24.6 13 29 Q2 24.6 2 15 Z";
  const estrela = (x: number, y: number, r: number, cor: string) => {
    const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; return `${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`; });
    return `<polygon points="${pts.join(" ")}" fill="${cor}"/>`;
  };
  // LA Galáxia: escudo azul-marinho cheio de estrelas brancas e uma faixa amarela embaixo, escrito GALÁXIA
  if (chave === "US-LAG") {
    const ceu = [[7, 6.5, 1.5], [13, 5, 2.1], [19, 6.8, 1.4], [9.6, 10.6, 1.1], [16.6, 10.8, 1.7], [6, 13.4, 1.2], [13, 14, 1.3], [20, 14, 1.1], [10, 24.4, .8], [16, 24.4, .8]] as const;
    return `<defs><clipPath id="escLAG"><path d="${ESC_US}"/></clipPath></defs><path d="${ESC_US}" fill="#00245D"/>`
      + `<g clip-path="url(#escLAG)">${ceu.map(([x, y, r]) => estrela(x, y, r, "#FFFFFF")).join("")}<rect x="0" y="17.4" width="26" height="4.6" fill="#F1B42F"/></g>`
      + `<text x="13" y="20.95" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="3.3" letter-spacing=".15" fill="#00245D">GALÁXIA</text>`
      + `<path d="${ESC_US}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Náxvil: escudo todo amarelo com um N azul-marinho
  if (chave === "US-NSH") {
    return `<path d="${ESC_US}" fill="#ECE83A"/><path d="M7.6 22 V7.4 H10.4 L16 16.2 V7.4 H18.6 V22 H15.8 L10.2 13.2 V22 Z" fill="#1F1646"/>`
      + `<path d="${ESC_US}" fill="none" stroke="#1F1646" stroke-width="${borda * 0.8}"/>`;
  }
  // Orlândia: escudo roxo com a cabeça de um leão dourado, de frente, com a juba em raios
  if (chave === "US-ORL") {
    const ouro = "#FDE192", ouroE = "#E0B54E", roxo = "#633492", cx = 13, cy = 14.4;
    const juba = Array.from({ length: 28 }, (_, i) => { const a = (i * Math.PI) / 14, r = i % 2 ? 6.4 : 8.6; return `${(cx + r * Math.sin(a)).toFixed(2)},${(cy - r * Math.cos(a) * 1.04).toFixed(2)}`; }).join(" ");
    const cara = `<path d="M8.6 12.4 Q8.6 8.6 13 8.4 Q17.4 8.6 17.4 12.4 Q17.4 16.6 15.4 19 Q13 20.6 10.6 19 Q8.6 16.6 8.6 12.4 Z" fill="${ouro}"/>`;
    const orelhas = `<circle cx="9.2" cy="9.4" r="1.4" fill="${ouro}"/><circle cx="16.8" cy="9.4" r="1.4" fill="${ouro}"/><circle cx="9.2" cy="9.4" r=".6" fill="${roxo}"/><circle cx="16.8" cy="9.4" r=".6" fill="${roxo}"/>`;
    const rosto = `<path d="M10.2 12.6 L11.9 12.9 M15.8 12.6 L14.1 12.9" stroke="${roxo}" stroke-width=".8" stroke-linecap="round"/>`
      + `<path d="M11.7 15.6 H14.3 L13 17 Z" fill="${roxo}"/><path d="M13 17 V18 M13 18 Q12 18.9 11.1 18.4 M13 18 Q14 18.9 14.9 18.4" fill="none" stroke="${roxo}" stroke-width=".55" stroke-linecap="round"/>`
      + `<path d="M11.4 11 Q13 10.2 14.6 11" fill="none" stroke="${ouroE}" stroke-width=".5"/>`;
    return `<path d="${ESC_US}" fill="${roxo}"/><polygon points="${juba}" fill="${ouroE}"/>${orelhas}${cara}${rosto}`
      + `<path d="${ESC_US}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Charlote: bola preta com uma bola azul dentro, e na azul a silhueta de uma coroa branca
  if (chave === "US-CLT") {
    const coroa = "M7.6 18.6 L6.6 10.8 L9.8 13.6 L13 8.6 L16.2 13.6 L19.4 10.8 L18.4 18.6 Z M7.8 19.6 H18.2 V21.2 H7.8 Z";
    return `<circle cx="13" cy="15" r="12.4" fill="#000000"/><circle cx="13" cy="15" r="9.4" fill="#1A85C8"/>`
      + `<path d="${coroa}" fill="#FFFFFF"/><circle cx="6.6" cy="10.4" r=".9" fill="#FFFFFF"/><circle cx="13" cy="8.1" r=".9" fill="#FFFFFF"/><circle cx="19.4" cy="10.4" r=".9" fill="#FFFFFF"/>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="#3A3A3A" stroke-width="${borda * 0.5}"/>`;
  }
  // Roma: escudo grená com filete dourado e uma loba dourada de corpo inteiro, de lado
  if (chave === "IT-ROM") {
    const gr = c1 || "#8E1F2F", ou = c2r || "#F0BC42", tr = "#5A1018";
    const loba = "M4.1 13.1 L5.8 12 Q6.5 11.3 7.1 11 L7.3 8.5 L8.5 10.3 L9.5 8.8 L9.9 11 Q10.6 11.6 11.4 11.3 Q13 12 15 11.8 Q17.6 11.5 19.4 11.6 Q20.4 11.7 21 12.3 "
      + "Q22.8 13.2 23.3 15.6 Q23.5 17.4 22.6 18.6 Q22.4 16.8 21.6 15.2 L21.7 16.4 L22.5 19.5 L23.3 20.6 L21.7 20.6 L20.6 17.6 L20.1 20.6 L18.7 20.6 L19.1 19.6 L18.9 16.5 "
      + "Q16 16.9 12.6 16.5 L12.3 19.6 L12.9 20.6 L11.3 20.6 L11 17.4 L10.4 20.6 L9 20.6 L9.6 19.6 L9.3 15.8 Q8.6 15.6 8.3 14.9 L8 15.4 Q7.7 14.6 7.3 14.2 Q6.4 14.1 5.5 13.9 Q4.5 13.7 4.1 13.1 Z";
    return `<path d="M2 2.4 H24 V16 Q24 25.2 13 29.2 Q2 25.2 2 16 Z" fill="${gr}"/><path d="M3.6 4 H22.4 V16 Q22.4 23.8 13 27.4 Q3.6 23.8 3.6 16 Z" fill="none" stroke="${ou}" stroke-width=".7"/>`
      + `<g transform="translate(1.6 2.2) scale(.86)"><path d="${loba}" fill="${ou}" stroke="${tr}" stroke-width=".3" stroke-linejoin="round"/><path d="M9.9 11 Q10 12.6 9.3 13.8" fill="none" stroke="${tr}" stroke-width=".25"/><circle cx="7.3" cy="12" r=".33" fill="${tr}"/></g>`
      + `<path d="M2 2.4 H24 V16 Q24 25.2 13 29.2 Q2 25.2 2 16 Z" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Grêmio Gaúcho: redondo, azul-celeste com a faixa preta no meio e o filete branco por dentro
  if (chave === "GRE") {
    return `<defs><clipPath id="escGRE"><circle cx="13" cy="15" r="12.4"/></clipPath></defs><circle cx="13" cy="15" r="12.4" fill="#0D80BF"/>`
      + `<rect x="0" y="12.4" width="26" height="5.2" fill="#000000" clip-path="url(#escGRE)"/>`
      + `<circle cx="13" cy="15" r="10.9" fill="none" stroke="#FFFFFF" stroke-width=".9"/><circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Seattle: escudo azul com filete verde e a torre da cidade (a agulha com o disco no alto) em branco no meio
  if (chave === "US-SEA") {
    const escudo = "M2 3 Q13 0.2 24 3 V15 Q24 24.6 13 29 Q2 24.6 2 15 Z";
    const torre = "M12.6 2.6 H13.4 V6.4 H12.6 Z"
      + " M11.1 6.6 H14.9 L14.4 8.2 H11.6 Z"
      + " M7.6 8.6 Q13 7.4 18.4 8.6 L16.6 10.3 Q13 11 9.4 10.3 Z"
      + " M12.1 10.6 H13.9 Q13.2 15.5 14.3 18.6 L16.2 25.4 H14.6 L13.3 20.6 H12.7 L11.4 25.4 H9.8 L11.7 18.6 Q12.8 15.5 12.1 10.6 Z"
      + " M11.4 15.2 H14.6 L14.4 16 H11.6 Z M9 25.2 H17 V26.2 H9 Z";
    return `<path d="${escudo}" fill="#005595" stroke="#5D9741" stroke-width="1.8" stroke-linejoin="round"/><path d="${escudo}" fill="none" stroke="${TINTA}" stroke-width=".6"/><path d="${torre}" fill="#FFFFFF"/>`;
  }
  // Miami: círculo preto com dois flamingos rosa se encarando (cada um numa perna só)
  if (chave === "US-MIA") {
    const rosa = "#F7B5CD";
    const ave = `<ellipse cx="6.2" cy="15.6" rx="3.4" ry="2.1" transform="rotate(-18 6.2 15.6)" fill="${rosa}"/>`
      + `<path d="M3.4 16.4 Q2.2 17.4 2.6 15.4" fill="${rosa}"/>`
      + `<path d="M8.8 14.6 C10.9 12.9 9.5 10.6 8.5 9.2 C7.6 7.9 8.3 6.2 9.9 6.2 C11.1 6.2 11.6 7.2 11.3 8.2" fill="none" stroke="${rosa}" stroke-width="1.15" stroke-linecap="round"/>`
      + `<circle cx="10.6" cy="6.7" r="1.1" fill="${rosa}"/><path d="M11.5 6.8 L12.6 7.9 L11.6 8.3 Z" fill="#231F20" stroke="${rosa}" stroke-width=".25"/>`
      + `<path d="M6.4 17.4 V24.6 M6.4 20.6 L8 19.4 L7.2 21.4" fill="none" stroke="${rosa}" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<circle cx="13" cy="15" r="12.4" fill="#231F20"/><circle cx="13" cy="15" r="11" fill="none" stroke="${rosa}" stroke-width=".7"/>`
      + `<g transform="translate(-.1 0)">${ave}</g><g transform="translate(26.1 0) scale(-1 1)">${ave}</g>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // São Paulo: escudo branco com um triângulo invertido, cortado em faixas preta, branca e vermelha
  if (chave === "SPA") {
    const escudo = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", tri = "M2 3 H24 L13 27 Z";
    return `<defs><clipPath id="escSPA"><path d="${tri}"/></clipPath></defs><path d="${escudo}" fill="#FFFFFF"/><g clip-path="url(#escSPA)"><rect x="0" y="3" width="26" height="8" fill="#0A0A0A"/><rect x="0" y="11" width="26" height="8" fill="#FFFFFF"/><rect x="0" y="19" width="26" height="9" fill="#C8102E"/></g><path d="${tri}" fill="none" stroke="${TINTA}" stroke-width=".8"/><path d="${escudo}" fill="none" stroke="${TINTA}" stroke-width="${borda}"/>`;
  }
  // Atlético das Minas: só o galo, preto com detalhes brancos e filete branco (aparece em fundo claro e escuro)
  if (chave === "CAM") {
    // galo de perfil, virado para a esquerda: peito estufado, crista alta, rabo em foice e as pernas firmes
    const corpo = "M4.4 7 L6.2 6 C6.4 4.6 7.4 4 8.4 4 C9.8 4 10.8 5 10.8 6.6 C10.8 8.4 11.6 9.6 13.4 10.2 C15 10.6 16.4 10 17.4 8.6 C18 6 19.4 3.4 22.2 2.2 C21 4 21.2 5.6 22 6.6 C22.6 5 23.8 4.2 25 4.4 C23.8 5.6 24.2 7.8 24.6 9.6 C25 12.6 23.4 15.6 20.6 17.2 C19 19.4 16.4 20.6 13.8 20.6 C9.2 20.6 5 18.4 4.4 14.6 C4 12.2 5 10.2 6.2 8.8 L6.4 7.6 Z";
    const crista = "M6.6 4.6 L6.2 2.6 L7.6 3.4 L8.2 1.6 L9.2 3.1 L10.3 2 L10.5 3.8 L10.9 4.8 Z", barbela = "M6.3 7.7 C5.2 8.1 5.2 10.1 6.4 10.1 C7.1 9.5 7.1 8.4 6.7 7.8 Z";
    const pernas = "M11.8 20 L11.2 25.4 L8.8 26.1 M11.2 25.4 L12.7 26.4 M15.3 20 L15.8 25.4 L13.8 26.2 M15.8 25.4 L17.5 26.2 M11.5 22.8 L10.4 22.4 M15.6 22.8 L16.8 22.4";
    const formas = (cor: string, w: number) => `<path d="${corpo}" fill="${cor}" stroke="${cor}" stroke-width="${w}" stroke-linejoin="round"/><path d="${crista}" fill="${cor}" stroke="${cor}" stroke-width="${w}" stroke-linejoin="round"/><path d="${barbela}" fill="${cor}" stroke="${cor}" stroke-width="${w}"/><path d="${pernas}" fill="none" stroke="${cor}" stroke-width="${1.1 + w * 0.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const detalhes = `<path d="M10.4 13.2 C12.6 11.6 16.2 12.2 17.8 14.4 C15.6 16.6 12.4 17 10.4 13.2 Z M12 14.2 C13.6 13.6 15 13.8 16 14.6" fill="none" stroke="#FFFFFF" stroke-width=".5" stroke-linejoin="round"/>`
      + `<path d="M18.6 9.8 C20 7.2 21.4 5.6 23.4 4.9 M19.6 12.2 C21.4 10.8 23 10 24.4 10.1 M19.4 14.6 C21 14 22.6 13.6 23.8 13.8" fill="none" stroke="#FFFFFF" stroke-width=".45" stroke-linecap="round"/>`
      + `<circle cx="8.5" cy="5.6" r=".6" fill="#FFFFFF"/>`;
    return `<g transform="translate(-1 1.4)">${formas("#FFFFFF", 1.3)}${formas("#0A0A0A", 0)}${detalhes}</g>`;
  }
  // Palmeiras: bola verde com um P branco em letra antiga (com serifa), como nos escudos de clube de antigamente
  const ANTIGA = "Georgia, 'Times New Roman', Times, serif";
  if (chave === "PAL") {
    // a bola verde com o P, um pouco menor, e uma estrela vermelha em cima
    const est = `<polygon points="${Array.from({ length: 10 }, (_, i) => { const g = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 1.2 : 2.8; return `${(13 + rr * Math.cos(g)).toFixed(2)},${(3.2 + rr * Math.sin(g)).toFixed(2)}`; }).join(" ")}" fill="#D7172F" stroke="${TINTA}" stroke-width=".4" stroke-linejoin="round"/>`;
    return `${est}<g transform="translate(13 17.6) scale(.86) translate(-13 -15)"><circle cx="13" cy="15" r="12.4" fill="#006437"/><circle cx="13" cy="15" r="10.7" fill="none" stroke="#FFFFFF" stroke-width=".8"/>`
      + `<text x="13.4" y="22" text-anchor="middle" font-family="${ANTIGA}" font-weight="700" font-size="20" fill="#FFFFFF">P</text>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8 / 0.86}"/></g>`;
  }
  // EC Vitorioso: metade de cima vermelha, metade de baixo preta, com o V, o F e o C brancos sobrepostos no mesmo lugar
  if (chave === "VIT") {
    const E = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z", l = (t: string, tam: number, dx = 0, y = 20.2) => `<text x="${13 + dx}" y="${y}" text-anchor="middle" font-family="${ANTIGA}" font-weight="700" font-size="${tam}" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".45" paint-order="stroke">${t}</text>`;
    return `<defs><clipPath id="escVIT"><path d="${E}"/></clipPath></defs><g clip-path="url(#escVIT)"><rect width="26" height="15" fill="${c1 || "#C8102E"}"/><rect y="15" width="26" height="15" fill="#0A0A0A"/></g>`
      + l("C", 20, -.6, 21.6) + l("V", 12, .6, 19.4) + l("F", 8, .8, 19) + `<path d="${E}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.9}"/>`;
  }
  // Inter: bola vermelha com o S, o C e o I entrelaçados (um por cima do outro), em letra antiga branca
  if (chave === "INT") {
    const l = (t: string, x: number, y: number, tam: number) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${ANTIGA}" font-weight="700" font-size="${tam}" fill="#FFFFFF" stroke="#E30613" stroke-width=".5" paint-order="stroke">${t}</text>`;
    return `<circle cx="13" cy="15" r="12.4" fill="#E30613"/><circle cx="13" cy="15" r="10.7" fill="none" stroke="#FFFFFF" stroke-width=".8"/>`
      + l("S", 8.8, 20.6, 15) + l("I", 17.8, 20.4, 15) + l("C", 13.4, 20.8, 16)
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Bayern: bola vermelha por fora e, dentro, uma bola menor com losangos azul-claro e brancos (a bandeira da Baviera)
  if (chave === "DE-FCB") {
    const losangos = `<g transform="translate(13 15) rotate(45)" fill="#2E9BDA"><rect x="-19.2" y="-19.2" width="3.2" height="3.2"/><rect x="-19.2" y="-12.8" width="3.2" height="3.2"/><rect x="-19.2" y="-6.4" width="3.2" height="3.2"/><rect x="-19.2" y="0.0" width="3.2" height="3.2"/><rect x="-19.2" y="6.4" width="3.2" height="3.2"/><rect x="-19.2" y="12.8" width="3.2" height="3.2"/><rect x="-19.2" y="19.2" width="3.2" height="3.2"/><rect x="-16.0" y="-16.0" width="3.2" height="3.2"/><rect x="-16.0" y="-9.6" width="3.2" height="3.2"/><rect x="-16.0" y="-3.2" width="3.2" height="3.2"/><rect x="-16.0" y="3.2" width="3.2" height="3.2"/><rect x="-16.0" y="9.6" width="3.2" height="3.2"/><rect x="-16.0" y="16.0" width="3.2" height="3.2"/><rect x="-12.8" y="-19.2" width="3.2" height="3.2"/><rect x="-12.8" y="-12.8" width="3.2" height="3.2"/><rect x="-12.8" y="-6.4" width="3.2" height="3.2"/><rect x="-12.8" y="0.0" width="3.2" height="3.2"/><rect x="-12.8" y="6.4" width="3.2" height="3.2"/><rect x="-12.8" y="12.8" width="3.2" height="3.2"/><rect x="-12.8" y="19.2" width="3.2" height="3.2"/><rect x="-9.6" y="-16.0" width="3.2" height="3.2"/><rect x="-9.6" y="-9.6" width="3.2" height="3.2"/><rect x="-9.6" y="-3.2" width="3.2" height="3.2"/><rect x="-9.6" y="3.2" width="3.2" height="3.2"/><rect x="-9.6" y="9.6" width="3.2" height="3.2"/><rect x="-9.6" y="16.0" width="3.2" height="3.2"/><rect x="-6.4" y="-19.2" width="3.2" height="3.2"/><rect x="-6.4" y="-12.8" width="3.2" height="3.2"/><rect x="-6.4" y="-6.4" width="3.2" height="3.2"/><rect x="-6.4" y="0.0" width="3.2" height="3.2"/><rect x="-6.4" y="6.4" width="3.2" height="3.2"/><rect x="-6.4" y="12.8" width="3.2" height="3.2"/><rect x="-6.4" y="19.2" width="3.2" height="3.2"/><rect x="-3.2" y="-16.0" width="3.2" height="3.2"/><rect x="-3.2" y="-9.6" width="3.2" height="3.2"/><rect x="-3.2" y="-3.2" width="3.2" height="3.2"/><rect x="-3.2" y="3.2" width="3.2" height="3.2"/><rect x="-3.2" y="9.6" width="3.2" height="3.2"/><rect x="-3.2" y="16.0" width="3.2" height="3.2"/><rect x="0.0" y="-19.2" width="3.2" height="3.2"/><rect x="0.0" y="-12.8" width="3.2" height="3.2"/><rect x="0.0" y="-6.4" width="3.2" height="3.2"/><rect x="0.0" y="0.0" width="3.2" height="3.2"/><rect x="0.0" y="6.4" width="3.2" height="3.2"/><rect x="0.0" y="12.8" width="3.2" height="3.2"/><rect x="0.0" y="19.2" width="3.2" height="3.2"/><rect x="3.2" y="-16.0" width="3.2" height="3.2"/><rect x="3.2" y="-9.6" width="3.2" height="3.2"/><rect x="3.2" y="-3.2" width="3.2" height="3.2"/><rect x="3.2" y="3.2" width="3.2" height="3.2"/><rect x="3.2" y="9.6" width="3.2" height="3.2"/><rect x="3.2" y="16.0" width="3.2" height="3.2"/><rect x="6.4" y="-19.2" width="3.2" height="3.2"/><rect x="6.4" y="-12.8" width="3.2" height="3.2"/><rect x="6.4" y="-6.4" width="3.2" height="3.2"/><rect x="6.4" y="0.0" width="3.2" height="3.2"/><rect x="6.4" y="6.4" width="3.2" height="3.2"/><rect x="6.4" y="12.8" width="3.2" height="3.2"/><rect x="6.4" y="19.2" width="3.2" height="3.2"/><rect x="9.6" y="-16.0" width="3.2" height="3.2"/><rect x="9.6" y="-9.6" width="3.2" height="3.2"/><rect x="9.6" y="-3.2" width="3.2" height="3.2"/><rect x="9.6" y="3.2" width="3.2" height="3.2"/><rect x="9.6" y="9.6" width="3.2" height="3.2"/><rect x="9.6" y="16.0" width="3.2" height="3.2"/><rect x="12.8" y="-19.2" width="3.2" height="3.2"/><rect x="12.8" y="-12.8" width="3.2" height="3.2"/><rect x="12.8" y="-6.4" width="3.2" height="3.2"/><rect x="12.8" y="0.0" width="3.2" height="3.2"/><rect x="12.8" y="6.4" width="3.2" height="3.2"/><rect x="12.8" y="12.8" width="3.2" height="3.2"/><rect x="12.8" y="19.2" width="3.2" height="3.2"/><rect x="16.0" y="-16.0" width="3.2" height="3.2"/><rect x="16.0" y="-9.6" width="3.2" height="3.2"/><rect x="16.0" y="-3.2" width="3.2" height="3.2"/><rect x="16.0" y="3.2" width="3.2" height="3.2"/><rect x="16.0" y="9.6" width="3.2" height="3.2"/><rect x="16.0" y="16.0" width="3.2" height="3.2"/><rect x="19.2" y="-19.2" width="3.2" height="3.2"/><rect x="19.2" y="-12.8" width="3.2" height="3.2"/><rect x="19.2" y="-6.4" width="3.2" height="3.2"/><rect x="19.2" y="0.0" width="3.2" height="3.2"/><rect x="19.2" y="6.4" width="3.2" height="3.2"/><rect x="19.2" y="12.8" width="3.2" height="3.2"/><rect x="19.2" y="19.2" width="3.2" height="3.2"/></g>`;
    return `<defs><clipPath id="cFCB"><circle cx="13" cy="15" r="7.6"/></clipPath></defs><circle cx="13" cy="15" r="12.4" fill="#DC052D"/><circle cx="13" cy="15" r="10.9" fill="none" stroke="#FFFFFF" stroke-width=".7"/>`
      + `<g clip-path="url(#cFCB)"><rect x="0" y="0" width="26" height="30" fill="#FFFFFF"/>${losangos}</g><circle cx="13" cy="15" r="7.6" fill="none" stroke="#FFFFFF" stroke-width="1"/>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Dortmund: bola amarela com o 09 preto dentro
  if (chave === "DE-BVB") {
    return `<circle cx="13" cy="15" r="12.4" fill="#FDE100"/><circle cx="13" cy="15" r="10.8" fill="none" stroke="#0A0A0A" stroke-width="1"/>`
      + `<text x="13" y="20.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="15" letter-spacing="-.4" fill="#0A0A0A">09</text>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Tigre do Carvão (Criciúma): um triângulo de base larga partido ao meio, com um vão entre as duas metades; amarelo com contorno preto
  if (chave === "CRI") return `<g fill="#FDD100" stroke="#0A0A0A" stroke-width="1.1" stroke-linejoin="round"><path d="M12.2 4.6 L1.2 26 H12.2 Z"/><path d="M13.8 4.6 L24.8 26 H13.8 Z"/></g>`;
  // Benfica: a águia de asas abertas em cima, segurando o escudo meio vermelho, meio branco, com SLB pequenino em dourado
  if (chave === "PT-SLB") {
    const esc = "M6 9.6 H20 V17.6 Q20 25 13 28.6 Q6 25 6 17.6 Z", OURO2 = "#D9A93A";
    const aguia = aguiaAberta(OURO2);
    return `<defs><clipPath id="cBEN"><path d="${esc}"/></clipPath></defs><path d="${esc}" fill="#FFFFFF"/><g clip-path="url(#cBEN)"><rect x="0" y="0" width="13" height="30" fill="#E30613"/></g>`
      + `<text x="13" y="20.2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="3.4" letter-spacing=".2" fill="${OURO2}" stroke="#5A3E0E" stroke-width=".25" paint-order="stroke">SLB</text>`
      + `<path d="${esc}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>${aguia}`;
  }
  // Bahia: escudo redondo azul; dentro, uma bola branca com a bandeira tricolor listrada flamulando
  if (chave === "BAH") {
    return `<circle cx="13" cy="15" r="12.4" fill="#0055A4"/><circle cx="13" cy="15" r="9.6" fill="#FFFFFF"/>${bandeiraFlamula(["#0055A4", "#FFFFFF", "#E30613", "#FFFFFF", "#0055A4"], 7.6, 20, 10.2, 19.6)}`
      + `<circle cx="13" cy="15" r="9.6" fill="none" stroke="${TINTA}" stroke-width=".5"/><circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Inter de Milão: bola preta por fora, azul por dentro e um I branco que acompanha a borda da bola de dentro em cima e embaixo
  if (chave === "IT-INT") {
    return `<defs><clipPath id="cINT"><circle cx="13" cy="15" r="8.9"/></clipPath></defs><circle cx="13" cy="15" r="12.4" fill="#0A0A0A"/><circle cx="13" cy="15" r="10" fill="#0068A8"/>`
      + `<g clip-path="url(#cINT)" fill="#FFFFFF"><rect x="11.3" y="6" width="3.4" height="18"/><rect x="7" y="5" width="12" height="4.2"/><rect x="7" y="20.8" width="12" height="4.2"/></g>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Chelsi: bola azul com uma bola branca dentro e a silhueta da cabeça de leão de perfil (sem detalhes) em azul no centro; um trevo vermelho de cada lado no anel azul
  if (chave === "EN-CHE") {
    const trevo = (x: number) => `<g fill="#E30613"><circle cx="${x}" cy="14.1" r=".68"/><circle cx="${x - 0.68}" cy="15.1" r=".68"/><circle cx="${x + 0.68}" cy="15.1" r=".68"/><path d="M${x} 15.3 L${x} 16.9" stroke="#E30613" stroke-width=".4" stroke-linecap="round"/></g>`;
    return `<circle cx="13" cy="15" r="12.4" fill="#034694"/><circle cx="13" cy="15" r="9" fill="#FFFFFF" stroke="#D4AF37" stroke-width=".6"/>`
      + `<g transform="translate(13 15) scale(.8) translate(-14 -14.1)"><path d="M6.2 14.6 L7.6 13.2 C8.4 11.6 9.6 10.6 11 10.2 L11.4 8.6 L12.6 9.6 C13 7.4 15 6.2 17 6.6 L16.4 7.8 L18.8 7.6 L18 9 L20.6 9.4 L19.4 10.6 L21.6 11.6 L20.2 12.6 L22 14 L20.4 14.8 L21.8 16.6 L20 17 L20.8 19 L19 18.8 L19 20.8 L17.4 19.8 L16.6 21.8 L15.4 20.4 L14 22 L13.4 20.2 C12 20 10.4 19.4 9.6 18.2 L8.4 18 L9.2 17.2 L7 16.6 C6.4 16.4 6 15.4 6.2 14.6 Z" fill="#034694" stroke-linejoin="round"/><circle cx="9.7" cy="12.9" r=".55" fill="#FFFFFF"/></g>${trevo(2.7)}${trevo(23.3)}`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Werder Brema: um diamante comprido (losango esticado na vertical), verde, com um W branco dentro
  if (chave === "DE-SVW") {
    const dia = "M13 0.8 L23.4 15 L13 29.2 L2.6 15 Z";
    return `<path d="${dia}" fill="#1D9053"/><path d="M13 3.4 L21.2 15 L13 26.6 L4.8 15 Z" fill="none" stroke="#FFFFFF" stroke-width=".6"/>`
      + `<text x="13" y="19.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="12" textLength="11" lengthAdjust="spacingAndGlyphs" fill="#FFFFFF">W</text>`
      + `<path d="${dia}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>`;
  }
  // Fiorentina: losango com a metade de cima branca e a de baixo roxa, e a flor-de-lis vermelha no centro
  if (chave === "IT-FIO") {
    const los = "M13 1 L24.4 15 L13 29 L1.6 15 Z";
    const petala = "M13.6 13.2 C14.8 10 18.6 9.4 19.8 11.6 C20.6 13.4 19 15.2 17.4 14.3 C18.4 13.5 17.9 12.3 16.8 12.5 C15.6 12.7 14.7 13.8 14.3 15.2 Z";
    const flor = `<g fill="#D0102C" stroke="#FFFFFF" stroke-width=".45" stroke-linejoin="round"><path d="M13 4.8 C15.2 7.4 15.8 10 13 13.8 C10.2 10 10.8 7.4 13 4.8 Z"/><path d="${petala}"/><path d="${petala}" transform="translate(26 0) scale(-1 1)"/>`
      + `<path d="M12.1 16.4 L11.2 21 L13 19.6 L14.8 21 L13.9 16.4 Z"/><rect x="9.2" y="14.6" width="7.6" height="1.9" rx=".5"/></g>`;
    return `<defs><clipPath id="cFIO"><path d="${los}"/></clipPath></defs><g clip-path="url(#cFIO)"><rect width="26" height="15" fill="#FFFFFF"/><rect y="15" width="26" height="15" fill="#5B2A86"/></g>${flor}`
      + `<path d="${los}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>`;
  }
  // Milan: um oval dividido ao meio; em cima a cruz vermelha no branco (a bandeira da cidade), embaixo listras vermelhas e pretas
  if (chave === "IT-MIL") {
    return `<defs><clipPath id="cMIL"><ellipse cx="13" cy="15" rx="10.6" ry="13.6"/></clipPath></defs><g clip-path="url(#cMIL)"><rect width="26" height="15" fill="#FFFFFF"/><rect x="11.6" y="0" width="2.8" height="15" fill="#D0102C"/><rect x="0" y="6.4" width="26" height="2.8" fill="#D0102C"/>`
      + `${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${(k * 26 / 8).toFixed(2)}" y="15" width="${(26 / 8 + 0.05).toFixed(2)}" height="15" fill="${k % 2 ? "#0A0A0A" : "#D0102C"}"/>`).join("")}<path d="M0 15 H26" stroke="${TINTA}" stroke-width=".8"/></g>`
      + `<ellipse cx="13" cy="15" rx="10.6" ry="13.6" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Braga: escudo com o topo de torre de castelo (ameias), dividido ao meio (vermelho e branco) e "SC BRAGA" em preto e branco
  if (chave === "PT-SCB") {
    const esc = "M2.4 6 V2 H6 V4.2 H8.6 V2 H12 V4.2 H14 V2 H17.4 V4.2 H20 V2 H23.6 V6 V17.4 Q23.6 25 13 29 Q2.4 25 2.4 17.4 Z";
    const l = (t: string, y: number, tam: number, larg: number) => `<text x="13" y="${y}" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="${tam}" textLength="${larg}" lengthAdjust="spacingAndGlyphs" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".8" paint-order="stroke">${t}</text>`;
    return `<defs><clipPath id="cSCB"><path d="${esc}"/></clipPath></defs><g clip-path="url(#cSCB)"><rect width="13" height="30" fill="#E30613"/><rect x="13" width="13" height="30" fill="#FFFFFF"/></g>`
      + l("SC", 14.6, 6.4, 7) + l("BRAGA", 21, 5, 14)
      + `<path d="${esc}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>`;
  }
  // Newcastle: escudinho dourado com 5 listras (3 pretas e 2 brancas), a torre com a bandeira vermelha em cima, um cavalo cinza empinado
  // de cada lado virado para o escudo e a faixa azul-clara embaixo com o nome
  if (chave === "EN-NEW") {
    const OURO3 = "#D4A537", esc = "M8.6 10.4 H17.4 V17 Q17.4 21.4 13 23 Q8.6 21.4 8.6 17 Z";
    const cavalo = `<path d="M6.2 1.2 C7.4 1.6 8.6 2.6 8.8 3.4 L8.4 4.2 C7.6 4.4 6.8 4 6.4 3.8 C6 4.8 6.2 5.8 6.6 6.4 L8.6 6.2 L8.4 7.8 L7.8 7.6 L7.8 6.9 L6.2 8.2 C5.6 9.6 5 10.2 4.6 10.4 L5.2 13.6 L4.2 13.6 L3.8 11.6 L3.2 13.6 L2.2 13.6 L2.6 11 C1.6 10.4 1.4 9 1.8 8 C.4 8.4 -.2 10.2 .4 11.4 C-1 10.6 -.6 7.6 1.6 7 C2.6 5.8 3.6 4 4.4 2.6 L5.2 .2 L5.6 1 L5.8 .4 Z" fill="#9AA0A6" stroke="#3C4248" stroke-width=".35" stroke-linejoin="round"/>`
      + `<path d="M5 1.4 C4.3 2.6 3.7 3.8 3 5.2" fill="none" stroke="#3C4248" stroke-width=".7" stroke-linecap="round"/><circle cx="6.9" cy="2.3" r=".3" fill="#1A1A1A"/><circle cx="8.3" cy="3.6" r=".18" fill="#1A1A1A"/>`;
    const torre = `<path d="M10.8 10.4 V6.8 H11.8 V7.6 H12.5 V6.8 H13.5 V7.6 H14.2 V6.8 H15.2 V10.4 Z" fill="${OURO3}" stroke="#6B4E12" stroke-width=".3"/><path d="M13 6.8 V2.2" stroke="#3C2A08" stroke-width=".4"/><path d="M13.2 2.2 L16.4 3.1 L13.2 4.1 Z" fill="#D0102C"/>`;
    const listras = [0, 1, 2, 3, 4].map((k) => `<rect x="${(8.6 + k * 1.76).toFixed(2)}" y="10" width="1.8" height="14" fill="${k % 2 ? "#FFFFFF" : "#0A0A0A"}"/>`).join("");
    return `${torre}<defs><clipPath id="cNEW"><path d="${esc}"/></clipPath></defs><g clip-path="url(#cNEW)">${listras}</g><path d="${esc}" fill="none" stroke="${OURO3}" stroke-width="1.1" stroke-linejoin="round"/>`
      + `<g transform="translate(.4 8.4)">${cavalo}</g><g transform="translate(25.6 8.4) scale(-1 1)">${cavalo}</g>`
      + `<path d="M1 23.6 H25 L24 25.6 L25 27.6 H1 L2 25.6 Z" fill="#7CC4F0" stroke="#1B3A5C" stroke-width=".35" stroke-linejoin="round"/>`
      + `<text x="13" y="26.8" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.2" textLength="17" lengthAdjust="spacingAndGlyphs" fill="#0B1F4D">NEWCASTEL</text>`;
  }
  // Estoque (Stoke): escudo com 5 listras verticais (3 vermelhas e 2 brancas) e, embaixo, uma faixa azul curva acompanhando o escudo com 1809
  if (chave === "EN-STK") {
    const esc = "M3 2.6 H23 V15 Q23 24.6 13 28.6 Q3 24.6 3 15 Z";
    const listras = [0, 1, 2, 3, 4].map((k) => `<rect x="${(3 + k * 4).toFixed(2)}" y="0" width="4.05" height="30" fill="${k % 2 ? "#FFFFFF" : "#E03A3E"}"/>`).join("");
    return `<defs><clipPath id="cSTK"><path d="${esc}"/></clipPath><path id="aSTK" d="M4.6 21.8 Q13 27.6 21.4 21.8"/></defs><g clip-path="url(#cSTK)">${listras}</g>`
      + `<path d="${esc}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>`
      + `<path d="M3.4 18.6 Q13 25.2 22.6 18.6 L23.4 22.4 Q13 29 2.6 22.4 Z" fill="#1D428A" stroke="${TINTA}" stroke-width=".7" stroke-linejoin="round"/>`
      + `<text font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="3.2" letter-spacing=".3" fill="#FFFFFF" text-anchor="middle"><textPath href="#aSTK" startOffset="50%">1809</textPath></text>`;
  }
  // Lids Unido (Leeds): em cima azul, embaixo listrado na diagonal (amarelo e azul) e uma faixa branca vertical no meio com L, U, F, C de cima para baixo
  if (chave === "EN-LEE") {
    const esc = "M3 2.6 H23 V15 Q23 24.6 13 28.6 Q3 24.6 3 15 Z", AZ = "#1D428A", AM = "#FFCD00";
    const diag = Array.from({ length: 10 }, (_, k) => `<rect x="${-14 + k * 4}" y="10" width="2" height="40" fill="${AM}"/>`).join("");
    const letras = ["L", "U", "F", "C"].map((l, k) => `<text x="13" y="${(8.2 + k * 5.1).toFixed(1)}" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="5" fill="${AZ}">${l}</text>`).join("");
    return `<defs><clipPath id="cLEE"><path d="${esc}"/></clipPath></defs><g clip-path="url(#cLEE)"><rect width="26" height="30" fill="${AZ}"/><g transform="rotate(35 13 22)">${diag}</g>`
      + `<rect x="0" y="0" width="26" height="10.6" fill="${AZ}"/><path d="M0 10.6 H26" stroke="${AM}" stroke-width=".7"/><rect x="10.2" y="0" width="5.6" height="30" fill="#FFFFFF"/><path d="M10.2 0 V30 M15.8 0 V30" stroke="${AM}" stroke-width=".6"/></g>`
      + letras + `<path d="${esc}" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}" stroke-linejoin="round"/>`;
  }
  // Brentford: círculo vermelho com um círculo branco dentro e uma abelha no meio
  if (chave === "EN-BRE") {
    const abelha = `<g stroke="#111111" stroke-width=".45" stroke-linejoin="round">`
      // as asas saem do tronco (do alto do corpo listrado), atrás dele
      + `<ellipse cx="9.4" cy="13.6" rx="3.4" ry="2" fill="#DCEBF7" transform="rotate(-24 9.4 13.6)"/><ellipse cx="16.6" cy="13.6" rx="3.4" ry="2" fill="#DCEBF7" transform="rotate(24 16.6 13.6)"/>`
      + `<ellipse cx="13" cy="17.4" rx="3.4" ry="4.8" fill="#FFC20E"/><path d="M9.8 16.4 H16.2 M9.7 18.6 H16.3 M10.4 20.6 H15.6" stroke="#111111" stroke-width="1.1"/>`
      + `<circle cx="13" cy="10.8" r="1.9" fill="#111111"/><path d="M12.2 9.2 Q11.2 7.4 10 7.2 M13.8 9.2 Q14.8 7.4 16 7.2" fill="none" stroke-width=".55" stroke-linecap="round"/><path d="M13 22.2 L13 23.6" stroke-width=".8" stroke-linecap="round"/></g>`;
    return `<circle cx="13" cy="15" r="12.4" fill="#E30613"/><circle cx="13" cy="15" r="9.4" fill="#FFFFFF"/>${abelha}<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  // Juventus: um J grande no formato de escudo, cortado no meio por um fio vazio (parece um J duplo)
  if (chave === "IT-JUV") {
    const j = "M5.4 4.6 H17.6 V18 Q17.6 25.6 11.6 25.6 Q6 25.6 5.6 20";
    return `<defs><mask id="mJUV" maskUnits="userSpaceOnUse" x="-2" y="-2" width="30" height="34"><rect x="-2" y="-2" width="30" height="34" fill="#FFF"/><path d="${j}" fill="none" stroke="#000" stroke-width=".8"/></mask></defs>`
      + `<g mask="url(#mJUV)" fill="none" stroke-linejoin="miter"><path d="${j}" stroke="#FFFFFF" stroke-width="8.2"/><path d="${j}" stroke="#0A0A0A" stroke-width="6.6"/></g>`;
  }
  // Nápoles: uma bola azul com um N branco dentro
  if (chave === "IT-NAP") {
    const az = c1.toLowerCase() === "#ffffff" ? (c2r ?? "#12A0D7") : c1;
    return `<circle cx="13" cy="15" r="12.4" fill="${az}"/><circle cx="13" cy="15" r="10.6" fill="none" stroke="#FFFFFF" stroke-width="1"/>`
      + `<text x="13" y="21.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="18" fill="#FFFFFF">N</text>`
      + `<circle cx="13" cy="15" r="12.4" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  const MARINHO = "#0B1F4D", OURO = "#D4AF37", OURO_ESC = "#9C7A1E";
  // Real Madrigal: escudo branco com a faixa diagonal azul, contorno azul-marinho e a coroa dourada em cima
  if (chave === "ES-RMA") {
    const esc = "M4 9 H22 V17.5 Q22 25 13 28.8 Q4 25 4 17.5 Z";
    const coroa = `<path d="M5 8.6 L4.2 3.2 L8 5.6 L10.4 1.6 L13 4.6 L15.6 1.6 L18 5.6 L21.8 3.2 L21 8.6 Z" fill="${OURO}" stroke="${MARINHO}" stroke-width=".7" stroke-linejoin="round"/>`
      + `<rect x="5" y="7" width="16" height="1.6" fill="${OURO_ESC}"/>` + [[8, 4.9], [13, 3.8], [18, 4.9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".75" fill="#C8102E"/>`).join("");
    return `<defs><clipPath id="escRMA"><path d="${esc}"/></clipPath></defs><path d="${esc}" fill="#FFFFFF"/><g clip-path="url(#escRMA)"><path d="M2 12 L6 9 L26 23 L22 27 Z" fill="#3A4FA0"/></g>`
      + `<text x="13" y="20" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="8" fill="${OURO}" stroke="${MARINHO}" stroke-width=".35" paint-order="stroke">RM</text>`
      + `<path d="${esc}" fill="none" stroke="${MARINHO}" stroke-width="${borda}" stroke-linejoin="round"/>${coroa}`;
  }
  // Arsenau: escudo vermelho com a silhueta de um canhão no meio, contorno azul-marinho
  if (chave === "EN-ARS") {
    const esc = "M1 1 H25 V14 Q25 24 13 29 Q1 24 1 14 Z";
    const canhao = `<g fill="#FFFFFF" stroke="${MARINHO}" stroke-width=".45" stroke-linejoin="round"><path d="M4.5 14.6 Q4.2 12.6 6 12.2 L21.6 10 Q23 9.9 23 11 L23 12.3 Q23 13.3 21.6 13.4 L6.4 16.4 Q4.8 16.6 4.5 14.6 Z"/><rect x="22.4" y="9.6" width="1.4" height="4.2" rx=".5"/><circle cx="9.6" cy="18.4" r="3.4"/><circle cx="9.6" cy="18.4" r="1" fill="${MARINHO}" stroke="none"/></g>`;
    return `<path d="${esc}" fill="#EF0107"/>${canhao}<path d="${esc}" fill="none" stroke="${MARINHO}" stroke-width="${borda}" stroke-linejoin="round"/>`;
  }
  // Paris São Germano: redondo azul-marinho, com a torre Eiffel dourada no meio e o anel branco
  if (chave === "FR-PSG") {
    const torre = `<g fill="#DA291C" stroke="#8E1A12" stroke-width=".3" stroke-linejoin="round"><path d="M13 3.6 L13.7 8 L14.6 12.5 L16.4 19 L19.4 25.6 H16.6 Q15.6 22.4 13 22.4 Q10.4 22.4 9.4 25.6 H6.6 L9.6 19 L11.4 12.5 L12.3 8 Z"/></g>`
      + `<rect x="10.8" y="12.2" width="4.4" height="1.1" fill="#8E1A12"/><rect x="9.2" y="18.6" width="7.6" height="1.2" fill="#8E1A12"/>`;
    return `<circle cx="13" cy="15" r="12.6" fill="${MARINHO}"/><circle cx="13" cy="15" r="11" fill="none" stroke="#FFFFFF" stroke-width=".9"/>${torre}<circle cx="13" cy="15" r="12.6" fill="none" stroke="${TINTA}" stroke-width="${borda * 0.8}"/>`;
  }
  if (chave === "BOT") c1 = "#0A0A0A";
  if (chave === "CRU") c1 = "#0B3D91"; // todo azul
  if (chave === "FR-PFC") c1 = "#1B2A5B"; // todo azul-marinho
  if (chave === "REM") c1 = "#0B1F4D"; // o azul do Remo, inteiro // escudo preto, sempre (a estrela branca vai no centro)
  const c2 = c2r && c2r.toLowerCase() !== c1.toLowerCase() ? c2r : c1.toLowerCase() === "#ffffff" ? "#0A0A0A" : "#FFFFFF";
  const { forma, desenho } = modeloEscudo(chave), d = FORMAS[forma], id = `escR${forma}`;
  // Corinthians: um filete vermelho por dentro do contorno (o detalhe da marca, sem mudar o formato)
  const DETALHE: Record<string, string> = { COR: "#D0102C", GRE: "#FFFFFF", SPT: "#FFD200" };
  // Santos: coroa branca com contorno preto logo acima da letra
  const COROA = chave === "SAN" ? `<path d="M8.5 14.2 L8.5 10.6 L10.9 12.5 L13 9.6 L15.1 12.5 L17.5 10.6 L17.5 14.2 Z" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".6" stroke-linejoin="round"/>` : "";
  // Fluminense: o escudo dividido ao meio (uma cor de cada lado) e um F branco no centro, com contorno escuro para aparecer em qualquer cor de fundo
  const LETRA_FLU = chave === "FLU" ? `<text x="13" y="21.5" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="17" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".7" paint-order="stroke">F</text>` : "";
  // Liverpool: "YNWA" em branco, fininho, no espaço vermelho acima da letra
  const YNWA = chave === "EN-LIV" ? `<text x="13" y="7.4" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="400" font-size="4.6" letter-spacing=".5" fill="#FFFFFF">YNWA</text>` : "";
  // Manchester Celeste: tudo azul, com três listras diagonais brancas
  const LISTRAS_MCI = (azul: string) => `<rect width="26" height="30" fill="${azul}"/><g transform="rotate(-45 13 15)" fill="#FFFFFF">${[9.2, 14.8, 20.4].map((y) => `<rect x="-10" y="${y}" width="50" height="2.6"/>`).join("")}</g>`;
  // Lyon Leonês: a silhueta de um leão azul-marinho no centro do escudo (filete branco para aparecer no azul)
  // Tottenhão: escudo nas cores do clube com um galo azul-marinho em cima de uma bola
  const GALO = chave === "EN-TOT" ? (() => {
    const m = "#132257";
    const galo = "M7.2 6.2 C7.6 5 9 4.6 10 5.2 L10.6 4 L11.2 5 L11.9 3.9 L12.2 5.4 C12.8 6 12.9 7 12.4 7.8 C13.6 8.6 15.6 8.8 17.2 8 C17.6 6 18.6 4.2 20.4 3.4 C19.6 5 19.8 6.4 20.6 7.4 C21.2 5.6 22.4 4.8 23.4 4.8 C22.2 6.2 22.4 8.6 21.4 10.6 C20.6 12.6 18.6 14 16 14.4 L15.6 16.4 L16.8 17.2 L13.8 17.2 L14.4 14.4 L12.6 14.2 L12.4 16.4 L13.4 17.2 L10.6 17.2 L11.2 14 C9.4 13.2 8.4 11.6 8.4 9.8 C8.4 9 8.6 8.4 8.8 8 L6.2 7.4 Z";
    const bola = `<circle cx="13.2" cy="22.2" r="4.8" fill="${m}"/><path d="M13.2 20.4 L14.9 21.6 L14.3 23.6 L12.1 23.6 L11.5 21.6 Z" fill="#FFFFFF"/><path d="M13.2 20.4 V17.6 M14.9 21.6 L17.6 20.6 M14.3 23.6 L15.8 26 M12.1 23.6 L10.6 26 M11.5 21.6 L8.8 20.6" stroke="#FFFFFF" stroke-width=".5"/>`;
    return `<g transform="translate(-1.6 .6)">${bola.replace(/13\.2/g, "14.8")}</g><g transform="translate(0 .8)"><path d="${galo}" fill="${m}"/><circle cx="9.7" cy="6.5" r=".5" fill="#FFFFFF"/></g>`;
  })() : "";
  // Leão do Pici: o escudo dividido ao meio, metade azul e metade vermelha (desenho "meio a meio")
  // (Sport Leão: o mesmo leão em amarelo vivo, com filete preto, e um filete amarelo por dentro do contorno)
  const leao = (corpo: string, rosto: string, filete: string, olho: string) => `<g transform="translate(3.4 7.4) scale(.76)" stroke="${filete}" stroke-width=".8" stroke-linejoin="round" fill="${corpo}"><path d="M21.6 8.6 C23.6 8.2 24.4 6.6 24 4.6" fill="none" stroke="${corpo}" stroke-width="1.3" stroke-linecap="round"/><circle cx="24" cy="4.2" r="1.3"/><path d="M9 6.6 C13 5.6 18 5.8 21 7.2 C22.4 8 22.6 10 22 11.6 L21.6 13 L22 19.6 L19.8 19.6 L19.2 14.4 L18.2 14.6 L17.6 19.6 L15.4 19.6 L15.4 14.4 L12 14.2 L11.4 19.6 L9.2 19.6 L9.2 14 L8.4 19.6 L6.2 19.6 L6.6 12.6 Z"/><path d="M7.20 2.00 L9.08 3.67 L11.58 3.82 L11.73 6.32 L13.40 8.20 L11.73 10.08 L11.58 12.58 L9.08 12.73 L7.20 14.40 L5.32 12.73 L2.82 12.58 L2.67 10.08 L1.00 8.20 L2.67 6.32 L2.82 3.82 L5.32 3.67 Z"/><path d="M2.2 8.8 C2.2 6.6 3.8 5.4 5.8 5.6 C7.6 5.8 8.8 7.2 8.6 9.2 C8.4 11.2 6.8 12.2 5 12 C4 11.9 3.4 11.4 3 10.8 L1.4 10.6 C1 10.4 .9 9.9 1.2 9.6 Z" fill="${rosto}"/><circle cx="4.6" cy="8.2" r=".55" fill="${olho}" stroke="none"/><path d="M1.6 10 L2.6 10.2" stroke="${olho}" stroke-width=".5"/></g>`;
  // Aston Vila: bola vinho com uma bola azul por dentro e um leão de pé, de lado
  if (chave === "EN-AVL") return `<circle cx="13" cy="15" r="12.4" fill="${c1 || "#670E36"}" stroke="${TINTA}" stroke-width="${borda * 0.8}"/><circle cx="13" cy="15" r="9.6" fill="${c2r || "#95BFE5"}" stroke="${TINTA}" stroke-width=".5"/>`
    + `<g transform="translate(13 15.2) scale(.82) translate(-13 -15.4)">${leao("#F2C200", "#E0A800", "#0A0A0A", "#0A0A0A")}</g>`;
  // Turim Grená: bola grená com a silhueta de um touro branco, de lado
  if (chave === "IT-TOR") return `<circle cx="13" cy="15" r="12.4" fill="${c1 || "#8A1E03"}" stroke="${TINTA}" stroke-width="${borda * 0.8}"/><circle cx="13" cy="15" r="10.6" fill="none" stroke="#FFFFFF" stroke-width=".6"/>`
    + `<path fill="#FFFFFF" d="M7.4 11.9 L9.6 11.2 Q14.4 11.9 17.2 11.6 Q19.8 11.5 20.8 13.1 Q21.6 14.3 21.4 16 L22.8 19 L22 19.2 L21.1 17 L20.9 21.6 L19.4 21.6 L19.2 18.4 L18.4 18.4 L18 21.6 L16.5 21.6 L16.7 18.2 Q13.6 18.8 11.6 18 L11.2 21.6 L9.7 21.6 L9.7 18.4 L9.1 21.6 L7.6 21.6 L8.3 17 Q6.8 16.8 5.8 16 Q4.8 15.4 5 14.4 Q5.3 12.6 7.4 11.9 Z"/><path d="M7.9 12.2 Q7.2 9.8 5.2 9.4 M9.2 11.8 Q9.4 9.4 11.2 8.8" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/><circle cx="7.2" cy="13.6" r=".38" fill="${c1 || "#8A1E03"}"/>`;
  const LEAO = chave === "FR-LYO" ? leao("#0B1F4D", "#132C66", "#FFFFFF", "#FFFFFF") : chave === "SPT" ? leao("#FFD200", "#F2B705", "#0A0A0A", "#0A0A0A") : "";
  // Barça: o escudo listrado azul e grená embaixo; em cima, dividido ao meio: a cruz vermelha num lado e as listras da Catalunha no outro
  const CATALUNHA = chave === "ES-BAR" ? `<rect x="0" y="0" width="13" height="14" fill="#FFFFFF"/><rect x="6" y="0" width="2.4" height="14" fill="#DA121A"/><rect x="0" y="6.2" width="13" height="2.4" fill="#DA121A"/>`
    + `<rect x="13" y="0" width="13" height="14" fill="#FCDD09"/>${[1, 3, 5, 7].map((k) => `<rect x="${(13 + k * 13 / 9).toFixed(2)}" y="0" width="${(13 / 9).toFixed(2)}" height="14" fill="#DA121A"/>`).join("")}`
    + `<path d="M0 14 H26 M13 0 V14" stroke="${TINTA}" stroke-width=".9"/>` : "";
  // Botafogo: o mesmo formato, todo preto, só com a estrela solitária branca no centro (sem letra)
  const ESTRELA = chave === "BOT" ? `<path d="M13.00 8.20 L14.70 13.05 L19.85 13.18 L15.76 16.30 L17.23 21.22 L13.00 18.30 L8.77 21.22 L10.24 16.30 L6.15 13.18 L11.30 13.05 Z" fill="#FFFFFF" stroke-linejoin="round"/>` : "";
  // Cruzeiro: o escudo todo azul, com 4 estrelas brancas nas pontas do Cruzeiro do Sul (ligando os pontos, sai a cruz)
  const CRUZEIRO = chave === "CRU" ? `<path d="M13.00 3.00 L13.66 4.89 L15.66 4.93 L14.07 6.15 L14.65 8.07 L13.00 6.92 L11.35 8.07 L11.93 6.15 L10.34 4.93 L12.34 4.89 Z M13.40 17.60 L14.11 19.63 L16.25 19.67 L14.54 20.97 L15.16 23.03 L13.40 21.80 L11.64 23.03 L12.26 20.97 L10.55 19.67 L12.69 19.63 Z M7.40 10.30 L7.99 11.99 L9.78 12.03 L8.35 13.11 L8.87 14.82 L7.40 13.80 L5.93 14.82 L6.45 13.11 L5.02 12.03 L6.81 11.99 Z M18.60 9.80 L19.16 11.42 L20.88 11.46 L19.51 12.50 L20.01 14.14 L18.60 13.16 L17.19 14.14 L17.69 12.50 L16.32 11.46 L18.04 11.42 Z" fill="#FFFFFF"/>` : "";
  // Vasco: a cruz vermelha (de pontas largas) no meio da faixa diagonal
  const CRUZ_VAS = chave === "VAS" ? `<g transform="translate(13 14.4) rotate(-41)"><path d="M-1 -1 L-1.6 -4.4 H1.6 L1 -1 L4.4 -1.6 V1.6 L1 1 L1.6 4.4 H-1.6 L-1 1 L-4.4 1.6 V-1.6 Z" fill="#D0102C" stroke="#7A0A18" stroke-width=".25" stroke-linejoin="round"/></g>` : "";
  // Atlético de Madri: dividido ao meio; embaixo listrado de vermelho e branco, em cima uma árvore azul-marinho
  const ARVORE = chave === "ES-ATM" ? `<rect x="0" y="0" width="26" height="30" fill="#FFFFFF"/>${[0, 2, 4, 6, 8, 10, 12].map((k) => `<rect x="${(k * 26 / 13).toFixed(2)}" y="14" width="${(26 / 13).toFixed(2)}" height="16" fill="#CB3524"/>`).join("")}`
    + `<rect x="0" y="0" width="26" height="14" fill="#FFFFFF"/><g fill="#1B2A5C"><path d="M12.3 13.8 L12.5 9.6 L10.8 8.4 L11.1 8 L12.6 8.9 L12.7 7.6 H13.3 L13.4 8.9 L14.9 8 L15.2 8.4 L13.5 9.6 L13.7 13.8 Z"/><ellipse cx="13" cy="7.2" rx="3.6" ry="2.6"/><circle cx="9.9" cy="8.4" r="1.9"/><circle cx="16.1" cy="8.4" r="1.9"/><circle cx="11.2" cy="6" r="1.7"/><circle cx="14.8" cy="6" r="1.7"/></g>`
    + `<path d="M0 14 H26" stroke="${TINTA}" stroke-width=".9"/>` : "";
  // Galatasaray: dividido ao meio (uma cor de cada lado) com um G branco no centro
  const LETRA_GAL = chave === "TR-GAL" ? `<text x="13" y="21.5" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="17" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".7" paint-order="stroke">G</text>` : "";
  // Paris FC: todo azul-marinho com a torre Eiffel (a mesma do Paris São Germano) em branco
  const TORRE_PFC = chave === "FR-PFC" ? `<g fill="#FFFFFF"><path d="M13 3.6 L13.7 8 L14.6 12.5 L16.4 19 L19.4 25.6 H16.6 Q15.6 22.4 13 22.4 Q10.4 22.4 9.4 25.6 H6.6 L9.6 19 L11.4 12.5 L12.3 8 Z"/></g><rect x="10.8" y="12.2" width="4.4" height="1.1" fill="#1B2A5B"/><rect x="9.2" y="18.6" width="7.6" height="1.2" fill="#1B2A5B"/>` : "";
  // Sporting Lisboeta: listrado na horizontal com as cores do clube e só a cabeça do leão amarela no centro
  const LEAO_SCP = chave === "PT-SCP" ? cabecaLeao("#E8A20C", "#FFD43B", "#FFF3C4", "#0A0A0A") : "";
  // Atalanta (Bérgamo): a cabeça de uma mulher de perfil, toda branca, no centro do escudo
  const MULHER_ATA = chave === "IT-ATA" ? `<path d="M11.4 8.6 C12.6 7.6 15.6 7.4 17.2 8.8 C18.8 8.6 20.2 9.8 19.8 11.4 C19.6 12.6 18.4 13 17.6 12.8 C17.8 14.6 17.4 16.4 16.4 17.6 L16.8 21.4 L12 21.4 L12.4 19 C11.6 18.8 10.8 18.6 10.6 17.8 L10.4 17.2 L9.8 16.9 L10.3 16.5 L9.8 16.1 L10.2 15.6 L9.2 14.4 L10.2 13.2 C10.2 11.2 10.4 9.6 11.4 8.6 Z" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".5" stroke-linejoin="round"/>` : "";
  // clubes da Red Boi: os dois touros com o sol no meio do escudo, numa placa clara para aparecer em qualquer cor
  const RED_BOI = ["RBB", "DE-RBL", "US-NYR", "AT-SAL"].includes(chave) ? `<ellipse cx="13" cy="15.2" rx="11" ry="6.8" fill="#FFFFFF" stroke="${TINTA}" stroke-width=".5"/><g transform="translate(2.5 10.2) scale(.21)">${emblemaTouros("#E1001A", "#F2C200")}</g>` : "";
  // Leverkusen: o 04 branco no centro do escudo (no lugar da letra)
  const NUM_B04 = chave === "DE-B04" ? `<text x="13" y="20.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".7" paint-order="stroke">04</text>` : "";
  // Corinthians: a bandeira listrada preto e branco flamulando no centro, com o quadradinho vermelho no canto de cima
  const BAND_COR = chave === "COR" ? bandeiraFlamula(["#0A0A0A", "#FFFFFF", "#0A0A0A", "#FFFFFF", "#0A0A0A"], 7.4, 19.6, 9.6, 19.2, "#D0102C", "#FFFFFF") : "";
  // Remo: o escudo inteiro na cor do clube, com o C e o R brancos ocupando o mesmo lugar (o C embaixo, o R por cima)
  const LETRAS_REM = chave === "REM" ? `<text x="13" y="22.4" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="19" fill="#FFFFFF">C</text><text x="13.6" y="20.6" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="12.5" fill="#FFFFFF" stroke="${c1}" stroke-width=".9" paint-order="stroke">R</text>` : "";
  // Como: o nome COMO escrito na cor do clube, no espaço branco do escudo
  const NOME_COM = chave === "IT-COM" ? `<text x="13" y="15.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="5" textLength="12" lengthAdjust="spacingAndGlyphs" fill="${c1}">COMO</text>` + [[18.2, 9.6], [20.4, 7.6], [22.6, 5.6]].map(([y, w]) => `<path d="M${13 - w / 2} ${y} q${w / 8} -.9 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0" fill="none" stroke="${c1}" stroke-width=".55" stroke-linecap="round"/>`).join("") : "";
  // símbolos no lugar da letra: ave preta (Liverpul), tridente (Manchester Vermelho), dragão (Portu), elmo (Ájax), águia (Frankfurt), coelho (Coelho Mineiro)
  const SIMBOLO = chave === "EN-LIV" ? simave() : chave === "EN-MUN" ? simtridente("#0A0A0A", "#FBE122") : chave === "PT-FCP" ? simdragao("#F2C200", "#0A0A0A")
    : chave === "NL-AJA" ? `<g transform="translate(13.6 15) scale(.86) translate(-13 -15)">${simelmo(c2 || "#D2122E", "#0A0A0A", "#0A0A0A")}</g>` : chave === "DE-SGE" ? `<g transform="translate(13 14.6) scale(.92 1.3) translate(-13 -7.6)">${aguiaAberta(c2 || "#E1000F", "#FFFFFF")}</g>`
    : chave === "AME" ? simcoelho("#FFFFFF", "#0A0A0A")
    : chave === "FR-LIL" ? `<g transform="translate(13 15.6) scale(.96) translate(-13 -15.8)" stroke="#0A0A0A" stroke-width=".5" stroke-linejoin="round" stroke-linecap="round">`
      + `<path d="M7.4 9.8 L5.2 8.8 L6 12 Z M18.6 9.8 L20.8 8.8 L20 12 Z" fill="#FFFFFF"/>`
      + `<path d="M13 8.6 Q18 8.4 19.6 11.4 Q21.4 14 20.6 17 Q21.4 19.8 19 21.6 Q16.4 23.4 13 23.2 Q9.6 23.4 7 21.6 Q4.6 19.8 5.4 17 Q4.6 14 6.4 11.4 Q8 8.4 13 8.6 Z" fill="#FFFFFF"/>`
      + `<path d="M11.8 10.2 Q13 9.6 14.2 10.2 M12.2 11.2 Q13 10.8 13.8 11.2" fill="none" stroke-width=".35"/>`
      + `<path d="M8.8 11.8 L12 12.8 M17.2 11.8 L14 12.8" fill="none" stroke-width=".7"/>`
      + `<circle cx="10.4" cy="13.8" r=".8" fill="#0A0A0A" stroke="none"/><circle cx="15.6" cy="13.8" r=".8" fill="#0A0A0A" stroke="none"/>`
      + `<path d="M11.2 15.4 Q13 14.6 14.8 15.4 Q14.6 16.8 13 17 Q11.4 16.8 11.2 15.4 Z" fill="#0A0A0A"/>`
      + `<path d="M13 17 V17.8 M13 17.8 Q10.2 17.6 7.6 19.8 M13 17.8 Q15.8 17.6 18.4 19.8" fill="none"/>`
      + `<path d="M9 20.2 Q13 22.6 17 20.2" fill="none" stroke-width=".55"/><path d="M10 20.9 L10.6 19.2 L11.2 21.3 M16 20.9 L15.4 19.2 L14.8 21.3" fill="#FFFFFF" stroke-width=".35"/></g>`
    : chave === "ES-ATH" ? `<g stroke="#0A0A0A" stroke-width=".45" stroke-linejoin="round"><path d="M12.1 23.4 L12.4 17.2 L10.6 15.6 L11 15.1 L12.5 16.2 L12.7 14.2 H13.3 L13.5 16.2 L15 15 L15.4 15.5 L13.6 17.2 L13.9 23.4 Z" fill="#7A4A22"/>`
      + `<g fill="#2F8A3A"><circle cx="13" cy="10.4" r="4.4"/><circle cx="9.2" cy="12.6" r="3.1"/><circle cx="16.8" cy="12.6" r="3.1"/><circle cx="10.6" cy="8.8" r="2.5"/><circle cx="15.4" cy="8.8" r="2.5"/></g>`
      + `<path d="M9.4 23.6 H16.6" stroke-width=".6"/></g>`
    : chave === "EN-WHU" ? (() => {
      const martelo = `<rect x="12.35" y="7.6" width="1.3" height="15.4" rx=".5" fill="#F2C200" stroke="#0A0A0A" stroke-width=".4"/><path d="M9.6 5.6 H16.4 Q17 5.6 17 6.2 V8.6 Q17 9.2 16.4 9.2 H9.6 Q9 9.2 9 8.6 V6.2 Q9 5.6 9.6 5.6 Z" fill="#F2C200" stroke="#0A0A0A" stroke-width=".45"/><path d="M9.8 6.4 H16.2" stroke="#FFF3B0" stroke-width=".4"/>`;
      return `<g transform="rotate(-38 13 15.2)">${martelo}</g><g transform="rotate(38 13 15.2)">${martelo}</g>`;
    })()
    : chave === "EN-WOL" ? `<g transform="translate(13 13.6) scale(.9) translate(-13 -13.6)"><path d="M7.4 3.4 L10.4 8.6 Q13 7.6 15.6 8.6 L18.6 3.4 L19.4 10.4 L21.6 12.2 L19.8 13.1 L21.2 15.2 L18.6 15.5 L16 19.8 L14.6 23.2 Q13 24.4 11.4 23.2 L10 19.8 L7.4 15.5 L4.8 15.2 L6.2 13.1 L4.4 12.2 L6.6 10.4 Z" fill="#141414" stroke="#141414" stroke-width=".4" stroke-linejoin="round"/>`
      + `<path d="M8.6 11.6 L11.8 12.9 L10.4 13.9 Z M17.4 11.6 L14.2 12.9 L15.6 13.9 Z" fill="#F28C1E"/>`
      + `<path d="M11.4 15.6 L13 23.6 L14.6 15.6 M13 10 V14.6" fill="none" stroke="${c1 || "#FDB913"}" stroke-width=".35" stroke-linejoin="round"/><path d="M8.4 5.6 L10 8.6 M17.6 5.6 L16 8.6" stroke="${c1 || "#FDB913"}" stroke-width=".3"/></g>`
    : chave === "C-PAY" ? `<g stroke="#0A0A0A" stroke-width=".45" stroke-linejoin="round"><path d="M11.2 12.6 Q8 8.6 3.6 8.4 Q4.8 9.6 3.8 10.4 Q5.6 10.8 4.8 11.6 Q6.8 11.8 6.2 12.8 Q8.2 13.2 10.6 14.6 Z" fill="#123E8C"/><path d="M11 14.6 Q8 12.8 4.4 13.6 Q5.8 14.4 5.2 15.2 Q7 15.4 6.6 16.2 Q8.6 16.4 10.6 17 Z" fill="#123E8C"/>`
      + `<path d="M11 6.6 H14.4 V15.4 Q14.6 17.2 16.8 18 Q20 18.8 20.6 20.6 Q21 22.6 19 22.6 H10.2 Q9 22.6 9.2 21 L10.2 16.4 Q10.8 12.8 11 9.8 Z" fill="#FFFFFF"/>`
      + `<g fill="#FFFFFF"><circle cx="20.4" cy="19.2" r=".75"/><circle cx="19.2" cy="18.6" r=".7"/><circle cx="18.1" cy="18.2" r=".62"/><circle cx="17.1" cy="17.9" r=".55"/></g></g>`
    : chave === "ES-VAL" ? `<g transform="translate(13 17.6) scale(1.12) translate(-13 -17.6)"><path d="M13 15.6 L13.7 14.2 L14.3 15.4 Q15.4 15.2 16 16 Q18.4 13.6 22.4 14.2 Q21.2 15.4 21.4 17.2 Q20 16.6 19 17.6 Q18.6 18.8 17 18.6 Q16 19.4 15.4 21 Q14.2 20 13 21.6 Q11.8 20 10.6 21 Q10 19.4 9 18.6 Q7.4 18.8 7 17.6 Q6 16.6 4.6 17.2 Q4.8 15.4 3.6 14.2 Q7.6 13.6 10 16 Q10.6 15.2 11.7 15.4 L12.3 14.2 Z" fill="#0A0A0A"/><circle cx="12.4" cy="16.2" r=".3" fill="#F08A1C"/><circle cx="13.6" cy="16.2" r=".3" fill="#F08A1C"/></g>` : "";
  const detalhe = SIMBOLO + NOME_COM + LETRAS_REM + BAND_COR + NUM_B04 + RED_BOI + MULHER_ATA + LEAO_SCP + TORRE_PFC + LETRA_GAL + CRUZ_VAS + CRUZEIRO + ESTRELA + COROA + LETRA_FLU + YNWA + LEAO + GALO + (DETALHE[chave] ? `<path d="${d}" transform="translate(13 15) scale(.9) translate(-13 -15)" fill="none" stroke="${DETALHE[chave]}" stroke-width="1.1"/>` : "");
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${c1}"/><g clip-path="url(#${id})">${chave === "EN-MCI" ? LISTRAS_MCI(c1) : chave === "EN-MUN" ? `<rect width="26" height="30" fill="${c1}"/><g transform="rotate(-45 13 15)" fill="#FBE122">${[9.2, 14.8, 20.4].map((y) => `<rect x="-10" y="${y}" width="50" height="2.6"/>`).join("")}</g>` : chave === "FOR" || chave === "FLU" || chave === "TR-GAL" ? DESENHOS[3](c1, c2, "") : chave === "EN-TOT" || chave === "BOT" || chave === "CRU" || chave === "FR-PFC" || chave === "REM" || chave === "NL-AJA" || chave === "AME" || chave === "DE-SGE" || chave === "EN-WOL" || chave === "C-PAY" ? "" : chave === "CAP" ? `<rect width="26" height="30" fill="#C8102E"/><g transform="rotate(-45 13 15)" fill="#0A0A0A">${[-8, -2.4, 3.2, 8.8, 14.4, 20, 25.6, 31.2].map((y) => `<rect x="-14" y="${y}" width="54" height="2.8"/>`).join("")}</g>`
      + `<text x="8" y="10" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="5" fill="#FFFFFF" stroke="#0A0A0A" stroke-width=".7" paint-order="stroke">CAP</text>` : chave === "FLA" ? [0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="0" y="${(k * 30 / 8).toFixed(2)}" width="26" height="${(30 / 8).toFixed(2)}" fill="${k % 2 ? "#0A0A0A" : "#C8102E"}"/>`).join("")
      + `<rect x="13" y="0" width="13" height="15" fill="#C8102E"/><path d="M13 0 V15 H26" fill="none" stroke="#0A0A0A" stroke-width=".7"/><text x="19.6" y="12.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="9.5" fill="#FFFFFF">F</text>` : chave === "PT-SCP" ? [0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="0" y="${(k * 30 / 8).toFixed(2)}" width="26" height="${(30 / 8).toFixed(2)}" fill="${k % 2 ? c2 : c1}"/>`).join("") : DESENHOS[desenho](c1, c2, RED_BOI || NUM_B04 || BAND_COR || NOME_COM || SIMBOLO ? "" : inicial(nome))}${CATALUNHA}${ARVORE}</g>${detalhe}<path d="${d}" fill="none" stroke="${chave === "FOR" ? "#FFFFFF" : chave === "ES-VAL" ? "#F08A1C" : TINTA}" stroke-width="${borda}" stroke-linejoin="round"/>`;
}
/** Escudo pequeno, como elemento solto na página. */
export function svgEscudo(chave: string, c1: string, c2?: string, nome?: string, cls = "escudo"): string {
  return `<svg class="${cls}" viewBox="0 0 26 30" aria-hidden="true">${corpoEscudo(chave, c1, c2, nome)}</svg>`;
}
