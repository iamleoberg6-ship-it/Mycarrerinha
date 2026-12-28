// Mercado financeiro do jogador: bolsa de valores (ações de empresas-paródia, fundos imobiliários e BDRs) e renda fixa
// (Tesouro, CDBs de bancos de todos os tamanhos, LCI/LCA, prefixados). A taxa básica muda nas reuniões do comitê do
// Banco Central, a bolsa sobe e desce com o humor do mercado, com o setor e com as notícias de cada empresa, empresa
// boa paga dividendos, banco pequeno paga mais e às vezes quebra (o fundo garantidor cobre até R$ 250 mil por banco).
// Imposto como no Brasil: tabela regressiva na renda fixa, 15% no lucro com ações (isento se as vendas do mês ficarem
// em até R$ 20 mil), 20% no lucro com fundo imobiliário, 15% com BDR; dividendos isentos.
import { RNG, clamp } from "./rng.js";

export type Setor = "Bancos" | "Petróleo" | "Mineração" | "Siderurgia" | "Varejo" | "Bebidas" | "Aéreas" | "Tecnologia" | "Energia" | "Saneamento" | "Alimentos" | "Indústria" | "Saúde" | "Esporte" | "Papel e celulose" | "Serviços financeiros" | "Locação" | "Fundos imobiliários" | "Índice";
export type TipoAtivo = "acao" | "fii" | "bdr" | "etf";
export interface Ativo {
  ticker: string; nome: string; setor: Setor; tipo: TipoAtivo; desc: string;
  /** preço de partida, em reais */ base: number;
  /** quanto balança por semana (desvio) */ vol: number;
  /** quanto segue o mercado (1 = igual ao índice) */ beta: number;
  /** dividendos por ano, em fração do preço */ dy: number;
  /** crescimento médio do lucro por ano, além do mercado */ cresc: number;
  /** marca do jogo ligada à empresa (patrocinadores) */ marca?: string;
  /** chance por ano de passar por um aperto grave (recuperação judicial, escândalo, desastre) */ risco?: number;
}
export const ATIVOS: Ativo[] = [
  // bancos e serviços financeiros
  { ticker: "ITAO4", nome: "Itaó Unibanco", setor: "Bancos", tipo: "acao", desc: "O maior banco privado do país. Lucro bilionário todo trimestre.", base: 36, vol: 0.03, beta: 0.95, dy: 0.065, cresc: 0.03, marca: "itao" },
  { ticker: "BRDO4", nome: "Brodesco", setor: "Bancos", tipo: "acao", desc: "Banco tradicional tentando se reinventar. Barato, mas lento.", base: 15, vol: 0.035, beta: 1, dy: 0.07, cresc: 0, marca: "brodesco" },
  { ticker: "BBRA3", nome: "Banco do Brasileiro", setor: "Bancos", tipo: "acao", desc: "Banco do governo: forte no agro e campeão de dividendos. Política mexe no preço.", base: 27, vol: 0.035, beta: 1, dy: 0.09, cresc: 0.01, marca: "bbr" },
  { ticker: "SDRO11", nome: "Santandeiro Brasil", setor: "Bancos", tipo: "acao", desc: "Braço brasileiro do banco espanhol.", base: 28, vol: 0.033, beta: 0.95, dy: 0.06, cresc: 0.01, marca: "santandeiro" },
  { ticker: "NOBC34", nome: "Nobanco", setor: "Bancos", tipo: "bdr", desc: "O banco roxo do celular. Cresce rápido e não paga dividendo.", base: 62, vol: 0.06, beta: 1.35, dy: 0, cresc: 0.14, marca: "nobanco" },
  { ticker: "BPAC11", nome: "BTJ Pactuado", setor: "Bancos", tipo: "acao", desc: "Banco de investimento dos bilionários. Ganha quando o mercado gira.", base: 38, vol: 0.045, beta: 1.3, dy: 0.03, cresc: 0.1 },
  { ticker: "B4SA3", nome: "B4 Bolsa", setor: "Serviços financeiros", tipo: "acao", desc: "A dona da própria bolsa. Fatura com cada negócio feito aqui.", base: 13, vol: 0.04, beta: 1.1, dy: 0.05, cresc: 0.04 },
  // commodities
  { ticker: "PTBZ4", nome: "Petrobraz", setor: "Petróleo", tipo: "acao", desc: "A gigante do petróleo. Dividendos enormes, mas o governo e o barril mandam no preço.", base: 37, vol: 0.045, beta: 1.1, dy: 0.12, cresc: 0.01, risco: 0.03 },
  { ticker: "PRIU3", nome: "PetroRiu", setor: "Petróleo", tipo: "acao", desc: "Petroleira privada que compra campos velhos e espreme cada gota.", base: 40, vol: 0.055, beta: 1.2, dy: 0.02, cresc: 0.12 },
  { ticker: "VALL3", nome: "Valle", setor: "Mineração", tipo: "acao", desc: "Minério de ferro para o mundo. Vive do humor da China.", base: 60, vol: 0.045, beta: 1.05, dy: 0.08, cresc: 0.01, risco: 0.04 },
  { ticker: "GRDO4", nome: "Gerdô", setor: "Siderurgia", tipo: "acao", desc: "Aço longo para construção, aqui e nos Estados Unidos.", base: 18, vol: 0.045, beta: 1.15, dy: 0.05, cresc: 0.02 },
  { ticker: "SUZA3", nome: "Suzana Papel", setor: "Papel e celulose", tipo: "acao", desc: "Celulose de eucalipto exportada em dólar.", base: 55, vol: 0.04, beta: 0.7, dy: 0.03, cresc: 0.04 },
  // consumo e varejo
  { ticker: "ABVE3", nome: "Ambevê", setor: "Bebidas", tipo: "acao", desc: "Dona da Brahmo e da Skull. Segura, previsível, cresce pouco.", base: 13, vol: 0.028, beta: 0.6, dy: 0.06, cresc: 0.02 },
  { ticker: "KOKA34", nome: "Koka-Kolla", setor: "Bebidas", tipo: "bdr", desc: "O refrigerante mais famoso do planeta, cotado lá fora.", base: 62, vol: 0.025, beta: 0.5, dy: 0.03, cresc: 0.04, marca: "kokakolla" },
  { ticker: "MGLZ3", nome: "Magaluiza", setor: "Varejo", tipo: "acao", desc: "Varejista que virou queridinha e depois despencou. Juro alto é veneno pra ela.", base: 9, vol: 0.085, beta: 1.7, dy: 0, cresc: 0.02, risco: 0.07 },
  { ticker: "SBFG3", nome: "Grupo Centaurão", setor: "Esporte", tipo: "acao", desc: "A rede de lojas de esporte. Vende mais em ano de Copa.", base: 12, vol: 0.06, beta: 1.4, dy: 0.02, cresc: 0.05 },
  { ticker: "MELV34", nome: "Mercado Livrinho", setor: "Varejo", tipo: "bdr", desc: "O shopping da América Latina na internet, com banco próprio (Mercado Paguinho).", base: 95, vol: 0.055, beta: 1.3, dy: 0, cresc: 0.18, marca: "mercadopaguinho" },
  { ticker: "NAIK34", nome: "Naiki", setor: "Esporte", tipo: "bdr", desc: "A marca do tique. Patrocina metade da seleção.", base: 45, vol: 0.045, beta: 0.95, dy: 0.02, cresc: 0.04, marca: "naiki" },
  { ticker: "MCDO34", nome: "MacDonaldo", setor: "Alimentos", tipo: "bdr", desc: "Hambúrguer no mundo inteiro e dividendo que sobe todo ano.", base: 70, vol: 0.025, beta: 0.6, dy: 0.025, cresc: 0.05, marca: "macdonaldo" },
  { ticker: "JBZS3", nome: "JBZ Carnes", setor: "Alimentos", tipo: "acao", desc: "Maior frigorífico do mundo. Lucro vai e volta com o ciclo do boi.", base: 33, vol: 0.045, beta: 0.8, dy: 0.04, cresc: 0.04, risco: 0.04 },
  // tecnologia lá fora
  { ticker: "APEL34", nome: "Apel", setor: "Tecnologia", tipo: "bdr", desc: "Celular da maçã. Caixa gigante e cliente fiel.", base: 60, vol: 0.04, beta: 1.1, dy: 0.005, cresc: 0.08, marca: "apel" },
  { ticker: "NVDI34", nome: "Nevídia", setor: "Tecnologia", tipo: "bdr", desc: "Chips que movem a inteligência artificial. Sobe como foguete e cai do mesmo jeito.", base: 25, vol: 0.08, beta: 1.6, dy: 0, cresc: 0.25 },
  { ticker: "MSFI34", nome: "Microsofti", setor: "Tecnologia", tipo: "bdr", desc: "Programas e nuvem para quase toda empresa do mundo.", base: 70, vol: 0.035, beta: 1.05, dy: 0.008, cresc: 0.1 },
  { ticker: "TSLO34", nome: "Teslo", setor: "Tecnologia", tipo: "bdr", desc: "Carro elétrico e um dono que vive nas manchetes.", base: 50, vol: 0.09, beta: 1.7, dy: 0, cresc: 0.1, marca: "teslo" },
  // indústria, energia, saúde, serviços
  { ticker: "VEGE3", nome: "VEG Motores", setor: "Indústria", tipo: "acao", desc: "Motores elétricos de Santa Catarina para o mundo. Cara, mas nunca decepciona.", base: 45, vol: 0.035, beta: 0.8, dy: 0.02, cresc: 0.09 },
  { ticker: "EMBE3", nome: "Embraé", setor: "Indústria", tipo: "acao", desc: "Aviões brasileiros vendidos em dólar. Encomenda grande faz o preço voar.", base: 50, vol: 0.055, beta: 1.1, dy: 0.005, cresc: 0.1 },
  { ticker: "ELBZ3", nome: "Eletrobraz", setor: "Energia", tipo: "acao", desc: "A maior geradora de energia do país, agora privada.", base: 45, vol: 0.035, beta: 0.85, dy: 0.05, cresc: 0.04 },
  { ticker: "TAES11", nome: "Taesinha", setor: "Energia", tipo: "acao", desc: "Linhas de transmissão de energia. Sem emoção, com dividendo gordo.", base: 35, vol: 0.02, beta: 0.4, dy: 0.1, cresc: 0.01 },
  { ticker: "SBSP3", nome: "Sabespe", setor: "Saneamento", tipo: "acao", desc: "Água e esgoto de São Paulo, privatizada e investindo pesado.", base: 110, vol: 0.035, beta: 0.75, dy: 0.02, cresc: 0.07 },
  { ticker: "RDOR3", nome: "Rede D'Ouro", setor: "Saúde", tipo: "acao", desc: "A maior rede de hospitais privados.", base: 30, vol: 0.045, beta: 1, dy: 0.02, cresc: 0.07 },
  { ticker: "RENZ3", nome: "Localeza", setor: "Locação", tipo: "acao", desc: "Aluguel de carros e frotas. Sofre com juro alto, voa com juro baixo.", base: 40, vol: 0.06, beta: 1.35, dy: 0.02, cresc: 0.06 },
  { ticker: "AZLZ4", nome: "Azulzinha Linhas Aéreas", setor: "Aéreas", tipo: "acao", desc: "Companhia aérea endividada. Combustível e dólar mandam no preço.", base: 6, vol: 0.1, beta: 1.8, dy: 0, cresc: 0, risco: 0.12 },
  // fundos imobiliários (pagam todo mês, rendimento isento)
  { ticker: "GALP11", nome: "Galpões Brasil FII", setor: "Fundos imobiliários", tipo: "fii", desc: "Galpões de logística alugados para gigantes do comércio online.", base: 160, vol: 0.018, beta: 0.35, dy: 0.09, cresc: 0.01 },
  { ticker: "SHOP11", nome: "Shoppings Centro FII", setor: "Fundos imobiliários", tipo: "fii", desc: "Participação em shoppings de capital. Vive do movimento das lojas.", base: 95, vol: 0.022, beta: 0.45, dy: 0.085, cresc: 0.01 },
  { ticker: "CRIP11", nome: "Recebíveis Papel FII", setor: "Fundos imobiliários", tipo: "fii", desc: "Empresta para incorporadoras. Rende mais quando o juro sobe.", base: 10, vol: 0.015, beta: 0.25, dy: 0.12, cresc: -0.01, risco: 0.05 },
  // fundo de índice
  { ticker: "BOLA11", nome: "Fundo do Índice Ibola", setor: "Índice", tipo: "etf", desc: "Compra a bolsa inteira de uma vez: sobe e desce junto com o índice Ibola.", base: 130, vol: 0, beta: 1, dy: 0, cresc: 0 },
];
export const ativo = (t: string) => ATIVOS.find((a) => a.ticker === t);

