// Retrato do jogador, estilo "ilustração esportiva" (versão 3, desenhada do zero).
// Construção anatômica de frente: crânio, maçãs, ângulo da mandíbula e queixo; pescoço com esternocleidomastoide,
// trapézio e ombros largos. Pintura sem contorno grosso: base em degradê, sombras de forma desfocadas, luz principal
// da esquerda, luz de recorte (na cor do clube) pela direita, e textura de pelo com ruído (barba, cabelo raspado).
// Quadro 400 × 480.

export interface ParamsRetrato {
  pele: string; cabelo: string; corCabelo: string; olhos: string; barba: string;
  /** largura do rosto (0 estreito a 1 largo) e queixo (0 fino a 1 quadrado) */
  largura?: number; queixo?: number;
  kit: { cor1: string; cor2: string; padrao: "lisa" | "listrasV" | "listrasH" | "faixa" };
  semente?: number;
}

type P = [number, number];
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
function mix(a: string, b: string, t: number): string {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const c = (s: number) => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t);
  return `#${((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1)}`;
}
const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
/** Curva suave (Catmull-Rom) pelos pontos. */
function curva(pts: P[], fechada = true): string {
  const n = pts.length, pt = (i: number): P => (fechada ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < (fechada ? n : n - 1); i++) {
    const p0 = pt(i - 1), p1 = pt(i), p2 = pt(i + 1), p3 = pt(i + 2);
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return fechada ? d + " Z" : d;
}
const espelho = (pts: P[]): P[] => pts.map(([x, y]) => [400 - x, y] as P).reverse();

let n = 0;
const uid = (p: string) => `${p}${++n}`;

/** Contorno do rosto (metade direita, de cima para o queixo). */
function meiaFace(l: number, q: number): P[] {
  const W = 80 + 10 * l, J = 60 + 14 * q + 6 * l, C = 16 + 12 * q;
  return [[200, 70], [200 + 0.72 * W, 82], [200 + 0.96 * W, 116], [200 + W, 160], [200 + W - 1, 196], [200 + W - 6, 228], [200 + J, 258], [200 + J - 18, 284], [200 + C + 8, 300], [200 + C, 305]];
}

export function svgRetrato(p: ParamsRetrato): string {
  // ids únicos na página inteira (vários retratos na mesma tela)
  const l = p.largura ?? 0.5, q = p.queixo ?? 0.5;
  const P = p.pele, sombra = mix(P, "#3B1408", 0.32), funda = mix(P, "#2A0C04", 0.5), luz = mix(P, "#FFF1E0", 0.3), quente = mix(P, "#B8402C", lum(P) > 0.5 ? 0.2 : 0.1);
  const rim = mix(p.kit.cor1 === "#FFFFFF" ? p.kit.cor2 : p.kit.cor1, "#FFFFFF", 0.35);
  const metade = meiaFace(l, q);
  const rosto = curva([...espelho(metade).slice(0, -1), ...metade.slice(1)]);
  const W = 80 + 10 * l, J = 60 + 14 * q + 6 * l;
  const ids = { bp: uid("b"), bm: uid("b"), bg: uid("b"), cf: uid("c"), sk: uid("g"), fu: uid("g"), pe: uid("f"), pc: uid("g"), cab: uid("g"), str: uid("f") };
  const defs = `<defs>
    <filter id="${ids.bp}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="480"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="${ids.bm}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="480"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="${ids.bg}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="480"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="${ids.pe}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="2.1" numOctaves="2" seed="${p.semente ?? 4}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.6 0 0 0 2.0" result="pt"/><feComposite in="SourceGraphic" in2="pt" operator="in" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>
    <filter id="${ids.str}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.035" numOctaves="2" seed="${(p.semente ?? 4) + 3}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 1.45" result="pt"/><feComposite in="SourceGraphic" in2="pt" operator="in" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>
    <clipPath id="${ids.cf}"><path d="${rosto}"/></clipPath>
    <radialGradient id="${ids.sk}" cx=".4" cy=".42" r=".7"><stop offset="0" stop-color="${mix(P, "#FFF1E0", 0.12)}"/><stop offset=".6" stop-color="${P}"/><stop offset="1" stop-color="${sombra}"/></radialGradient>
    <radialGradient id="${ids.fu}" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="${mix(p.kit.cor1, "#14171C", 0.55)}"/><stop offset=".7" stop-color="#121418"/><stop offset="1" stop-color="#08090B"/></radialGradient>
    <linearGradient id="${ids.pc}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${mix(P, "#FFF1E0", 0.06)}"/><stop offset=".55" stop-color="${sombra}"/><stop offset="1" stop-color="${funda}"/></linearGradient>
  </defs>`;
  // ---------------------------------------------------------------- fundo
  const fundo = `<rect width="400" height="480" fill="url(#${ids.fu})"/>
    <g filter="url(#${ids.bg})" opacity=".55">${[[60, 120, 22], [330, 90, 30], [350, 260, 18], [40, 300, 26], [300, 40, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix(rim, "#FFFFFF", 0.2)}" opacity=".35"/>`).join("")}</g>`;
  // ---------------------------------------------------------------- corpo: pescoço, trapézio, ombros
  const pescoco = `M156 258 C158 296 152 322 140 342 L260 342 C248 322 242 296 244 258 Z`;
  const ombros = `M0 480 L0 392 C24 364 76 350 120 342 C138 338 148 330 154 316 L246 316 C252 330 262 338 280 342 C324 350 376 364 400 392 L400 480 Z`;
  const kit = camisa(p.kit, ombros, rim);
  const corpo = `<path d="${pescoco}" fill="url(#${ids.pc})"/>
    <g filter="url(#${ids.bp})"><path d="M170 276 C174 300 170 318 160 330" stroke="${funda}" stroke-width="6" fill="none" opacity=".45"/><path d="M230 276 C226 300 230 318 240 330" stroke="${funda}" stroke-width="7" fill="none" opacity=".6"/>
      <path d="M166 276 Q200 300 234 276 L236 296 Q200 318 164 296 Z" fill="${funda}" opacity=".55"/></g>
    ${kit}`;
  // ---------------------------------------------------------------- orelhas
  const orelha = (lado: 1 | -1) => {
    const x = 200 + lado * (W - 2);
    const d = `M${x} 182 C${x + lado * 16} 172 ${x + lado * 24} 190 ${x + lado * 20} 214 C${x + lado * 17} 234 ${x + lado * 10} 248 ${x - lado * 2} 246 Z`;
    return `<path d="${d}" fill="${lado === 1 ? sombra : P}"/><path d="M${x + lado * 5} 190 C${x + lado * 15} 188 ${x + lado * 16} 212 ${x + lado * 9} 232" stroke="${funda}" stroke-width="2.4" fill="none" opacity=".6" filter="url(#${ids.bp})"/>
      <path d="M${x + lado * 6} 196 C${x + lado * 12} 200 ${x + lado * 11} 214 ${x + lado * 6} 222" stroke="${mix(P, "#2A0C04", 0.4)}" stroke-width="1.2" fill="none" opacity=".7"/>`;
  };
  // ---------------------------------------------------------------- volume do rosto
  const borda = metade.map(([x, y]) => [200 + (x - 200) * 0.42 + 8 * Math.sin(((y - 70) / 235) * Math.PI), y] as P);
  const ladoEsc = `M${borda.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L")} L300 310 L300 60 Z`;
  const volume = `<g clip-path="url(#${ids.cf})">
    <path d="${rosto}" fill="url(#${ids.sk})"/>
    <g filter="url(#${ids.bm})"><path d="${ladoEsc}" fill="${sombra}" opacity=".9"/>
      <path d="M${200 - W + 6} 150 Q${200 - W + 16} 200 ${200 - W + 24} 236" stroke="${sombra}" stroke-width="12" fill="none" opacity=".55"/>
      <path d="M${200 - W + 30} 220 Q${200 - W + 44} 236 ${200 - J + 28} 262" stroke="${sombra}" stroke-width="9" fill="none" opacity=".45"/>
      <path d="M${200 + W - 30} 218 Q${200 + W - 44} 238 ${200 + J - 28} 264" stroke="${funda}" stroke-width="11" fill="none" opacity=".55"/>
      <ellipse cx="200" cy="300" rx="${30 + 10 * q}" ry="10" fill="${funda}" opacity=".45"/></g>
    <g filter="url(#${ids.bp})">
      <ellipse cx="162" cy="184" rx="22" ry="9" fill="${sombra}" opacity=".7"/><ellipse cx="238" cy="184" rx="22" ry="9" fill="${funda}" opacity=".6"/>
      <path d="M207 188 Q212 214 215 238 L207 244 Q203 216 201 190 Z" fill="${funda}" opacity=".55"/>
      <ellipse cx="200" cy="252" rx="15" ry="4.5" fill="${funda}" opacity=".6"/>
      <ellipse cx="200" cy="281" rx="12" ry="4" fill="${sombra}" opacity=".8"/>
      <ellipse cx="${200 - 0.5 * W}" cy="222" rx="15" ry="9" fill="${quente}" opacity=".35"/>
      <ellipse cx="${200 - 0.22 * W}" cy="108" rx="${0.4 * W}" ry="18" fill="${luz}" opacity=".75"/>
      <path d="M197 196 Q196 218 196.5 236" stroke="${luz}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
      <ellipse cx="${200 - 0.55 * W}" cy="210" rx="12" ry="6" fill="${luz}" opacity=".8"/>
      <ellipse cx="196" cy="292" rx="9" ry="4" fill="${luz}" opacity=".55"/>
      <path d="M${200 + W - 2} 120 Q${200 + W + 2} 190 ${200 + J - 6} 262" stroke="${rim}" stroke-width="3" fill="none" opacity=".55"/>
    </g></g>
    <path d="${rosto}" fill="none" stroke="${mix(P, "#1A0703", 0.6)}" stroke-width="1" opacity=".55"/>`;
  // ---------------------------------------------------------------- feições
  const olho = (cx: number, esp: boolean) => {
    const s = esp ? -1 : 1, id = uid("o"), ir = uid("i");
    const forma = `M${cx - 17 * s} 190 C${cx - 10 * s} 181 ${cx + 6 * s} 180 ${cx + 17 * s} 189 C${cx + 8 * s} 196 ${cx - 8 * s} 197 ${cx - 17 * s} 190 Z`;
    const palp = `M${cx - 18 * s} 190.5 C${cx - 10 * s} 180 ${cx + 6 * s} 179 ${cx + 18 * s} 188.5`;
    return `<defs><radialGradient id="${ir}" cx=".45" cy=".6" r=".6"><stop offset="0" stop-color="${mix(p.olhos, "#FFFFFF", 0.35)}"/><stop offset=".65" stop-color="${p.olhos}"/><stop offset="1" stop-color="${mix(p.olhos, "#000", 0.5)}"/></radialGradient><clipPath id="${id}"><path d="${forma}"/></clipPath></defs>
      <path d="${forma}" fill="#EDE5D8"/>
      <g clip-path="url(#${id})"><circle cx="${cx + s}" cy="189.5" r="7.4" fill="url(#${ir})"/><circle cx="${cx + s}" cy="189.5" r="7.4" fill="none" stroke="${mix(p.olhos, "#000", 0.55)}" stroke-width="1"/>
        <circle cx="${cx + s}" cy="189.5" r="3.2" fill="#080504"/><circle cx="${cx - 2}" cy="186.6" r="1.7" fill="#fff" opacity=".9"/>
        <path d="M${cx - 20} 176 L${cx + 20} 176 L${cx + 20} 189 Q${cx} 182 ${cx - 20} 189 Z" fill="${funda}" opacity=".45"/></g>
      <path d="${palp}" stroke="#1A0E08" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M${cx - 15 * s} 194 C${cx - 6 * s} 198.5 ${cx + 8 * s} 197.5 ${cx + 15 * s} 192" stroke="${funda}" stroke-width="1" fill="none" opacity=".55"/>
      <path d="M${cx - 15 * s} 182 C${cx - 6 * s} 174 ${cx + 8 * s} 173.5 ${cx + 16 * s} 180" stroke="${funda}" stroke-width="1.3" fill="none" opacity=".6"/>`;
  };
  const sobr = (esp: boolean) => {
    const s = esp ? -1 : 1, x0 = 200 - 12 * s, x1 = 200 - 58 * s;
    const d = `M${x0} 172 C${200 - 26 * s} 164 ${200 - 42 * s} 161 ${x1} 167 C${200 - 44 * s} 166 ${200 - 26 * s} 168 ${x0} 177 Z`;
    const cor = p.corCabelo, fio = mix(cor, "#FFFFFF", lum(cor) < 0.2 ? 0.2 : 0.1);
    let fios = "";
    for (let i = 0; i < 12; i++) { const t = i / 11, x = x0 + (x1 - x0) * t, y = 174 - 8 * Math.sin(t * Math.PI) + t * 2; fios += `<path d="M${f1(x)} ${f1(y)} l${f1(-5 * s)} ${f1(-3 + t)}" stroke="${i % 3 ? cor : fio}" stroke-width="1.3" stroke-linecap="round" opacity=".85"/>`; }
    return `<path d="${d}" fill="${cor}" opacity=".92"/>${fios}`;
  };
  const nariz = `<g filter="url(#${ids.bp})" opacity=".9"><path d="M186 246 Q190 238 196 244 Q200 248 204 244 Q210 238 214 246" stroke="${funda}" stroke-width="3" fill="none"/></g>
    <path d="M188 246 C186 240 190 236 194 240" stroke="${mix(P, "#1A0703", 0.55)}" stroke-width="1.4" fill="none" opacity=".7"/><path d="M212 246 C214 240 210 236 206 240" stroke="${mix(P, "#1A0703", 0.55)}" stroke-width="1.4" fill="none" opacity=".7"/>
    <ellipse cx="193" cy="247" rx="3.6" ry="1.8" fill="${mix(P, "#1A0703", 0.7)}" opacity=".7"/><ellipse cx="207" cy="247" rx="3.6" ry="1.8" fill="${mix(P, "#1A0703", 0.7)}" opacity=".7"/>
    <ellipse cx="198" cy="238" rx="5" ry="3.2" fill="${luz}" opacity=".7" filter="url(#${ids.bp})"/>`;
  const labio = mix(P, "#8A2E28", 0.32);
  const boca = `<path d="M176 268 C186 262 194 262 200 265 C206 262 214 262 224 268 C212 270 188 270 176 268 Z" fill="${mix(labio, "#000", 0.15)}"/>
    <path d="M178 269 C188 280 212 280 222 269 C210 272 190 272 178 269 Z" fill="${labio}"/>
    <ellipse cx="196" cy="274" rx="7" ry="2" fill="${mix(labio, "#FFFFFF", 0.3)}" opacity=".6" filter="url(#${ids.bp})"/>
    <path d="M175 268 C188 271 212 271 225 268" stroke="${mix(P, "#1A0703", 0.75)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M196 254 L196 262 M204 254 L204 262" stroke="${sombra}" stroke-width="2" opacity=".35" filter="url(#${ids.bp})"/>`;
  // ---------------------------------------------------------------- barba (pelo de verdade, com ruído)
  const barba = barbaSvg(p.barba, p.corCabelo, W, J, q, ids.pe, ids.bp);
  // ---------------------------------------------------------------- cabelo
  const cab = cabeloSvg(p.cabelo, p.corCabelo, P, W, ids);
  return `<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg">${defs}${fundo}${cab.atras}${corpo}${orelha(-1)}${orelha(1)}${volume}${barba}${sobr(false)}${sobr(true)}${olho(162, false)}${olho(238, true)}${nariz}${boca}${cab.frente}</svg>`;
}

