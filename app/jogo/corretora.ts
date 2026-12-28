// A corretora do jogador: bolsa (ações, fundos imobiliários, BDRs e o fundo do índice), renda fixa (Tesouro, CDBs,
// LCI/LCA) e a carteira. Tela própria (dlgBolsa), estilo "Painel de dados": números em mono, variação em verde e vermelho.
import { ATIVOS, BANCOS, ativo, banco, precoDe, histDe, variacao, cdiDe, taxaAnual, descOferta, fmtTaxa, valorCarteira, valorRF, liquidoRF, aliquotaRF, FGC_LIMITE, type EstadoBolsa, type TipoAtivo } from "../../src/bolsa";

export type AbaBolsa = "carteira" | "bolsa" | "rendafixa" | "noticias";
export interface TelaBolsa { aba: AbaBolsa; ticker?: string; filtro: TipoAtivo | "todos"; msg?: { ok: boolean; texto: string } }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const reais = (v: number, cent = false) => `R$ ${(cent ? v.toFixed(2) : Math.round(v).toLocaleString("pt-BR")).replace(/\.(\d\d)$/, ",$1")}`;
const curto = (v: number) => { const a = Math.abs(v), n = a >= 1e9 ? `${(v / 1e9).toFixed(1)} bi` : a >= 1e6 ? `${(v / 1e6).toFixed(a >= 1e7 ? 0 : 1)} mi` : a >= 1e3 ? `${Math.round(v / 1e3)} mil` : String(Math.round(v)); return `R$ ${n.replace(".", ",")}`; };
const preco = (v: number) => v.toFixed(2).replace(".", ",");
const pct = (f: number, sinal = true) => `${sinal && f > 0 ? "+" : f < 0 ? "−" : ""}${Math.abs(f * 100).toFixed(1).replace(".", ",")}%`;
const cor = (f: number) => (f > 0.0005 ? "var(--pos)" : f < -0.0005 ? "var(--neg)" : "var(--giz-2)");
const NOME_TIPO: Record<TipoAtivo, string> = { acao: "Ação", fii: "Fundo imobiliário", bdr: "BDR (empresa de fora)", etf: "Fundo de índice" };

/** Gráfico de linha simples (as últimas semanas), na cor da variação. */
export function grafico(l: number[], w = 84, h = 26, forte = false): string {
  if (l.length < 2) return "";
  const mn = Math.min(...l), mx = Math.max(...l), dy = mx - mn || 1;
  const pts = l.map((v, i) => `${((i / (l.length - 1)) * w).toFixed(1)},${(h - 2 - ((v - mn) / dy) * (h - 4)).toFixed(1)}`).join(" ");
  const c = cor(l[l.length - 1] / l[0] - 1);
  return `<svg class="bl-graf" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" preserveAspectRatio="none">${forte ? `<polygon points="0,${h} ${pts} ${w},${h}" fill="${c}" opacity=".12"/>` : ""}<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${forte ? 1.6 : 1.3}" vector-effect="non-scaling-stroke"/></svg>`;
}

function abas(t: TelaBolsa): string {
  const l: [AbaBolsa, string][] = [["carteira", "Carteira"], ["bolsa", "Bolsa"], ["rendafixa", "Renda fixa"], ["noticias", "Notícias"]];
  return `<div class="sub-abas bl-abas" role="tablist">${l.map(([k, n]) => `<button role="tab" aria-selected="${t.aba === k && !t.ticker}" class="${t.aba === k && !t.ticker ? "ativo" : ""}" data-bolsa="aba:${k}">${n}</button>`).join("")}</div>`;
}
function topo(b: EstadoBolsa, saldo: number): string {
  const v1 = variacao(b.indHist, 1);
  return `<div class="bl-topo">
    <div><small>Ibola</small><b class="mono">${Math.round(b.indice).toLocaleString("pt-BR")}</b><span style="color:${cor(v1)}">${pct(v1)} na semana</span></div>
    <div><small>Taxa básica</small><b class="mono">${fmtTaxa(b.selic)}</b><span>CDI ${fmtTaxa(cdiDe(b))} · inflação ${fmtTaxa(b.ipca)}</span></div>
    <div><small>Em conta</small><b class="mono">${curto(saldo)}</b><span>para investir</span></div></div>`;
}