// ------------------------------------------------------------------ renda fixa
export type Indexador = "cdi" | "pre" | "selic" | "ipca";
export interface Banco { id: string; nome: string; porte: "grande" | "medio" | "pequeno" | "governo"; /** chance de quebrar por ano */ risco: number; marca?: string; desc: string }
export const BANCOS: Banco[] = [
  { id: "tesouro", nome: "Tesouro Nacional", porte: "governo", risco: 0, desc: "Título do governo. O investimento mais seguro do país." },
  { id: "itao", nome: "Itaó", porte: "grande", risco: 0, marca: "itao", desc: "Banco gigante: paga pouco, não dá susto." },
  { id: "brodesco", nome: "Brodesco", porte: "grande", risco: 0, marca: "brodesco", desc: "Banco gigante e tradicional." },
  { id: "bbr", nome: "Banco do Brasileiro", porte: "grande", risco: 0, marca: "bbr", desc: "Banco do governo, forte em crédito rural." },
  { id: "caixinha", nome: "Caixinha Econômica", porte: "grande", risco: 0, marca: "caixinha", desc: "Banco público da casa própria." },
  { id: "santandeiro", nome: "Santandeiro", porte: "grande", risco: 0, marca: "santandeiro", desc: "Banco espanhol com rede no país todo." },
  { id: "nobanco", nome: "Nobanco", porte: "grande", risco: 0.001, marca: "nobanco", desc: "O banco digital roxo: rende 100% do CDI e resgata na hora." },
  { id: "btj", nome: "BTJ Pactuado", porte: "medio", risco: 0.002, desc: "Banco de investimento: CDB um pouco melhor que o dos grandes." },
  { id: "interzinho", nome: "Banco Interzinho", porte: "medio", risco: 0.003, desc: "Banco digital laranja, de Belo Horizonte." },
  { id: "mercadopaguinho", nome: "Mercado Paguinho", porte: "medio", risco: 0.002, marca: "mercadopaguinho", desc: "A conta do Mercado Livrinho, que rende sozinha." },
  { id: "pinoh", nome: "Banco Pinoh", porte: "pequeno", risco: 0.015, desc: "Banco pequeno de crédito consignado. Paga bem para atrair dinheiro." },
  { id: "daycovalzinho", nome: "Banco Daycoval­zinho", porte: "pequeno", risco: 0.01, desc: "Banco médio de empresas. Taxa boa, risco honesto." },
  { id: "mestre", nome: "Banco Mestre", porte: "pequeno", risco: 0.07, desc: "Promete o maior CDB do mercado. Cresce rápido demais, e todo mundo cochicha." },
];
export const banco = (id: string) => BANCOS.find((b) => b.id === id);
export interface OfertaRF { id: string; banco: string; produto: "CDB" | "LCI" | "LCA" | "Tesouro Selic" | "Tesouro Prefixado" | "Tesouro IPCA+"; idx: Indexador; taxa: number; /** semanas até vencer; 0 = liquidez diária */ prazo: number; isento?: boolean; minimo: number }
export interface PosicaoRF { uid: string; oferta: OfertaRF; aplicado: number; valor: number; inicio: number; vence?: number }
export const FGC_LIMITE = 250_000;