function camisa(k: ParamsRetrato["kit"], ombros: string, rim: string): string {
  const id = uid("k"), dobra = uid("f");
  const esc = mix(k.cor1, "#000", 0.35), luzK = mix(k.cor1, "#FFFFFF", 0.18);
  const padrao = k.padrao === "listrasV" ? Array.from({ length: 9 }, (_, i) => `<rect x="${-10 + i * 48}" y="320" width="24" height="170" fill="${k.cor2}"/>`).join("")
    : k.padrao === "listrasH" ? Array.from({ length: 6 }, (_, i) => `<rect x="0" y="${380 + i * 22}" width="400" height="11" fill="${k.cor2}"/>`).join("")
    : k.padrao === "faixa" ? `<path d="M60 380 L110 364 L400 480 L320 480 Z" fill="${k.cor2}"/>` : "";
  const gola = lum(k.cor1) > 0.8 ? k.cor2 : k.padrao === "lisa" ? mix(k.cor1, "#000", 0.4) : k.cor2;
  return `<defs><clipPath id="${id}"><path d="${ombros}"/></clipPath><filter id="${dobra}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="480"><feGaussianBlur stdDeviation="9"/></filter></defs>
    <path d="${ombros}" fill="${k.cor1}"/>
    <g clip-path="url(#${id})">${padrao}
      <g filter="url(#${dobra})"><path d="M0 420 C40 396 80 384 118 376 L96 480 L0 480 Z" fill="${luzK}" opacity=".35"/><path d="M400 420 C360 396 320 384 282 376 L304 480 L400 480 Z" fill="${esc}" opacity=".75"/>
        <path d="M150 380 C170 420 168 450 160 480" stroke="${esc}" stroke-width="14" fill="none" opacity=".35"/><path d="M262 384 C246 420 250 450 256 480" stroke="${esc}" stroke-width="16" fill="none" opacity=".4"/>
        <path d="M120 370 Q200 404 280 370" stroke="${esc}" stroke-width="14" fill="none" opacity=".35"/></g>
      <path d="M392 404 C364 384 320 370 286 362" stroke="${rim}" stroke-width="4" fill="none" opacity=".5" filter="url(#${dobra})"/>
    </g>
    <path d="M150 318 C160 338 180 348 200 348 C220 348 240 338 250 318 L258 322 C248 348 226 360 200 360 C174 360 152 348 142 322 Z" fill="${gola}"/>
    <path d="M144 324 C154 348 176 358 200 358 C224 358 246 348 256 324" stroke="${mix(gola, "#000", 0.35)}" stroke-width="1.2" fill="none" opacity=".7"/>`;
}

