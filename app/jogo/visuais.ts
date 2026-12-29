// Peças visuais reaproveitadas pelas telas (menos texto, mais leitura de relance): medidor de nota em anel, blocos
// de variação com ícone, cartões de acontecimento por categoria, ícones de efeito.
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

/** Cor da nota (vermelho → amarelo → verde → dourado). */
export const corNota = (n: number) => (n >= 8.5 ? "#E3B341" : n >= 7.2 ? "#74D394" : n >= 6.2 ? "#E8D36A" : n > 0 ? "#EC7D69" : "#55665E");
/** Anel com a nota no meio. */
export function anelNota(nota: number, tam = 84, rotulo = "Nota"): string {
  const r = 34, c = 2 * Math.PI * r, frac = Math.max(0, Math.min(1, (nota - 3) / 7)), cor = corNota(nota);
  return `<svg class="anel-nota" viewBox="0 0 84 84" width="${tam}" height="${tam}" role="img" aria-label="${rotulo} ${nota.toFixed(1)}"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#ffffff1a" stroke-width="8"/>
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c * frac).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 42 42)"/>
    <text x="42" y="47" text-anchor="middle" font-family="'Big Shoulders Display',sans-serif" font-weight="900" font-size="24" fill="${cor}">${nota > 0 ? nota.toFixed(1) : "–"}</text><text x="42" y="62" text-anchor="middle" font-size="8.5" fill="#A3B6AD" font-family="Barlow,sans-serif" letter-spacing="1">${rotulo.toUpperCase()}</text></svg>`;
}
/** Ícones repetidos (⚽⚽ para dois gols). */
export const repetir = (icone: string, n: number, max = 6) => n <= 0 ? "" : n > max ? `${icone}×${n}` : icone.repeat(n);

/** Bloco de variação: ícone, valor atual e a mudança da semana. */
export function blocoDelta(icone: string, nome: string, antes: number, depois: number, fmt: (v: number) => string = (v) => String(Math.round(v)), invertido = false): string {
  const d = depois - antes, bom = invertido ? d < 0 : d > 0, zero = Math.abs(d) < (Math.abs(antes) > 1000 ? 1 : 0.5);
  return `<div class="bloco-delta${zero ? "" : bom ? " pos" : " neg"}"><span class="bd-ico">${icone}</span><b>${fmt(depois)}</b><small>${esc(nome)}</small>${zero ? `<i>=</i>` : `<i>${d > 0 ? "▲" : "▼"} ${fmt(Math.abs(d))}</i>`}</div>`;
}