// ------------------------------------------------------------------ estado
export interface NoticiaBolsa { s: number; ticker?: string; titulo: string; texto: string; var?: number }
export interface EstadoBolsa {
  v: 1;
  /** última semana (absoluta) já fechada */ semana: number;
  selic: number; ipca: number; meta: number; copom: number; selicHist: { s: number; taxa: number }[];
  indice: number; indHist: number[]; regime: "alta" | "baixa" | "lateral";
  precos: Record<string, number[]>;
  noticias: NoticiaBolsa[];
  ofertas: OfertaRF[]; ofertasEm: number;
  carteira: Record<string, { q: number; pm: number }>;
  rf: PosicaoRF[]; uid: number;
  vendasMes: { mes: number; acoes: number };
  quebrados: string[];
  dividendos: number; impostos: number;
}
const HIST = 52;
const ultimo = (l: number[]) => l[l.length - 1];
export const precoDe = (b: EstadoBolsa, t: string) => (t === "BOLA11" ? b.indice / 1000 : ultimo(b.precos[t] ?? [ativo(t)?.base ?? 0]));
export const cdiDe = (b: EstadoBolsa) => Math.max(0.5, b.selic - 0.1);

export function novaBolsa(semente: string, semana: number): EstadoBolsa {
  const r = new RNG(`${semente}|bolsa|inicio`);
  const b: EstadoBolsa = { v: 1, semana, selic: 14.25, ipca: 4.8, meta: 3, copom: semana + 3, selicHist: [{ s: semana, taxa: 14.25 }], indice: 130_000, indHist: [], regime: "lateral",
    precos: {}, noticias: [], ofertas: [], ofertasEm: -99, carteira: {}, rf: [], uid: 0, vendasMes: { mes: -1, acoes: 0 }, quebrados: [], dividendos: 0, impostos: 0 };
  // um ano de história para trás, para os gráficos já nascerem com movimento
  for (const a of ATIVOS) if (a.tipo !== "etf") b.precos[a.ticker] = [+(a.base * r.range(0.85, 1.15)).toFixed(2)];
  b.indHist = [b.indice];
  for (let k = 0; k < HIST - 1; k++) passoMercado(b, r, semana - HIST + k, false);
  b.semana = semana;
  renovarOfertas(b, r, semana);
  return b;
}