function carteiraHtml(b: EstadoBolsa, s: number): string {
  const pos = Object.entries(b.carteira).map(([t, p]) => ({ t, p, a: ativo(t)!, v: p.q * precoDe(b, t) })).sort((x, y) => y.v - x.v);
  const total = valorCarteira(b) + valorRF(b), custo = pos.reduce((x, y) => x + y.p.q * y.p.pm, 0) + b.rf.reduce((x, p) => x + p.aplicado, 0);
  const porTipo = (k: TipoAtivo) => pos.filter((x) => x.a.tipo === k).reduce((a, x) => a + x.v, 0);
  const linhas = pos.map(({ t, p, a, v }) => { const g = precoDe(b, t) / p.pm - 1; return `<button class="bl-linha" data-bolsa="ativo:${t}"><span class="bl-tk mono">${t}</span><span class="bl-nome">${esc(a.nome)}<small>${p.q.toLocaleString("pt-BR")} × ${preco(precoDe(b, t))} · médio ${preco(p.pm)}</small></span><span class="bl-num mono">${curto(v)}<small style="color:${cor(g)}">${pct(g)}</small></span></button>`; }).join("");
  const rf = b.rf.map((p) => rfLinha(b, p, s)).join("");
  return `<div class="tiles">${tileB(curto(total), "Investido")}${tileB(`<span style="color:${cor(total / (custo || 1) - 1)}">${pct(custo ? total / custo - 1 : 0)}</span>`, "Resultado")}${tileB(curto(b.dividendos), "Proventos recebidos")}</div>
    ${total ? `<div class="bl-barra-tipos" role="img" aria-label="Divisão da carteira">${([["acao", "Ações", "#7FB0FF"], ["fii", "FIIs", "#B5DB5E"], ["bdr", "BDRs", "#C9A0FF"], ["etf", "Índice", "#F2C14E"]] as const).map(([k, n, c]) => { const v = porTipo(k); return v ? `<i style="flex:${v};background:${c}" title="${n}"></i>` : ""; }).join("")}${valorRF(b) ? `<i style="flex:${valorRF(b)};background:#5FD18B" title="Renda fixa"></i>` : ""}</div>
    <p class="sub bl-legenda">${([["acao", "Ações", "#7FB0FF"], ["fii", "FIIs", "#B5DB5E"], ["bdr", "BDRs", "#C9A0FF"], ["etf", "Índice", "#F2C14E"]] as const).filter(([k]) => porTipo(k)).map(([k, n, c]) => `<span><i style="background:${c}"></i>${n} ${curto(porTipo(k))}</span>`).join("")}${valorRF(b) ? `<span><i style="background:#5FD18B"></i>Renda fixa ${curto(valorRF(b))}</span>` : ""}</p>` : ""}
    <p class="rotulo" style="margin-top:14px">Bolsa</p>${linhas || `<p class="sub">Nenhuma ação ainda. Em Bolsa, você escolhe empresa por empresa; o fundo do índice (BOLA11) compra o mercado inteiro de uma vez.</p>`}
    <p class="rotulo" style="margin-top:14px">Renda fixa</p>${rf || `<p class="sub">Nada aplicado. Em Renda fixa estão o Tesouro e os CDBs dos bancos, com as taxas do mês.</p>`}
    ${b.impostos ? `<p class="sub" style="margin-top:12px">Imposto de renda já pago nos investimentos: ${reais(b.impostos)}.</p>` : ""}`;
}
const tileB = (v: string, r: string) => `<div class="tile"><b class="mono">${v}</b><span>${r}</span></div>`;

function rfLinha(b: EstadoBolsa, p: EstadoBolsa["rf"][number], s: number): string {
  const bk = banco(p.oferta.banco)!, ganho = p.valor - p.aplicado, liq = liquidoRF(p, s), livre = p.vence === undefined || s >= p.vence;
  return `<div class="bl-rf"><div><b>${esc(descOferta(p.oferta))}</b><small>${esc(bk.nome)} · ${p.vence === undefined ? "resgate quando quiser" : `vence em ${p.vence - s} ${p.vence - s === 1 ? "semana" : "semanas"}`}${p.oferta.isento ? " · isento de IR" : ` · IR hoje ${Math.round(aliquotaRF(s - p.inicio) * 1000) / 10}%`.replace(".", ",")}</small></div>
    <div class="bl-num mono">${curto(p.valor)}<small style="color:var(--pos)">+${curto(ganho).replace("R$ ", "R$ ")}</small></div>
    ${livre ? `<button class="chip" data-bolsa="resgatar" data-u="${p.uid}">Resgatar ${curto(liq)}</button>` : ""}</div>`;
}