function barbaSvg(tipo: string, cor: string, W: number, J: number, q: number, pelo: string, blur: string): string {
  if (tipo === "nenhuma") return "";
  const C = 16 + 12 * q;
  const regiao = `M${200 - W + 4} 196 C${200 - W + 6} 226 ${200 - J + 6} 252 ${200 - J + 14} 270 C${200 - C - 20} 300 ${200 - C} 312 200 314 C${200 + C} 312 ${200 + C + 20} 300 ${200 + J - 14} 270 C${200 + J - 6} 252 ${200 + W - 6} 226 ${200 + W - 4} 196 L${200 + W - 16} 196 C${200 + W - 20} 230 ${226} 248 ${216} 256 C206 252 194 252 184 256 C174 248 ${200 - W + 20} 230 ${200 - W + 16} 196 Z`;
  const furoBoca = `M180 266 C190 262 210 262 220 266 C214 282 186 282 180 266 Z`;
  const bigode = `M178 264 C182 254 194 250 200 254 C206 250 218 254 222 264 C212 260 206 260 200 262 C194 260 188 260 178 264 Z`;
  const cav = `M182 284 C190 292 210 292 218 284 C222 296 214 312 200 314 C186 312 178 296 182 284 Z`;
  const mk = uid("m");
  const mascara = `<defs><mask id="${mk}"><rect width="400" height="480" fill="#fff"/><path d="${furoBoca}" fill="#000"/></mask></defs>`;
  const denso = (d: string, op: number) => `<path d="${d}" fill="${mix(cor, "#000", 0.1)}" opacity="${op}" filter="url(#${blur})"/><path d="${d}" fill="${cor}" filter="url(#${pelo})"/>`;
  const rala = (d: string) => `<path d="${d}" fill="${cor}" opacity=".22" filter="url(#${blur})"/><path d="${d}" fill="${cor}" filter="url(#${pelo})" opacity=".75"/>`;
  switch (tipo) {
    case "sombra": case "rala": return mascara + `<g mask="url(#${mk})">${rala(regiao + " " + bigode)}</g>`;
    case "bigode": return denso(bigode, 0.8);
    case "cavanhaque": return denso(cav, 0.85);
    case "cavanhaque_bigode": return denso(bigode, 0.8) + denso(cav, 0.85);
    default: return mascara + `<g mask="url(#${mk})">${denso(regiao, 0.9)}${denso(bigode, 0.9)}</g>`;
  }
}