// ------------------------------------------------------------------ uma semana de mercado
const ESPERADO_ANO = 0.10; // o que a bolsa rende por ano, em média, no longo prazo (sem contar dividendos)
const CRISE = 0.006, CRISE_MEDIA = 0.105; // chance de semana de pânico e a queda média dela (compensada na tendência)
const SELIC_MEDIA = 12;
function passoMercado(b: EstadoBolsa, r: RNG, s: number, valendo: boolean): NoticiaBolsa[] {
  const novas: NoticiaBolsa[] = [];
  // humor do mercado: muda pouco de uma semana para a outra
  if (r.chance(0.04)) b.regime = r.pick(["alta", "baixa", "lateral", "lateral"] as const);
  // tendência de longo prazo + o "choque" da semana (humor, juro, crise), que cada ação sente conforme o beta
  const tend = ESPERADO_ANO / 52 + CRISE * CRISE_MEDIA;
  let choque = (b.regime === "alta" ? 0.004 : b.regime === "baixa" ? -0.004 : 0) + r.normal(0, 0.022);
  // juro alto pesa na bolsa (juro baixo ajuda): em torno da média histórica
  choque -= (b.selic - SELIC_MEDIA) * 0.00025;
  // crise: uma semana de pânico
  if (r.chance(CRISE)) { const queda = r.range(0.07, 0.14); choque -= queda; if (valendo) novas.push({ s, titulo: `Pânico no mercado: Ibola despenca ${Math.round(queda * 100)}%`, texto: r.pick(["Crise lá fora derruba bolsas no mundo todo.", "Dúvida sobre as contas do governo assusta os investidores.", "Um grande fundo quebrou e vendeu tudo de uma vez."]) }); }
  const m = tend + choque;
  b.indice = Math.max(20_000, Math.round(b.indice * Math.exp(m)));
  b.indHist.push(b.indice); if (b.indHist.length > HIST) b.indHist.shift();
  // choques por setor
  const setores: Partial<Record<Setor, number>> = {};
  for (const a of ATIVOS) setores[a.setor] ??= r.normal(0, 0.012);
  if (r.chance(0.03)) { const sb = r.chance(0.5); setores["Petróleo"]! += sb ? 0.06 : -0.06; if (valendo) novas.push({ s, titulo: sb ? "Barril de petróleo dispara" : "Petróleo desaba no mercado internacional", texto: sb ? "Tensão no Oriente Médio empurra o barril para cima. Petroleiras sobem, aéreas sofrem." : "Excesso de oferta derruba o barril. Petroleiras caem, aéreas respiram." }); setores["Aéreas"]! += sb ? -0.05 : 0.04; }
  if (r.chance(0.025)) { const sb = r.chance(0.5); setores["Mineração"]! += sb ? 0.05 : -0.05; setores["Siderurgia"]! += sb ? 0.03 : -0.03; if (valendo) novas.push({ s, titulo: sb ? "China anuncia pacote de obras" : "China desacelera e minério cai", texto: sb ? "Minério de ferro sobe forte com a promessa de mais construção." : "Demanda menor por aço puxa as mineradoras para baixo." }); }
  for (const a of ATIVOS) {
    if (a.tipo === "etf") continue;
    const l = b.precos[a.ticker], p0 = ultimo(l);
    let ret = tend + a.beta * choque + (setores[a.setor] ?? 0) + r.normal(0, a.vol) + (a.cresc - a.dy) / 52;
    // fundo imobiliário de recebíveis gosta de juro alto; varejo e locação detestam
    if (a.ticker === "CRIP11") ret += (b.selic - SELIC_MEDIA) * 0.0002;
    if (a.setor === "Varejo" || a.setor === "Locação") ret -= (b.selic - SELIC_MEDIA) * 0.0004;
    // notícia da empresa
    if (r.chance(0.018)) {
      const boa = r.chance(0.55), tam = r.range(0.06, a.vol * 4 + 0.06);
      ret += boa ? tam : -tam;
      if (valendo) novas.push({ s, ticker: a.ticker, var: boa ? tam : -tam, titulo: `${a.nome} ${boa ? "sobe" : "cai"} ${Math.round(tam * 100)}%`, texto: r.pick(boa ? [
        "Lucro do trimestre veio muito acima do esperado.", "Anunciou recompra de ações e dividendo extra.", "Fechou um contrato bilionário.", "Analistas recomendam compra e elevam o preço-alvo.", "Vai comprar uma concorrente e ganhar mercado.",
      ] : [
        "Lucro do trimestre decepcionou o mercado.", "Diretor financeiro deixou a empresa de surpresa.", "Perdeu um contrato importante.", "Rebaixada pelos analistas: 'cara demais'.", "Investigação sobre a contabilidade assusta investidores.",
      ]) });
    }
    // aperto grave: recuperação judicial, escândalo
    if (a.risco && r.chance(a.risco / 52)) {
      const q = r.range(0.35, 0.6); ret -= q;
      if (valendo) novas.push({ s, ticker: a.ticker, var: -q, titulo: `${a.nome} derrete ${Math.round(q * 100)}% na bolsa`, texto: a.setor === "Aéreas" || a.setor === "Varejo" ? "A empresa pediu proteção contra credores. Os acionistas vão pagar a conta." : "Um escândalo explodiu e a empresa vai ter que pagar uma multa bilionária." });
    }
    const p1 = Math.max(0.2, +(p0 * Math.exp(ret)).toFixed(2));
    l.push(p1); if (l.length > HIST) l.shift();
  }
  // inflação e comitê de juros (a cada 6 semanas)
  b.ipca = clamp(b.ipca + (4.5 - b.ipca) * 0.01 + r.normal(0, 0.12), 1.5, 12);
  if (s >= b.copom) {
    const real = b.selic - b.ipca, alvo = clamp(b.ipca + 5.5 + (b.ipca - b.meta) * 1.2, 2, 16);
    let passo = Math.round(clamp((alvo - b.selic) * 0.35 + r.normal(0, 0.15), -1, 1) * 4) / 4;
    if (real < 2 && passo < 0) passo = 0;
    const antes = b.selic; b.selic = clamp(+(b.selic + passo).toFixed(2), 2, 16);
    b.copom = s + 6;
    b.selicHist.push({ s, taxa: b.selic }); if (b.selicHist.length > 40) b.selicHist.shift();
    if (valendo) novas.push({ s, titulo: b.selic > antes ? `Banco Central sobe os juros para ${fmtTaxa(b.selic)}` : b.selic < antes ? `Banco Central corta os juros para ${fmtTaxa(b.selic)}` : `Juros mantidos em ${fmtTaxa(b.selic)}`,
      texto: b.selic > antes ? `Inflação de ${fmtTaxa(b.ipca)} preocupa. Renda fixa rende mais; bolsa sofre.` : b.selic < antes ? `Com a inflação em ${fmtTaxa(b.ipca)}, o comitê alivia. Bom para a bolsa; CDB passa a render menos.` : `Inflação em ${fmtTaxa(b.ipca)}. O comitê prefere esperar.` });
  }
  return novas;
}
export const fmtTaxa = (x: number) => `${x.toFixed(2).replace(".", ",").replace(/,00$/, "")}%`;