function bolsaHtml(b: EstadoBolsa, t: TelaBolsa): string {
  const filtros: [TelaBolsa["filtro"], string][] = [["todos", "Todos"], ["acao", "Ações"], ["fii", "FIIs"], ["bdr", "BDRs"], ["etf", "Índice"]];
  const l = ATIVOS.filter((a) => t.filtro === "todos" || a.tipo === t.filtro).map((a) => {
    const h = histDe(b, a.ticker), v = variacao(h, 1), tem = b.carteira[a.ticker]?.q;
    return `<button class="bl-linha" data-bolsa="ativo:${a.ticker}"><span class="bl-tk mono">${a.ticker}${tem ? `<i class="bl-tem" title="Na carteira"></i>` : ""}</span><span class="bl-nome">${esc(a.nome)}<small>${esc(a.setor)}${a.dy ? ` · paga ${fmtTaxa(a.dy * 100)} ao ano` : ""}</small></span>${grafico(h.slice(-26), 56, 22)}<span class="bl-num mono">${preco(precoDe(b, a.ticker))}<small style="color:${cor(v)}">${pct(v)}</small></span></button>`;
  }).join("");
  return `<div class="chips bl-filtros">${filtros.map(([k, n]) => `<button class="chip${t.filtro === k ? " ativo" : ""}" data-bolsa="filtro:${k}">${n}</button>`).join("")}</div>
    <p class="sub" style="margin:2px 0 8px">Preço em reais · variação da semana · gráfico de 6 meses</p>${l}`;
}

function ativoHtml(b: EstadoBolsa, t: string, saldo: number): string {
  const a = ativo(t)!, h = histDe(b, t), p = precoDe(b, t), pos = b.carteira[t];
  const mx = Math.max(...h), mn = Math.min(...h), nots = b.noticias.filter((n) => n.ticker === t).slice(0, 4);
  const ganho = pos ? (p - pos.pm) * pos.q : 0;
  const valores = [10_000, 100_000, 1_000_000].filter((v) => v <= saldo);
  return `<button class="chip bl-voltar" data-bolsa="voltar">‹ Voltar</button>
    <div class="bl-at-topo"><div><span class="bl-tk mono">${t}</span><h2>${esc(a.nome)}</h2><small>${NOME_TIPO[a.tipo]} · ${esc(a.setor)}</small></div><div class="bl-num mono"><b>R$ ${preco(p)}</b><small style="color:${cor(variacao(h, 1))}">${pct(variacao(h, 1))} na semana</small></div></div>
    <div class="bl-graf-grande">${grafico(h, 340, 110, true)}</div>
    <div class="kv bl-kv"><span>4 semanas</span><b class="mono" style="color:${cor(variacao(h, 4))}">${pct(variacao(h, 4))}</b><span>12 meses</span><b class="mono" style="color:${cor(variacao(h, h.length - 1))}">${pct(variacao(h, h.length - 1))}</b><span>Máxima / mínima do ano</span><b class="mono">${preco(mx)} / ${preco(mn)}</b><span>Dividendos</span><b>${a.dy ? `${fmtTaxa(a.dy * 100)} ao ano${a.tipo === "fii" ? ", todo mês" : ", por trimestre"}` : "não paga"}</b><span>Imposto na venda com lucro</span><b>${a.tipo === "fii" ? "20%" : a.tipo === "acao" ? "15% (isento se vender até R$ 20 mil no mês)" : "15%"}</b></div>
    <p class="sub" style="margin-top:8px">${esc(a.desc)}</p>
    ${pos ? `<div class="bl-pos"><span>Você tem <b class="mono">${pos.q.toLocaleString("pt-BR")}</b> · médio <b class="mono">R$ ${preco(pos.pm)}</b></span><span>Vale <b class="mono">${curto(pos.q * p)}</b> · <b class="mono" style="color:${cor(ganho)}">${ganho >= 0 ? "+" : "−"}${curto(Math.abs(ganho))}</b></span></div>` : ""}
    <p class="rotulo" style="margin-top:12px">Comprar</p>
    <div class="ferr-botoes">${valores.map((v) => `<button class="chip" data-bolsa="comprar" data-t="${t}" data-v="${v}">${curto(v)}</button>`).join("")}${saldo >= p ? `<button class="chip" data-bolsa="comprar" data-t="${t}" data-v="${Math.floor(saldo)}">Todo o saldo</button>` : `<span class="sub">Sem saldo para comprar.</span>`}</div>
    ${pos ? `<p class="rotulo" style="margin-top:12px">Vender</p><div class="ferr-botoes">${[[0.25, "25%"], [0.5, "Metade"], [1, "Tudo"]].map(([f, n]) => `<button class="chip" data-bolsa="vender" data-t="${t}" data-f="${f}">${n}</button>`).join("")}</div>` : ""}
    ${nots.length ? `<p class="rotulo" style="margin-top:14px">Notícias</p>${nots.map(notHtml).join("")}` : ""}`;
}
const notHtml = (n: EstadoBolsa["noticias"][number]) => `<div class="bl-not"><b>${esc(n.titulo)}</b><small>${esc(n.texto)}</small></div>`;