/** Categoria de uma linha de evento (para virar um cartão com ícone e cor). */
interface Cat { ico: string; tom: "bom" | "ruim" | "neutro" | "ouro" | "premio"; }
const REGRAS: [RegExp, Cat][] = [
  // recompensas de verdade: sobem para "Conquistas da semana", em dourado
  [/^Meta cumprida/, { ico: "🎯", tom: "premio" }],
  [/^Recorde|[Rr]ecordista|recorde/, { ico: "🏅", tom: "premio" }],
  [/CAMPEÃO|[Cc]ampeão|[Tt]ítulo/, { ico: "🏆", tom: "premio" }],
  [/Bola de Ouro|The Best|[Pp]rêmio|Artilheiro da|Craque da|Seleção FIFA/, { ico: "🏆", tom: "premio" }],
  [/[Cc]onvocad|lista da seleção|[Ee]streia pela seleção/, { ico: "🎽", tom: "premio" }],
  [/capitão|braçadeira/i, { ico: "🅒", tom: "premio" }],
  [/[Íí]dolo|estátua|camisa aposentada/i, { ico: "🥇", tom: "premio" }],
  [/música|te batizou|apelido/i, { ico: "📣", tom: "premio" }],
  [/[Rr]elíquia|guardad[ao] no depósito|Camisa da estreia|Bola da estreia|Bola do|Camisa do|Placa/, { ico: "👕", tom: "premio" }],
  [/Figurinha|figurinhas|[Pp]acote de figurinhas/, { ico: "🌟", tom: "premio" }],
  [/[Cc]onquista|[Pp]otencial (sub|aument)|camisa mais vendida/i, { ico: "🏅", tom: "premio" }],
  [/^👍/, { ico: "👍", tom: "bom" }], [/^👎/, { ico: "👎", tom: "ruim" }],
  [/Melhor em campo|Seleção da|Seleção do mês|Craque/, { ico: "⭐", tom: "bom" }],
  [/Lesão|lesão|machuc|gripe|Gripe/, { ico: "🩹", tom: "ruim" }],
  [/vermelho|Expulso/, { ico: "🟥", tom: "ruim" }], [/amarelo/, { ico: "🟨", tom: "neutro" }],
  [/Saiu de campo|substituído/, { ico: "🔁", tom: "neutro" }],
  [/^📰 Boato|boato era verdade/, { ico: "📰", tom: "neutro" }],
  [/Proposta|proposta|quer você|quer te/, { ico: "✉️", tom: "neutro" }],
  [/patrocínio|Patrocínio|Bônus|bônus|R\$/, { ico: "💰", tom: "neutro" }],
  [/Na agenda/, { ico: "📅", tom: "neutro" }], [/Duelo|rival/, { ico: "⚔️", tom: "neutro" }],
  [/[Tt]écnico|geladeira/, { ico: "📋", tom: "neutro" }], [/[Tt]orcida|faixa/i, { ico: "📣", tom: "bom" }],
  [/[Gg]ol/, { ico: "⚽", tom: "bom" }], [/[Ee]ntrevista|imprensa/, { ico: "🎤", tom: "neutro" }],
  [/[Nn]asceu|grávida|namoro|casamento|Casamento/, { ico: "❤️", tom: "bom" }],
  [/[Ff]orma|[Dd]omina|posição/, { ico: "📈", tom: "bom" }], [/Polêmica|polêmica/, { ico: "🔥", tom: "ruim" }],
  [/[Cc]idade|[Vv]ida nova/, { ico: "🏙️", tom: "neutro" }],
];
export function catEvento(t: string): Cat { return REGRAS.find(([r]) => r.test(t))?.[1] ?? { ico: "•", tom: "neutro" }; }
/** Lista de eventos da semana como cartões (tira o emoji do começo, que vira o ícone). */
export function cartoesEventos(eventos: string[], parte: "tudo" | "premios" | "resto" = "tudo"): string {
  const vistos = new Set<string>(), lista = eventos.filter((e) => !vistos.has(e) && vistos.add(e));
  const card = (e: string) => { const c = catEvento(e), txt = e.replace(/^(👍|👎)\s*/, ""); return `<div class="cev ${c.tom}"><span class="cev-ico">${c.ico}</span><span>${esc(txt)}</span></div>`; };
  const premios = lista.filter((e) => catEvento(e).tom === "premio"), resto = lista.filter((e) => catEvento(e).tom !== "premio");
  // o que importa primeiro (lesão, expulsão, coisa boa da semana); o resto recolhido quando é muita coisa
  const peso = (e: string) => ({ ruim: 0, bom: 1, ouro: 1, neutro: 2 } as Record<string, number>)[catEvento(e).tom] ?? 2;
  const ord = [...resto].sort((a, b) => peso(a) - peso(b));
  const visiveis = ord.length > 4 ? ord.slice(0, 3) : ord, escondidos = ord.length > 4 ? ord.slice(3) : [];
  if (parte === "premios") return premios.length ? `<section class="conq-semana"><p class="rotulo">🏅 Conquistas da semana</p><div class="cartoes-ev">${premios.map(card).join("")}</div></section>` : "";
  if (parte === "resto") return `${visiveis.length ? `<p class="rotulo" style="margin-top:14px">Avisos</p><div class="cartoes-ev">${visiveis.map(card).join("")}</div>` : ""}
    ${escondidos.length ? `<details class="outros-av"><summary>Outros ${escondidos.length} avisos</summary><div class="cartoes-ev">${escondidos.map(card).join("")}</div></details>` : ""}`;
  return `${premios.length ? `<section class="conq-semana"><p class="rotulo">🏅 Conquistas da semana</p><div class="cartoes-ev">${premios.map(card).join("")}</div></section>` : ""}
    ${visiveis.length ? `<div class="cartoes-ev">${visiveis.map(card).join("")}</div>` : ""}
    ${escondidos.length ? `<details class="outros-av"><summary>Outros ${escondidos.length} avisos</summary><div class="cartoes-ev">${escondidos.map(card).join("")}</div></details>` : ""}`;
}