/** Os bancos mudam as taxas uma vez por mês, conforme o juro e o tamanho de cada um. */
function renovarOfertas(b: EstadoBolsa, r: RNG, s: number) {
  const o: OfertaRF[] = [], id = () => `o${s}-${o.length}`;
  const vivo = (x: string) => !b.quebrados.includes(x);
  o.push({ id: id(), banco: "tesouro", produto: "Tesouro Selic", idx: "selic", taxa: 100, prazo: 0, minimo: 100 });
  o.push({ id: id(), banco: "tesouro", produto: "Tesouro Prefixado", idx: "pre", taxa: +(b.selic - 0.6 + r.normal(0, 0.3) + (b.selic > 12 ? -1 : 0.6)).toFixed(2), prazo: 156, minimo: 100 });
  o.push({ id: id(), banco: "tesouro", produto: "Tesouro IPCA+", idx: "ipca", taxa: +clamp(6.5 + (b.selic - 10) * 0.15 + r.normal(0, 0.2), 4, 8).toFixed(2), prazo: 260, minimo: 100 });
  for (const bk of BANCOS) {
    if (bk.porte === "governo" || !vivo(bk.id)) continue;
    const plus = bk.porte === "grande" ? 0 : bk.porte === "medio" ? 6 : bk.id === "mestre" ? 32 : 16;
    if (bk.id === "nobanco" || bk.id === "mercadopaguinho" || bk.id === "interzinho") o.push({ id: id(), banco: bk.id, produto: "CDB", idx: "cdi", taxa: 100, prazo: 0, minimo: 1 });
    else if (bk.porte === "grande") o.push({ id: id(), banco: bk.id, produto: "CDB", idx: "cdi", taxa: bk.id === "caixinha" || bk.id === "bbr" ? 95 : 98, prazo: 0, minimo: 1000 });
    o.push({ id: id(), banco: bk.id, produto: "CDB", idx: "cdi", taxa: Math.round(102 + plus + r.range(-2, 3)), prazo: 52, minimo: bk.porte === "pequeno" ? 5000 : 1000 });
    o.push({ id: id(), banco: bk.id, produto: "CDB", idx: "cdi", taxa: Math.round(106 + plus * 1.15 + r.range(-2, 4)), prazo: 104, minimo: 5000 });
    if (bk.porte !== "grande" || r.chance(0.5)) o.push({ id: id(), banco: bk.id, produto: "CDB", idx: "pre", taxa: +(b.selic - 0.3 + plus / 12 + r.normal(0, 0.3)).toFixed(2), prazo: 156, minimo: 10000 });
    if (bk.porte === "grande" || bk.id === "btj") o.push({ id: id(), banco: bk.id, produto: r.chance(0.5) ? "LCI" : "LCA", idx: "cdi", taxa: Math.round(88 + r.range(0, 6)), prazo: 52, isento: true, minimo: 10000 });
  }
  b.ofertas = o; b.ofertasEm = s;
}