function rendaFixaHtml(b: EstadoBolsa, s: number, saldo: number): string {
  const taxas = b.selicHist.map((x) => x.taxa), prox = Math.max(0, b.copom - s);
  const minhas = b.rf.map((p) => rfLinha(b, p, s)).join("");
  const porBanco = new Map<string, typeof b.ofertas>();
  for (const o of b.ofertas) porBanco.set(o.banco, [...(porBanco.get(o.banco) ?? []), o]);
  const valores = (min: number) => [10_000, 100_000, 1_000_000].filter((v) => v <= saldo && v >= min);
  const PORTE = { governo: "Governo", grande: "Banco grande", medio: "Banco médio", pequeno: "Banco pequeno" } as const;
  const bancos = [...porBanco].map(([id, os]) => {
    const bk = banco(id)!, noBanco = b.rf.filter((p) => p.oferta.banco === id).reduce((x, p) => x + p.valor, 0);
    return `<details class="bl-banco"${bk.porte === "governo" ? " open" : ""}><summary><b>${esc(bk.nome)}</b><span class="bl-porte p-${bk.porte}">${PORTE[bk.porte]}</span><small>até ${Math.max(...os.map((o) => o.idx === "cdi" ? o.taxa : 0)) || "—"}% do CDI</small></summary>
      <p class="sub">${esc(bk.desc)}${bk.porte === "governo" ? "" : ` Garantia do fundo garantidor até R$ 250 mil por banco${noBanco ? ` (você tem ${curto(noBanco)} aqui${noBanco > FGC_LIMITE ? ", acima da garantia" : ""})` : ""}.`}</p>
      ${os.map((o) => `<div class="bl-oferta"><div><b>${esc(descOferta(o))}</b><small>${o.prazo ? `${o.prazo >= 52 ? `${Math.round(o.prazo / 52)} ${o.prazo >= 104 ? "anos" : "ano"}` : `${o.prazo} semanas`}, só resgata no vencimento` : "resgate quando quiser"} · ${o.isento ? "isento de IR" : "IR de 22,5% a 15%"}${o.minimo > 1 ? ` · mínimo ${curto(o.minimo)}` : ""}</small></div><b class="mono">${fmtTaxa(taxaAnual(b, o))}<small>ao ano hoje</small></b>
        <div class="ferr-botoes">${valores(o.minimo).map((v) => `<button class="chip" data-bolsa="aplicar" data-o="${o.id}" data-v="${v}">${curto(v)}</button>`).join("") || `<span class="sub">Saldo abaixo do mínimo.</span>`}</div></div>`).join("")}</details>`;
  }).join("");
  const quebrados = b.quebrados.length ? `<p class="sub" style="margin-top:8px">Liquidados pelo Banco Central: ${b.quebrados.map((x) => esc(banco(x)?.nome ?? x)).join(", ")}.</p>` : "";
  return `<div class="bl-juros"><div><small>Taxa básica de juros</small><b class="mono">${fmtTaxa(b.selic)}</b><span>${prox ? `próxima reunião em ${prox} ${prox === 1 ? "semana" : "semanas"}` : "reunião nesta semana"}</span></div>${grafico(taxas, 120, 40, true)}</div>
    <p class="sub">CDI ${fmtTaxa(cdiDe(b))} ao ano. Juro alto: a renda fixa rende mais e a bolsa sofre. Juro baixo: o contrário. Os bancos mudam as taxas todo mês; quanto menor o banco, mais ele paga (e maior o risco).</p>
    ${minhas ? `<p class="rotulo" style="margin-top:14px">Suas aplicações</p>${minhas}` : ""}
    <p class="rotulo" style="margin-top:14px">Ofertas do mês</p>${bancos}${quebrados}`;
}

export function corretoraHtml(b: EstadoBolsa, t: TelaBolsa, saldo: number, s: number): string {
  const msg = t.msg ? `<p class="msg-mercado ${t.msg.ok ? "ok" : "nao"}">${esc(t.msg.texto)}</p>` : "";
  const corpo = t.ticker ? ativoHtml(b, t.ticker, saldo) : t.aba === "bolsa" ? bolsaHtml(b, t) : t.aba === "rendafixa" ? rendaFixaHtml(b, s, saldo) : t.aba === "noticias" ? (b.noticias.length ? b.noticias.map(notHtml).join("") : `<p class="sub">Nenhuma notícia ainda.</p>`) : carteiraHtml(b, s);
  return `<button class="fechar" data-bolsa="fechar" aria-label="Fechar">✕</button>
    <p class="rotulo">Corretora</p><h1>Investimentos</h1>${topo(b, saldo)}${abas(t)}${msg}<div class="bl-corpo">${corpo}</div>`;
}

/** Resumo para a tela de negócios: quanto há em cada lugar. */
export function resumoCorretora(b: EstadoBolsa): { bolsa: number; rf: number; ind: number; v1: number; selic: number } {
  return { bolsa: valorCarteira(b), rf: valorRF(b), ind: b.indice, v1: variacao(b.indHist, 1), selic: b.selic };
}
export { BANCOS };