/** Efeitos de uma escolha em ícones (moral, fama, torcida, técnico, dinheiro...). */
const ICO_EF: [string, string, string][] = [["moral", "❤️", "moral"], ["fama", "⭐", "fama"], ["torcida", "📣", "torcida"], ["relTecnico", "📋", "técnico"], ["dinheiro", "💰", "dinheiro"],
  ["cansaco", "🔋", "cansaço"], ["engajamento", "📱", "redes"], ["hype", "📱", "redes"], ["imprensa", "🎤", "imprensa"], ["pressao", "😰", "pressão"], ["adaptacao", "🧭", "adaptação"],
  ["evolucao", "📈", "evolução"], ["vidaNoturna", "🌙", "balada"], ["desgaste", "🦴", "corpo"], ["impacto", "💛", "fundação"], ["lesao", "🩹", "lesão"]];
export function iconesEfeito(ef: Record<string, unknown> | undefined, risco = false): string {
  if (!ef) return "";
  const out: string[] = [];
  for (const [k, ico, nome] of ICO_EF) {
    const v = ef[k];
    if (typeof v !== "number" || v === 0) continue;
    // cansaço, pressão, balada, desgaste e lesão subindo é ruim
    const ruimSubir = ["cansaco", "pressao", "vidaNoturna", "desgaste", "lesao"].includes(k), bom = ruimSubir ? v < 0 : v > 0;
    if (out.some((x) => x.includes(`title="${nome}`))) continue;
    out.push(`<span class="ief ${bom ? "pos" : "neg"}" title="${nome} ${v > 0 ? "+" : ""}${typeof v === "number" ? Math.round(v * 100) / 100 : ""}">${ico}${v > 0 ? "▲" : "▼"}</span>`);
  }
  if (ef.familiar || ef.filho || ef.parca) out.push(`<span class="ief pos" title="relação">👥▲</span>`);
  // gatilhos que mexem em liderança, companheiros, rival e geladeira
  const g = typeof ef.gatilho === "string" ? ef.gatilho.split(":") : [];
  const num = Number(g[g.length - 1]);
  if (g[0] === "vest" && g[1] === "lid" && num) out.push(`<span class="ief ${num > 0 ? "pos" : "neg"}" title="liderança">👕${num > 0 ? "▲" : "▼"}</span>`);
  if (g[0] === "vest" && (g[1] === "comp" || g[1] === "pupilo")) out.push(`<span class="ief ${g[1] === "pupilo" || num > 0 ? "pos" : "neg"}" title="companheiro">👥${g[1] === "pupilo" || num > 0 ? "▲" : "▼"}</span>`);
  if (g[0] === "rival" && num) out.push(`<span class="ief" title="rivalidade">⚔️${num > 0 ? "🔥" : "❄️"}</span>`);
  if (g[0] === "tec" && g[1] === "geladeira" && num) out.push(`<span class="ief ${num < 0 ? "pos" : "neg"}" title="geladeira">🧊${num < 0 ? "▼" : "▲"}</span>`);
  if (g[0] === "par" && num) out.push(`<span class="ief ${num > 0 ? "pos" : "neg"}" title="relação">❤️${num > 0 ? "▲" : "▼"}</span>`);
  return out.length || risco ? `<span class="iefs">${out.join("")}${risco ? `<span class="ief risco" title="tem risco">🎲</span>` : ""}</span>` : "";
}