/** Taxa anual efetiva de uma oferta agora (para mostrar e para render). */
export function taxaAnual(b: EstadoBolsa, o: OfertaRF): number {
  return o.idx === "cdi" ? cdiDe(b) * o.taxa / 100 : o.idx === "selic" ? b.selic : o.idx === "ipca" ? b.ipca + o.taxa : o.taxa;
}
/** Imposto de renda da renda fixa, pela tabela regressiva (dias aplicados). */
export const aliquotaRF = (semanas: number) => { const d = semanas * 7; return d <= 180 ? 0.225 : d <= 360 ? 0.2 : d <= 720 ? 0.175 : 0.15; };
const nomeOferta = (o: OfertaRF) => `${o.produto}${o.idx === "cdi" ? ` ${o.taxa}% do CDI` : o.idx === "pre" ? ` ${fmtTaxa(o.taxa)} ao ano` : o.idx === "ipca" ? ` IPCA + ${fmtTaxa(o.taxa)}` : ""}`;
export const descOferta = nomeOferta;

export interface ResultadoSemanaBolsa { dividendos: number; resgates: number; avisos: string[]; noticias: { titulo: string; texto: string }[] }
/** Fecha a semana do mercado: preços, juros, dividendos, rendimento e vencimento da renda fixa, quebra de banco. */
export function semanaBolsa(b: EstadoBolsa, semente: string, s: number): ResultadoSemanaBolsa {
  const res: ResultadoSemanaBolsa = { dividendos: 0, resgates: 0, avisos: [], noticias: [] };
  const tem = (t: string) => (b.carteira[t]?.q ?? 0) > 0;
  while (b.semana < s) {
    const w = ++b.semana, r = new RNG(`${semente}|bolsa|${w}`);
    const novas = passoMercado(b, r, w, true);
    for (const n of novas) {
      b.noticias.unshift(n);
      // só vira notícia do jogo o que mexe com o que você tem (ou o juro, se você tem dinheiro aplicado)
      if ((n.ticker && tem(n.ticker)) || (!n.ticker && (Object.keys(b.carteira).length || b.rf.length))) res.noticias.push({ titulo: n.titulo, texto: n.texto });
    }
    if (b.noticias.length > 40) b.noticias.length = 40;
    // dividendos: ações a cada trimestre, fundos imobiliários todo mês
    for (const [t, pos] of Object.entries(b.carteira)) {
      const a = ativo(t); if (!a || !pos.q || !a.dy) continue;
      const fii = a.tipo === "fii", fase = [...t].reduce((x, ch) => x + ch.charCodeAt(0), 0);
      if ((w + fase) % (fii ? 4 : 13) !== 0) continue;
      const v = Math.round(pos.q * precoDe(b, t) * a.dy / (fii ? 12 : 4));
      if (v > 0) { res.dividendos += v; b.dividendos += v; if (v >= 1000) res.avisos.push(`${a.nome} pagou R$ ${v.toLocaleString("pt-BR")} em ${fii ? "rendimentos" : "dividendos"}.`); }
    }
    // renda fixa: rende a semana; o que vence cai na conta com o imposto descontado
    for (const p of [...b.rf]) {
      p.valor *= (1 + taxaAnual(b, p.oferta) / 100) ** (1 / 52);
      if (p.vence !== undefined && w >= p.vence) {
        const liq = liquidoRF(p, w);
        b.impostos += Math.round(p.valor - liq); res.resgates += liq; b.rf = b.rf.filter((x) => x !== p);
        res.avisos.push(`Venceu ${nomeOferta(p.oferta)} (${banco(p.oferta.banco)?.nome}): R$ ${Math.round(liq).toLocaleString("pt-BR")} caíram na conta.`);
      }
    }
    // banco pequeno pode quebrar: o fundo garantidor devolve até R$ 250 mil por banco
    for (const bk of BANCOS) {
      if (!bk.risco || b.quebrados.includes(bk.id) || !r.chance(bk.risco / 52)) continue;
      b.quebrados.push(bk.id);
      const meus = b.rf.filter((p) => p.oferta.banco === bk.id);
      b.noticias.unshift({ s: w, titulo: `Banco Central decreta a liquidação do ${bk.nome}`, texto: "O banco não tinha como pagar os investidores. O fundo garantidor cobre até R$ 250 mil por pessoa." });
      if (meus.length) {
        const total = meus.reduce((x, p) => x + p.valor, 0), garantido = Math.min(FGC_LIMITE, total);
        b.rf = b.rf.filter((p) => p.oferta.banco !== bk.id); res.resgates += garantido;
        res.avisos.push(`O ${bk.nome} quebrou. O fundo garantidor devolveu R$ ${Math.round(garantido).toLocaleString("pt-BR")}${total > garantido ? `; R$ ${Math.round(total - garantido).toLocaleString("pt-BR")} ficaram presos na massa falida` : ""}.`);
        res.noticias.push({ titulo: `Liquidação do ${bk.nome} pega o jogador`, texto: total > garantido ? `Ele tinha R$ ${Math.round(total).toLocaleString("pt-BR")} lá: mais do que a garantia cobre.` : "O fundo garantidor devolveu tudo." });
      }
    }
    if (w - b.ofertasEm >= 4) renovarOfertas(b, r, w);
  }
  return res;
}
/** Valor que cai na conta ao resgatar uma posição de renda fixa (com o imposto regressivo, se não for isenta). */
export function liquidoRF(p: PosicaoRF, s: number): number {
  const ganho = Math.max(0, p.valor - p.aplicado);
  return p.valor - (p.oferta.isento ? 0 : ganho * aliquotaRF(s - p.inicio));
}