function cabeloSvg(tipo: string, cor: string, pele: string, W: number, ids: { bp: string; bm: string; str: string; pe: string }): { atras: string; frente: string } {
  const luz = mix(cor, "#FFFFFF", lum(cor) < 0.2 ? 0.22 : 0.3), esc = mix(cor, "#000", 0.4), g = uid("h");
  const grad = `<defs><linearGradient id="${g}" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${luz}"/><stop offset=".5" stop-color="${cor}"/><stop offset="1" stop-color="${esc}"/></linearGradient></defs>`;
  const sombraTesta = `<g filter="url(#${ids.bm})"><path d="M${200 - W} 128 Q200 112 ${200 + W} 128" stroke="${mix(pele, "#2A0C04", 0.45)}" stroke-width="16" fill="none" opacity=".55"/></g>`;
  // calota que acompanha o crânio, com a linha do cabelo na testa
  const calota = (vol: number, testa: number) => `M${200 - W - 5} 196 C${200 - W - 9} 150 ${200 - W - 8} 110 ${200 - 0.8 * W} ${84 - vol * 0.6} C${200 - 0.5 * W} ${64 - vol} ${200 + 0.5 * W} ${64 - vol} ${200 + 0.8 * W} ${84 - vol * 0.6} C${200 + W + 8} 110 ${200 + W + 9} 150 ${200 + W + 5} 196 L${200 + W - 6} 196 C${200 + W - 8} 160 ${200 + W - 18} ${testa + 14} ${200 + W - 40} ${testa + 6} Q200 ${testa - 8} ${200 - W + 40} ${testa + 6} C${200 - W + 18} ${testa + 14} ${200 - W + 8} 160 ${200 - W + 6} 196 Z`;
  const massa = (d: string) => `${grad}<path d="${d}" fill="url(#${g})"/><path d="${d}" fill="${esc}" filter="url(#${ids.str})" opacity=".55"/><path d="${d}" fill="${luz}" filter="url(#${ids.str})" opacity=".25" transform="translate(1.5 0)"/><path d="${d}" fill="none" stroke="${mix(cor, "#000", 0.6)}" stroke-width="1" opacity=".6"/>`;
  switch (tipo) {
    case "careca": return { atras: "", frente: `<ellipse cx="${200 - 0.25 * W}" cy="98" rx="${0.35 * W}" ry="14" fill="#FFFFFF" opacity=".12" filter="url(#${ids.bp})"/>` };
    case "raspado": { const d = calota(0, 120), c = uid("rc"); return { atras: "", frente: `<clipPath id="${c}"><path d="M${200 - W - 2} 200 C${200 - W - 4} 120 ${200 - W + 10} 70 200 64 C${200 + W - 10} 70 ${200 + W + 4} 120 ${200 + W + 2} 200 Z"/></clipPath><g clip-path="url(#${c})"><path d="${d}" fill="${mix(cor, pele, 0.5)}" opacity=".6"/><path d="${d}" fill="${cor}" filter="url(#${ids.pe})" opacity=".9"/></g>` }; }
    case "degrade": {
      const topo = `M${200 - W + 14} 140 C${200 - W + 10} 100 ${200 - W + 30} 60 200 54 C${200 + W - 30} 60 ${200 + W - 10} 100 ${200 + W - 14} 140 C${200 + W - 28} 124 ${200 + 30} 118 200 120 C${200 - 30} 118 ${200 - W + 28} 124 ${200 - W + 14} 140 Z`;
      const lados = calota(0, 122);
      const fade = uid("fd");
      return { atras: "", frente: `<defs><linearGradient id="${fade}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".55" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><mask id="${fade}m"><path d="${lados}" fill="url(#${fade})" style="fill:#fff"/></mask></defs>`
        + sombraTesta + `<clipPath id="${fade}c"><path d="M${200 - W - 2} 200 C${200 - W - 4} 120 ${200 - W + 10} 70 200 64 C${200 + W - 10} 70 ${200 + W + 4} 120 ${200 + W + 2} 200 Z"/></clipPath><g clip-path="url(#${fade}c)"><path d="${lados}" fill="${mix(cor, pele, 0.6)}" opacity=".55"/><path d="${lados}" fill="${cor}" filter="url(#${ids.pe})" opacity=".9"/></g>` + massa(topo) };
    }
    case "crespo": {
      const d = calota(10, 114);
      let molas = "";
      for (let i = 0; i < 220; i++) { const a = ((i * 137.5) % 360) * Math.PI / 180, r = Math.sqrt((i % 110) / 110), x = 200 + Math.cos(a) * r * (W + 8), y = 112 + Math.sin(a) * r * 56; if (y > 150 && Math.abs(x - 200) < W - 30) continue; molas += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2.6 + (i % 4) * 0.5)}" fill="none" stroke="${i % 3 ? esc : luz}" stroke-width="1.3" opacity=".8"/>`; }
      const c = uid("cc");
      return { atras: "", frente: sombraTesta + `${grad}<path d="${d}" fill="url(#${g})"/><clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})">${molas}</g>` };
    }
    case "ondulado": {
      const d = calota(14, 110);
      const franja = `M${200 - W + 6} 150 C${200 - W + 2} 112 ${200 - 40} 96 ${200 + 10} 104 C${200 - 20} 112 ${200 - 50} 124 ${200 - W + 20} 168 Z`;
      return { atras: `<path d="M${200 - W - 10} 200 C${200 - W - 14} 120 ${200 - W} 60 200 50 C${200 + W} 60 ${200 + W + 14} 120 ${200 + W + 10} 200 L${200 + W - 6} 220 L${200 - W + 6} 220 Z" fill="${esc}"/>`, frente: sombraTesta + massa(d) + massa(franja) };
    }
    default: { const d = calota(8, 116); return { atras: "", frente: sombraTesta + massa(d) }; }
  }
}