// ------------------------------------------------------------------ ordens do jogador
export interface ResultadoOrdem { ok: boolean; msg: string; custo?: number; ganho?: number }
const reais = (v: number) => `R$ ${Math.round(v).toLocaleString("pt-BR")}`;
export function comprar(b: EstadoBolsa, t: string, valor: number, saldo: number): ResultadoOrdem {
  const a = ativo(t), p = precoDe(b, t);
  if (!a || p <= 0) return { ok: false, msg: "Ativo desconhecido." };
  const q = Math.floor(Math.min(valor, saldo) / p);
  if (q < 1) return { ok: false, msg: "Dinheiro em conta não dá nem para uma cota." };
  const custo = +(q * p).toFixed(2), pos = (b.carteira[t] ??= { q: 0, pm: 0 });
  pos.pm = (pos.pm * pos.q + custo) / (pos.q + q); pos.q += q;
  return { ok: true, msg: `Comprou ${q.toLocaleString("pt-BR")} ${a.tipo === "fii" || a.tipo === "etf" ? "cotas" : "ações"} de ${a.nome} a R$ ${p.toFixed(2).replace(".", ",")}.`, custo };
}
/** Vende uma fração da posição (1 = tudo). Cobra o imposto sobre o lucro na hora. */
export function vender(b: EstadoBolsa, t: string, fracao: number, mes: number): ResultadoOrdem {
  const a = ativo(t), pos = b.carteira[t];
  if (!a || !pos?.q) return { ok: false, msg: "Você não tem esse ativo." };
  const q = Math.max(1, Math.min(pos.q, Math.round(pos.q * fracao))), p = precoDe(b, t), bruto = q * p, lucro = (p - pos.pm) * q;
  if (b.vendasMes.mes !== mes) b.vendasMes = { mes, acoes: 0 };
  let imposto = 0;
  if (lucro > 0) {
    if (a.tipo === "fii") imposto = lucro * 0.2;
    else if (a.tipo === "bdr" || a.tipo === "etf") imposto = lucro * 0.15;
    else if (b.vendasMes.acoes + bruto > 20_000) imposto = lucro * 0.15;
  }
  if (a.tipo === "acao") b.vendasMes.acoes += bruto;
  pos.q -= q; if (!pos.q) delete b.carteira[t];
  b.impostos += Math.round(imposto);
  const liq = bruto - imposto;
  return { ok: true, msg: `Vendeu ${q.toLocaleString("pt-BR")} de ${a.nome}: ${reais(liq)} na conta${lucro >= 0 ? `, lucro de ${reais(lucro)}` : `, prejuízo de ${reais(-lucro)}`}${imposto ? ` (imposto ${reais(imposto)})` : lucro > 0 && a.tipo === "acao" ? " (isento: vendas do mês até R$ 20 mil)" : ""}.`, ganho: liq };
}
export function aplicarRF(b: EstadoBolsa, ofertaId: string, valor: number, saldo: number, s: number): ResultadoOrdem {
  const o = b.ofertas.find((x) => x.id === ofertaId);
  if (!o) return { ok: false, msg: "Essa oferta não está mais disponível." };
  const v = Math.min(valor, saldo);
  if (v < o.minimo) return { ok: false, msg: `O mínimo é ${reais(o.minimo)}.` };
  b.rf.push({ uid: `r${++b.uid}`, oferta: { ...o }, aplicado: v, valor: v, inicio: s, ...(o.prazo ? { vence: s + o.prazo } : {}) });
  const bk = banco(o.banco)!, noBanco = b.rf.filter((p) => p.oferta.banco === o.banco).reduce((x, p) => x + p.valor, 0);
  return { ok: true, msg: `Aplicou ${reais(v)} em ${nomeOferta(o)} no ${bk.nome}.${bk.porte !== "governo" && noBanco > FGC_LIMITE ? " Atenção: passou de R$ 250 mil nesse banco, o que exceder não tem garantia." : ""}`, custo: v };
}
export function resgatarRF(b: EstadoBolsa, uid: string, s: number): ResultadoOrdem {
  const p = b.rf.find((x) => x.uid === uid);
  if (!p) return { ok: false, msg: "Aplicação não encontrada." };
  if (p.vence !== undefined && s < p.vence) return { ok: false, msg: `Essa aplicação só pode ser resgatada no vencimento (faltam ${p.vence - s} semanas).` };
  const liq = liquidoRF(p, s);
  b.impostos += Math.round(p.valor - liq);
  b.rf = b.rf.filter((x) => x !== p);
  return { ok: true, msg: `Resgatou ${reais(liq)} de ${nomeOferta(p.oferta)}${p.valor - liq > 0.5 ? ` (imposto ${reais(p.valor - liq)})` : ""}.`, ganho: liq };
}

// ------------------------------------------------------------------ resumo
export function valorCarteira(b: EstadoBolsa): number { return Object.entries(b.carteira).reduce((x, [t, p]) => x + p.q * precoDe(b, t), 0); }
export function valorRF(b: EstadoBolsa): number { return b.rf.reduce((x, p) => x + p.valor, 0); }
/** Variação em fração entre a última semana e n semanas antes. */
export function variacao(l: number[], n = 1): number { if (l.length < 2) return 0; const a = l[Math.max(0, l.length - 1 - n)]; return a ? ultimo(l) / a - 1 : 0; }
export const histDe = (b: EstadoBolsa, t: string) => (t === "BOLA11" ? b.indHist.map((x) => x / 1000) : b.precos[t] ?? []);

/** Traz os investimentos antigos (renda fixa e ações genéricas) para o mercado novo, uma vez só. */
export function migrarInvestimentosAntigos(b: EstadoBolsa, antigo: { rendaFixa: number; acoes: number }, s: number) {
  if (antigo.rendaFixa > 0) { const o = b.ofertas.find((x) => x.produto === "Tesouro Selic")!; b.rf.push({ uid: `r${++b.uid}`, oferta: { ...o }, aplicado: antigo.rendaFixa, valor: antigo.rendaFixa, inicio: s }); antigo.rendaFixa = 0; }
  if (antigo.acoes > 0) { const p = precoDe(b, "BOLA11"), q = Math.floor(antigo.acoes / p); if (q > 0) b.carteira.BOLA11 = { q, pm: p }; antigo.acoes = 0; }
}
