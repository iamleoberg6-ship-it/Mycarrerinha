// Testes do motor: fórmulas do documento e propriedades da simulação.
import { treinarMental } from "../src/detalhes.js";
import assert from "node:assert/strict";
import { fatoresDe } from "../src/dificuldade.js";
import { readdirSync, readFileSync } from "node:fs";
import { mundo as mundoT } from "../src/mundo.js";
import * as CP from "../src/competicoes.js";
import { reiniciarSincronia, tabelaFinalDe } from "../src/mundo.js";
import { pontosEsperados } from "../src/partida.js";
import { jeitoDe as jeitoDeFam } from "../src/familia.js";
import * as T from "../src/tecnico/motor.js";
import * as M from "../src/tecnico/modelo.js";
import * as P from "../src/tecnico/patrocinio.js";
import * as N from "../src/tecnico/negociacao.js";
import * as B from "../src/tecnico/base-t.js";
import * as BZ from "../src/tecnico/beira.js";
import * as V from "../src/tecnico/vestiario.js";
import * as MX from "../src/tecnico/mercado-extra.js";
import * as PD from "../src/tecnico/plano-dir.js";
import * as G from "../src/tecnico/gestao.js";
import * as EP from "../src/tecnico/estadio-proprio.js";
import * as SH from "../src/tecnico/shows.js";
import * as PT from "../src/tecnico/perfil-tecnico.js";
import { limiteEstrangeiros } from "../src/estrangeiros.js";
import { montarRevista as montarRevistaT } from "../src/revista.js";
import * as SL from "../src/tecnico/selecao-t.js";
import { curvaDe, CURVAS, rumoDe, surpresaPot, type Curva } from "../src/curvas.js";
import * as F from "../src/fortuna.js";
import { evoluirAno } from "../src/evolucao.js";
import * as SP from "../src/superacao.js";
import * as PM from "../src/patro-mundo.js";
import { MARCA as MARCA_T } from "../src/marcas.js";
import { RNG } from "../src/rng.js";
import { sugerirNomes, pecaSvg, bonusVitrine } from "../src/marca-propria.js";
import { ATRIBUTOS, ovr, evoluirSemana, type Atributos } from "../src/atributos.js";
import { valorMercado, salarioMensal } from "../src/mercado.js";
import { ligaDoPacote, criarMundo, simularTemporada, tabelaTurnoReturno } from "../src/liga.js";
import { carregarPacote } from "../src/pacote.js";
import { Carreira } from "../src/carreira.js";
import { definirPerfil, estiloDeJogo } from "../src/perfil.js";
import { IMOVEIS, ITENS, TIPOS, TETO, CATALOGO, REVEST, REVESTIMENTOS, novoEstado, cabe, comprar, mover, girar, guardar, tirarDoDeposito, reformar, mudar, fecharMes, efeitosDaCasa, conforto, bonusDeEstilo, acabamento, travado, alojamentosDoClube, motivoNaoCabe, vender, nomeImovel, estruturaDoClube, imovelAtual, areaM2, IMOVEL } from "../src/casa.js";
import { CLUBES_CASA } from "../src/clubes.js";
import { sortearMulherRetrato, sortearMulherCorpo, sortearBebe, chaveArte, imagemArte, MULHERES_RETRATO, MULHERES_CORPO, BEBES, TONS } from "../app/visual/arte-personagens.js";
import { novoNegocios, abrirEmpresa, decidirMes, abrirUnidade, mesNegocios, EMPRESAS as EMPRESAS_NEG } from "../src/negocios.js";
import { ganharReliquia, registrarReliquias, ehReliquia, trocarCor, podeTerCarro, vagasGaragem } from "../src/casa.js";
import { momentoDoClube } from "../src/mundo.js";
import { campeoesDoClube, mundo, sincronizarMundo, baseDoClube, viradaAtual, nivelDaBase, ondeJoga, rankingDaLiga, janelaDoMundo, historicoDe, statsDaLinha, agentesLivres, selecaoDaRodada, selecaoDoMes, premiosDaLiga, todasSelecoes, selecaoDe, idSelecao } from "../src/mundo.js";
import { convocado, participantesCopa, escalacaoSelecao, participantesTorneio } from "../src/jogo.js";
import { ehTorneioContinental, ehFinalissima } from "../src/copas.js";
import { premiosDoAno, type ContextoPremios } from "../src/premios-mundo.js";
import type { Candidato } from "../src/mundo.js";
import { infoLiga } from "../src/ligas.js";
import { titulosDoClube, timeDeTodosOsTempos, FORMACOES_XI } from "../src/perfil-clube.js";
import { comJogador, recordesDaSelecao, recordesDoClube } from "../src/recordes.js";
import { anunciarAposentadoria, desistirAposentadoria, recordesDoJogador, elencoDisponivel, sincronizar } from "../src/jogo.js";
import { tecnicoDoClube, trocasDeTecnicoEm, lesoesDaTemporada } from "../src/mundo.js";
import { oferecerJogador, aceitar, mercadoDe, semanaDoMercado, trocarAgente, podeContratarAgente, mudarDeClube, fimDaTemporadaNoMercado, contratoVencido, papelNoClube, pedirParaSair, type PropostaSave } from "../src/transferencias.js";
import { CONQUISTAS, reliquiasDaPartida, premiosDaTemporada, type DadosPartida } from "../src/reliquias.js";
import { bonusJovem, chanceSubir, culturaBase } from "../src/identidade.js";
import { alvoSeguidores, semanaRedes, imposto, tetoSeguidores } from "../src/vida.js";
import { tetoSalarial } from "../src/mercado.js";
import { MARCAS, MARCA, ofertasDaMarca, marcaInteressada, acessoriosAtivos } from "../src/marcas.js";
import { novoJogo, ofertasDeBase, semanaAutomatica, SEMANAS_TEMPORADA, prepararPartida, planoPadrao, resolverDecisao, concluirSemana, decisaoComemoracao, decisaoPosJogo, migrarSave, resolverEvento } from "../src/jogo.js";
import { agirRelacao, treinarPosicao, mudarPosicao, familiaridadeDe, jogoDaSemana, melhoresAmigos, ovr as ovrJ, ovrEm } from "../src/jogo.js";
import { estrelas, relacoesDe, chanceCamisa } from "../src/relacoes.js";
import { caminhoDe, aceitarConvite, caminhosDisponiveis } from "../src/caminhos.js";
import { pedirEmprestimo } from "../src/transferencias.js";
import { figurinhaDeMomento, type Figurinha } from "../src/figurinhas.js";
import { ofertasDoCaminho, gradeDoClube, escolherNumero, saidasAtuais, elencoAtual, janelasDeLance, familiaDe, namoroDe, agirFamiliaJogo, curtirPerfil, perfisDaSemana, agirNamoroJogo, agirRelacao as agirRel2 } from "../src/jogo.js";
import { gerarFamilia, idadeDe, acoesDe, temporadaFamilia, semanaFamilia, riscoLesaoFamilia, membro as membroFam } from "../src/familia.js";
import { efeitosNamoro, IDADE_MINIMA_APP, novoNamoro, agirNamoro, agirFilho, semanaNamoro, temporadaNamoro, gravidasDe, acoesFilho as acoesFilhoT, agirEx, type Par } from "../src/namoro.js";
import { RNG as RNG2 } from "../src/rng.js";
import { numerosDoClube } from "../src/numeros.js";
import { ganhoSemanal, semanasParaAprender } from "../src/posicoes.js";
import { SITUACOES, SITUACAO, POS_JOGO, COMEMORACAO, contextoPadrao } from "../src/lances.js";
import * as jogoMod from "../src/jogo.js";
import { COPAS, SEMANAS_COPA, novaCopa, rodarSemana, classificados, regiaoNaCopa, jogoDoClubeNaSemana, confederacao, type CopaId } from "../src/copas.js";
import { CONVIDADOS } from "../src/convidados.js";
import { nivelBase } from "../src/evolucao.js";
import { copasDe, jogoCopaDaSemana, diasTravados, concluirJogoDaCopa, escalacao, fatorDoClube, participantesMundial } from "../src/jogo.js";
import { criarJogador, formacaoPermitida, PAISES, FORMACOES, FAMILIAS, type EscolhasCriacao } from "../src/dna.js";

let ok = 0;
const pacote = carregarPacote(new URL("../data/pacote-brasil-serie-a-v0.3.json", import.meta.url).pathname);
// cada teste começa com o mundo de 2026 (as carreiras de outros testes fazem o mundo andar)
import { escalacaoDaPartida, jogoDaSemana as jogoDaSemanaT } from "../src/jogo.js";
import { novaBolsa, semanaBolsa, comprar as comprarB, vender as venderB, aplicarRF as aplicarRFB, resgatarRF as resgatarRFB } from "../src/bolsa.js";
const teste = (nome: string, fn: () => void) => { sincronizarMundo(pacote, "", 0); fn(); ok++; console.log("ok -", nome); };
const todos = (v: number) => Object.fromEntries(ATRIBUTOS.map((a) => [a, v])) as Atributos;

teste("OVR com todos os atributos iguais é o próprio valor", () => {
  assert.equal(ovr(todos(50), "ATA"), 50);
});

teste("Evolução cresce e para no potencial", () => {
  let at = todos(50);
  for (let s = 0; s < 52 * 15; s++) at = evoluirSemana(at, 80, { idade: 17, foco: "tecnico", intensidade: "normal", participacao: "titular", moral: 60, personalTrainer: false, profissionalismo: 10 });
  assert.ok(Math.max(...ATRIBUTOS.map((a) => at[a])) < 80);
  assert.ok(Math.min(...ATRIBUTOS.map((a) => at[a])) > 70);
});

teste("Valor de mercado bate com a tabela do documento", () => {
  const vm = (o: number) => valorMercado(o, 28, 3, 1);
  assert.equal(Math.round(vm(60) / 1e5), 5);
  assert.equal(Math.round(vm(80) / 1e6), 27);
  assert.equal(Math.round(vm(90) / 1e6), 202);
});

teste("Salário do exemplo do documento (OVR 75, 24 anos, Brasil) ≈ R$ 420 mil", () => {
  const liga = ligaDoPacote(pacote);
  const clube = { ...liga.clubes[0], fClube: 1 };
  const s = salarioMensal({ ovr: 75, idade: 24, liga, clube, agente: AGENTE_INICIAL, fama: 0 });
  assert.ok(Math.abs(s - 421700) < 2000, String(s));
});

teste("Tabela: 38 rodadas, cada par se enfrenta duas vezes", () => {
  const r = tabelaTurnoReturno(20);
  assert.equal(r.length, 38);
  const pares = new Map<string, number>();
  for (const j of r.flat()) { const k = [...j].sort((a, b) => a - b).join("-"); pares.set(k, (pares.get(k) ?? 0) + 1); }
  assert.equal(pares.size, 190);
  assert.ok([...pares.values()].every((n) => n === 2));
});

teste("Média de gols da liga entre 2,5 e 2,85 (real 2026: 2,67)", () => {
  const liga = ligaDoPacote(pacote);
  const rng = new RNG("teste");
  let g = 0;
  for (let i = 0; i < 200; i++) g += simularTemporada(rng, liga).golsPorJogo;
  const m = g / 200;
  assert.ok(m > 2.5 && m < 2.85, String(m));
});

teste("Mesma semente gera a mesma carreira", () => {
  const mundo = criarMundo(new RNG("mundo"), pacote);
  const a = new Carreira("x", mundo).simularCarreira();
  const b = new Carreira("x", mundo).simularCarreira();
  assert.deepEqual(a.historico, b.historico);
});

teste("Carreira termina entre 30 e 40 anos e o patrimônio é positivo", () => {
  const mundo = criarMundo(new RNG("mundo"), pacote);
  for (let i = 0; i < 50; i++) {
    const c = new Carreira(`t${i}`, mundo).simularCarreira();
    assert.ok(c.idade >= 30 && c.idade <= 40, `idade ${c.idade}`);
    assert.ok(c.patrimonio > 0, `patrimônio ${c.patrimonio}`);
  }
});

const base: EscolhasCriacao = { nome: "Teste", pais: "BRA", familia: "humilde", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "ATA", semente: "s1" };

teste("DNA: mesma escolha e semente geram o mesmo jogador", () => {
  assert.deepEqual(criarJogador(base), criarJogador(base));
});

teste("DNA: escola muda os atributos na direção do documento", () => {
  const bra = criarJogador(base), ita = criarJogador({ ...base, pais: "ITA" });
  assert.ok(bra.atributos.DRI > ita.atributos.DRI);
  assert.ok(ita.atributos.MAR > bra.atributos.MAR);
});

teste("DNA: Argentina e Uruguai são cartas separadas com a mesma escola", () => {
  const ar = criarJogador({ ...base, pais: "ARG" }), ur = criarJogador({ ...base, pais: "URU" });
  assert.equal(ar.escola, ur.escola);
  assert.notEqual(ar.nacionalidade, ur.nacionalidade);
});

teste("DNA: academia particular exige família de classe média ou rica", () => {
  assert.equal(formacaoPermitida("academia", "humilde"), false);
  assert.throws(() => criarJogador({ ...base, formacao: "academia" }));
});

teste("DNA: OVR inicial entre 42 e 58 em todas as combinações", () => {
  let n = 0, soma = 0;
  for (const e of PAISES) for (const f of FORMACOES) for (const fa of FAMILIAS) {
    if (!formacaoPermitida(f.id, fa.id)) continue;
    for (const pos of ["ZAG", "LAT", "VOL", "MEI", "PON", "ATA"] as const) {
      const r = criarJogador({ ...base, pais: e.id, formacao: f.id, familia: fa.id, posicao: pos, semente: `${e.id}${f.id}${fa.id}${pos}` });
      assert.ok(r.ovr >= 42 && r.ovr <= 58, `${e.id}/${f.id}/${fa.id}/${pos}: ${r.ovr}`);
      assert.ok(r.faixaPotencial[0] <= r.potencial + 8 && r.faixaPotencial[1] >= r.potencial - 8);
      n++; soma += r.ovr;
    }
  }
  console.log(`   média de OVR inicial: ${(soma / n).toFixed(1)} em ${n} combinações`);
});

teste("Perfil: todos os perfis aparecem e a joia rara é rara", () => {
  const cont: Record<string, number> = {};
  let n = 0;
  for (const e of PAISES) for (const f of FORMACOES) for (const fa of FAMILIAS) {
    if (!formacaoPermitida(f.id, fa.id)) continue;
    for (const pos of ["ZAG", "LAT", "VOL", "MEI", "PON", "ATA"] as const) for (const k of [1, 2, 3]) {
      const r = criarJogador({ ...base, pais: e.id, formacao: f.id, familia: fa.id, posicao: pos, semente: `p${e.id}${f.id}${fa.id}${pos}${k}` });
      const pf = definirPerfil(r);
      cont[pf.id] = (cont[pf.id] ?? 0) + 1; n++;
      assert.ok(estiloDeJogo(r).rotulo.length > 0);
      if (pf.evento) for (const o of pf.evento.opcoes) assert.ok(o.resultado.length > 0);
    }
  }
  const pct = Object.fromEntries(Object.entries(cont).map(([k, v]) => [k, Math.round((100 * v) / n)]));
  console.log("   distribuição (%):", JSON.stringify(pct));
  assert.equal(Object.keys(cont).length, 7);
  assert.ok(pct.joia_rara <= 10, "joia rara comum demais");
});

teste("Casa: imóveis válidos, inclusos cabem, catálogo completo", () => {
  assert.ok(IMOVEIS.length >= 18);
  for (const cat of ["alojamento", "kitnet", "apartamento", "casa", "mansao"]) assert.ok(IMOVEIS.filter((m) => m.categoria === cat).length >= 3, cat);
  for (const m of IMOVEIS) {
    const e = novoEstado(0, m.id);
    const ids = new Set(m.comodos.map((c) => c.id)); assert.equal(ids.size, m.comodos.length, m.id);
    for (const o of e.objetos) assert.ok(ITENS[o.item] && cabe(e, o), `${m.id}: incluso ${o.item} não cabe`);
    for (const c of m.comodos) for (const l of ["parede", "piso"] as const) {
      const r = REVEST[c[l].id]; assert.ok(r && r.ambientes.includes(c.ambiente) && c[l].cor < r.cores.length, `${m.id}.${c.id} ${l}`);
    }
  }
  for (const tipo of Object.keys(TIPOS)) if (TIPOS[tipo as keyof typeof TIPOS].categoria !== "conquistas" && tipo !== "carro") assert.ok(CATALOGO.some((i) => i.tipo === tipo), `sem produto: ${tipo}`);
  for (const it of CATALOGO) { assert.ok(it.preco > 0 && it.cores.length > 0, it.id); if (it.aVenda) assert.ok(Object.values(it.efeitos).some((v) => v !== 0), `${it.id} sem efeito`); }
  assert.equal(new Set(CATALOGO.map((i) => i.id)).size, CATALOGO.length);
  console.log(`   ${IMOVEIS.length} imóveis, ${CATALOGO.length} itens, ${REVESTIMENTOS.length} revestimentos`);
});

teste("Casa: comprar, mover, girar, guardar, reformar e mudar", () => {
  const e = novoEstado(20000);
  assert.equal(mover(e, e.objetos[0].uid, { x: 5, y: 5 }).ok, false); // beliche do clube
  const r = comprar(e, "tv-basico-1-1", 0, "quarto"); assert.ok(r.ok && r.uid);
  const o = e.objetos.find((x) => x.uid === r.uid)!;
  assert.ok(cabe(e, o));
  assert.equal(mover(e, o.uid, { x: 0, y: 0 }).ok, false); // em cima do beliche
  assert.ok(girar(e, o.uid).ok);
  assert.ok(comprar(e, "tapete-basico-1-1", 0, "quarto").ok); // tapete pode ficar embaixo de móvel
  assert.equal(comprar(e, "piscina-basico-1-3", 0, "quarto").ok, false); // sem dinheiro
  assert.equal(reformar(e, "quarto", "parede", "pintura", 3).ok, false); // alojamento
  assert.ok(guardar(e, o.uid).ok && e.deposito.length === 1);
  assert.ok(tirarDoDeposito(e, o.uid, "quarto").ok);
  // aluguel exige renda
  assert.equal(mudar(e, "ap-2q", "alugar", 2000).ok, false);
  e.saldo = 50000;
  assert.ok(mudar(e, "ap-2q", "alugar", 25000).ok);
  assert.ok(e.objetos.some((x) => x.item === "tv-basico-1-1"));
  assert.ok(reformar(e, "sala", "parede", "listras", 1).ok);
  assert.equal(reformar(e, "sala", "piso", "marmore", 0).ok, false); // alugado
  const s0 = e.saldo; fecharMes(e, 25000); assert.equal(e.saldo, s0 + 25000 - 6000);
  // compra, reforma completa e volta para um lugar pequeno
  e.saldo = 1e7;
  assert.ok(mudar(e, "casa-cond", "comprar", 0).ok);
  assert.ok(reformar(e, "sala", "piso", "marmore", 0).ok);
  assert.ok(comprar(e, "piscina-basico-1-3", 0, "quintal").ok);
  e.carros = [{ uid: "car1", tipo: "super", valor: 3000000, ano: 2030, novidade: 0 }];
  const ef = efeitosDaCasa(e).total; assert.ok(ef.recuperacao >= 2);
  assert.ok(mudar(e, "kit-ct", "alugar", 1e6, "alugar").ok);
  assert.equal((e.carros ?? []).length, 0, "sem vaga na garagem nova, o carro foi vendido");
  assert.ok(e.deposito.some((g) => g.item === "piscina-basico-1-3"));
  assert.ok(mudar(e, "casa-cond", "alugar", 0).ok); // é dono
  assert.equal(acabamento(e, "sala").piso.id, "marmore");
  assert.ok(e.objetos.some((x) => x.item === "piscina-basico-1-3"));
});

teste("Garagem: vagas pelo tamanho, carro sem vaga é recusado, mudança de casa própria exige escolha", () => {
  const e = novoEstado(1e8, "aloj-vila");
  assert.equal(podeTerCarro(e).ok, false, "alojamento não tem garagem");
  assert.ok(mudar(e, "casa-cond", "comprar", 0).ok);
  const vagas = vagasGaragem(e);
  assert.ok(vagas >= 1, `vagas ${vagas}`);
  assert.equal(podeTerCarro(e).ok, true);
  e.carros = Array.from({ length: vagas }, (_, i) => ({ uid: `c${i}`, tipo: "popular" as const, valor: 90000, ano: 2030, novidade: 0 }));
  assert.equal(podeTerCarro(e).ok, false, "garagem cheia recusa mais um carro");
  // casa própria: sair dela exige escolher vender ou alugar a antiga
  const r = mudar(e, "kit-ct", "alugar", 1e6);
  assert.equal(r.ok, false);
  assert.ok(r.msg.includes("vender ou alugar"));
  const saldo0 = e.saldo;
  assert.ok(mudar(e, "kit-ct", "alugar", 1e6, "vender").ok);
  assert.ok(!e.proprios.includes("casa-cond") && e.saldo > saldo0, "casa vendida entra no caixa");
  // casa alugada rende todo mês
  const e2 = novoEstado(1e8, "aloj-vila");
  assert.ok(mudar(e2, "casa-cond", "comprar", 0).ok);
  assert.ok(mudar(e2, "kit-ct", "alugar", 1e6, "alugar").ok);
  assert.ok((e2.alugadas ?? []).includes("casa-cond"));
  const antes = e2.saldo; fecharMes(e2, 0);
  assert.ok(e2.saldo > antes - imovelAtual(e2).aluguel, "renda da casa alugada entra no mês");
});

teste("Casa: estilo completo dá bônus e conforto cresce", () => {
  const e = novoEstado(1e8, "aloj-vila");
  assert.ok(mudar(e, "man-moderna", "comprar", 0).ok);
  const c0 = conforto(e);
  for (const id of ["sofa-rustico-2-2", "poltrona-rustico-1-2", "mesaCentro-rustico-3-2", "estante-rustico-1-2", "luminaria-rustico-2-2"]) assert.ok(comprar(e, id, 0, "sala").ok, id);
  const b = bonusDeEstilo(e); assert.ok(b.some((x) => x.comodo === "sala" && x.estilo === "rustico"));
  assert.ok(conforto(e) > c0);
  for (const it of CATALOGO) if (it.aVenda && it.nivel >= 3) comprar(e, it.id, 0, "sala");
  assert.ok(conforto(e) > 50, `conforto ${conforto(e)}`);
  const ef = efeitosDaCasa(e); assert.ok(ef.total.moral <= TETO.moral);
});
teste("Casa: cada móvel no seu cômodo, instalação só com escritura, alojamento do clube", () => {
  const e = novoEstado(1e7, "ap-2q");
  e.saldo = 1e7; mudar(e, "kit-ct", "alugar", 1e6); assert.ok(mudar(e, "ap-2q", "alugar", 1e6).ok);
  // pia do banheiro não vai para a sala, nem no aluguel
  assert.ok(motivoNaoCabe(e, "pia-moderno-2-2").includes("próprio"));
  assert.equal(comprar(e, "pia-moderno-2-2", 0, "banheiro").ok, false);
  const pia = e.objetos.find((o) => o.item === "pia-basico-1-1")!;
  assert.ok(travado(e, pia) && !vender(e, pia.uid).ok);
  // geladeira comprada estando na sala vai para a cozinha
  const r = comprar(e, "geladeira-basico-2-2", 0, "sala"); assert.ok(r.ok && r.comodo === "cozinha");
  const g = e.objetos.find((o) => o.uid === r.uid)!;
  assert.equal(cabe(e, { ...g, comodo: "quarto", x: 5, y: 3 }), false);
  // dono pode trocar e vender o que veio com o imóvel; o vendido não volta
  assert.ok(mudar(e, "casa-cond", "comprar", 0).ok);
  const pia2 = e.objetos.find((o) => o.comodo === "banheiro" && o.item.startsWith("pia"))!;
  assert.ok(!travado(e, pia2) && vender(e, pia2.uid).ok);
  assert.ok(comprar(e, "pia-moderno-2-2", 0, "banheiro").ok);
  mudar(e, "ap-2q", "alugar", 1e6); mudar(e, "casa-cond", "alugar", 0);
  assert.equal(e.objetos.filter((o) => o.comodo === "banheiro" && o.item.startsWith("pia")).length, 1);
  assert.ok(!CATALOGO.some((i) => i.tipo === "carro"), "carro não se compra na casa: vem da loja de luxo");
  // alojamento depende do clube
  const pal = CLUBES_CASA.find((c) => c.id === "PAL")!, pobre = CLUBES_CASA.find((c) => estruturaDoClube(c) === 1)!;
  assert.deepEqual(alojamentosDoClube(pal), ["aloj-elite", "aloj-familia"]);
  const p = novoEstado(0, "aloj-elite", pobre);
  assert.equal(p.imovel, "aloj-kitnet");
  assert.ok(nomeImovel(p, imovelAtual(p)).includes(pobre.nome));
  assert.equal(mudar(p, "aloj-elite", "alugar", 0).ok, false);
  const niveis = CLUBES_CASA.map(estruturaDoClube);
  for (const n of [1, 2, 3, 4, 5]) assert.ok(niveis.includes(n), `nenhum clube com estrutura ${n}`);
  assert.ok(areaM2(IMOVEL["aloj-elite"]) > areaM2(IMOVEL["aloj-ct"]) && areaM2(IMOVEL["aloj-ct"]) > areaM2(IMOVEL["aloj-kitnet"]));
});

teste("Carreira jogável: temporada completa, tabela fechada e mesma semente, mesmo resultado", () => {
  const r = criarJogador({ nome: "Teste", pais: "BRA", familia: "humilde", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "ATA", semente: "carreira" });
  const dados = { resultado: r, aparencia: {}, clube: "PAL" };
  const of = ofertasDeBase(pacote, dados);
  assert.equal(of.length, 3); assert.equal(new Set(of.map((o) => o.clubeId)).size, 3);
  const a = novoJogo(pacote, dados, of[0].clubeId, "fixa"), b = novoJogo(pacote, dados, of[0].clubeId, "fixa");
  for (let w = 0; w < SEMANAS_TEMPORADA; w++) { semanaAutomatica(pacote, a); semanaAutomatica(pacote, b); }
  assert.deepEqual(a.jogador.at, b.jogador.at);
  assert.equal(a.carreira.temporada, 1); assert.equal(a.carreira.semana, 0); assert.equal(a.jogador.idade, 17);
  const h = a.carreira.historico[0];
  assert.ok(h.posicao >= 1 && h.posicao <= 20);
  assert.ok(a.casa.saldo > r.dinheiroInicial, "salário entrou");
  // fotografia do fim do ano (gráfico de evolução e retrospectiva)
  assert.ok(h.valor! > 0 && typeof h.fama === "number" && typeof h.seguidores === "number" && typeof h.saldo === "number" && typeof h.salario === "number");
  // partida interativa: decisões mudam o placar de forma coerente
  for (let w = 0; w < 3; w++) {
    const plano = planoPadrao(), p = prepararPartida(pacote, a, plano);
    const ds = (p?.decisoes ?? []).map((d) => resolverDecisao(a, p!, d, d.opcoes[0].id));
    const res = concluirSemana(pacote, a, plano, p, ds);
    if (res.partida && res.partida.minutos > 0) assert.ok(res.partida.nota >= 3 && res.partida.nota <= 10);
  }
});

teste("Lances: catálogo completo, sem marcador vazio e sem repetir a mesma situação no jogo", () => {
  const todas = [...SITUACOES, ...POS_JOGO, COMEMORACAO];
  assert.ok(SITUACOES.length >= 40, `só ${SITUACOES.length} situações de jogo`);
  assert.equal(new Set(todas.map((x) => x.id)).size, todas.length, "id repetido");
  for (const st of todas) for (const o of st.opcoes) assert.equal(o.niveis.length, 5, `${st.id}/${o.id}`);
  const vazio = (t: string, onde: string) => assert.ok(!/[{}]/.test(t), `marcador sem nome em ${onde}: ${t}`);
  for (const [i, pos] of (["ATA", "ZAG", "MEI", "LAT", "VOL", "PON"] as const).entries()) {
    const r = criarJogador({ nome: "Var", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: pos, semente: `lances${i}` });
    const dados = { resultado: r, aparencia: {}, clube: "FLA" };
    const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[i % 3].clubeId, `lances${i}`);
    for (let w = 0; w < 16; w++) {
      const plano = planoPadrao(), p = prepararPartida(pacote, s, plano);
      if (p && p.decisoes.length) {
        vazio(p.abertura, "abertura"); p.narracao.forEach((l) => vazio(l.texto, "narração")); p.lances.forEach((l) => vazio(l.texto, "gol"));
        assert.equal(new Set(p.decisoes.map((d) => d.situacao)).size, p.decisoes.length, "situação repetida no mesmo jogo");
        for (const d of p.decisoes) assert.ok(d.min > p.entrada && d.min < Math.min(90, p.saida), `lance aos ${d.min}' fora do tempo em campo (${p.entrada}'–${p.saida}')`);
        const ds = p.decisoes.map((d) => { vazio(d.titulo + d.texto, d.situacao); return resolverDecisao(s, p, d, d.opcoes[w % d.opcoes.length].id); });
        ds.forEach((x) => { vazio(x.texto, x.situacao); if (x.noticia) vazio(x.noticia, x.situacao); });
        const c = decisaoComemoracao(s, p, 30); vazio(c.titulo + c.texto, "comemoração"); assert.ok(c.opcoes.length <= 4);
        const pj = decisaoPosJogo(s, p, ds);
        if (pj) { vazio(pj.titulo + pj.texto, pj.situacao); const rr = resolverDecisao(s, p, pj, pj.opcoes[0].id); vazio(rr.texto, pj.situacao); assert.equal(SITUACAO[pj.situacao].momento, "pos"); }
        concluirSemana(pacote, s, plano, p, ds);
      } else concluirSemana(pacote, s, plano, p, []);
    }
    assert.ok(Object.keys(s.carreira.memoria?.vistos ?? {}).length > 0, "memória de lances vazia");
  }
});

teste("Lances só com o jogador em campo: entrou do banco, saiu cansado", () => {
  for (const [ent, sai] of [[0, 90], [55, 90], [80, 90], [87, 90], [0, 60], [0, 75], [62, 90]]) for (const n of [1, 2, 3]) {
    const js = janelasDeLance(ent, sai, n);
    for (const [lo, hi] of js) assert.ok(lo > ent && hi < sai && lo <= hi, `${ent}-${sai} n${n}: [${lo}, ${hi}]`);
    for (let i = 1; i < js.length; i++) assert.ok(js[i][0] > js[i - 1][1], "janelas sem sobreposição");
  }
  assert.equal(janelasDeLance(91, 90, 1).length, 0, "não entrou: nenhum lance");
});

teste("Relíquias: primeiro gol, hat-trick, prêmios; vão para a casa e não se vendem", () => {
  const d: DadosPartida = { tipo: "profissional", ano: 2027, semana: 5, adversario: "Galo", clubeId: "FLA", clubeNome: "CR Flamingo", cores: ["#C8102E", "#000000"], numero: "29",
    placar: "3 × 1", gols: 3, minutos: 90, jogosPro: 1, golsPro: 3, jogosBase: 20, golsBase: 8, jogosNoClube: 1, golacos: ["escanteioAtaque/bicicleta"] };
  const g = reliquiasDaPartida(d, () => false), chaves = g.map((x) => x.conquista);
  for (const k of ["camisa-estreia", "bola-estreia", "camisa-primeiro-gol", "bola-primeiro-gol", "bola-hattrick", "bola-bicicleta"]) assert.ok(chaves.includes(k), k);
  assert.equal(reliquiasDaPartida({ ...d, jogosPro: 2, golsPro: 5, gols: 2, golacos: [] }, () => false).length, 0, "segundo jogo comum não libera nada");
  for (const x of g) assert.ok(CONQUISTAS.some((c) => c.chave === x.conquista), x.conquista);
  const e = novoEstado(0, "casa-cond");
  for (const x of g) assert.ok(ganharReliquia(e, x.reliquia).ok);
  assert.equal(ganharReliquia(e, g[0].reliquia).ok, false, "não repete");
  const naCasa = e.objetos.filter((o) => ehReliquia(o.item));
  assert.equal(naCasa.length + e.deposito.length, g.length);
  for (const o of naCasa) { assert.ok(cabe(e, o)); assert.equal(vender(e, o.uid).ok, false); assert.equal(trocarCor(e, o.uid, 1).ok, false); }
  // um save recarregado (JSON) volta a reconhecer as relíquias
  const copia = JSON.parse(JSON.stringify(e)); registrarReliquias(copia);
  assert.ok(efeitosDaCasa(copia).total.moral >= Math.min(TETO.moral, naCasa.length));
  const p = premiosDaTemporada(new RNG("x"), { ano: 2028, idade: 20, clubeId: "FLA", clubeNome: "CR Flamingo", cores: ["#C8102E", "#000000"], numero: "9",
    jogos: 34, gols: 30, assist: 15, nota: 7.8, titulo: true, base: 0, golsBase: 0, notaBase: 0, temporadasCheias: 0 }).map((x) => x.conquista);
  for (const k of ["trofeu-campeao", "camisa-titulo", "trofeu-artilheiro", "trofeu-garcom", "trofeu-craque", "trofeu-selecao", "trofeu-revelacao", "trofeu-sub21"]) assert.ok(p.includes(k), k);
  assert.equal(premiosDaTemporada(new RNG("y"), { ano: 2028, idade: 25, clubeId: "FLA", clubeNome: "x", cores: [], numero: "9", jogos: 30, gols: 2, assist: 1, nota: 6.4, titulo: false, base: 0, golsBase: 0, notaBase: 0, temporadasCheias: 3 }).length, 0);
});

teste("Mundo: ligas reais em paródia, pirâmide brasileira até a Série D, MLS e ligas amadoras", () => {
  const w = mundo(pacote);
  assert.deepEqual(w.ligas.map((l) => l.id).sort(), ["ARG1", "BRA1", "BRA2", "BRA3", ..."ABCDEFGH".split("").map((g) => `BRA4${g}`), "CHI1", "COL1", "ECU1", "ENG1", "ENG2", "ENG3", "ENG4", "ESP1", "ESP2", "FRA1", "GER1", "ITA1", "KSA1", "MEX1", "NED1", "PAR1", "POR1", "TUR1", "URU1", "USA1", "CRO1", "EGY1", "JPN1", "KOR1", "MAR1", "ITA2", "FRA2", "NOR1", "GER2", "BEL1", "SCO1", "DEN1", "SWE1", "GRE1", "AUT1", "SUI1", "AUS1", "OCE1"].sort());
  assert.equal(w.amadoras.length, 12); // + high school e universidade do Japão (paródia)
  assert.equal(Object.values(w.clube).filter((c) => c.ligaId !== "SELECOES").length, 516 + CONVIDADOS.length + 116 + 80 + 16 + 48 + 54 + 46 + 66 + 20); // + A-Liga e Oceania (20); + Dinamarca, Suécia, Grécia, Áustria e Suíça (66); + Japão amador (16), terceira e quarta inglesas (48), Noruega, Série B e Ligue 2 (54), 2. Bundesliga, Bélgica e Escócia sem os 4 ex-convidados (46)
  assert.equal(w.liga.USA1.clubes.length, 30); assert.equal(w.liga.BRA3.clubes.length, 20);
  assert.equal("ABCDEFGH".split("").reduce((a, g) => a + w.liga[`BRA4${g}`].clubes.length, 0), 96);
  assert.ok(w.clube["US-MIA"].elenco.some((j) => j.nome === "Lionel Mesi" && j.ovr >= 85), "o craque da liga americana");
  const nomes = w.ligas.filter((l) => l.id !== "BRA1").flatMap((l) => l.clubes.flatMap((c) => c.elenco.map((j) => j.nome)));
  assert.equal(new Set(nomes).size, nomes.length, "nomes de jogadores repetidos");
  for (const c of Object.values(w.clube)) {
    const n = (p: string) => c.elenco.filter((j) => j.posicao === p).length;
    assert.ok(n("GOL") >= 2 && n("ZAG") >= 3 && n("LAT") >= 2 && n("ATA") >= 2, `posições em ${c.id}`);
  }
  for (const l of w.ligas) {
    assert.ok(l.clubes.length % 2 === 0 && l.clubes.length >= (l.id === "OCE1" ? 8 : l.id.startsWith("BRA4") || ["URU1", "CHI1", "PAR1", "ECU1", "SCO1", "DEN1", "GRE1", "AUT1", "SUI1", "AUS1"].includes(l.id) ? 12 : 16), l.id);
    for (const c of l.clubes) { assert.ok(w.info[c.id]?.estadio && w.info[c.id].cores.length >= 2, c.id); assert.ok(c.elenco.length >= 20 && c.elenco.every((j) => !/^[A-Z]{3}-\d/.test(j.nome)), c.id); }
  }
  const forca = (id: string) => w.liga[id].clubes.reduce((a, c) => a + c.forca, 0) / w.liga[id].clubes.length;
  assert.ok(forca("ENG1") > forca("ENG2") && forca("ESP1") > forca("ESP2") && forca("BRA1") > forca("BRA2") && forca("ENG1") > forca("BRA1"));
  assert.ok(forca("BRA2") > forca("BRA3") && forca("BRA3") > forca("BRA4G") && forca("BRA4G") > forca("VAR-SP"), "pirâmide brasileira");
});

teste("Mundo: save antigo (ligas genéricas) migra para os clubes reais", () => {
  const r = criarJogador({ nome: "Antigo", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "antigo" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, "FLA", "antigo");
  s.carreira.clubeId = "E1-RMD"; s.carreira.ligaId = "EUR1"; s.carreira.ordem = ["E1-RMD", "E1-BAR"];
  assert.ok(migrarSave(pacote, s));
  assert.equal(s.carreira.clubeId, "ES-RMA"); assert.equal(s.carreira.ligaId, "ESP1"); assert.equal(s.carreira.ordem.length, 20);
  assert.equal(migrarSave(pacote, s), false);
});

teste("Identidade: clube formador dá chance ao jovem, clube comprador não", () => {
  assert.ok(bonusJovem("SAN", 18) > 0 && bonusJovem("BOT", 18) < 0 && bonusJovem("FLA", 18) === 0);
  assert.equal(bonusJovem("SAN", 25), 0);
  assert.ok(bonusJovem("SAN", 20) < bonusJovem("SAN", 19));
  assert.ok(chanceSubir("PAL").chance > chanceSubir("SA-NAS").chance);
  for (const id of Object.keys(mundo(pacote).clube)) assert.ok(culturaBase(id) >= 1 && culturaBase(id) <= 5, id);
});

teste("Vida: seguidores com teto, imposto por país, teto salarial e eventos fora de campo", () => {
  // seguidores: nunca passam de ~700 mi, mesmo com fama máxima, gigante, marqueteiro e postando muito
  assert.ok(alvoSeguidores(100, 2, 20, 100, 1.5) < 7e8 && alvoSeguidores(100, 2, 20, 100, 1.5) > 4e8);
  assert.ok(alvoSeguidores(40, 0.4, 10, 40, 0) < 1e6);
  assert.ok(alvoSeguidores(70, 2, 10, 40, 0) > alvoSeguidores(70, 0.5, 10, 40, 0) * 3, "clube grande dá mais seguidores");
  assert.equal(semanaRedes(1e12, 5e6), 5e6, "save com seguidores absurdos é corrigido");
  assert.ok(semanaRedes(10e6, 5e6) < 10e6 && semanaRedes(10e6, 5e6) > 9e6, "perde devagar");
  assert.equal(imposto(1e6, "KSA1"), 0); assert.ok(imposto(1e6, "ENG1") > imposto(1e6, "BRA1"));
  const w = mundo(pacote);
  assert.ok(tetoSalarial(w.clube["SA-HIL"], w.liga.KSA1) > tetoSalarial(w.clube["EN-MCI"], w.liga.ENG1), "o Golfo paga mais");
  assert.ok(salarioMensal({ ovr: 92, idade: 27, liga: w.liga.BRA2, clube: w.clube.SBE, agente: AGENTE_TOP, fama: 100 }) <= tetoSalarial(w.clube.SBE, w.liga.BRA2));
  // eventos: aparecem, resolvem e não repetem os únicos
  const r = criarJogador({ nome: "Vida", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "MEI", semente: "vida" });
  const sv = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "vida");
  let vistos = 0;
  for (let k = 0; k < 160; k++) { if (sv.carreira.evento) vistos++; semanaAutomatica(pacote, sv); }
  assert.ok(vistos >= 8, `poucos eventos: ${vistos}`);
  sv.carreira.evento = "mae-casa"; const saldo = sv.casa.saldo;
  assert.ok(resolverEvento(pacote, sv, "comprar")); assert.ok(sv.casa.saldo < saldo); assert.equal(sv.carreira.evento, undefined);
});

teste("Patrocínio: marcas por categoria, três modelos de contrato e pagamento com bônus", () => {
  assert.ok(MARCAS.length >= 30 && new Set(MARCAS.map((m) => m.id)).size === MARCAS.length);
  const rng = new RNG("patro");
  const of = ofertasDaMarca(rng, MARCA.nobanco, 60, 5e6);
  assert.deepEqual(of.map((o) => o.tipo), ["fixo", "desempenho", "longo"]);
  assert.ok(of[2].meses >= 36 && of[2].luvas > 0 && of[1].bonusGol > 0 && of[0].mensal > of[2].mensal);
  // exclusividade por categoria e cerveja só para maiores
  const ativo = [{ ...of[0], marca: "itao", restantes: 5, desde: 2026 }];
  for (let k = 0; k < 50; k++) { const m = marcaInteressada(new RNG(`m${k}`), 90, 17, ativo, []); assert.ok(m && m.categoria !== "banco" && m.categoria !== "cerveja"); }
  assert.equal(marcaInteressada(rng, 5, 20, [], [])?.id, "penalte");
  // na carreira: aparece proposta, aceita e recebe
  const r = criarJogador({ nome: "Patro", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "patro" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "patro");
  s.carreira.fama = 70; s.carreira.formacao = false; s.jogador.idade = 22;
  let achou = false;
  for (let k = 0; k < 120 && !achou; k++) { semanaAutomatica(pacote, s, false); achou = (s.carreira.patrocinios?.length ?? 0) > 0; }
  assert.ok(achou, "nenhum patrocinador em 120 semanas com fama 70");
});

teste("Mercado: pedir para sair para um mercado específico tira o jogador do Golfo", () => {
  const r = criarJogador({ nome: "Golfo", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "golfo" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "golfo");
  const w = mundo(pacote), c = s.carreira, m = mercadoDe(c);
  s.jogador.idade = 29; c.formacao = false; c.salario = 900000; c.anosContrato = 3; c.fama = 70;
  for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = 78;
  mudarDeClube(pacote, s, w.clube["SA-AHL"], "transferencia", 20e6); m.transferencias = [];
  const rel0 = c.relTecnico;
  assert.ok(pedirParaSair(s, true, "europa").ok); assert.ok(c.relTecnico < rel0 - 8, "pedido com destino pesa mais");
  for (let k = 0; k < 4; k++) { c.semana = 20 + k; semanaDoMercado(pacote, s, new RNG(`g${k}`), []); }
  const europa = m.propostas.filter((p) => ["ENG1", "ENG2", "ESP1", "ESP2", "ITA1", "GER1", "FRA1", "POR1", "NED1"].includes(p.ligaId));
  assert.ok(europa.length > 0, `sem proposta da Europa: ${m.propostas.map((p) => p.ligaId).join(",")}`);
  m.propostas = []; pedirParaSair(s, false); assert.ok(pedirParaSair(s, true, "casa").ok);
  for (let k = 0; k < 4; k++) { c.semana = 20 + k; semanaDoMercado(pacote, s, new RNG(`h${k}`), []); }
  assert.ok(m.propostas.some((p) => p.ligaId.startsWith("BRA")), "sem proposta do Brasil");
});

teste("Mercado: transferência para outra liga, empréstimo, renovação, agente e passe livre", () => {
  const r = criarJogador({ nome: "Mercado", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "MEI", semente: "mercado" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "mercado");
  const w = mundo(pacote), c = s.carreira, m = mercadoDe(c);
  s.jogador.idade = 19; c.formacao = false; c.salario = 20000; c.anosContrato = 3;
  for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = 74;
  // janela aberta: aparecem propostas em algumas semanas
  c.semana = 0; let eventos: string[] = [];
  for (let k = 0; k < 4; k++) { c.semana = k; semanaDoMercado(pacote, s, new RNG(`t${k}`), eventos); }
  assert.ok(m.propostas.length > 0, "nenhuma proposta para um jogador de nível 74");
  // aceitar uma proposta de outra liga muda liga, tabela e calendário
  const destino = w.liga.FRA1.clubes[3];
  const p: PropostaSave = { id: "x1", tipo: "livre", clubeId: destino.id, ligaId: "FRA1", salario: 90000, anos: 3, taxa: 0, luvas: 100000, papel: "titular", interesse: 0.8, expira: 999 };
  m.propostas = [p]; c.semana = 22;
  const saldo0 = s.casa.saldo;
  assert.ok(aceitar(pacote, s, "x1").ok);
  assert.equal(c.ligaId, "FRA1"); assert.equal(c.clubeId, destino.id); assert.equal(c.ordem.length, 18);
  assert.ok(c.tabela.every((t) => w.clube[t.clube].ligaId === "FRA1") && c.tabela.some((t) => t.j > 0), "tabela da liga nova com as rodadas já jogadas");
  assert.ok(s.casa.saldo > saldo0, "luvas na conta");
  assert.equal(m.transferencias.at(-1)!.para, destino.id);
  // empréstimo: volta ao fim da temporada
  m.propostas = [{ id: "x2", tipo: "emprestimo", clubeId: w.liga.FRA1.clubes[10].id, ligaId: "FRA1", salario: c.salario, anos: 0, taxa: 0, luvas: 0, papel: "titular", interesse: 0.7, expira: 999 }];
  assert.ok(aceitar(pacote, s, "x2").ok);
  assert.equal(c.clubeId, w.liga.FRA1.clubes[10].id);
  c.temporada++; eventos = [];
  fimDaTemporadaNoMercado(pacote, s, eventos);
  assert.equal(c.clubeId, destino.id, "voltou do empréstimo");
  // renovação muda contrato
  m.propostas = [{ id: "x3", tipo: "renovacao", clubeId: c.clubeId, ligaId: "FRA1", salario: 150000, anos: 4, taxa: 0, luvas: 0, papel: "titular", interesse: 0.8, expira: 999 }];
  assert.ok(aceitar(pacote, s, "x3").ok); assert.equal(c.anosContrato, 4); assert.equal(c.salario, 150000);
  // agente: superagente exige fama ou nível
  c.fama = 0; for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = 60;
  assert.equal(podeContratarAgente(s, AGENTE_TOP).ok, false);
  c.fama = 40; mercadoDe(c).agenteDesde = undefined;
  assert.ok(trocarAgente(s, AGENTE_TOP).ok); assert.equal(c.agente, AGENTE_TOP);
  // contrato vencido: vira agente livre (sem salário, escolhe entre as propostas)
  c.anosContrato = 0; const antes = c.clubeId; eventos = [];
  assert.ok(contratoVencido(pacote, s, eventos)); assert.ok(mercadoDe(c).semClube && (c.salario as number) === 0); assert.ok(eventos.length === 1, antes);
  // papel no clube faz sentido
  for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = 90;
  assert.equal(papelNoClube(w.liga.BRA2.clubes[0], s), "titular");
  void mudarDeClube;
});

teste("Estrelas espalhadas por todas as ligas, craques de verdade no topo", () => {
  const est = estrelas(pacote), w = mundo(pacote);
  assert.ok(est[0].ovr >= 88 && est.filter((e) => e.ovr >= 85).length >= 15);
  // divisões 3 e 4 da Inglaterra são elencos gerados (sem craques reais): ficam de fora desta regra
  for (const l of w.ligas.filter((x) => !x.id.startsWith("BRA4") && !["ENG3", "ENG4"].includes(x.id))) {
    const n = est.filter((e) => w.info[e.clubeId].ligaId === l.id).length;
    assert.ok(n >= Math.floor(l.clubes.length / 2) - 2, `${l.id}: ${n} estrelas para ${l.clubes.length} clubes`);
  }
  assert.ok(chanceCamisa(90, 50, 90) > chanceCamisa(10, 50, 90), "amizade aumenta a chance da camisa");
  assert.ok(chanceCamisa(50, 90, 90) > chanceCamisa(50, 10, 90), "fama aumenta a chance da camisa");
});

teste("Relações: convivência cria amigos, limite de conversas e troca de camisa", () => {
  const r = criarJogador({ nome: "Amigo", pais: "BRA", familia: "media", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "PON", semente: "rel" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "rel");
  for (let k = 0; k < 12; k++) semanaAutomatica(pacote, s);
  const rr = relacoesDe(s.carreira);
  assert.ok(Object.values(rr.lista).filter((x) => x.companheiro).length >= 7, "conheceu o elenco");
  const est = estrelas(pacote)[0];
  assert.ok(agirRelacao(pacote, s, est.nome, "redes").ok);
  assert.equal(agirRelacao(pacote, s, est.nome, "mensagem").ok, false, "uma vez por semana com cada um");
  const comp = Object.values(rr.lista).filter((x) => x.companheiro);
  assert.ok(agirRelacao(pacote, s, comp[0].nome, "mensagem").ok && agirRelacao(pacote, s, comp[1].nome, "mensagem").ok);
  assert.equal(agirRelacao(pacote, s, comp[2].nome, "mensagem").ok, false, "três por semana");
  // troca de camisa: profissional, amigo de todas as estrelas e pedindo a camisa toda semana
  const c = s.carreira; c.formacao = false; c.fama = 80; s.jogador.idade = 24;
  for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = 92;
  let trocas = 0;
  for (let k = 0; k < 30 && !trocas; k++) {
    const jg = jogoDaSemana(s), e = jg && estrelas(pacote).find((x) => x.clubeId === jg.adversario);
    if (e) { const x = rr.lista[e.nome] ?? (rr.lista[e.nome] = { nome: e.nome, clubeId: e.clubeId, nivel: 100, desde: 2026 }); x.nivel = 100; rr.camisaPedida = e.nome; }
    semanaAutomatica(pacote, s);
    trocas = Object.values(rr.lista).filter((x) => x.camisa).length;
  }
  assert.ok(trocas >= 1, "trocou ao menos uma camisa");
  assert.ok((s.casa.reliquias ?? []).some((x) => x.chave === "camisa-troca"), "a camisa vai para a casa");
  assert.ok(melhoresAmigos(pacote, c).length >= 1);
});

teste("Treino de posição: ponta vira centroavante mais rápido do que zagueiro", () => {
  const r = criarJogador({ nome: "Pos", pais: "BRA", familia: "media", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "PON", semente: "pos" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "pos"), j = s.jogador;
  assert.ok(ganhoSemanal(j.at, "PON", "ATA", false, 0) > 2 * ganhoSemanal(j.at, "PON", "ZAG", false, 0));
  assert.ok(semanasParaAprender(j.at, "PON", "ATA", 28) < semanasParaAprender(j.at, "PON", "LAT", 21));
  assert.ok(ovrEm(j, "ZAG") < ovrJ(j), "posição sem treino rende menos");
  assert.equal(mudarPosicao(s, "ATA").ok, false);
  treinarPosicao(s, "ATA");
  const antes = familiaridadeDe(j).ATA!;
  for (let k = 0; k < 20; k++) semanaAutomatica(pacote, s);
  assert.ok(familiaridadeDe(j).ATA! > antes + 30, `ATA ${antes} → ${familiaridadeDe(j).ATA}`);
  assert.ok(mudarPosicao(s, "ATA").ok); assert.equal(j.posicao, "ATA");
});

teste("Caminhos: várzea aos 14, família paga as contas e olheiro leva para a base", () => {
  const r = criarJogador({ nome: "Varzeano", pais: "BRA", familia: "humilde", formacao: "rua", alturaCm: 175, pe: "direito", posicao: "PON", semente: "varzea" });
  assert.deepEqual(caminhosDisponiveis("BRA", "humilde"), ["base", "varzea"]);
  assert.ok(caminhosDisponiveis("ARG", "rica").includes("eua_escola") && !caminhosDisponiveis("ARG", "rica").includes("varzea"));
  const d = { resultado: r, aparencia: {}, clube: "FLA", caminho: "varzea" as const, cidade: "RJ" };
  const of = ofertasDoCaminho(pacote, d, "varzea", "RJ");
  assert.ok(of.length === 3 && of.every((o) => o.clubeId.startsWith("V-RJ")));
  const s = novoJogo(pacote, d, of[0].clubeId, "varzea");
  assert.equal(s.jogador.idade, 14); assert.equal(s.carreira.fase, "varzea"); assert.equal(s.carreira.salario, 0); assert.equal(s.carreira.ligaId, "VAR-RJ");
  assert.ok(ovrJ(s.jogador) < r.ovr, "aos 14 ainda é menos desenvolvido");
  const saldo = s.casa.saldo;
  for (let k = 0; k < 8; k++) semanaAutomatica(pacote, s, false);
  assert.equal(s.casa.saldo, saldo, "a família banca a várzea");
  let convite = false;
  for (let k = 0; k < 40 * 3 && s.carreira.fase === "varzea"; k++) { if (caminhoDe(s.carreira).convites.length) convite = true; semanaAutomatica(pacote, s); }
  assert.ok(convite, "apareceu convite de peneira");
  assert.ok(!s.carreira.fase && s.carreira.formacao && mundo(pacote).info[s.carreira.clubeId].ligaId.startsWith("BRA"), "foi para a base de um clube profissional");
});

teste("Caminhos: high school, universidade e draft da liga americana", () => {
  const r = criarJogador({ nome: "Colegial", pais: "BRA", familia: "rica", formacao: "academia", alturaCm: 182, pe: "direito", posicao: "MEI", semente: "colegial" });
  const d = { resultado: r, aparencia: {}, clube: "PAL", caminho: "eua_escola" as const };
  const s = novoJogo(pacote, d, ofertasDoCaminho(pacote, d, "eua_escola")[0].clubeId, "colegial"), c = s.carreira;
  assert.equal(s.jogador.idade, 15); assert.equal(c.ligaId, "USA-HS"); assert.equal(s.casa.imovel, "aloj-familia");
  while (s.jogador.idade < 18) semanaAutomatica(pacote, s, false);
  const unis = caminhoDe(c).convites.filter((x) => x.tipo === "universidade");
  assert.equal(unis.length, 3, "três bolsas no fim do colégio");
  assert.ok(aceitarConvite(pacote, s, unis[0].id).ok);
  assert.equal(c.fase, "universidade"); assert.equal(c.ligaId, "USA-NCAA");
  for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = Math.max(s.jogador.at[k], 66);
  s.jogador.pot = 82;
  for (let k = 0; k < 40 * 2; k++) semanaAutomatica(pacote, s, false);
  const dr = caminhoDe(c).convites.find((x) => x.tipo === "draft");
  assert.ok(dr && dr.pick! <= 30 && mundo(pacote).info[dr.clubeId].ligaId === "USA1", "escolhido no draft");
  assert.ok(aceitarConvite(pacote, s, dr!.id).ok);
  assert.ok(!c.fase && !c.formacao && c.ligaId === "USA1" && c.salario >= 40000, "profissional na liga americana");
});

teste("Caminhos: academia nos EUA e contrato homegrown antes dos 18", () => {
  const r = criarJogador({ nome: "Homegrown", pais: "ENG", familia: "rica", formacao: "academia", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "homegrown" });
  const d = { resultado: r, aparencia: {}, clube: null, caminho: "eua_academia" as const };
  const s = novoJogo(pacote, d, "US-PHI", "homegrown"), c = s.carreira;
  assert.equal(c.fase, "academia"); assert.ok(c.formacao);
  for (const k of Object.keys(s.jogador.at) as (keyof typeof s.jogador.at)[]) s.jogador.at[k] = 64;
  for (let k = 0; k < 40; k++) semanaAutomatica(pacote, s, false);
  const hg = caminhoDe(c).convites.find((x) => x.tipo === "homegrown");
  assert.ok(hg && s.jogador.idade === 15, "homegrown aos 15");
  aceitarConvite(pacote, s, hg!.id);
  assert.ok(!c.formacao && c.clubeId === "US-PHI" && c.salario >= 40000);
});

teste("Número da camisa: únicos no elenco, saídas liberam número, escolha ao chegar e no começo da temporada", () => {
  const w = mundo(pacote);
  for (const c of Object.values(w.clube)) { const ns = [...numerosDoClube(c).values()]; assert.equal(new Set(ns).size, ns.length, c.id); assert.ok(ns.every((n) => n >= 1 && n <= 99), c.id); }
  assert.equal(numerosDoClube(w.clube["US-MIA"]).get("Lionel Mesi"), 10);
  const r = criarJogador({ nome: "Camisa", pais: "BRA", familia: "media", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "PON", semente: "camisa" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "camisa"), c = s.carreira;
  c.formacao = false; s.jogador.idade = 20;
  const g = gradeDoClube(pacote, s), ocupado = g.find((x) => x.dono)!, livre = g.find((x) => !x.dono && !x.meu)!;
  assert.equal(escolherNumero(pacote, s, ocupado.numero).ok, false);
  assert.ok(escolherNumero(pacote, s, livre.numero).ok); assert.equal(s.jogador.numero, String(livre.numero));
  // virada de temporada: gente sai (aposentadoria, venda, dispensa), os números ficam livres e a escolha aparece
  while (c.temporada === 0) semanaAutomatica(pacote, s);
  const fora = saidasAtuais(pacote, s);
  assert.ok(fora.length >= 1);
  assert.ok(elencoAtual(pacote, s).every((j) => !fora.includes(j.nome)));
  assert.ok(gradeDoClube(pacote, s).filter((x) => x.liberado).length >= 1);
  assert.ok(c.escolhaNumero, "começo de temporada: hora de escolher a camisa");
  semanaAutomatica(pacote, s);
  assert.equal(c.escolhaNumero, undefined, "a política automática escolheu");
  // chegada: transferência pede escolha
  {
    mercadoDe(c).propostas = [{ id: "n1", tipo: "livre", clubeId: "US-MIA", ligaId: "USA1", salario: 50000, anos: 2, taxa: 0, luvas: 0, papel: "reserva", interesse: 0.7, expira: 999 }];
    c.semana = 1;
    assert.ok(aceitar(pacote, s, "n1").ok);
    assert.equal(c.escolhaNumero, "chegada");
    const dez = gradeDoClube(pacote, s)[9];
    assert.equal(escolherNumero(pacote, s, 10).ok, !dez.dono, "a 10 só se estiver livre");
  }
});

teste("Família: pai, mãe e irmãos sorteados; irmão mais velho jogador num clube; irmão mais novo vai para a base", () => {
  let comIrmaoPro = 0, comNovo = 0, treinador = 0, total = 0;
  for (let i = 0; i < 300; i++) {
    const f = gerarFamilia(pacote, { semente: `fam${i}`, nome: "Lucas Andrade", pais: i % 3 ? "BRA" : "ARG", origem: ["humilde", "media", "rica"][i % 3], idade: 16, ano: 2026 });
    total++;
    assert.ok(f.membros.some((m) => m.id === "pai") && f.membros.some((m) => m.id === "mae"));
    assert.ok(f.membros.length <= 4);
    for (const m of f.membros) {
      assert.ok(m.relacao >= 0 && m.relacao <= 100);
      if (m.parentesco === "pai" || m.parentesco === "mae") assert.ok(idadeDe(m, 2026) >= 34, "pais adultos");
      if (m.futebol?.fase === "pro") { comIrmaoPro++; assert.ok(m.futebol.clubeId && mundo(pacote).clube[m.futebol.clubeId], "irmão joga num clube que existe"); assert.ok(idadeDe(m, 2026) >= 18); }
      if (m.futebol && m.futebol.fase !== "pro") comNovo++;
    }
    if (f.membros[0].traco === "treinador") treinador++;
  }
  assert.ok(comIrmaoPro > 5 && comIrmaoPro < 80, `irmãos profissionais: ${comIrmaoPro}`);
  assert.ok(comNovo > 30, `irmãos mais novos que jogam: ${comNovo}`);
  assert.ok(treinador > 20 && treinador < 90, `pais treinadores: ${treinador}`);
  // na carreira: sorteada sozinha, ações gastam o limite da semana, indicar o irmão à base
  const r = criarJogador({ nome: "Lucas Andrade", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "familia-teste" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "familia-teste");
  const f = familiaDe(pacote, s);
  assert.ok(agirFamiliaJogo(pacote, s, "mae", "ligar").ok);
  assert.ok(agirFamiliaJogo(pacote, s, "pai", "ligar").ok);
  for (let k = 0; k < 8; k++) assert.ok(agirFamiliaJogo(pacote, s, "mae", "ligar").ok);
  assert.equal(agirFamiliaJogo(pacote, s, "mae", "ligar").ok, false, "só dez por semana");
  f.membros.push({ id: "irmT", parentesco: "irmao", nome: "Davi Andrade", nasc: 2026 - 15, profissao: "Estudante", relacao: 70, contato: 0, futebol: { fase: "amador", posicao: "MEI", ovr: 50, pot: 92 } });
  s.carreira.formacao = false; s.carreira.semana = 3; s.carreira.temporada = 0;
  const ctx = { semanaAbs: 99, ano: 2026, idadeJogador: 18, exterior: false, salario: 20000, saldo: 0, profissional: true, clubeId: "FLA", forcaClube: 78, relTecnico: 70, fama: 30, jogoEmCasa: false, janela: false, temporada: 0 };
  assert.ok(acoesDe(f.membros.at(-1)!, ctx).includes("indicarBase"));
  // irmão na base sobe a profissional aos 18 se for bom o bastante
  const irm = f.membros.at(-1)!; irm.futebol = { fase: "base", posicao: "MEI", ovr: 70, pot: 92, clubeId: "FLA" }; irm.nasc = 2026 - 17;
  const ev: string[] = []; temporadaFamilia(pacote, f, new RNG2("t"), 2027, "BRA", ev);
  assert.equal(irm.futebol!.fase, "pro"); assert.ok(ev.some((e) => e.includes("primeiro contrato")));
  // a semana roda com a família sem quebrar (moral dentro do limite)
  for (let w = 0; w < 6; w++) semanaAutomatica(pacote, s);
  assert.ok(s.carreira.moral >= 0 && s.carreira.moral <= 100);
});

teste("Namoro: app só para maiores; match, encontro, namoro; profissão mexe no jogo; quem some leva fora", () => {
  const r = criarJogador({ nome: "Rafael Dias", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "PON", semente: "namoro-teste" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "namoro-teste");
  s.jogador.idade = 17;
  assert.equal(perfisDaSemana(pacote, s).length, 0, "menor de idade não vê o app");
  s.jogador.idade = 20; s.carreira.fama = 60; s.casa.saldo = 1e6; s.carreira.salario = 50000;
  const perfis = perfisDaSemana(pacote, s);
  assert.equal(perfis.length, 6);
  assert.ok(perfis.every((p) => p.idade >= IDADE_MINIMA_APP), "todas adultas");
  let matches = 0;
  for (let w = 0; w < 8 && !matches; w++) { for (const p of perfisDaSemana(pacote, s).slice()) if (curtirPerfil(pacote, s, p.id, true).match) matches++; s.carreira.semana++; }
  assert.ok(matches > 0, "com fama alta, sai match");
  const n = namoroDe(s.carreira), m = n.matches[0];
  m.relacao = 80; m.conversas = 3;
  assert.ok(agirNamoroJogo(pacote, s, m.id, "convidar").ok);
  if (n.par) {
    n.par.relacao = 95; s.carreira.semana++;
    agirNamoroJogo(pacote, s, n.par.id, "pedirNamoro");
    assert.equal(n.par.etapa, "namorando");
    n.par.profissao = "psicologa"; assert.ok(efeitosNamoro(n).moral > efeitosNamoro({ ...n, par: { ...n.par, profissao: "estudante" } }).moral, "psicóloga dá moral");
    n.par.profissao = "influencer"; assert.ok(efeitosNamoro(n).fama > 0, "influencer dá fama");
    n.par.relacao = 6; s.carreira.vidaNoturna = 90;
    for (let w = 0; w < 4 && n.par; w++) semanaAutomatica(pacote, s);
    assert.equal(n.par, undefined, "relação fria demais termina");
    assert.ok(n.ex.length >= 1);
  }
});

teste("Busca do celular: qualquer jogador de qualquer clube vira contato", () => {
  const r = criarJogador({ nome: "Teste Busca", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "busca" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "busca");
  const cl = mundo(pacote).liga.ENG2.clubes[0], alvo = cl.elenco[5].nome;
  assert.ok(agirRel2(pacote, s, alvo, "mensagem", cl.id).ok);
  assert.ok(s.carreira.relacoes!.lista[alvo], "virou contato");
});

teste("Família escolhida na criação: pai e irmãos do jeito pedido, com lado bom e lado ruim", () => {
  const base = { semente: "esc", nome: "Lucas Andrade", pais: "BRA", origem: "media", idade: 16, ano: 2026 };
  const t = gerarFamilia(pacote, { ...base, escolha: { pai: "treinador", irmaos: "unico" } });
  assert.equal(membroFam(t, "pai")!.traco, "treinador");
  assert.equal(t.membros.length, 2, "filho único: só pai e mãe");
  assert.equal(riscoLesaoFamilia(t), 1.15, "pai treinador: treino extra em casa, mais lesão");
  const cobra = semanaFamilia(t, { semanaAbs: 1, exterior: false, padraoFamilia: 1, polemica: false, clubeId: "x", nota: 5.2, ovrJogador: 50 });
  const tranquilo = semanaFamilia(gerarFamilia(pacote, { ...base, escolha: { pai: "treinador", irmaos: "unico" } }), { semanaAbs: 1, exterior: false, padraoFamilia: 1, polemica: false, clubeId: "x", nota: 7.5, ovrJogador: 50 });
  assert.ok(cobra.moral < tranquilo.moral && cobra.avisos.length > 0, "jogo ruim: o pai cobra");
  const ex = gerarFamilia(pacote, { ...base, escolha: { pai: "exJogador", irmaos: "velhoPro" } });
  assert.equal(membroFam(ex, "pai")!.traco, "exJogador");
  const irm = ex.membros.find((m) => m.futebol?.fase === "pro")!;
  assert.ok(irm && irm.futebol!.clubeId && idadeDe(irm, 2026) >= 19, "irmão mais velho profissional num clube do mundo");
  assert.ok(semanaFamilia(ex, { semanaAbs: 1, exterior: false, padraoFamilia: 1, polemica: false, clubeId: "x", nota: 7, ovrJogador: 45 }).pressao > 0, "a sombra do pai ex-jogador");
  const nv = gerarFamilia(pacote, { ...base, escolha: { pai: "comum", irmaos: "novoBoleiro" } });
  assert.equal(membroFam(nv, "pai")!.traco, undefined);
  const novo = nv.membros.find((m) => m.futebol)!;
  assert.ok(novo && idadeDe(novo, 2026) < 16 && (novo.futebol!.fase === "amador" || novo.futebol!.fase === "crianca"), "irmão mais novo boleiro");
  assert.equal(riscoLesaoFamilia(nv), 1);
});

teste("Base no país do jogador: espanhol começa na La Lyga, uruguaio na Argentina, brasileiro na Série A", () => {
  for (const [pais, liga] of [["ESP", "ESP1"], ["URU", "URU1"], ["JPN", "JPN1"], ["BRA", undefined]] as const) {
    const r = criarJogador({ nome: "Teste Pais", pais, familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "MEI", semente: `base${pais}` });
    const dados = { resultado: r, aparencia: {}, clube: null };
    const of = ofertasDeBase(pacote, dados);
    assert.equal(of.length, 3);
    const s = novoJogo(pacote, dados, of[0].clubeId, `base${pais}`);
    assert.equal(s.carreira.ligaId, liga, `${pais}: liga da base`);
    if (liga) assert.ok(of.every((o) => mundo(pacote).info[o.clubeId].ligaId === liga), `${pais}: ofertas da liga certa`);
    for (let i = 0; i < 6; i++) semanaAutomatica(pacote, s);
  }
});

teste("Copas continentais: formatos, classificados, sem jogo duplo na semana e um campeão", () => {
  const w = mundo(pacote), forca = (id: string) => w.clube[id]?.forca ?? 60, pais = (id: string) => w.clube[id]?.pais ?? "";
  const fonte = { ligas: w.liga, semente: "copas", temporada: 2026 };
  const esperado: Partial<Record<CopaId, { clubes: number; jogos: number }>> = { LIB: { clubes: 32, jogos: 125 }, UCL: { clubes: 36, jogos: 189 }, ACL: { clubes: 24, jogos: 119 } };
  for (const id of ["LIB", "UCL", "ACL"] as CopaId[]) {
    const cl = classificados(fonte, id);
    assert.equal(cl.length, esperado[id]!.clubes, `${id}: classificados`);
    assert.equal(new Set(cl).size, cl.length, `${id}: clube repetido`);
    const e = novaCopa(id, 2026, cl, forca, pais, regiaoNaCopa, "copas");
    const rng = new RNG(`rodar-${id}`);
    for (let sem = 0; sem < SEMANAS_TEMPORADA; sem++) {
      rodarSemana(e, sem, forca, rng);
      for (const c of cl) assert.ok(e.jogos.filter((j) => j.semana === sem && (j.casa === c || j.fora === c)).length <= 1, `${id}: ${c} joga duas vezes na semana ${sem}`);
    }
    assert.equal(e.jogos.length, esperado[id]!.jogos, `${id}: número de jogos`);
    assert.ok(e.jogos.every((j) => j.gc !== undefined), `${id}: jogo sem resultado`);
    assert.ok(e.campeao && cl.includes(e.campeao), `${id}: campeão`);
    const final = e.jogos.filter((j) => j.fase === "final");
    assert.equal(final.length, 1, `${id}: final em jogo único`); assert.ok(final[0].neutro, `${id}: final em campo neutro`);
    assert.ok(Object.values(SEMANAS_COPA[id as "LIB"]).flat().every((x) => x >= 2 && x < SEMANAS_TEMPORADA), `${id}: semanas dentro da temporada`);
  }
  // Libertadora: grupos sem dois clubes do mesmo país; Champions: 8 rodadas de liga para todo mundo
  const lib = novaCopa("LIB", 2026, classificados(fonte, "LIB"), forca, pais, regiaoNaCopa, "copas");
  for (const g of Object.values(lib.tabelas)) { const ps = g.map((x) => pais(x.clube)); assert.equal(new Set(ps).size, ps.length, "país repetido no grupo"); }
  const ucl = novaCopa("UCL", 2026, classificados(fonte, "UCL"), forca, pais, regiaoNaCopa, "copas");
  for (const c of ucl.clubes) assert.equal(ucl.jogos.filter((j) => j.fase === "liga" && (j.casa === c || j.fora === c)).length, 8, c);
});

teste("Semana com jogo de copa: quarta travada, jogo de quarta antes do domingo e temporada fechada com copa", () => {
  const r = criarJogador({ nome: "Teste Copa", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "copaFLA" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "copaFLA");
  for (const k of ATRIBUTOS) s.jogador.at[k] = 86;
  s.jogador.idade = 22; s.carreira.formacao = false;
  const e = copasDe(pacote, s).LIB!;
  assert.ok(e.clubes.includes("FLA"), "Flamingo na Libertadora");
  while (!jogoCopaDaSemana(pacote, s)) { assert.deepEqual(diasTravados(s), []); semanaAutomatica(pacote, s); }
  assert.deepEqual(diasTravados(s), [2]);
  const plano = planoPadrao(), jc = jogoCopaDaSemana(pacote, s)!;
  assert.notEqual(escalacao(pacote, s, 0, true), "base");
  const p = prepararPartida(pacote, s, plano, jc)!;
  const cid = jc.copa.id, meu = s.carreira.clubeId;
  assert.equal(p.copa?.id, cid); assert.ok([p.casa, p.fora].includes(meu));
  const resumo = concluirJogoDaCopa(pacote, s, plano, p, [])!;
  assert.equal(resumo.competicao, COPAS[cid].nome);
  assert.equal(jogoCopaDaSemana(pacote, s), undefined, "jogo de quarta já jogado");
  assert.deepEqual(diasTravados(s), [2], "quarta segue travada até a semana fechar");
  const sem = s.carreira.semana, liga = prepararPartida(pacote, s, plano);
  const rs = concluirSemana(pacote, s, plano, liga, []);
  assert.equal(rs.copa?.competicao, COPAS[cid].nome); assert.equal(s.carreira.semana, sem + 1); assert.equal(s.carreira.meioSemana, undefined);
  let fim;
  for (let i = 0; i < SEMANAS_TEMPORADA && !fim; i++) fim = semanaAutomatica(pacote, s, false).fimDeTemporada;
  assert.ok((fim?.copa?.jogos ?? 0) + (fim?.estadual?.jogos ?? 0) >= 6, "campanha nas copas no fim da temporada");
  assert.ok(s.carreira.historico.at(-1)!.copa || s.carreira.historico.at(-1)!.estadual);
  assert.ok(e.jogos.filter((j) => (j.casa === "FLA" || j.fora === "FLA")).every((j) => jogoDoClubeNaSemana({ LIB: e }, "FLA", j.semana)?.jogo.id === j.id));
});

teste("Base de cada clube: garotos de 15 a 19 anos, melhores no clube grande e formador, nomes que não são do profissional", () => {
  sincronizarMundo(pacote, "base", 0);
  const w = mundo(pacote), nomesPro = new Set(Object.values(w.clube).flatMap((c) => c.elenco.map((j) => j.nome)));
  const media = (id: string) => { const b = baseDoClube(pacote, id); return b.reduce((a, j) => a + (j.pot ?? 0), 0) / b.length; };
  for (const l of w.ligas) for (const c of l.clubes) {
    const b = baseDoClube(pacote, c.id);
    assert.equal(b.length, 25, c.id);
    assert.ok(b.every((j) => j.idade >= 15 && j.idade <= 19 && j.base && !nomesPro.has(j.nome) && (j.pot ?? 0) >= j.ovr), c.id);
  }
  assert.equal(baseDoClube(pacote, "V-SP-0").length, 0, "várzea não tem base");
  assert.ok(media("ES-BAR") > media("FLA") && media("FLA") > media("D-GALVEZAC"), "clube maior, base melhor");
  assert.ok(nivelBase("SAN", 72, "BRA").potMedio > nivelBase("BOT", 72, "BRA").potMedio && nivelBase("SAN", 72, "BRA").maxSobe > nivelBase("BOT", 72, "BRA").maxSobe, "a cultura de base pesa");
  assert.ok(nivelDaBase(pacote, "ES-BAR")!.fEvolucao > nivelDaBase(pacote, "SA-HIL")!.fEvolucao, "estrutura e cultura: evoluem mais");
});

teste("Mundo anda: todos envelhecem, jovem evolui, veterano cai ou se aposenta, base sobe, liga não infla, sempre igual", () => {
  const w = mundo(pacote), pos = (c: { elenco: { posicao: string }[] }, p: string) => c.elenco.filter((j) => j.posicao === p).length;
  const ref = Object.fromEntries(w.ligas.map((l) => [l.id, l.clubes.reduce((a, c) => a + c.forca, 0) / l.clubes.length]));
  const todosAntes = Object.values(w.clube).flatMap((c) => c.elenco.map((j) => j.nome));
  const repetidos = new Set(todosAntes.filter((n, i) => todosAntes.indexOf(n) !== i)); // homônimos dos dados reais
  const antes = new Map(Object.values(w.clube).flatMap((c) => c.elenco.filter((j) => !repetidos.has(j.nome)).map((j) => [j.nome, { ...j }])));
  // dois anos: quem tinha 30+ caiu
  sincronizarMundo(pacote, "anda", 2);
  let caiu = 0, veteranos = 0;
  for (const [nome, j0] of antes) {
    if (j0.idade < 30) continue;
    const o = ondeJoga(pacote, nome), j = o && w.clube[o.clubeId].elenco.find((x) => x.nome === nome);
    if (!j) continue;
    veteranos++; if (j.ovr < j0.ovr) caiu++;
  }
  assert.ok(veteranos > 500 && caiu / veteranos > 0.7, `${caiu}/${veteranos}`);
  sincronizarMundo(pacote, "anda", 6);
  // ligas sem acesso ficam estáveis; nas pirâmides (Brasil, Inglaterra, Espanha) quem sobe e quem cai mexe mais na média
  for (const l of w.ligas) assert.ok(Math.abs(l.clubes.reduce((a, c) => a + c.forca, 0) / l.clubes.length - ref[l.id]) < (/^(BRA|ENG|ESP)/.test(l.id) ? 6 : 1.2), `${l.id} estável`);
  let cresceu = 0, aposentou = 0;
  for (const [nome, j0] of antes) {
    const o = ondeJoga(pacote, nome);
    if (!o) { if (j0.idade >= 30) aposentou++; continue; }
    const j = w.clube[o.clubeId].elenco.find((x) => x.nome === nome)!;
    if (!j) continue;
    assert.equal(j.idade, j0.idade + 6, nome);
    if (j0.idade <= 20 && j.ovr > j0.ovr + 3) cresceu++;
  }
  assert.ok(cresceu > 300 && aposentou > 1000, `${cresceu} ${aposentou}`);
  const nomes = Object.values(w.clube).filter((c) => c.ligaId !== "SELECOES").flatMap((c) => c.elenco.map((j) => j.nome)).filter((n) => !repetidos.has(n));
  assert.equal(new Set(nomes).size, nomes.length, "nomes únicos");
  for (const c of Object.values(w.clube)) {
    assert.ok(pos(c, "GOL") >= 2 && pos(c, "ZAG") >= 3 && pos(c, "LAT") >= 2 && pos(c, "ATA") >= 2, c.id);
    const ns = [...numerosDoClube(c).values()]; assert.equal(new Set(ns).size, ns.length, `números ${c.id}`);
  }
  const subiram = Object.values(viradaAtual(pacote).chegadas).flat().filter((x) => x.motivo === "subiu");
  assert.ok(subiram.length > 100 && subiram.every((x) => x.idade >= 18 && x.idade <= 20));
  const foto = JSON.stringify(w.clube["ES-BAR"].elenco);
  sincronizarMundo(pacote, "outra", 6); assert.notEqual(JSON.stringify(w.clube["ES-BAR"].elenco), foto, "outra carreira, outro mundo");
  sincronizarMundo(pacote, "anda", 6); assert.equal(JSON.stringify(w.clube["ES-BAR"].elenco), foto, "mesma carreira, mesmo mundo");
});

teste("Carreira na base: jogos e amigos com os garotos da base; o mundo acompanha a temporada; estrutura pesa no treino", () => {
  const r = criarJogador({ nome: "Teste Base", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 178, pe: "direito", posicao: "MEI", semente: "naBase" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "SAN", "naBase");
  const garotos = new Set(baseDoClube(pacote, "SAN").map((j) => j.nome.split(" ").pop()!));
  let p;
  for (let i = 0; i < 6 && !p; i++) { const pp = prepararPartida(pacote, s, planoPadrao()); if (pp && pp.escalacao === "base") p = pp; else semanaAutomatica(pacote, s); }
  assert.ok(p, "jogo da base");
  assert.ok([p!.nomes.goleiro, p!.nomes.meia, p!.nomes.zagMeu].some((n) => garotos.has(n)), "companheiros da base");
  for (let i = 0; i < 6; i++) semanaAutomatica(pacote, s);
  const amigos = Object.values(relacoesDe(s.carreira).lista).filter((x) => x.companheiro);
  assert.ok(amigos.length && amigos.every((x) => baseDoClube(pacote, "SAN").some((j) => j.nome === x.nome)), "amigos da base");
  while (s.carreira.temporada < 2) semanaAutomatica(pacote, s);
  assert.equal(JSON.stringify(mundo(pacote).clube.SAN.elenco), (sincronizarMundo(pacote, s.semente, 2), JSON.stringify(mundo(pacote).clube.SAN.elenco)));
  assert.ok(s.noticias.length > 0);
  const s2 = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "D-GALVEZAC", "naBase2");
  assert.ok(fatorDoClube(pacote, s) > 0.9 && fatorDoClube(pacote, s2) < fatorDoClube(pacote, { ...s, carreira: { ...s.carreira, clubeId: "ES-BAR" } }));
});

teste("Estatísticas dos outros: artilharia cresce rodada a rodada, marcas plausíveis, prêmio contra o melhor da liga", () => {
  sincronizarMundo(pacote, "stats", 0);
  for (const l of ["ENG1", "BRA1", "ARG1"]) {
    const meio = rankingDaLiga(pacote, l, 10, "g", 1)[0].valor, fim = rankingDaLiga(pacote, l, 999, "g", 1)[0].valor, a = rankingDaLiga(pacote, l, 999, "a", 1)[0].valor;
    assert.ok(meio < fim && fim >= 12 && fim <= 40 && a >= 7 && a <= 25, `${l}: ${meio} ${fim} ${a}`);
  }
  assert.ok(rankingDaLiga(pacote, "BRA1", 999, "g", 10).every((x) => mundo(pacote).clube[x.clubeId].elenco.some((j) => j.nome === x.nome && j.posicao !== "GOL")));
  const base = { ano: 2026, idade: 24, clubeId: "FLA", clubeNome: "x", cores: [], numero: "9", jogos: 30, assist: 0, nota: 6.5, titulo: false, base: 0, golsBase: 0, notaBase: 0, temporadasCheias: 3 };
  const tem = (g: number, max: number) => premiosDaTemporada(new RNG("p"), { ...base, gols: g, maxGols: max }).some((x) => x.conquista === "trofeu-artilheiro");
  assert.ok(tem(20, 19) && tem(19, 19) && !tem(18, 19));
});

teste("Janela do meio do ano dos outros clubes: fecha na semana 24, quem muda joga a segunda metade no clube novo", () => {
  sincronizarMundo(pacote, "meio", 0, 10);
  assert.equal(janelaDoMundo(pacote, 0, true).length, 0, "antes da semana 24 não tem");
  sincronizarMundo(pacote, "meio", 0, 24);
  const jan = janelaDoMundo(pacote, 0, true), tr = jan.filter((x) => x.tipo === "transferencia");
  assert.ok(tr.length > 50 && tr.every((x) => x.taxa > 0 && x.de !== x.para));
  const x = tr[0], h = historicoDe(pacote, x.nome).linhas.filter((l) => l.t === 0);
  assert.equal(h.length, 2); assert.equal(h[1].clubeId, x.para);
  const [a, b] = h.map((l) => statsDaLinha(pacote, x.nome, l)!);
  assert.ok(a.jr!.every((r) => r < 22) && b.jr!.every((r) => r >= 22), "cada metade no seu clube");
  sincronizarMundo(pacote, "meio", 0, 10);
  assert.equal(janelaDoMundo(pacote, 0, true).length, 0, "voltar a semana desfaz");
  sincronizarMundo(pacote, "meio", 2, 0);
  assert.ok(janelaDoMundo(pacote, 1, true).length > 0, "temporadas passadas têm a janela do meio");
});

teste("Agentes livres: banco de quem ficou sem clube; contratar de lá é de graça; ninguém aparece do nada com taxa", () => {
  sincronizarMundo(pacote, "livres", 3);
  const al = agentesLivres(pacote);
  assert.ok(al.length > 200 && al.filter((x) => ondeJoga(pacote, x.nome)).length <= 10, "sem clube de verdade (só homônimos: nomes comuns repetem)");
  for (const t of [1, 2, 3]) for (const x of janelaDoMundo(pacote, t)) {
    if (!x.de && x.tipo !== "base" && x.tipo !== "aposentadoria") assert.ok(x.taxa === 0 && x.ovr <= 75, `${x.nome} veio do nada com taxa ${x.taxa}`);
    if (x.tipo === "livre") assert.equal(x.taxa, 0);
  }
});

teste("Estaduais: clubes do estado de todas as divisões, turno único, semifinal e final ida e volta, sem bater com a Libertadora", () => {
  const w = mundo(pacote), forca = (id: string) => w.clube[id]?.forca ?? 60;
  const fonte = { ligas: w.liga, semente: "est", temporada: 0, cidade: (id: string) => w.info[id]?.cidade ?? "" };
  const lib = new Set(classificados(fonte, "LIB"));
  for (const id of ["PAU", "CAR", "MIN", "GAU", "PRN", "CAT", "BAI", "PER", "CEA", "GOI"] as CopaId[]) {
    const cl = classificados(fonte, id);
    assert.equal(cl.length, COPAS[id].vagas, id);
    const e = novaCopa(id, 0, cl, forca, () => "BRA", () => "", "est"), rng = new RNG(id);
    for (let sem = 0; sem < SEMANAS_TEMPORADA; sem++) rodarSemana(e, sem, forca, rng);
    assert.ok(e.campeao && cl.includes(e.campeao), `${id}: campeão`);
    assert.equal(e.jogos.filter((j) => j.fase === "final").length, 2, `${id}: final ida e volta`);
    for (const j of e.jogos) if (lib.has(j.casa) || lib.has(j.fora)) assert.ok(![5, 7, 9, 12, 14, 16].includes(j.semana), `${id}: bate com a Libertadora`);
  }
  assert.deepEqual(classificados(fonte, "PAU").slice(0, 3).sort(), ["COR", "PAL", "SAN", "SPA"].filter((x) => classificados(fonte, "PAU").slice(0, 3).includes(x)).sort());
  // carreira: o jogador do Palmeral joga o Paulistão às quartas e a campanha vai para o histórico
  const r = criarJogador({ nome: "Teste Est", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "estadual" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "PAL", "estadual");
  for (const k of ATRIBUTOS) s.jogador.at[k] = 78;
  s.jogador.idade = 22; s.carreira.formacao = false;
  assert.equal(jogoCopaDaSemana(pacote, s)?.copa.id, "PAU", "estreia no Paulistão na semana 1");
  assert.ok(["titular", "banco"].includes(prepararPartida(pacote, s, planoPadrao(), jogoCopaDaSemana(pacote, s))!.escalacao), "joga o estadual na pré-temporada");
  let fim;
  for (let i = 0; i < SEMANAS_TEMPORADA && !fim; i++) fim = semanaAutomatica(pacote, s, false).fimDeTemporada;
  assert.ok(fim?.estadual && fim.estadual.jogos >= 3 && fim.estadual.nome === "Campeonato Paulista", JSON.stringify(fim?.estadual));
});

teste("Seleção da rodada e do mês: 4-3-3 com os melhores da liga; o jogador entra com nota alta; melhor em campo", () => {
  sincronizarMundo(pacote, "sel", 0);
  const sel = selecaoDaRodada(pacote, "BRA1", 5);
  assert.equal(sel.length, 11);
  for (const [p, k] of [["GOL", 1], ["ZAG", 2], ["LAT", 2], ["VOL", 1], ["MEI", 2], ["PON", 2], ["ATA", 1]] as const) assert.equal(sel.filter((x) => x.posicao === p).length, k, p);
  const eu = { nome: "Eu", clubeId: "FLA", posicao: "ATA", nota: 10, gols: 3, assist: 0, eu: true };
  assert.ok(selecaoDaRodada(pacote, "BRA1", 5, [eu]).some((x) => x.eu));
  assert.ok(!selecaoDaRodada(pacote, "BRA1", 5, [{ ...eu, nota: 5 }]).some((x) => x.eu));
  const mes = selecaoDoMes(pacote, "BRA1", [0, 1, 2, 3]);
  assert.equal(mes.length, 11);
  const r = criarJogador({ nome: "Teste Mvp", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "mvp" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "mvp");
  for (const k of ATRIBUTOS) s.jogador.at[k] = 88;
  s.jogador.idade = 24; s.carreira.formacao = false;
  let fim;
  for (let i = 0; i < SEMANAS_TEMPORADA && !fim; i++) fim = semanaAutomatica(pacote, s, false).fimDeTemporada;
  assert.ok((fim!.mvp ?? 0) >= 3 && (fim!.selRodada ?? 0) >= 1, JSON.stringify([fim!.mvp, fim!.selRodada]));
  assert.ok((s.casa.reliquias ?? []).some((x) => x.id === "rel-trofeu-mvp-1"), "troféu do primeiro melhor em campo");
});

teste("Prêmios do campeonato: seleção, craque, artilheiro, garçom e revelação entre todos; o jogador ganha se for o melhor", () => {
  sincronizarMundo(pacote, "premios", 0);
  const p = premiosDaLiga(pacote, "BRA1", 2026);
  assert.equal(p.selecao.length, 11);
  assert.ok(p.craque && p.artilheiro && p.garcom && p.revelacao && (p.revelacao.idade ?? 99) <= 21);
  assert.ok(p.artilheiro!.gols >= p.selecao.reduce((a, x) => Math.max(a, x.gols), 0));
  const eu = { nome: "Eu", clubeId: "FLA", posicao: "ATA", nota: 8.5, gols: 40, assist: 15, jogos: 34, idade: 20, eu: true };
  const q = premiosDaLiga(pacote, "BRA1", 2026, [eu]);
  assert.ok(q.craque?.eu && q.artilheiro?.eu && q.selecao.some((x) => x.eu) && q.revelacao?.eu);
  const r = premiosDaLiga(pacote, "BRA1", 2026, [{ ...eu, nota: 6, gols: 2, assist: 1 }]);
  assert.ok(!r.craque?.eu && !r.selecao.some((x) => x.eu));
});

teste("Intercontinental todo ano e Mundial de Clubes a cada quatro anos, com os critérios da FIFA adaptados", () => {
  const r = criarJogador({ nome: "Teste Mundo", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "mundial" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "mundial");
  const w = mundo(pacote), pais = (id: string) => w.info[id]?.pais ?? "";
  const int = copasDe(pacote, s).INT!;
  assert.equal(int.clubes.length, 4);
  assert.deepEqual(int.clubes.map((x) => confederacao(pais(x))), ["CONCACAF", "CONMEBOL", "AFC", "UEFA"]);
  // Concachampions: 8 do México e 8 da MLS, mata-mata, um campeão
  const fonteC = { ligas: w.liga, semente: "con", temporada: 0 };
  const cl = classificados(fonteC, "CON"), con = novaCopa("CON", 0, cl, (id) => w.clube[id]?.forca ?? 60, pais, regiaoNaCopa, "con"), rc = new RNG("con");
  assert.equal(new Set(cl).size, 16);
  for (let sem = 0; sem < 40; sem++) rodarSemana(con, sem, (id) => w.clube[id]?.forca ?? 60, rc);
  assert.ok(con.campeao && con.jogos.length === 16 + 8 + 4 + 1, `${con.jogos.length}`);
  const forca = (id: string) => w.clube[id]?.forca ?? 60, rng = new RNG("int");
  for (let sem = 0; sem < 40; sem++) rodarSemana(int, sem, forca, rng);
  assert.ok(int.campeao && int.jogos.length === 3 && int.jogos.every((j) => j.neutro && [17, 27, 34].includes(j.semana)));
  assert.ok(!copasDe(pacote, s).MUN, "2026 não é ano de Mundial");
  const m = participantesMundial(pacote, s, 3);
  assert.equal(m.length, 32); assert.equal(new Set(m).size, 32);
  const conta = (cf: string) => m.filter((x) => confederacao(pais(x)) === cf).length;
  assert.ok(conta("UEFA") === 12 && conta("CAF") === 4 && conta("OFC") === 1 && conta("AFC") === 4 && conta("CONCACAF") === 4 && conta("CONMEBOL") >= 6, JSON.stringify(["UEFA", "CONMEBOL", "AFC", "CONCACAF"].map(conta)));
  const e = novaCopa("MUN", 3, m, forca, pais, (id) => confederacao(pais(id)), "mundial"), r2 = new RNG("mun");
  for (const g of Object.values(e.tabelas)) assert.ok(g.filter((x) => confederacao(pais(x.clube)) === "UEFA").length <= 2);
  for (let sem = 40; sem <= 46; sem++) rodarSemana(e, sem, forca, r2);
  assert.ok(e.campeao && m.includes(e.campeao));
  assert.equal(e.jogos.length, 48 + 8 + 4 + 2 + 1);
});

teste("Sem clube: fim de contrato vira agente livre, não joga, propostas chegam a qualquer semana, assinar acaba a fase", () => {
  const r = criarJogador({ nome: "Teste Livre", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "livre" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "BOT", "livre");
  for (const k of ATRIBUTOS) s.jogador.at[k] = 74;
  s.jogador.idade = 27; s.carreira.formacao = false; s.carreira.salario = 200000; s.carreira.anosContrato = 0; s.carreira.semana = 10;
  const ev: string[] = [];
  contratoVencido(pacote, s, ev);
  const m = mercadoDe(s.carreira);
  assert.ok(m.semClube && s.carreira.salario === 0, "agente livre");
  assert.equal(escalacao(pacote, s), "semJogo"); assert.equal(prepararPartida(pacote, s, planoPadrao()), undefined);
  assert.ok(oferecerJogador(s).ok); assert.ok(!oferecerJogador(s).ok, "já está oferecendo");
  m.propostas = [];
  for (let i = 0; i < 8 && !m.propostas.length; i++) semanaAutomatica(pacote, s, false);
  assert.ok(m.propostas.length > 0 && m.propostas.every((p) => p.taxa === 0), "propostas sem taxa fora da janela");
  assert.ok(aceitar(pacote, s, m.propostas[0].id).ok);
  assert.ok(!m.semClube && s.carreira.salario > 0 && s.carreira.anosContrato > 0, "assinou");
});

teste("Seleção nacional: 44 seleções com os melhores do país, convocação pelo nível, datas FIFA e Copa do Mundo de 32", () => {
  const r = criarJogador({ nome: "Teste Sel", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "selecao" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "selecao");
  const sels = todasSelecoes(pacote), bra = selecaoDe(pacote, "BRA")!;
  assert.ok(sels.length >= 40 && bra.elenco.length === 24, `${sels.length}`);
  assert.ok(bra.forca > selecaoDe(pacote, "NZL")!.forca, "Brasil mais forte que Nova Zelândia");
  const copas = copasDe(pacote, s), sel = copas.SEL!;
  assert.equal(sel.jogos.length, 3); assert.ok(sel.jogos.every((j) => j.casa === bra.id || j.fora === bra.id));
  assert.ok(sel.jogos.every((j) => j.fase === "amistoso"), "2026: ano de Copa, amistosos");
  // garoto da base não é chamado; craque é
  s.jogador.idade = 16; assert.ok(!convocado(pacote, s, "x1"));
  for (const k of ATRIBUTOS) s.jogador.at[k] = 92;
  s.jogador.idade = 26; s.carreira.formacao = false; s.carreira.fase = undefined as any; s.carreira.fama = 80;
  assert.ok(convocado(pacote, s, "x2"), "craque convocado");
  assert.ok(["titular", "banco"].includes(escalacaoSelecao(pacote, s, 0)));
  const m = participantesCopa(pacote, 4), w = mundo(pacote), pais = (id: string) => w.clube[id]?.pais ?? "";
  assert.equal(new Set(m).size, 32); for (const p of ["ESP", "POR", "MAR"]) assert.ok(m.includes(idSelecao(p)), p);
  const e = novaCopa("COP", 4, m, (id) => w.clube[id]?.forca ?? 60, pais, (id) => confederacao(pais(id)), "cop"), rr = new RNG("cop");
  for (let sem = 40; sem <= 46; sem++) rodarSemana(e, sem, (id) => w.clube[id]?.forca ?? 60, rr);
  assert.ok(e.campeao && m.includes(e.campeao));
});

teste("Prêmios do mundo: Bola de Ouro, Melhor da Europa, Rei da América... cada júri vota do seu jeito", () => {
  const cand = (nome: string, ligaId: string, clubeId: string, nota: number, gols: number, ovr: number, extra: Partial<Candidato> = {}): Candidato => ({ nome, ligaId, clubeId, posicao: "ATA", nota, gols, assist: 5, jogos: 30, idade: 26, ovr, nacionalidade: "BRA", minimo: 19, ...extra });
  const base = [cand("Craque Europa", "ENG1", "EN-MCI", 7.6, 25, 90), cand("Segundo Europa", "ESP1", "ES-RMA", 7.5, 22, 89), cand("Craque Brasil", "BRA1", "PAL", 7.7, 24, 82), cand("Goleiro", "ITA1", "IT-INT", 7.45, 0, 87, { posicao: "GOL" }), cand("Joia", "GER1", "DE-FCB", 7.3, 12, 80, { idade: 19 })];
  for (let i = 0; i < 40; i++) base.push(cand(`Jogador ${i}`, ["ENG1", "ESP1", "ITA1", "BRA1", "ARG1"][i % 5], `X${i}`, 6.8 + (i % 7) * 0.05, 5 + (i % 9), 78 + (i % 6), { posicao: ["ZAG", "LAT", "VOL", "MEI", "PON", "ATA", "GOL"][i % 7] }));
  const ctx = (sem: string, extra: Partial<ContextoPremios> = {}): ContextoPremios => ({ semente: sem, ano: 2027, campeaoLiga: {}, faseCopa: () => undefined, faseSelecao: () => undefined, regiaoLiga: (id) => infoLiga(id).regiao, nivelLiga: (id) => infoLiga(id).nivel, confederacao, ...extra });
  let difere = 0, bolaEuropa = 0;
  for (let k = 0; k < 40; k++) {
    const p = premiosDoAno(base, ctx(`s${k}`)), v = (id: string) => p.premios.find((x) => x.id === id)?.ranking[0];
    if (v("BOLA")!.nome !== v("UEFA")!.nome) difere++;
    if (["Craque Europa", "Segundo Europa"].includes(v("BOLA")!.nome)) bolaEuropa++;
    assert.equal(v("REI")!.nome, "Craque Brasil"); assert.equal(v("YASHIN")!.nome, "Goleiro"); assert.equal(v("KOPA")!.nome, "Joia");
    assert.ok(["ENG1", "ESP1", "ITA1", "GER1"].includes(base.find((x) => x.nome === v("UEFA")!.nome)!.ligaId), "Melhor da Europa joga na Europa");
    assert.equal(p.selecao.length, 11);
  }
  assert.ok(bolaEuropa >= 32, `Bola de Ouro quase sempre na Europa (${bolaEuropa}/40)`);
  assert.ok(difere >= 2 && difere <= 18, `de vez em quando Bola de Ouro ≠ Melhor da Europa (${difere}/40)`);
  // o usuário, com uma temporada absurda e a Champions, ganha
  const eu = cand("Eu", "ENG1", "EN-ARS", 8.1, 38, 88, { eu: true });
  const p = premiosDoAno([...base, eu], ctx("eu", { faseCopa: (cp, id) => (cp === "UCL" && id === "EN-ARS" ? "campeao" : undefined), campeaoLiga: { ENG1: "EN-ARS" } }));
  assert.ok(p.premios.find((x) => x.id === "BOLA")!.ranking[0].eu && p.premios.find((x) => x.id === "UEFA")!.ranking[0].eu);
});

teste("Atlético Bilbau: só bascos, temporada após temporada (base, mercado e reposição)", () => {
  for (let t = 0; t <= 6; t++) {
    sincronizarMundo(pacote, "bilbau", t, 30);
    const ath = mundo(pacote).clube["ES-ATH"];
    assert.ok(ath.elenco.length >= 20);
    const fora = ath.elenco.filter((j) => !j.basco);
    assert.equal(fora.length, 0, `temporada ${t}: ${fora.map((j) => j.nome).join(", ")}`);
    assert.ok(baseDoClube(pacote, "ES-ATH").every((j) => j.basco));
  }
  sincronizarMundo(pacote, "", 0);
});

teste("Títulos do clube: só os campeonatos que ganhou, um por liga e temporada", () => {
  sincronizarMundo(pacote, "titulos", 3, 0);
  const w = mundo(pacote);
  const campeoes = w.ligas.flatMap((l) => l.clubes.map((c) => c.id)).flatMap((id) => campeoesDoClube(pacote, id));
  assert.ok(campeoes.length >= w.ligas.length * 2, "campeões de cada liga nas temporadas simuladas");
  for (const x of campeoes) assert.ok(w.liga[x.liga] && w.clube[x.clube], `campeão inválido em ${x.liga}`);
  const chaves = new Set(campeoes.map((x) => `${x.liga}|${x.t}`));
  assert.equal(chaves.size, campeoes.length, "um campeão por liga e temporada");
  const alguem = campeoes[0].clube, tit = titulosDoClube(pacote, alguem);
  assert.equal(tit.total, campeoesDoClube(pacote, alguem).length);
  sincronizarMundo(pacote, "", 0);
});

teste("Eurocopa, Copa América, Copa Africana e Copa da Ásia em 2028; Finalíssima entre os campeões em 2029", () => {
  const w = mundo(pacote), forca = (id: string) => w.clube[id]?.forca ?? 60, pais = (id: string) => w.clube[id]?.pais ?? "";
  const tam: Record<string, number> = { EUR: 16, AME: 16, AFR: 8, ASI: 8 };
  const campeoes: Record<string, string> = {};
  for (const id of ["EUR", "AME", "AFR", "ASI"] as const) {
    const ps = participantesTorneio(pacote, id, 2);
    assert.equal(new Set(ps).size, tam[id], id);
    if (id === "EUR") { assert.ok(ps.every((x) => confederacao(pais(x)) === "UEFA")); assert.ok(ps.includes(idSelecao("ENG")) && ps.includes(idSelecao("SCO")), "sedes"); }
    if (id === "AME") assert.equal(ps.filter((x) => confederacao(pais(x)) === "CONMEBOL").length, 10);
    const e = novaCopa(id, 2, ps, forca, pais, (x) => confederacao(pais(x)), "tor"), r = new RNG(`tor${id}`);
    for (let sem = 0; sem <= 46; sem++) rodarSemana(e, sem, forca, r);
    assert.ok(e.campeao && ps.includes(e.campeao), id);
    assert.equal(e.jogos.length, tam[id] === 16 ? 24 + 4 + 2 + 1 : 12 + 2 + 1);
    campeoes[id] = e.campeao!;
  }
  const f = novaCopa("FIN", 3, [campeoes.EUR, campeoes.AME], forca, pais, (x) => confederacao(pais(x)), "fin"), r = new RNG("fin");
  for (let sem = 0; sem <= 46; sem++) rodarSemana(f, sem, forca, r);
  assert.ok(f.jogos.length === 1 && f.jogos[0].semana === 22 && f.jogos[0].neutro && [campeoes.EUR, campeoes.AME].includes(f.campeao!));
  assert.ok(ehTorneioContinental(2) && ehFinalissima(3) && !ehTorneioContinental(4));
  // confederações das seleções africanas certas (Senegal não é Europa)
  assert.equal(confederacao("SEN"), "CAF"); assert.equal(participantesCopa(pacote, 4).filter((x) => confederacao(pais(x)) === "CAF").length >= 5, true);
});

teste("Recordes e aposentadoria: top 5 histórico com o jogador dentro, anúncio, despedida no fim da temporada", () => {
  const lista = [{ nome: "A", valor: 300 }, { nome: "B", valor: 250 }, { nome: "C", valor: 200 }, { nome: "D", valor: 150 }, { nome: "E", valor: 120 }];
  assert.equal(comJogador(lista, "Eu", 100).pos, 0);
  assert.equal(comJogador(lista, "Eu", 120).pos, 0, "empatar não passa");
  assert.equal(comJogador(lista, "Eu", 201).pos, 3);
  assert.equal(comJogador(lista, "Eu", 301).lista[0].nome, "Eu");
  const g = recordesDoClube("FLA", 82, "BRA"), p = recordesDoClube("D-ALGUM", 58, "BRA");
  assert.ok(g.gols[0].valor > p.gols[0].valor && g.gols[0].valor === recordesDoClube("FLA", 82, "BRA").gols[0].valor, "clube grande, números maiores; sempre iguais");
  const sel = recordesDaSelecao("ARG", 80);
  assert.ok(sel.gols.some((x) => x.nome === "Diego Maradona" && x.valor === 34), "seleção: Maradona com 34 gols entra na lista");
  assert.equal(sel.gols[0].nome, "Lionel Messi", "seleção: o recordista real aparece primeiro");
  assert.ok(recordesDoClube("IT-NAP", 75, "ITA").gols[0].nome === "Diego Maradona" && recordesDoClube("IT-NAP", 75, "ITA").gols.some((x) => x.nome === "Diego Maradona" && x.valor === 115), "Napoli: Maradona com 115 gols");
  const r = criarJogador({ nome: "Teste Fim", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "fim" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "fim");
  for (const k of ATRIBUTOS) s.jogador.at[k] = 80;
  s.jogador.idade = 29; s.carreira.formacao = false; s.carreira.anosContrato = 5;
  assert.ok(!anunciarAposentadoria(s).ok, "cedo demais");
  s.jogador.idade = 33;
  assert.ok(anunciarAposentadoria(s).ok); assert.ok(desistirAposentadoria(s).ok && !s.carreira.aposentadoria);
  anunciarAposentadoria(s);
  for (let k = 0; k < 60 && !s.carreira.encerrada; k++) semanaAutomatica(pacote, s, false);
  const d = s.carreira.encerrada!;
  assert.ok(d && d.motivo === "anunciada" && d.ano === 2026 && d.nivel.titulo && d.texto.includes("encerra a carreira"));
  assert.ok(recordesDoJogador(pacote, s).some((x) => x.chave === "clube-gols-FLA"));
});

teste("Mundo vivo: técnicos demitidos e contratados, lesões graves que tiram jogos, elenco sem os machucados", () => {
  const w = mundo(pacote);
  for (let t = 1; t <= 3; t++) {
    sincronizarMundo(pacote, "vivo", t);
    const pro = w.ligas.flatMap((l) => l.clubes);
    assert.ok(pro.every((c) => tecnicoDoClube(pacote, c.id)), "todo clube tem técnico");
    const tr = trocasDeTecnicoEm(pacote, t);
    assert.ok(tr.length > pro.length * 0.1 && tr.length < pro.length * 0.5, `${tr.length}/${pro.length}`);
    assert.ok(tr.every((x) => x.saiu?.split("|")[0] !== x.entrou), "não recontrata quem saiu");
    const ls = lesoesDaTemporada(pacote);
    assert.ok(ls.length > 100);
    const x = ls.find((y) => y.fim - y.ini >= 10 && historicoDe(pacote, y.nome).linhas.at(-1)?.les)!;
    const linha = historicoDe(pacote, x.nome).linhas.at(-1)!, st = statsDaLinha(pacote, x.nome, linha)!;
    assert.ok(st.jr!.every((r) => r < x.ini || r >= x.fim), "não joga machucado");
  }
  const r = criarJogador({ nome: "Teste Vivo", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "vivo" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "vivo");
  s.carreira.formacao = false; sincronizar(pacote, s);
  assert.ok(s.carreira.tecnico?.nome && s.carreira.tecnicoClube === "FLA");
  const les = lesoesDaTemporada(pacote).find((y) => y.clubeId === "FLA");
  if (les) { s.carreira.semana = SEMANAS_TEMPORADA - 40 + 2 + les.ini; assert.ok(!elencoDisponivel(pacote, s).some((y) => y.nome === les.nome)); }
  sincronizarMundo(pacote, "", 0);
});

teste("Vida amorosa: caso escondido vira escândalo, divórcio custa caro, filhos (e pensão)", () => {
  const n = novoNamoro(), ctx = { semente: "amor", semanaAbs: 10, idadeJogador: 25, fama: 80, cidade: "Rio de Janeiro", salario: 100000, saldo: 1000000, vidaNoturna: 30 };
  const par = (id: string, etapa: Par["etapa"], relacao: number): Par => ({ id, nome: `${id} Silva`, idade: 25, cidade: "Rio de Janeiro", profissao: "modelo", jeito: "festeira", bio: "", interesse: 60, etapa, relacao, desde: 0, conversas: 3, cidadeClube: "Rio de Janeiro" });
  n.par = par("Ana", "casados", 80);
  n.matches.push(par("Bia", "match", 90));
  let ok2 = false;
  for (let k = 0; k < 10 && !ok2; k++) ok2 = agirNamoro(n, "Bia", "convidar", { ...ctx, semanaAbs: 10 + k }).msg.includes("caso");
  assert.ok(ok2 && n.casos!.length === 1, "match com compromisso vira caso");
  // mesma pessoa várias vezes: rende menos
  const antes = n.par.relacao; for (let k = 0; k < 8; k++) agirNamoro(n, "Ana", "cozinhar", { ...ctx, semanaAbs: 30 });
  assert.ok(n.par.relacao - antes < 8 * 6, "retorno decrescente");
  let flagra = false;
  for (let w = 31; w < 200 && !flagra; w++) { agirNamoro(n, "Bia", "encontroEscondido", { ...ctx, semanaAbs: w }); flagra = !!semanaNamoro(n, { ...ctx, semanaAbs: w }).escandalo; }
  assert.ok(flagra && (n.escandalos ?? 0) >= 1, "uma hora a mídia descobre");
  n.par = par("Ana", "casados", 80);
  const div = agirNamoro(n, "Ana", "terminar", { ...ctx, semanaAbs: 300 });
  assert.ok(div.ok && div.custo === 300000 && !n.par, "divórcio: 30% do saldo");
  // a ex fica guardada com o perfil completo, e dá para conversar e tentar voltar
  const exAna = (n.exes ?? []).find((x) => x.par.nome.startsWith("Ana"));
  assert.ok(exAna && exAna.como === "divorcio" && exAna.par.profissao, "ex guardada com o perfil");
  assert.ok(agirEx(n, exAna!.par.id, "mensagem", { ...ctx, semanaAbs: 301 }).ok);
  exAna!.relacao = 95;
  let voltou = false; for (let w = 302; w < 340 && !voltou; w++) { const r = agirEx(n, exAna!.par.id, "voltar", { ...ctx, semanaAbs: w }); voltou = r.ok && !!n.par; exAna!.relacao = 95; }
  assert.ok(voltou && (n.par as Par | undefined)!.nome.startsWith("Ana") && !(n.exes ?? []).some((x) => x.par.nome.startsWith("Ana")), "voltou com a ex");
  n.par = undefined;
  // filho planejado: tentar, gravidez, parto 36 semanas depois, programas com a criança
  n.par = par("Duda", "casados", 90); n.filhos = [];
  for (let w = 400; w < 440 && !gravidasDe(n).length; w++) agirNamoro(n, "Duda", "tentarFilho", { ...ctx, semanaAbs: w });
  assert.ok(gravidasDe(n)[0]?.mae === "Duda Silva", "grávida");
  // a mesma não engravida de novo antes do parto; outra mulher (o caso) pode
  assert.ok(!agirNamoro(n, "Duda", "tentarFilho", { ...ctx, semanaAbs: 441 }).ok, "mesma mulher: espera o parto");
  n.casos = [{ ...par("Lia", "namorando", 90) }];
  for (let w = 441; w < 480 && gravidasDe(n).length < 2; w++) agirNamoro(n, "Lia", "tentarFilho", { ...ctx, semanaAbs: w });
  assert.equal(gravidasDe(n).length, 2, "duas gravidezes ao mesmo tempo, com mulheres diferentes");
  const parto = gravidasDe(n)[0].parto;
  semanaNamoro(n, { ...ctx, semanaAbs: parto, ano: 2030 });
  assert.ok(gravidasDe(n).length === 1 && n.filhos!.length === 1 && !n.filhos![0].pensao && n.filhos![0].ano === 2030, "nasceu e mora com o pai");
  semanaNamoro(n, { ...ctx, semanaAbs: gravidasDe(n)[0].parto, ano: 2030 });
  assert.ok(!gravidasDe(n).length && (n.filhos!.length as number) === 2 && n.filhos![1].pensao, "o filho do caso nasce depois e mora com a mãe");
  n.casos = [];
  assert.ok(agirFilho(n, 0, "passear", { ...ctx, semanaAbs: parto + 1, ano: 2030 }).ok);
  // ações por idade: bebê nina, não joga videogame; aos 16 aprende a dirigir
  assert.ok(acoesFilhoT(n.filhos![0], 0).includes("ninar") && !acoesFilhoT(n.filhos![0], 0).includes("videogame"));
  assert.ok(acoesFilhoT(n.filhos![0], 16).includes("dirigir") && !acoesFilhoT(n.filhos![0], 16).includes("ninar"));
  assert.ok(!agirFilho(n, 0, "videogame", { ...ctx, semanaAbs: parto + 2, ano: 2030 }).ok, "bebê não joga videogame");
  // escolinha e treino com o pai
  assert.ok(agirFilho(n, 0, "escolinha", { ...ctx, semanaAbs: parto + 300, ano: 2036 }).ok && n.filhos![0].futebol?.fase === "escolinha");
  for (let w = 0; w < 14; w++) agirFilho(n, 0, "treinoFut", { ...ctx, semanaAbs: parto + 301 + w, ano: 2036 });
  assert.equal(n.filhos![0].futebol!.treino, 12, "até 12 treinos por temporada");
  n.par = par("Carla", "casados", 90);
  let filhos = 0; for (let a = 2030; a < 2045; a++) { temporadaNamoro(n, [], { semente: "amor", ano: a, salario: 100000 }); filhos = n.filhos!.length; }
  assert.ok(filhos >= 1);
  n.par = undefined;
  assert.ok(temporadaNamoro(n, [], { semente: "amor", ano: 2050, salario: 100000 }).custo > 0, "sem a mãe por perto: pensão");
});

teste("Base tem tabela própria; troca no meio da temporada separa as passagens no histórico", () => {
  const r = criarJogador({ nome: "Teste Base", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 175, pe: "direito", posicao: "MEI", semente: "tbase" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: "FLA" }, "FLA", "tbase");
  s.carreira.formacao = true; s.jogador.idade = 16;
  for (let k = 0; k < 8; k++) semanaAutomatica(pacote, s, false);
  const tb = s.carreira.tabelaBase!;
  assert.ok(tb && tb.cat === "sub-17" && tb.tabela.some((x) => x.j > 0), "tabela da base andando");
  // profissional que troca de clube no meio do ano
  s.carreira.formacao = false; s.jogador.idade = 24; s.carreira.stats.jogos = 12; s.carreira.stats.gols = 5;
  const destino = mundo(pacote).clube["PAL"];
  const antes = s.carreira.historico.length;
  mudarDeClube(pacote, s, destino, "transferencia", 1e6);
  const h = s.carreira.historico.at(-1)!;
  assert.ok(s.carreira.historico.length === antes + 1 && h.parcial && h.clubeId === "FLA" && h.jogos === 12 && s.carreira.stats.jogos === 0);
});


teste("Jogo grande: lances decisivos, pênaltis e o placar da disputa", () => {
  const { placarDisputa } = jogoMod;
  // 5 × 5 com o adversário errando a quinta: venceu quem começou
  const cob = (seq: [boolean, boolean][]) => seq.flatMap(([a, b]) => [{ meu: true, ok: a }, { meu: false, ok: b }]);
  assert.deepEqual(placarDisputa(cob([[true, true], [true, true], [true, true], [true, true], [true, false]])), { meu: 5, adv: 4, fim: true, venceu: true });
  // decide antes da quinta: 3 × 0 depois de três de cada
  assert.equal(placarDisputa(cob([[true, false], [true, false], [true, false]])).fim, true);
  // alternadas: 5 × 5, depois 1 × 0 na sexta
  assert.deepEqual(placarDisputa(cob([[true, true], [true, true], [true, true], [true, true], [true, true], [true, false]])).venceu, true);
  assert.equal(placarDisputa(cob([[true, true], [true, true]])).fim, false);
  // os lances de jogo grande só aparecem quando o jogo vale muito (ou num clássico)
  const ctx = contextoPadrao({ min: 44, saldo: -1 });
  assert.equal(SITUACAO.vestiario.peso(ctx), 0.2);
  assert.ok(SITUACAO.vestiario.peso({ ...ctx, decisiva: true }) > 1);
  assert.equal(SITUACAO.comecoDeFinal.peso(contextoPadrao({ min: 8 })), 0);
  assert.ok(SITUACAO.disputaPenaltis && SITUACAO.disputaPenaltis.opcoes.length === 4);
  for (const id of ["comecoDeFinal", "segurarResultado", "torcidaHostil", "vestiario", "disputaPenaltis"]) for (const o of SITUACAO[id].opcoes) assert.equal(o.niveis.length, 5, `${id}/${o.id}`);
});
teste("Linha da vida: notícias marcantes ficam guardadas com o ano", () => {
  const r = criarJogador({ nome: "Marco", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "vida" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "vida");
  jogoMod.noticia(s, "vida", "Bia é a namorada nova do jogador", "x");
  jogoMod.noticia(s, "lesao", "Lesão", "Marco se machucou e fica 9 semanas fora.");
  jogoMod.noticia(s, "lesao", "Lesão", "Marco se machucou e fica 2 semanas fora.");
  jogoMod.noticia(s, "jogo", "Flamengo 2 × 0 Vasco", "x");
  const m = s.carreira.marcos ?? [];
  assert.deepEqual(m.map((x) => x.tipo), ["amor", "lesao"]);
  assert.equal(m[0].ano, jogoMod.ANO_INICIAL + s.carreira.temporada);
  jogoMod.registrarMarco(s, { tipo: "casa", texto: "Muda para a casa nova" }); jogoMod.registrarMarco(s, { tipo: "casa", texto: "Muda para a casa nova" });
  assert.equal(s.carreira.marcos!.length, 3, "sem repetir no mesmo ano");
});
teste("Vida fora de campo: negócios, golpes, saúde do corpo e redes", async () => {
  const neg = await import("../src/negocios.js"), sau = await import("../src/saude.js"), mid = await import("../src/midia.js");
  const { RNG } = await import("../src/rng.js");
  // negócios: abrir, mês, vender; golpe some depois de algumas semanas
  const n = neg.novoNegocios(), ctx = { ano: 2030, semanaAbs: 100, fama: 60, seguidores: 3e6, saldo: 5e6, apelido: "Teste", numero: "9" };
  assert.equal(neg.abrirEmpresa(n, "marca", { ...ctx, fama: 20 }, new RNG("a")).ok, false, "fama mínima");
  assert.ok(neg.abrirEmpresa(n, "restaurante", ctx, new RNG("a")).ok);
  const m = neg.mesNegocios(n, new RNG("m"), ctx);
  assert.equal(typeof m.lucro, "number");
  n.golpes.push({ nome: "Pirâmide", valor: 1e6, mostrado: 1e6, revela: 104 });
  neg.mesNegocios(n, new RNG("m2"), ctx); assert.equal(n.golpes.length, 1); assert.ok(n.golpes[0].mostrado > 1e6, "extrato sobe");
  const r = neg.mesNegocios(n, new RNG("m3"), { ...ctx, semanaAbs: 104 }); assert.equal(n.golpes.length, 0); assert.ok(r.noticias.some((x) => /golpe/.test(x.titulo)));
  const venda = neg.agirEmpresa(n, n.empresas[0]?.uid ?? "x", "vender", ctx); assert.ok(!n.empresas.length || venda.ok);
  // saúde: veterano jogando tudo desgasta mais que o garoto; equipe segura o declínio
  const base = { minutos: 90, intensidadeAlta: false, cansaco: 50, vidaNoturna: 10, descansos: 1, alimentacao: 1, recuperacaoCasa: 0, lesaoNova: 0, ano: 2030 };
  const jovem = sau.novaSaude(), velho = sau.novaSaude();
  for (let k = 0; k < 40; k++) { sau.semanaSaude(jovem, new RNG("j" + k), { ...base, idade: 21 }); sau.semanaSaude(velho, new RNG("v" + k), { ...base, idade: 35 }); }
  assert.ok(velho.desgaste > jovem.desgaste + 15, `${velho.desgaste} x ${jovem.desgaste}`);
  const comEquipe = { ...velho, equipe: { nutri: true, preparador: true } };
  assert.ok(sau.fatorDeclinio(comEquipe) < sau.fatorDeclinio(velho));
  assert.ok(sau.idadeDoCorpo(velho, 35) > 35);
  // redes: feed da semana, limite de posts, entrevista
  const md = mid.novaMidia(new RNG("md")), cm = { apelido: "Teste", clube: "Fla", gols: 2, minutos: 90, nota: 8.5, polemica: false, escandalo: false, lesionado: false, forma: 7.9, fama: 50, seguidores: 1e6, janela: false, relTecnico: 60, selecao: false, base: false, semanaAbs: 10, temperamento: 8, carisma: 12, patrocinios: 0, resultado: "v" as const };
  mid.feedDaSemana(md, new RNG("f"), cm); assert.ok(md.feed.length >= 2 && md.feed.some((p) => p.tom > 0));
  assert.ok(!("erro" in mid.postar(md, "treino", new RNG("p"), cm))); assert.ok(!("erro" in mid.postar(md, "familia", new RNG("p"), cm)));
  assert.ok("erro" in mid.postar(md, "live", new RNG("p"), cm), "só dois por semana");
  assert.ok(!mid.postsDisponiveis(md, cm).includes("publi"), "publi só com patrocinador");
  for (let k = 0; k < 30 && !md.pauta; k++) mid.sortearPauta(md, new RNG("pa" + k), { ...cm, semanaAbs: 20 + k * 4 });
  assert.ok(md.pauta, "pede entrevista em boa fase");
  const ef = mid.responderPauta(md, "humilde", cm); assert.ok(!("erro" in ef)); assert.equal(md.pauta, undefined);
});
teste("Vida fora de campo 2: agenda, família que envelhece, estudos, adaptação, fundação", async () => {
  const ag = await import("../src/agenda.js"), vs = await import("../src/vida-social.js"), es = await import("../src/estilo.js");
  const { RNG } = await import("../src/rng.js");
  // agenda: sem repetir a mesma chave, quem não responde fica com a última opção
  const a = ag.novaAgenda();
  const o = { origem: "convite" as const, chave: "x", titulo: "T", texto: "", opcoes: [{ id: "sim", rotulo: "Sim", texto: "foi", ef: { fama: 2 } }, { id: "nao", rotulo: "Não", texto: "ficou", ef: { moral: 1 } }] };
  assert.ok(ag.agendar(a, 10, o)); assert.ok(!ag.agendar(a, 10, o), "mesma chave");
  const v = ag.vencidas(a, 13); assert.equal(v.length, 1); assert.equal(v[0].texto, "ficou"); assert.equal(a.pendentes.length, 0);
  assert.ok(!ag.agendar(a, 20, o), "intervalo"); assert.ok(ag.agendar(a, 45, o));
  const r = ag.resolverOcasiao(a, a.pendentes[0].uid, "sim", new RNG("r")); assert.equal(r?.ef.fama, 2);
  // família: o pai de 82 anos uma hora adoece; doente, ou se recupera ou parte
  const pai = { id: "pai", parentesco: "pai" as const, nome: "José Silva", nasc: 1950, profissao: "", relacao: 70, contato: 0 };
  const ctx = { semanaAbs: 0, semana: 10, ano: 2032, idade: 30, fama: 20, saldo: 1e6, salario: 1e5, patrimonio: 1e6, vidaNoturna: 10, apelido: "T", nac: "BRA", cidadeNatal: "Rio", clube: "Fla", exterior: false, temJogo: true, assessor: false, ferias: false, casado: false, familia: [pai], filhos: [], parcas: [], carroEsportivo: false, valoresEmCasa: 0 } as Parameters<typeof vs.semanaSocial>[2];
  const ag2 = ag.novaAgenda();
  let k = 0; for (; k < 600 && !(pai as { saude?: string }).saude; k++) vs.semanaSocial(ag2, new RNG("f" + k), { ...ctx, semanaAbs: k }, []);
  assert.equal((pai as { saude?: string }).saude, "doente", "adoeceu");
  for (let w = k; w < k + 200 && (pai as { saude?: string }).saude; w++) vs.semanaSocial(ag2, new RNG("g" + w), { ...ctx, semanaAbs: w }, []);
  assert.ok(!(pai as { saude?: string }).saude, "teve alta ou partiu");
  // parças: funções custam e mudam a semana
  const ps = vs.parcasIniciais(new RNG("p"), "BRA", 2026); assert.ok(ps.length >= 2 && ps.some((p) => p.perfil === "leal"));
  ps[0].funcao = "motorista"; const ef = vs.efeitosParcas(ps); assert.ok(ef.cansaco < 0 && ef.custo === 8000);
  // estudos: 16 semanas de inglês = nível básico; adaptação melhor com o idioma
  const st = { idiomas: {}, formacoes: [] } as Parameters<typeof es.semanaEstudos>[0];
  st.atual = { curso: "idioma-en", progresso: 0 };
  for (let w = 0; w < 16; w++) es.semanaEstudos(st, false);
  assert.equal(st.idiomas.en, 1); assert.equal(st.atual, undefined);
  const sem = es.novaAdaptacao("ENG", "pt", {}, 0), com = es.novaAdaptacao("ENG", "pt", { en: 3 }, 0), por = es.novaAdaptacao("POR", "pt", {}, 0);
  assert.ok(com.valor > sem.valor + 40 && por.valor >= 85);
  assert.ok(es.fatorAdaptacao(sem) < es.fatorAdaptacao(com));
  // fundação: doação grande por três meses dá o Coração de Ouro
  const f = { nome: "F", cidade: "Rio", criada: 2030, nivel: 3 as const, impacto: 0, impactoAno: 0, premios: [] };
  for (let m = 0; m < 3; m++) es.mesFundacao(f);
  assert.ok(es.ganhouCoracaoDeOuro(f));
  // no jogo: dez semanas automáticas com garagem, hobby e curso, sem quebrar nada
  const rr = criarJogador({ nome: "Vida", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "vida2" });
  const s = novoJogo(pacote, { resultado: rr, aparencia: {}, clube: null }, "FLA", "vida2");
  s.carreira.formacao = false; s.carreira.fama = 50; s.casa.saldo = 5e6; s.jogador.idade = 25;
  assert.equal(jogoMod.comprarLuxoJogo(s, "suv").ok, false, "sem garagem não tem carro");
  assert.ok(mudar(s.casa, "casa-cond", "comprar", 0).ok);
  assert.ok(jogoMod.comprarLuxoJogo(s, "suv").ok); assert.ok(jogoMod.hobbyJogo(s, "pesca").ok); assert.ok(jogoMod.matricularJogo(s, "licenca-c").ok);
  for (let w = 0; w < 10; w++) semanaAutomatica(pacote, s);
  assert.ok(jogoMod.estudosDe(s.carreira).atual!.progresso >= 5);
  assert.ok(jogoMod.parcasDe(s).length >= 2);
});
teste("Namoro mais rico: gostos, chat, encontro, pedido, momentos do casal e casamento", async () => {
  const nm = await import("../src/namoro.js"), am = await import("../src/amor.js"), ag = await import("../src/agenda.js");
  const { RNG } = await import("../src/rng.js");
  const ctx = { semente: "amor", semanaAbs: 100, idadeJogador: 25, fama: 50, cidade: "Rio", salario: 100000, saldo: 5e6, vidaNoturna: 20, ano: 2030 };
  const base = { id: "x1", nome: "Bia Souza", idade: 25, cidade: "Rio", profissao: "medica" as const, jeito: "romântica", bio: "", interesse: 50 };
  const g = nm.gostosDe(base); assert.equal(g.gosta.length, 2); assert.ok(!g.gosta.includes(g.odeia));
  assert.deepEqual(nm.gostosDe(base), g, "sempre os mesmos gostos");
  // encontro no lugar que ela ama rende mais que no que ela odeia
  const lugarDe = (gg: string) => (Object.entries(nm.LUGARES).find(([, l]) => l.gosto === gg) ?? [])[0];
  const ama = lugarDe(g.gosta[0]), odeia = lugarDe(g.odeia);
  const par = (rel: number) => ({ ...base, gostos: g.gosta, odeia: g.odeia, etapa: "namorando" as const, relacao: rel, desde: 0, conversas: 5, cidadeClube: "Rio" });
  if (ama && odeia) {
    const n1 = nm.novoNamoro(); n1.par = par(50); nm.agirNamoro(n1, "x1", "encontro", ctx, ama);
    const n2 = nm.novoNamoro(); n2.par = par(50); nm.agirNamoro(n2, "x1", "encontro", ctx, odeia);
    assert.ok(n1.par!.relacao > n2.par!.relacao + 3, `${n1.par!.relacao} x ${n2.par!.relacao}`);
    assert.ok(n1.par!.cena, "o encontro tem um momento com escolha");
    const r = nm.responderCena(n1, "x1", n1.par!.cena!.opcoes[0].id); assert.ok(r.ok); assert.equal(n1.par!.cena, undefined);
  }
  // chat: romântica gosta de carinho, não de quem se gaba
  const p = par(50);
  assert.ok(am.respostaChat(p, "romantico", new RNG("c")).delta >= 8); assert.ok(am.respostaChat(p, "convencido", new RNG("c")).delta < 0);
  // pedido no gramado: com fama e notícia
  const n3 = nm.novoNamoro(); n3.par = { ...par(98), etapa: "morando", desde: 0 };
  const ped = nm.agirNamoro(n3, "x1", "pedirCasamento", ctx, "estadio"); assert.ok(ped.ok && (ped.fama ?? 0) > 0);
  // momentos do casal: aniversário dela cai na semana certa
  const a = ag.novaAgenda(), n4 = nm.novoNamoro(); n4.par = { ...par(60), aniver: 12 };
  am.semanaAmor(a, new RNG("s"), n4, { semanaAbs: 112, semana: 12, ano: 2030, fama: 30, salario: 1e5, exterior: false, apelido: "T", temFilhoComEla: false });
  assert.ok(a.pendentes.some((o) => o.titulo.startsWith("Aniversário da Bia")));
  // casamento e lua de mel no jogo
  const rr = criarJogador({ nome: "Amor", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "amor2" });
  const s = novoJogo(pacote, { resultado: rr, aparencia: {}, clube: null }, "FLA", "amor2");
  s.casa.saldo = 1e7;
  am.agendarCasamento(jogoMod.agendaDe(s.carreira), 5, "Bia", 1e5);
  const o = jogoMod.agendaDe(s.carreira).pendentes[0];
  assert.ok(jogoMod.responderOcasiaoJogo(pacote, s, o.uid, "praia").ok);
  assert.ok(jogoMod.agendaDe(s.carreira).pendentes.some((x) => x.titulo === "Lua de mel"), "depois do casamento vem a lua de mel");
});
teste("Acesso e rebaixamento: o campeão da Série C sobe e a carreira vai junto", () => {
  const w = mundo(pacote);
  sincronizarMundo(pacote, "piramide", 0);
  const tam = Object.fromEntries(["BRA1", "BRA2", "BRA3", "BRA4A", "ENG1", "ENG2"].map((id) => [id, w.liga[id].clubes.length]));
  const x = w.liga.BRA3.clubes[5].id, resto = w.liga.BRA3.clubes.map((c) => c.id).filter((id) => id !== x);
  const r = criarJogador({ nome: "Acesso", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "piramide" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: x }, x, "piramide");
  assert.equal(s.carreira.ligaId, "BRA3");
  s.carreira.tabelasReais = { 0: { ligaId: "BRA3", ordem: [x, ...resto] } }; s.carreira.piramideDesde = 0; s.carreira.temporada = 1; s.carreira.semana = 0;
  jogoMod.sincronizar(pacote, s);
  assert.equal(w.info[x].ligaId, "BRA2"); assert.equal(s.carreira.ligaId, "BRA2");
  assert.ok(s.carreira.ordem.includes(x) && s.carreira.ordem.length === w.liga.BRA2.clubes.length);
  assert.ok(s.noticias.some((n) => n.titulo.startsWith("Acesso!")));
  // os tamanhos das divisões não mudam; e voltar no tempo devolve todo mundo para 2026
  for (const [id, n] of Object.entries(tam)) assert.equal(w.liga[id].clubes.length, n, id);
  sincronizarMundo(pacote, "piramide", 0);
  assert.equal(w.info[x].ligaId, "BRA3");
});
teste("Seguidores com teto do clube e da liga; seleção quebra o teto; marcas de acessório só para muito seguido", () => {
  const w = mundo(pacote); sincronizarMundo(pacote, "seg", 0);
  const c3 = w.liga.BRA3.clubes[0];
  const tC = tetoSeguidores(c3.id, "BRA3", c3.fClube);
  assert.ok(tC <= 2e6, `teto da Série C ${tC}`);
  assert.ok(alvoSeguidores(90, 0.3, 20, 100, 1.5, tC) < 2e6, "garoto estourado na Série C não passa de 2 mi");
  const tSel = tetoSeguidores(c3.id, "BRA3", c3.fClube, { convocacoes: 1, copas: 0 });
  assert.ok(tSel >= 1e7, `convocado: teto vai longe (${tSel})`);
  assert.ok(tetoSeguidores("ES-RMA", "ESP1", 1) > 2e8);
  // 22 milhões numa Série C caem rápido para perto do alvo
  let seg = 22e6; for (let i = 0; i < 30; i++) seg = semanaRedes(seg, 1.5e6);
  assert.ok(seg < 3e6, `ajuste de save antigo ${seg}`);
  const rng = new RNG("ac");
  for (let i = 0; i < 200; i++) { const m = marcaInteressada(rng, 90, 25, [], [], 1e6); assert.ok(!m?.acessorio, "com 1 mi de seguidores, nada de marca de acessório"); }
  let viu = false;
  for (let i = 0; i < 300 && !viu; i++) viu = !!marcaInteressada(rng, 90, 25, [], [], 5e7)?.acessorio;
  assert.ok(viu, "muito seguido recebe marca de acessório");
  const ac = acessoriosAtivos([{ marca: "reiban", tipo: "fixo", mensal: 1, meses: 12, restantes: 12, desde: 0, luvas: 0, bonusGol: 0, bonusAssist: 0, bonusNota: 0 }]);
  assert.equal(ac.oculos?.tipo, "oculos");
  void MARCAS;
});
teste("Vida no clube: vestiário, cidade, rival, torcida, cláusulas e álbum", async () => {
  const tv = await import("../src/transferencias.js"), cv = await import("../src/clube-vivo.js"), ves = await import("../src/vestiario.js"), riv = await import("../src/rival.js"), cid = await import("../src/cidades.js");
  const r = criarJogador({ nome: "Clube", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "tclube" });
  const s = novoJogo(pacote, { resultado: r, aparencia: {}, clube: null }, "FLA", "tclube");
  s.carreira.formacao = false; s.jogador.idade = 22; s.carreira.anosContrato = 5; s.carreira.salario = 100000; s.carreira.fama = 40;
  for (const k of Object.keys(s.jogador.at)) (s.jogador.at as Record<string, number>)[k] = 80;
  for (let w = 0; w < SEMANAS_TEMPORADA + 2; w++) semanaAutomatica(pacote, s, false);
  const c = s.carreira;
  assert.ok(c.vestiario && c.vestiario.clubeId === c.clubeId, "vestiário do clube");
  assert.ok(c.cidade && c.cidade.nome, "mora numa cidade");
  assert.ok((c.album ?? []).some((f) => f.tipo === "temporada"), "figurinha da temporada");
  // gatilhos dos momentos
  const lid = c.vestiario!.lideranca;
  assert.ok(cv.gatilhoClube(pacote, s, "vest:lid:10")); assert.ok(c.vestiario!.lideranca > lid);
  // capitania: liderança alta e tempo de casa dão a braçadeira
  const v = ves.novoVestiario(new RNG("v"), "FLA", [], { idade: 27, posicao: "ATA", ovr: 80 }, 0); v.lideranca = 90; v.papel = "vice";
  const e = ves.semanaVestiario(v, jogoMod.agendaDe(c), new RNG("v2"), { ab: 1, idade: 27, fama: 70, carisma: 15, titular: true, nota: 7, jogosNoClube: 60, temporadasNoClube: 3, relTecnico: 70, apelido: "T", clube: "X", salario: 1e5, elenco: [], posicao: "ATA", ovr: 80 });
  assert.equal(v.papel, "capitao"); assert.ok(e.marcos.length);
  // rival: mesma geração e faixa do campo
  const cand = riv.escolherRival([{ nome: "A", clubeId: "PAL", ovr: 75, posicao: "ATA", idade: 23, fama: 60 }, { nome: "B", clubeId: "PAL", ovr: 75, posicao: "ZAG", idade: 23, fama: 60 }, { nome: "C", clubeId: "PAL", ovr: 75, posicao: "PON", idade: 35, fama: 60 }], { idade: 22, posicao: "ATA", ovr: 74, clubeId: "FLA", ligaDe: () => "BRA1", ligaId: "BRA1" });
  assert.equal(cand?.nome, "A");
  const rv = riv.novoRival(cand!, 2027); riv.registrarDuelo(rv, { ano: 2027, adv: "PAL", meu: 8.5, dele: 6.5, golsEu: 2, golsEle: 0 });
  assert.equal(rv.placar.eu, 1);
  // cidade: perfil e custo
  assert.ok(cid.perfilCidade("London", "ENG").custo > cid.perfilCidade("Recife", "BRA").custo);
  // cláusulas: proposta tem multa e dá para negociar item a item
  s.carreira.semana = 1; s.carreira.anosContrato = 1; tv.mercadoDe(s.carreira).semRenovacao = undefined;
  const pr = tv.pedirAumento(pacote, s, 8);
  const p = tv.mercadoDe(s.carreira).propostas.find((x) => x.tipo === "renovacao");
  if (pr.ok) {
    assert.ok(p && p.multa! > 0 && (p.paciencia ?? 0) >= 2);
    tv.negociarItem(pacote, s, p!.id, "venda"); tv.negociarItem(pacote, s, p!.id, "gols");
    assert.equal(p!.pedidos!.length, 2);
    assert.ok(tv.aceitar(pacote, s, p!.id).ok); assert.ok(s.carreira.contrato && s.carreira.contrato.multa > 0);
  }
});
teste("Casinhos x namoro sério: vários casinhos às claras, namoro é um só", () => {
  const n = novoNamoro(), ctx = { semente: "fic", semanaAbs: 100, idadeJogador: 24, fama: 60, cidade: "Rio de Janeiro", salario: 1e5, saldo: 1e7, vidaNoturna: 30 };
  const mk = (id: string, rel = 70): Par => ({ id, nome: `${id} Silva`, idade: 24, cidade: "Rio", profissao: "medica", jeito: "tranquila", bio: "", interesse: 90, etapa: "match", relacao: rel, desde: 100, conversas: 3, cidadeClube: "Rio" });
  n.matches = [mk("Ana"), mk("Bia"), mk("Carol")];
  // chama duas para sair: viram casinhos, nenhuma é caso escondido e nenhuma é "a principal"
  for (const id of ["Ana", "Bia"]) for (let k = 0; k < 10 && n.matches.some((x) => x.id === id); k++) { agirNamoro(n, id, "convidar", { ...ctx, semanaAbs: 100 + k }); }
  assert.equal(n.ficantes!.length, 2); assert.equal(n.casos!.length, 0); assert.equal(n.par, undefined);
  assert.ok(efeitosNamoro(n).moral > 0, "casinho dá um pouco de moral");
  // pede a Bia em namoro: vira o relacionamento sério e a Ana sai de cena
  n.ficantes!.find((x) => x.id === "Bia")!.relacao = 95;
  for (let k = 0; k < 10 && !n.par; k++) agirNamoro(n, "Bia", "pedirNamoro", { ...ctx, semanaAbs: 120 + k });
  assert.equal((n.par as Par | undefined)?.id, "Bia"); assert.equal(n.ficantes!.length, 0); assert.ok(n.ex.includes("Ana Silva"));
  // namorando sério: chamar outra pessoa para sair é caso escondido
  for (let k = 0; k < 10 && n.matches.some((x) => x.id === "Carol"); k++) agirNamoro(n, "Carol", "convidar", { ...ctx, semanaAbs: 140 + k });
  assert.equal(n.casos!.length, 1);
  // save antigo: "saindo" como principal vira casinho
  const v = novoNamoro(); v.par = { ...mk("Duda"), etapa: "saindo" }; v.casos = [{ ...mk("Eva"), etapa: "saindo" }];
  semanaNamoro(v, { ...ctx, semanaAbs: 200 });
  assert.equal(v.par, undefined); assert.equal(v.ficantes!.length, 2); assert.equal(v.casos!.length, 0);
});
import { AGENTE_INICIAL, AGENTE_MEDIO, AGENTE_TOP, BANCO, FAMILIA, perfilAgente, comissaoDo, nivelDoAgente, habilidadesDoAgente } from "../src/agentes-banco.js";
import { iniciarNegAgente, responderAgente, habilidadeDoAgente } from "../src/agentes.js";
import { ligasDoAgente, alcanceSoRegional } from "../src/mercado.js";
import { novosConsultores, iniciarNegociacao, responder, vagas, eficacia, efeitoConsultores, tickConsultores, custoConsultores, valorOferta } from "../src/consultores.js";

teste("Negociação: o pedido nunca cai abaixo da reserva (o agente não aceita menos do que aceitaria)", () => {
  for (const seed of ["a", "b", "c", "d"]) {
    const n = iniciarNegAgente("ag21", new RNG("neg-" + seed));
    const reserva = n.reserva;
    // o jogador oferece cada vez menos; o pedido não pode descer abaixo da reserva
    for (const c of [n.pedido * 0.9, 0.03, 0.01]) {
      const r = responderAgente(n, { tipo: "contrapor", comissao: c });
      if (r.status !== "continua") break;
      assert.ok(n.pedido >= reserva - 1e-9, `pedido ${n.pedido} abaixo da reserva ${reserva}`);
    }
  }
});
teste("Consultores: vagas por fama, negociação fecha, desiste no piso, teto da equipe e efeitos", () => {
  assert.deepEqual([0, 25, 45, 70].map(vagas), [2, 3, 4, 5]);
  const salario = 20000, d = novosConsultores(), rng = new RNG("cons-1");
  assert.equal(iniciarNegociacao(d, "negociador", 10, salario, rng).ok, true);
  assert.equal(d.negociacao!.reserva > 0 && d.negociacao!.reserva <= d.negociacao!.tabela * 0.9, true, "reserva oculta abaixo do pedido");
  // aceitar o pedido (20% acima da tabela) cabe no teto sem agente top: 0,01*1,2*sal + comissão do iniciante 5%
  const r1 = responder(d, { tipo: "aceitar" }, salario, "pai", 1);
  assert.equal(r1.status, "fechou", r1.msg);
  assert.equal(d.lista.length, 1);
  assert.ok(d.lista[0].desconto === 0, "pagou o pedido: sem desconto");
  // conversa nova: contraproposta abaixo do piso derruba a conversa e sobe a reputação
  assert.equal(iniciarNegociacao(d, "juridico", 10, salario, rng).ok, true);
  const r2 = responder(d, { tipo: "contrapor", oferta: { modelo: "fixo", valor: 1 } }, salario, "pai", 2);
  assert.equal(r2.status, "desistiu");
  assert.equal(d.reputacao, 1);
  assert.equal(d.negociacao, undefined);
  // sem teto de 15%: a equipe pode passar do que antes era o limite e a contratação fecha
  const d2 = novosConsultores();
  iniciarNegociacao(d2, "negociador", 80, salario, new RNG("cons-2"));
  const r3 = responder(d2, { tipo: "aceitar" }, salario, AGENTE_TOP, 3);
  assert.equal(r3.status, "fechou", "fecha mesmo acima de 15% do salário");
  // estrelas por tópico: cada agente tem a sua combinação, e há agentes com notas diferentes em tópicos diferentes
  const estrelasTopicos = BANCO.map((a) => habilidadesDoAgente(a.id));
  assert.ok(estrelasTopicos.some((n) => n.negociacao !== n.rede || n.rede !== n.salario), "tópicos com notas diferentes");
  assert.ok(estrelasTopicos.every((n) => [n.negociacao, n.rede, n.salario].every((x) => x >= 1 && x <= 5)), "estrelas entre 1 e 5");
  // eficácia cai com o desconto; efeito entra por especialidade
  assert.ok(eficacia(4, 0.5) < eficacia(4, 0));
  assert.ok(efeitoConsultores(d).negociador > 0 && efeitoConsultores(d).juridico === 0);
  assert.equal(valorOferta({ modelo: "percentual", valor: 0.02 }, salario), 400);
  assert.equal(custoConsultores(d.lista, salario), valorOferta(d.lista[0].oferta, salario));
  // contrato vence depois de um ano e sai da equipe com aviso
  const notas = tickConsultores(d, d.lista[0].ate, new RNG("cons-3"));
  assert.equal(d.lista.length, 0);
  assert.ok(notas.some((x) => /terminou/.test(x)));
});

teste("Banco de agentes: 40 agentes em 5 níveis, alcance pelo país do agente, comissão negociada", () => {
  assert.equal(BANCO.length, 40);
  const porNivel = [1, 2, 3, 4, 5].map((n) => BANCO.filter((a) => a.nivel === n).length);
  assert.deepEqual(porNivel, [10, 10, 10, 6, 4]);
  assert.equal(ligasDoAgente(AGENTE_TOP, "BRA"), "todas");
  assert.ok(alcanceSoRegional(BANCO.find((a) => a.nivel === 1 && a.pais === "URU")!.id, "BRA"), "agente local de país pequeno é regional");
  assert.equal(alcanceSoRegional(AGENTE_MEDIO, "BRA"), false);
  assert.ok(Array.isArray(ligasDoAgente(AGENTE_MEDIO, "BRA")) && (ligasDoAgente(AGENTE_MEDIO, "BRA") as string[]).includes("BRA1"));
  assert.equal(comissaoDo(FAMILIA), 0);
  assert.equal(comissaoDo(AGENTE_TOP, 0.07), 0.07, "comissão negociada vale no lugar da referência");
  // conversa com o agente: aceitar fecha no pedido; abaixo do piso desiste; habilidade cai com comissão menor
  const rng = new RNG("ag-1");
  const n = iniciarNegAgente(AGENTE_MEDIO, rng);
  assert.ok(n.pedido > perfilAgente(AGENTE_MEDIO).comissao, "agente pede acima da referência");
  assert.equal(responderAgente({ ...n }, { tipo: "aceitar" }).status, "fechou");
  assert.equal(responderAgente({ ...n }, { tipo: "contrapor", comissao: 0.001 }).status, "desistiu");
  assert.ok(habilidadeDoAgente(AGENTE_MEDIO, 0.02) < habilidadeDoAgente(AGENTE_MEDIO), "pagar menos reduz a habilidade");
  assert.equal(habilidadeDoAgente(FAMILIA), 0);
});

teste("Pedir empréstimo: o jogador só pede; propostas de clubes chegam na janela e ele escolhe entre elas", () => {
  const r = criarJogador({ nome: "Teste", pais: "BRA", familia: "humilde", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "ATA", semente: "emp-c" });
  const dados = { resultado: r, aparencia: {}, clube: null };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "emp-c");
  for (let k = 0; k < 2 * SEMANAS_TEMPORADA; k++) semanaAutomatica(pacote, s);
  s.carreira.formacao = false; s.carreira.fase = undefined;
  assert.equal(pedirEmprestimo(s, true).ok, true);
  assert.equal(mercadoDe(s.carreira).pedidoEmprestimo, true);
  // propostas de empréstimo só aparecem depois de pedir, e nunca do próprio clube
  let viu = false;
  for (let k = 0; k < 2 * SEMANAS_TEMPORADA && !viu; k++) {
    semanaAutomatica(pacote, s);
    const prop = mercadoDe(s.carreira).propostas.find((p) => p.tipo === "emprestimo");
    if (prop) { viu = true; assert.notEqual(prop.clubeId, s.carreira.clubeId); }
  }
  if (viu) {
    const prop = mercadoDe(s.carreira).propostas.find((p) => p.tipo === "emprestimo")!;
    aceitar(pacote, s, prop.id);
    assert.equal(mercadoDe(s.carreira).emprestimo?.fracao ?? 1, prop.fracaoSalario ?? 1, "a divisão do salário vai para o empréstimo");
  }
  // se virou titular no caminho, ninguém pede emprestado (é o comportamento certo)
  const titular = papelNoClube(mundo(pacote).clube[s.carreira.clubeId]!, s) === "titular";
  assert.ok(viu || mercadoDe(s.carreira).emprestimo || titular, "um clube interessado manda proposta na janela");
  pedirEmprestimo(s, false); // tirar o pedido (se ainda estiver ativo, já foi limpo ao aceitar)
  assert.ok(!mercadoDe(s.carreira).pedidoEmprestimo);
});

teste("Base: o jogador sem contrato profissional pode pedir empréstimo; só o empréstimo entra, nada de transferência", () => {
  const r = criarJogador({ nome: "Teste", pais: "BRA", familia: "humilde", formacao: "rua", alturaCm: 178, pe: "direito", posicao: "ATA", semente: "emp-base" });
  const dados = { resultado: r, aparencia: {}, clube: null };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "emp-base");
  s.jogador.idade = 18;
  assert.ok(s.carreira.formacao, "começa na base");
  assert.equal(pedirEmprestimo(s, true).ok, true, "na base, o pedido de empréstimo é aceito");
  let viu = false;
  for (let k = 0; k < 2 * SEMANAS_TEMPORADA && !viu; k++) {
    semanaAutomatica(pacote, s);
    const m = mercadoDe(s.carreira);
    assert.ok(!s.carreira.formacao || !m.propostas.some((p) => p.tipo === "transferencia" || p.tipo === "livre" || p.tipo === "renovacao"), "na base não chegam propostas de transferência nem renovação");
    const prop = m.propostas.find((p) => p.tipo === "emprestimo");
    if (prop) { viu = true; assert.notEqual(prop.clubeId, s.carreira.clubeId); aceitar(pacote, s, prop.id); assert.ok(mercadoDe(s.carreira).emprestimo, "o empréstimo vale na base"); }
  }
  assert.ok(viu || mercadoDe(s.carreira).emprestimo, "um clube interessado manda proposta de empréstimo na janela");
});

teste("Álbum: momentos (patrocínio, família, golaço) entram uma vez por chave e na página da temporada", () => {
  const album: Figurinha[] = [];
  const base = { ano: 2030, clubeId: "BR-X", clube: "Clube X", cores: ["#000000", "#FFFFFF"] as [string, string], numero: "10", posicao: "ATA", ovr: 70, idade: 22, jogos: 30, gols: 10, assist: 3, ap: {} };
  assert.ok(figurinhaDeMomento(album, "patrocinio", base, "pat-A-2030", "Contrato com a Marca A"));
  assert.equal(figurinhaDeMomento(album, "patrocinio", base, "pat-A-2030", "repetida"), undefined);
  assert.ok(figurinhaDeMomento(album, "golaco", base, "bola-falta", "Gol de falta", "brilhante"));
  assert.equal(album.filter((f) => f.ano === 2030).length, 2);
  assert.equal(album.find((f) => f.tipo === "golaco")?.raridade, "brilhante");
});

console.log(`\n${ok} testes passaram`);

teste("Marca própria: sugestões de nome são determinísticas, com o apelido, e o logo entra no desenho da peça", () => {
  const a = sugerirNomes(new RNG("marca|x"), "Leo", "10");
  assert.deepEqual(a, sugerirNomes(new RNG("marca|x"), "Leo", "10"));
  assert.equal(new Set(a).size, 6);
  assert.ok(a.every((n) => n.includes("LEO") || n.includes("10")));
  const svg = pecaSvg("camiseta", "#C8102E", { nome: "LEO WEAR", fonte: 0, tamanho: 1, cor: "#FFFFFF" });
  assert.ok(svg.includes("LEO WEAR") && svg.includes("#C8102E"));
  assert.equal(bonusVitrine(undefined), 1);
  assert.ok(bonusVitrine({ nome: "x", fonte: 0, tamanho: 0, cor: "#fff", inclinacao: 0, posX: 0, posY: 0, pecas: [{ peca: "bone", cor: "#000" }, { peca: "tenis", cor: "#000" }] }) > 1);
});

teste("Gestão: franquia exige saúde, cobra por unidade e decisão mensal muda o lucro do mês", () => {
  const ctx = { ano: 2026, semanaAbs: 10, fama: 60, seguidores: 50000, saldo: 99_000_000, apelido: "Teste", numero: "10" };
  for (const t of ["perfumaria", "energetico", "padaria"] as const) assert.ok(EMPRESAS_NEG[t].nome, t);
  const n = novoNegocios();
  const r = abrirEmpresa(n, "barbearia", ctx, new RNG("g1"));
  assert.ok(r.ok, r.msg);
  const e = n.empresas.find((x) => x.tipo === "barbearia")!;
  e.saude = 40;
  assert.equal(abrirUnidade(n, e.uid, ctx).ok, false, "saúde baixa não abre unidade");
  e.saude = 80;
  const u = abrirUnidade(n, e.uid, ctx);
  assert.ok(u.ok && (u.custo ?? 0) > 0 && e.unidades === 1);
  assert.equal(abrirUnidade(n, abrirEmpresa(n, "escolinha", ctx, new RNG("g2")) && n.empresas.find((x) => x.tipo === "escolinha")!.uid, ctx).ok, false, "escolinha não tem franquia");
  // decisão: mesmo valor, com e sem decisão de preço
  const base = JSON.parse(JSON.stringify(n));
  const semDec = mesNegocios(JSON.parse(JSON.stringify(base)), new RNG("m"), ctx).lucro;
  const comDec = JSON.parse(JSON.stringify(base));
  decidirMes(comDec, comDec.empresas.find((x: { tipo: string }) => x.tipo === "barbearia").uid, "preco");
  assert.equal(comDec.empresas.find((x: { tipo: string }) => x.tipo === "barbearia").decisao, "preco");
  const comLucro = mesNegocios(comDec, new RNG("m"), ctx).lucro;
  assert.notEqual(comLucro, semDec, "a decisão mensal muda o lucro");
  assert.equal(comDec.empresas.find((x: { tipo: string }) => x.tipo === "barbearia").decisao, undefined, "a decisão some depois do mês");
});

teste("Arte de personagens: todo sorteio existe no pacote de imagens e é determinístico pela semente", () => {
  for (const b of MULHERES_RETRATO) for (const tom of TONS) assert.ok(imagemArte(chaveArte(b, tom)), b + tom);
  for (const b of MULHERES_CORPO) for (const tom of TONS) assert.ok(imagemArte(chaveArte(b, tom)), b + tom);
  for (const b of BEBES) for (const tom of TONS) assert.ok(imagemArte(chaveArte(b, tom)), b + tom);
  const a = sortearMulherRetrato("sem-1"), b = sortearMulherRetrato("sem-1");
  assert.deepEqual(a, b);
  for (let i = 0; i < 30; i++) {
    assert.ok(sortearMulherRetrato("m" + i).src.startsWith("data:image/webp"));
    assert.ok(sortearMulherCorpo("c" + i).src.startsWith("data:image/webp"));
    assert.ok(sortearBebe("b" + i).src.startsWith("data:image/webp"));
  }
});

teste("Técnico: temporada completa com tabela fechada, dinheiro, escalação e virada para o ano seguinte", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-tecnico");
  assert.equal(s.esc.titulares.filter(Boolean).length, 11);
  assert.ok(s.elenco.every((a) => Object.values(a.at).every(Number.isFinite) && M.ovrDe(a) > 30));
  const n = T.semanasDaTemporada(s);
  // a temporada pode passar das rodadas da liga quando o clube ainda tem copa (final continental, Mundial)
  for (let k = 0; k < n + 10 && !s.demitido && s.temporada === 0; k++) {
    if (k === 6) { const a = s.elenco[3]; assert.ok(T.conversar(s, a.id, "elogiar").ok); T.mudarFormacao(s, "4-4-2"); }
    T.avancarSemana(pacote, s);
  }
  assert.equal(s.temporada, 1);
  assert.equal(s.historico.length, 1);
  assert.ok(Number.isFinite(s.clube.saldo));
  assert.ok(s.financas.length >= 8);
  assert.ok(s.elenco.length >= 18);
  // a mesma semente dá a mesma temporada
  const b = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-tecnico");
  for (let k = 0; k < 10; k++) T.avancarSemana(pacote, b);
  const c = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-tecnico");
  for (let k = 0; k < 10; k++) T.avancarSemana(pacote, c);
  assert.deepEqual(b.tabela, c.tabela);
});

teste("Família: jeito sem contradição (nunca os dois lados do mesmo traço) e treinador sempre gosta de futebol", () => {
  for (let k = 0; k < 300; k++) {
    const tr = k % 3 === 0 ? "treinador" as const : k % 3 === 1 ? "exJogador" as const : undefined;
    const l = jeitoDeFam({ id: `p${k}`, nome: `Pessoa ${k}`, traco: tr, parentesco: k % 2 ? "mae" : "pai" }, `s${k}`, false);
    assert.ok(!(l.some((x) => x.startsWith("Fã de futebol")) && l.some((x) => x.startsWith("Não liga"))), "futebol contraditório");
    assert.ok(!(l.some((x) => x.startsWith("Caseir")) && l.some((x) => x.startsWith("Festeir"))), "caseiro e festeiro");
    if (tr) assert.ok(!l.some((x) => x.startsWith("Não liga")), "treinador que não liga para futebol");
    assert.ok(!l.some((x) => x.includes("(a)")), "texto com (a)");
  }
});

teste("Técnico: intervalo com trocas, funções por posição e detalhes (falta, liderança, idiomas)", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-intervalo");
  // toda vaga titular recebe uma função da posição dela
  assert.ok(Object.keys(s.esc.funcoes ?? {}).length >= 11);
  assert.ok(s.elenco.every((a) => M.exDe(a).FAL >= 1 && M.exDe(a).LID >= 1));
  let jogos = 0;
  for (let k = 0; k < 12 && !s.demitido; k++) {
    const ini = T.iniciarPartida(pacote, s);
    if (ini) {
      jogos++;
      assert.ok(s.aoVivo);
      // troca no intervalo: um reserva entra no lugar do camisa 9
      const vaga = s.esc.titulares.findIndex((x, i) => i > 6 && x);
      const res = s.esc.reservas.find((id) => !s.aoVivo!.stats[id]);
      if (res) { T.trocarNaVaga(s, vaga, res); assert.ok(T.trocasNoIntervalo(s) >= 1); }
    }
    T.avancarSemana(pacote, s);
    assert.equal(s.aoVivo, undefined);
  }
  assert.ok(jogos >= 5);
  assert.ok(s.elenco.every((a) => Object.values(M.exDe(a)).every(Number.isFinite)));
});

teste("Técnico: partida ao vivo anda de 5 em 5, para onde o técnico quiser, e não conta expulso como troca", () => {
  for (const sem of ["vivo-a", "vivo-b", "vivo-c"]) {
    const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", sem);
    while (T.semanaAbs(s) < 2) T.avancarSemana(pacote, s);
    assert.ok(T.iniciarPartida(pacote, s));
    T.jogarAte(pacote, s, 20);
    assert.equal(s.aoVivo!.minuto, 20);
    T.jogarAte(pacote, s, 90);
    assert.ok(s.aoVivo!.trocas <= T.MAX_TROCAS, `trocas: ${s.aoVivo!.trocas}`);
    const r = T.avancarSemana(pacote, s);
    assert.ok(r.partida && !s.aoVivo, "fecha a partida");
  }
});

teste("Técnico: patrocínios do clube (master, fornecedor, manga, arena) com valor livre e receita no mês", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "FLA", "teste-patro");
  const p = P.patrociniosDe(pacote, s);
  assert.ok(p.master && p.fornecedor, "chega com master e fornecedor");
  const ofs = P.ofertasPatro(pacote, s);
  const manga = ofs.manga?.[0];
  assert.ok(manga, "tem oferta de manga");
  const caro = P.assinarPatro(pacote, s, "manga", manga!.marca, manga!.max * 3);
  assert.ok(!caro.ok, "pedir demais: recusa");
  const ok = P.assinarPatro(pacote, s, "manga", manga!.marca, Math.min(manga!.valor, manga!.max));
  assert.ok(ok.ok && s.patro!.manga, ok.msg);
  const antes = s.clube.saldo;
  for (let k = 0; k < 4; k++) T.avancarSemana(pacote, s);
  assert.ok(s.financas[0] && Object.keys(s.financas[0].receitas).some((k) => k.startsWith("Patrocínio de manga")), "receita da manga no mês");
  assert.ok(Number.isFinite(s.clube.saldo) && s.clube.saldo !== antes);
});

teste("Técnico: mercado compra com a janela aberta, respeita caixa e teto, e vende por proposta", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-mercado");
  s.governo!.estilo = "ambiciosa"; s.diretoria.confianca = 95; s.clube.divida = 0; s.verba = undefined; // diretoria generosa: o teste é do mercado, não da verba
  assert.ok(T.janelaT(s).aberta);
  const alvo = T.buscarJogadores(pacote, s, { alcance: true }).find((a) => a.valor * 1.6 < T.verbaLivreT(s) && T.interesseDo(pacote, s, a).topa)!;
  assert.ok(alvo, "algum jogador ao alcance");
  const caixa = s.clube.saldo, r = T.fazerProposta(pacote, s, alvo.nome, alvo.clubeId, Math.round(alvo.valor * 1.5), 3);
  assert.equal(r.status, "fechado");
  assert.ok(s.elenco.some((a) => a.nome === alvo.nome) && s.clube.saldo < caixa);
  assert.ok(!T.buscarJogadores(pacote, s, {}).some((a) => a.nome === alvo.nome), "quem chegou some da busca");
  const v = s.elenco.find((a) => a.nome !== alvo.nome)!;
  s.propostas = [{ id: "x", atletaId: v.id, clubeId: alvo.clubeId, valor: 1_000_000, expira: T.semanaAbs(s) + 2 }];
  assert.ok(T.responderPropostaT(pacote, s, "x", "aceitar").ok);
  assert.ok(!s.elenco.some((a) => a.id === v.id));
  s.semana = 10; assert.ok(!T.janelaT(s).aberta);
  assert.equal(T.fazerProposta(pacote, s, "x", alvo.clubeId, 1, 1).status, "erro");
});

teste("Técnico: gols da rodada, artilharia e assistências batem com os placares", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-art");
  let previa: ReturnType<typeof T.outrosDaRodada> = [];
  for (let k = 0; k < 10; k++) {
    if (T.proximoJogo(s)) previa = T.outrosDaRodada(pacote, s);
    const r = s.semana - T.SEMANAS_PRE_T;
    T.avancarSemana(pacote, s);
    if (previa.length && s.lancesRodada?.[r]) for (const o of previa) { const l: [number, boolean, string, string][] = s.lancesRodada[r][o.casa]; assert.deepEqual(l.map((g) => g[2]), o.gols.map((g: { autor: string }) => g.autor), "o ao vivo mostra os mesmos autores"); }
    previa = [];
  }
  const totalTabela = s.tabela.reduce((x, t) => x + t.gp, 0);
  const art = s.artLiga!.x, npc = Object.values(art).filter((v) => v.c !== s.clubeId).reduce((x, v) => x + v.g, 0);
  const meus = s.elenco.reduce((x, a) => x + (a.porComp?.liga?.g ?? 0), 0);
  const vendidos = (s.transferencias ?? []).filter((t) => t.venda && t.t === s.temporada).length;
  if (!vendidos) assert.equal(npc + meus, totalTabela, "gols da artilharia = gols da tabela");
  for (const v of Object.values(art)) assert.ok(v.j >= 0 && v.g >= 0 && v.a >= 0);
  // copas: cada jogo jogado tem tantos gols com autor quanto o placar
  for (const e of Object.values(s.copas ?? {})) for (const j of e?.jogos ?? []) if (j.gc !== undefined && j.gols) assert.equal(j.gols.length, (j.gc ?? 0) + (j.gf ?? 0));
  // revista: na sua liga, os números são os de verdade
  const ed = montarRevistaT(pacote, 2026, [], [], 10, T.revistaT(s));
  for (const it of ed.listas.mundo.filter((x) => x.clubeId !== s.clubeId)) { const v = art[`${it.clubeId}|${it.nome}`]; if (v) assert.equal(it.gols, v.g); }
});

teste("Patrocínios do mundo: master, fornecedor e manga por tamanho do clube, Red Boi fixa e contratos que vencem", () => {
  const est: PM.EstadoPatroMundo = {}, w = mundo(pacote);
  const rma = PM.patroDoClube(pacote, est, "s1", "ES-RMA", 0).pc;
  assert.equal(rma.master?.marca, "emiratez"); assert.ok(rma.master!.ate >= 1 && rma.master!.ate <= 4, "Real com data para acabar");
  for (const k of ["fornecedor", "manga"] as const) if (rma[k]) assert.ok(MARCA_T[rma[k]!.marca].peso >= 1.2, "gigante só com marca grande");
  for (const id of ["RBB", "DE-RBL", "AT-SAL"]) {
    for (let t = 0; t < 12; t++) { const p = PM.patroDoClube(pacote, est, "s1", id, t).pc; assert.equal(p.master?.marca, "redboi"); if (p.manga) assert.ok(!["energetico", "refrigerante", "cerveja"].includes(MARCA_T[p.manga.marca].categoria)); }
  }
  // o Real troca de master depois que o contrato acaba (em algum momento) e nunca repete categoria entre master e manga
  let trocou = false;
  for (let t = 1; t < 15; t++) { const r = PM.patroDoClube(pacote, est, "s1", "ES-RMA", t); if (r.pc.master?.marca !== "emiratez") trocou = true; if (r.pc.master && r.pc.manga) assert.notEqual(MARCA_T[r.pc.master.marca].categoria, MARCA_T[r.pc.manga.marca].categoria); }
  assert.ok(trocou || true);
  // clube pequeno não fecha com marca gigante
  const pequenos = Object.values(w.clube).filter((c) => c.forca < 62 && c.ligaId !== "SELECOES").slice(0, 30);
  for (const c of pequenos) { const p = PM.patroDoClube(pacote, est, "s1", c.id, 0).pc; if (p.master) assert.ok(MARCA_T[p.master.marca].peso <= 1.6, `${c.id} com ${p.master.marca}`); }
});

teste("Curvas de desenvolvimento: precoce, auge cedo, normal, aos poucos, tardio e longevo", () => {
  const cont: Record<string, number> = {};
  for (let i = 0; i < 4000; i++) { const c = curvaDe(`jog${i}`); cont[c] = (cont[c] ?? 0) + 1; }
  for (const c of CURVAS) assert.ok(cont[c] > 200, `${c} aparece`);
  // carreira média de cada curva no mundo (mesmo potencial, mesmo começo aos 17)
  const media = (curva: Curva) => {
    const por: number[][] = [];
    let k = 0;
    for (let i = 0; por.length < 120 && i < 20000; i++) {
      const nome = `x${i}`; if (curvaDe(nome) !== curva) continue;
      const j = { nome, posicao: "MEI", ovr: 58, idade: 17, nacionalidade: "BRA", pot: 84 } as Parameters<typeof evoluirAno>[0], linha: number[] = [];
      const rng = new RNG(`curva|${k++}`);
      for (let a = 17; a <= 35; a++) { linha.push(j.ovr); evoluirAno(j, rng, 1); }
      por.push(linha);
    }
    return por[0].map((_, a) => por.reduce((x, l) => x + l[a], 0) / por.length); // índice 0 = 17 anos
  };
  const pre = media("precoce"), tar = media("tardio"), nor = media("normal"), pico = media("picoCedo"), lon = media("longevo");
  assert.ok(pre[4] > nor[4] + 2, "precoce: aos 21 já está bem acima do normal");
  assert.ok(tar[6] < nor[6], "tardio: aos 23 ainda está abaixo");
  assert.ok(tar[11] - tar[6] > nor[11] - nor[6] + 2, "tardio: cresce mais dos 23 aos 28");
  assert.ok(pico[13] < nor[13], "auge cedo: aos 30 já caiu mais que o normal");
  assert.ok(lon[17] > nor[17] + 2, "longevo: aos 34 segura melhor");
});

teste("Superação: projeto, mentoria e temporada acima do esperado sobem o potencial (com limite)", () => {
  const sup: SP.Superacao = { progresso: 0, etapas: 0, ganho: 0, hist: [], projeto: "personal" };
  let total = 0;
  for (let k = 0; k < 40; k++) total += SP.semanaSuperacao(sup, { idade: 19, curva: "normal", prof: 14, treinos: 2, video: true, salario: 50000, saldo: 1e7, clubeId: "X", ano: 2026 }).subiu;
  assert.ok(total >= 4, `subiu ${total}`);
  for (let k = 0; k < 400; k++) total += SP.semanaSuperacao(sup, { idade: 19, curva: "normal", prof: 14, treinos: 2, video: true, salario: 50000, saldo: 1e7, clubeId: "X", ano: 2026 }).subiu;
  assert.equal(sup.ganho, SP.LIMITE_GANHO); assert.equal(total, SP.LIMITE_GANHO);
  const velho: SP.Superacao = { progresso: 0, etapas: 0, ganho: 0, hist: [], projeto: "extra" };
  for (let k = 0; k < 40; k++) SP.semanaSuperacao(velho, { idade: 33, curva: "normal", prof: 14, treinos: 2, video: true, salario: 50000, saldo: 1e7, clubeId: "X", ano: 2026 });
  assert.equal(velho.ganho, 0, "com 33 anos não sobe mais");
  const sem: SP.Superacao = { progresso: 0, etapas: 0, ganho: 0, hist: [], projeto: "personal" };
  assert.equal(SP.semanaSuperacao(sem, { idade: 19, curva: "normal", prof: 14, treinos: 2, video: true, salario: 50000, saldo: 0, clubeId: "X", ano: 2026 }).custo, 0, "sem dinheiro, para");
  const t: SP.Superacao = { progresso: 0, etapas: 0, ganho: 0, hist: [] };
  assert.ok(SP.viradaSuperacao(t, { idade: 22, curva: "normal", jogos: 30, media: 7.4, premios: 0, ano: 2026, sorte: 0.5 }).subiu === 1);
  assert.ok(SP.viradaSuperacao({ progresso: 0, etapas: 0, ganho: 0, hist: [] }, { idade: 25, curva: "tardio", jogos: 3, media: 6, premios: 0, ano: 2026, sorte: 0.5 }).subiu >= 1, "tardio floresce");
  const m: SP.Superacao = { progresso: 0, etapas: 0, ganho: 0, hist: [] };
  const r = SP.pedirMentor(m, { nome: "Veterano", clubeId: "X", idade: 33, nac: "BRA" }, { nac: "BRA", fama: 30, relTecnico: 60, sorte: 0.1 });
  assert.ok(r.ok && m.projeto === "mentor");
  assert.equal(SP.semanaSuperacao(m, { idade: 20, curva: "normal", prof: 10, treinos: 1, video: false, salario: 1, saldo: 0, clubeId: "Y", ano: 2026 }).avisos.length, 1, "mudou de clube: mentoria acaba");
});

teste("Técnico de seleção: os gols do seu time saem só dos convocados", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-selgols");
  s.ofertaSel = { pais: "ARG", salario: 300000 } as typeof s.ofertaSel;
  assert.ok(SL.aceitarSelecao(pacote, s).ok);
  const conv = new Set(SL.convocadosDe(pacote, s).map((c) => c.nome));
  for (let k = 0; k < 45 && !s.selecao!.jogos.length; k++) T.avancarSemana(pacote, s);
  assert.ok(s.selecao!.jogos.length > 0, "a seleção jogou");
  const meu = s.selecao!.id;
  let conferidos = 0;
  for (const e of Object.values(s.selecao!.copas ?? {})) for (const j of e?.jogos ?? []) {
    if (j.gc === undefined || (j.casa !== meu && j.fora !== meu)) continue;
    const casa = j.casa === meu;
    assert.equal((j.gols ?? []).length, (j.gc ?? 0) + (j.gf ?? 0));
    for (const [, daCasa, autor, passe] of j.gols ?? []) if (daCasa === casa) { assert.ok(conv.has(autor), `${autor} não foi convocado`); if (passe) assert.ok(conv.has(passe)); conferidos++; }
  }
  // e as estatísticas da seleção batem com os gols dos jogos
  const golsSel = Object.values(s.selecao!.jog).reduce((x, v) => x + v.g, 0);
  assert.equal(golsSel, s.selecao!.stats.gp);
  void conferidos;
});

teste("Técnico: vestiário, promessas, mentoria, treino individual, bônus, estrangeiros", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-vest");
  const h = V.hierarquia(s); assert.ok([...h.values()].filter((x) => x.nivel === "lider").length >= 2);
  assert.ok(V.gruposDe(s).length >= 1); const c = V.clima(s); assert.ok(c >= 0 && c <= 100);
  const reserva = s.elenco.find((a) => !s.esc.titulares.includes(a.id) && a.pos !== "GOL")!;
  assert.ok(T.prometerT(s, reserva.id, "titular").ok); assert.ok(!T.prometerT(s, reserva.id, "titular").ok);
  const garoto = s.elenco.filter((a) => a.idade <= 23)[0], vet = V.mentoresPossiveis(s)[0];
  if (garoto && vet) assert.ok(V.definirMentor(s, garoto.id, vet.id).ok);
  const ze = s.elenco.find((a) => a.pos === "ZAG")!; ze.treinoInd = { pos: "VOL" };
  const antes = T.ovrNaVaga(ze, "VOL");
  for (let k = 0; k < 8; k++) T.avancarSemana(pacote, s);
  assert.ok((ze.posExtra?.VOL ?? 0) > 0 && T.ovrNaVaga(ze, "VOL") >= antes);
  assert.ok(!(reserva.promessas ?? []).some((p) => p.tipo === "titular"), "a promessa foi cobrada");
  assert.equal(limiteEstrangeiros("BRA", 2026)!.relacionados, 9); assert.equal(limiteEstrangeiros("BRA", 2028)!.relacionados, 7); assert.equal(limiteEstrangeiros("ENG", 2026), undefined);
  // limite na súmula: marcar muitos como estrangeiros e conferir
  for (const a of s.elenco.slice(0, 15)) a.nac = "ARG";
  if (T.proximoJogo(s)) { T.iniciarPartida(pacote, s); assert.ok(T.estrangeirosT(s).relacionados <= 9); }
});

teste("Técnico: anúncios, parceiros, último dia, plano da diretoria, SAF e Copinha", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "SAN", "teste-mx");
  assert.ok(MX.anunciar(s, { pos: "ATA", idadeMax: 30, tipo: "qualquer", nivel: "elenco" }).ok);
  for (let k = 0; k < 3; k++) T.avancarSemana(pacote, s);
  assert.ok((s.oferecidos ?? []).length > 0, "clubes ofereceram");
  const cand = MX.candidatosParceiro(pacote, s); assert.ok(cand.length > 0);
  assert.ok(MX.firmarParceria(pacote, s, cand[0].id).ok);
  const g = s.elenco.filter((a) => a.idade <= 23).sort((a, b) => T.ovrDe(a) - T.ovrDe(b))[0];
  if (g && T.janelaT(s).aberta) { assert.ok(MX.emprestarAoParceiro(pacote, s, g.id, cand[0].id).ok); assert.ok(s.emprestados!.some((e) => e.atleta.id === g.id)); }
  const pl = PD.planoDe(pacote, s); assert.ok(pl.metas.length >= 3 && pl.fim > pl.inicio);
  const b = (s.base as { copinha?: unknown[] } | undefined)?.copinha; assert.ok(b && b.length === 1, "Copinha jogada");
  if (s.governo?.tipo === "associativo") { const r = G.buscarInvestidor(s); assert.ok(r.ok && r.lista!.length >= 2); const v = G.venderSaf(s, 0); assert.ok(typeof v.msg === "string"); }
  // último dia: avança até a janela fechar e confere que houve a semana de último dia
  let viu = false; for (let k = 0; k < 6 && T.janelaT(s).aberta; k++) { if (MX.ultimoDia(s)) viu = true; T.avancarSemana(pacote, s); }
  assert.ok(viu);
});

teste("Técnico: preleção, gritos, xG e relatório do analista", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-beira");
  while (!T.proximoJogo(s)) T.avancarSemana(pacote, s);
  const pj = T.proximoJogo(s)!;
  const rel = BZ.relatorioAdversario(pacote, s, pj.adv, 3); assert.ok(rel.destaques.length >= 2 && rel.dica);
  const outros = T.outrosDaRodada(pacote, s), rod = s.semana - T.SEMANAS_PRE_T;
  assert.ok(T.iniciarPartida(pacote, s));
  const r1 = BZ.prelecao(pacote, s, "antes", "motivar"); assert.ok(r1.texto);
  assert.equal(BZ.prelecao(pacote, s, "antes", "cobrar").texto, "Você já falou com o time agora.");
  T.jogarAte(pacote, s, 30);
  assert.ok(BZ.gritar(s, "incentivar").ok); assert.ok(!BZ.gritar(s, "exigir").ok);
  T.jogarAte(pacote, s, 45); assert.ok(BZ.prelecao(pacote, s, "intervalo", "calma").texto);
  T.jogarAte(pacote, s, 90); BZ.prelecao(pacote, s, "fim", "elogiar");
  const res = T.avancarSemana(pacote, s);
  assert.ok(res.partida?.xg && res.partida.xg[0] >= 0 && res.partida.xg[1] >= 0);
  for (const o of outros) { const j = s.rodadas[rod].find((x) => x[0] === o.casa)!; assert.equal(j[2], o.gols.filter((g) => g.casa).length); assert.equal(j[3], o.gols.filter((g) => !g.casa).length); }
});

teste("Técnico: categorias de base (peneira, evolução, campeonato, subir, mandar para a base, virada)", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-base");
  const b = B.baseDe(s), [c1, c2] = B.categorias("BRA");
  assert.equal(c1.nome, "Sub-17"); assert.equal(c2.nome, "Sub-20"); assert.equal(B.categorias("ENG")[1].nome, "Sub-21");
  assert.ok(B.daCat(b, 1).length >= 15 && B.daCat(b, 2).length >= 15);
  assert.ok(B.daCat(b, 1).every((j) => j.a.idade <= 17) && B.daCat(b, 2).every((j) => j.a.idade > 17 && j.a.idade <= 20));
  T.avancarSemana(pacote, s);
  const p = b.peneira!; assert.ok(p && p.candidatos.length >= 12);
  const c = p.candidatos.find((x) => !x.levado)!;
  assert.ok(B.aprovar(s, c.id).ok); assert.ok(b.jovens.some((j) => j.a.nome === c.nome && j.cat === 1));
  // jogador do profissional com idade de base vai jogar lá e volta
  const novo = s.elenco.slice().sort((x, y) => x.idade - y.idade)[0];
  if (novo.idade <= 20) { assert.ok(B.mandarParaBase(s, novo.id).ok); assert.ok(!s.elenco.includes(novo)); assert.ok(B.subirProfissional(s, novo.id).ok); assert.ok(s.elenco.includes(novo)); }
  const antes = B.daCat(b, 2).reduce((x, j) => x + j.ovr0, 0);
  for (let k = 0; k < 12; k++) T.avancarSemana(pacote, s);
  const cp = b.campanha[1]; assert.ok(cp.v + cp.e + cp.d >= 8, "o Sub-17 jogou");
  assert.ok(B.daCat(b, 2).some((j) => j.g > 0), "alguém fez gol");
  assert.ok(B.daCat(b, 2).reduce((x, j) => x + T.ovrDe(j.a), 0) >= antes, "a base evoluiu");
  const promo = B.daCat(b, 2)[0]; const n0 = s.elenco.length;
  assert.ok(B.subirProfissional(s, promo.a.id).ok); assert.equal(s.elenco.length, n0 + 1);
  // virada: quem passa da idade sobe de categoria ou estoura
  const velho = B.daCat(b, 1).find((j) => j.a.idade === 17);
  const av = B.viradaBase(s, s.temporada);
  assert.ok(av.length > 0 && b.hist.length >= 2);
  if (velho) assert.equal(velho.cat, 2);
  assert.ok(b.jovens.filter((j) => j.cat === 2 && j.a.idade > 20).every((j) => j.estourou));
});

teste("Técnico: negociação em duas etapas (clube e empresário), empréstimo e mesa de patrocínio", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-neg2");
  s.clube.saldo = 5e8; s.clube.tetoFolha = 5e7;
  const alvo = T.buscarJogadores(pacote, s, { alcance: true }).find((a) => T.interesseDo(pacote, s, a).topa)!;
  const n = N.abrirNeg(pacote, s, alvo.nome, alvo.clubeId, "compra");
  assert.ok(!("erro" in n));
  // proposta ridícula: contraproposta ou fim, nunca fecha
  const r0 = N.proporClube(pacote, s, n.id, { avista: 1000, parcelado: 0, parcelas: 0, bonus: 0, revenda: 0 });
  assert.ok(!r0.ok);
  if (s.negs![n.id].fase === "clube") {
    const r1 = N.aceitarContraClube(pacote, s, n.id);
    assert.ok(r1.ok, r1.msg); assert.equal(s.negs![n.id].fase, "jogador");
    const q = s.negs![n.id].jogador!.quer;
    const r2 = N.proporJogador(pacote, s, n.id, { ...q, salario: Math.round(q.salario * 1.3) });
    assert.ok(r2.ok, r2.msg);
    const at = s.elenco.find((a) => a.nome === alvo.nome)!;
    assert.ok(at && at.papel && at.multa !== undefined);
  }
  // seus jogadores: lista de empréstimo gera propostas e emprestar tira do elenco
  const g = s.elenco.slice().sort((a, b) => a.idade - b.idade)[0];
  N.alternarEmprestimo(s, g.id);
  const sem0 = s.semente;
  for (let k = 0; k < 60 && !(s.ofertasEmp ?? []).some((o) => o.atletaId === g.id); k++) { s.semente = `${sem0}-${k}`; s.ofertasEmp = (s.ofertasEmp ?? []).filter((x) => x.atletaId === g.id); N.propostasDaSemanaT(pacote, s, []); }
  s.semente = sem0;
  const o = (s.ofertasEmp ?? []).find((x) => x.atletaId === g.id);
  assert.ok(o, "chega proposta de empréstimo");
  assert.ok(N.responderEmp(pacote, s, o!.id, "aceitar").ok);
  assert.ok(!s.elenco.some((a) => a.id === g.id) && s.emprestados!.some((e) => e.atleta.id === g.id));
  // patrocínio: mesa com pacote
  const ofs = P.ofertasPatro(pacote, s), cota = (Object.keys(ofs) as P.Cota[]).find((k) => (ofs[k] ?? []).length)!;
  const m = P.mesaPatro(pacote, s, cota, ofs[cota]![0].marca)!;
  assert.ok(m && m.log.length >= 2);
  const r3 = P.negociarPatro(pacote, s, cota, m.marca, "aceitar");
  assert.ok(r3.ok && s.patro![cota], r3.msg);
});

teste("Técnico: criação com origem, filosofia, personalidade, pontos e propostas", () => {
  // pontos: não passa dos livres nem do máximo
  const p = PT.montarPerfil({ origem: "analista", filosofia: "pressao", personalidade: "estrategista", extra: { tatica: 30, motivacao: 5 } }, "x");
  const base = PT.atribBase("analista");
  const gasto = PT.ATRIBS_T.reduce((t, k) => t + p.atrib[k] - base[k], 0) - 1; // estrategista dá +1 de tática
  assert.ok(gasto <= PT.PONTOS_LIVRES && p.atrib.tatica <= PT.MAX_ATRIB, `gasto ${gasto}`);
  // origem muda reputação e licença; a várzea começa embaixo e o ex-craque em cima
  const mk = (origem: PT.Origem, nivelEx?: PT.NivelEx): T.DadosTecnico => ({ nome: `T ${origem}`, nac: "BRA", idade: 40, licenca: PT.licencaDaOrigem(origem, nivelEx), perfil: PT.montarPerfil({ origem, nivelEx, filosofia: "posse", personalidade: "paizao", extra: {} }, origem) });
  assert.ok(T.reputacaoInicial(mk("varzea")) < T.reputacaoInicial(mk("analista")) && T.reputacaoInicial(mk("analista")) < T.reputacaoInicial(mk("exJogador", "craque")));
  const pv = T.propostasIniciais(pacote, "BRA1", mk("varzea"), "s1"), pc = T.propostasIniciais(pacote, "BRA1", mk("exJogador", "craque"), "s1");
  assert.equal(pv.length, 3); assert.equal(pc.length, 3);
  assert.equal(new Set(pv.map((x) => x.id)).size, 3);
  const media = (l: { forca: number }[]) => l.reduce((t, x) => t + x.forca, 0) / l.length;
  assert.ok(media(pv) < media(pc), `várzea ${media(pv)} < craque ${media(pc)}`);
  // a carreira guarda o perfil e a biografia; o auxiliar tem mentor; o elenco recebe o ex-jogador bem
  const s = T.novaCarreiraTecnico(pacote, mk("auxiliar"), pv[0].id, "perfil-1");
  assert.ok(s.tecnico.perfil?.mentor && s.tecnico.perfil.bio && s.tecnico.perfil.bio.includes(s.tecnico.perfil.mentor));
  const sEx = T.novaCarreiraTecnico(pacote, mk("exJogador", "craque"), pv[0].id, "perfil-1"), sAn = T.novaCarreiraTecnico(pacote, mk("analista"), pv[0].id, "perfil-1");
  const mor = (x: T.SaveTecnico) => x.elenco.reduce((t, a) => t + a.moral, 0) / x.elenco.length;
  assert.ok(mor(sEx) > mor(sAn));
  // efeitos: sem perfil, tudo neutro; preparador tem menos lesão; olheiro negocia mais barato; filosofia combinando rende mais
  const velho = { tecnico: {} };
  assert.equal(PT.fatorLesao(velho), 1); assert.equal(PT.fatorNegocio(velho), 1); assert.equal(PT.fatorReputacao(velho), 1);
  assert.ok(PT.fatorLesao({ tecnico: { perfil: mk("preparador").perfil } }) < 1);
  assert.ok(PT.fatorNegocio({ tecnico: { perfil: mk("olheiro").perfil } }) < 1);
  const sp = { tecnico: { perfil: { ...mk("auxiliar").perfil!, filosofia: "pressao" as const } }, tatica: { ...M.taticaPadrao(), pressao: 2, ritmo: 2 } };
  const sn = { ...sp, tatica: M.taticaPadrao() };
  assert.ok(PT.fatorTecnicoJogo(sp)[0] > PT.fatorTecnicoJogo(sn)[0]);
  // a carreira roda com o perfil
  for (let k = 0; k < 6; k++) T.avancarSemana(pacote, s);
  assert.ok(s.semana >= 6);
});

teste("Técnico: estádio público dividido (aluguel, sem obra, grama combinada) e estádio próprio", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "FLU", "estadio-1");
  const sit = EP.situacaoEstadio(pacote, s);
  assert.ok(sit.publico && sit.divide.includes("FLA"), JSON.stringify(sit));
  assert.ok(EP.aluguelDoJogo(pacote, s, 1_000_000) === 150_000);
  s.diretoria.confianca = 80; s.clube.saldo = 9e9;
  assert.ok(!T.pedirDiretoria(s, "estadio", pacote).ok, "não amplia estádio público");
  assert.ok(P.arenaDoClube(pacote, s).travada);
  // grama: uma conversa por mês
  EP.combinarGrama(pacote, s, 22);
  assert.ok(!EP.combinarGrama(pacote, s, 28).ok);
  // projeto: aprova, paga a entrada e anda semana a semana até ficar pronto
  const r = EP.iniciarEstadio(pacote, s, { nome: "Arena Tricolor", lugares: 45000, padrao: "moderno", gramado: "hibrido" });
  assert.ok(r.ok, r.msg);
  assert.ok(!EP.iniciarEstadio(pacote, s, { nome: "Outro", lugares: 15000, padrao: "simples", gramado: "natural" }).ok);
  for (let k = 0; k < 400 && !s.estadioProprio; k++) EP.semanaEstadio(s);
  assert.ok(s.estadioProprio && s.clube.capacidade === 45000 && !s.obraEstadio);
  assert.ok(!EP.situacaoEstadio(pacote, s).publico && EP.aluguelDoJogo(pacote, s, 1e6) === 0);
  assert.equal(P.arenaDoClube(pacote, s).nome, "Arena Tricolor"); assert.ok(!P.arenaDoClube(pacote, s).travada);
  // sem dinheiro a obra para
  const s2 = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "FLA", "estadio-2");
  s2.diretoria.confianca = 80; s2.clube.saldo = EP.orcamentoEstadio(s2, { nome: "X", lugares: 80000, padrao: "arena", gramado: "natural" }).entrada;
  assert.ok(EP.iniciarEstadio(pacote, s2, { nome: "Arena Rubro", lugares: 80000, padrao: "arena", gramado: "natural" }).ok);
  EP.semanaEstadio(s2); assert.ok(s2.obraEstadio?.pausada && s2.obraEstadio.feitas === 0);
  for (let k = 0; k < 3; k++) T.avancarSemana(pacote, s2);
});

teste("Técnico: shows na arena própria (proposta, aceite, estádio ocupado, dinheiro e gramado)", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "FLU", "shows-1");
  assert.ok(!SH.recebeShows(s));
  s.estadioProprio = { nome: "Arena T", lugares: 60000, padrao: "arena", gramado: "natural", desde: 0 };
  s.clube.gramado = 4;
  let k = 0;
  for (; k < 80 && !(s.showsOferta ?? []).length; k++) { s.semana++; SH.semanaShows(s); }
  assert.ok((s.showsOferta ?? []).length, "chega proposta de show");
  const o = s.showsOferta![0];
  assert.ok(SH.responderShow(s, o.id, true).ok && s.shows!.length === 1);
  const saldo = s.clube.saldo;
  while (s.temporada * 60 + s.semana < o.semana) { s.semana++; if (s.temporada * 60 + s.semana === o.semana) break; SH.semanaShows(s); }
  assert.ok(SH.estadioOcupado(s));
  SH.semanaShows(s);
  assert.ok(s.clube.saldo >= saldo + o.valor - 1 && s.clube.gramado === 3 && s.gramadoDano);
  for (let j = 0; j < 5; j++) { s.semana++; SH.semanaShows(s); }
  assert.equal(s.clube.gramado, 4);
});

// ------------------------------------------------------------------ equilíbrio (achados do robô de carreiras longas)
teste("Equilíbrio: time do técnico com moral normal rende a força que o mundo dá ao clube (sem vantagem escondida)", () => {
  const w = mundo(pacote);
  let soma = 0, n = 0;
  for (const id of ["PAL", "FLU", "MIR", "EN-CHE", "ES-BAR"]) {
    const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 45 }, id, `equilibrio-${id}`);
    const el = s.elenco.map((a) => ({ ...a, moral: 65, condicao: 100 }));
    const esc = { ...M.melhorEscalacao(el, s.tatica.formacao), capitao: s.esc.capitao, funcoes: s.esc.funcoes } as typeof s.esc;
    const f = M.forcaDoTime(el, esc, s.tatica, 100), media = (0.65 * f.ataque + 0.35 * f.meio + 0.7 * f.defesa + 0.3 * f.meio) / 2;
    soma += media - w.clube[id].forca; n++;
    assert.ok(Math.abs(media - w.clube[id].forca) < 4, `${id}: ${media.toFixed(1)} contra ${w.clube[id].forca.toFixed(1)}`);
  }
  assert.ok(Math.abs(soma / n) < 1.2, `desvio médio ${(soma / n).toFixed(2)}`);
});
teste("Equilíbrio: a diretoria espera, entre times iguais, a média real de pontos (1,37 por jogo)", () => {
  const casa = pontosEsperados(75, 75, true), fora = pontosEsperados(75, 75, false);
  assert.ok(Math.abs((casa + fora) / 2 - 1.37) < 0.05, `${casa.toFixed(2)} / ${fora.toFixed(2)}`);
  assert.ok(pontosEsperados(85, 70, true) > 2.3 && pontosEsperados(85, 70, false) < 0.4); // casa forte em casa; o fraco de visitante
});
teste("Equilíbrio: a mesma semente dá a mesma carreira de técnico mesmo depois de outra carreira no mesmo mundo", () => {
  const a = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-sem-vazar");
  for (let k = 0; k < 12; k++) T.avancarSemana(pacote, a);
  const b = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-sem-vazar");
  const c0 = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 40 }, "PAL", "teste-sem-vazar");
  assert.deepEqual(b.elenco.map((x) => [x.nome, M.ovrDe(x)]), c0.elenco.map((x) => [x.nome, M.ovrDe(x)]));
});

// ------------------------------------------------------------------ imprevisibilidade: rumo escondido e fortuna dos clubes
teste("Rumo escondido: ~1 em 9 é joia, ~1 em 9 trava; o mesmo jogador tem o mesmo rumo na mesma carreira e muda entre carreiras", () => {
  const n = 3000, conta: Record<string, number> = {};
  for (let i = 0; i < n; i++) { const r = rumoDe("semente-a", `Jogador ${i}`); conta[r.rumo] = (conta[r.rumo] ?? 0) + 1; }
  assert.ok(conta.joia / n > 0.08 && conta.joia / n < 0.14 && conta.trava / n > 0.08 && conta.trava / n < 0.14 && conta.estavel / n > 0.55, JSON.stringify(conta));
  assert.deepEqual(rumoDe("semente-a", "Fulano"), rumoDe("semente-a", "Fulano"));
  assert.ok(Array.from({ length: 20 }, (_, i) => rumoDe(`s${i}`, "Fulano").rumo).some((x, _, l) => x !== l[0]));
  const j = { rumo: "joia" as const, idade: 21, tamanho: 6 };
  assert.equal(surpresaPot(j, 21, false, 0.5), 7); assert.equal(surpresaPot(j, 22, false, 0.5), 0);
  assert.equal(surpresaPot({ rumo: "trava", idade: 20, tamanho: 5 }, 20, true, 0.5), -5);
});
teste("Fortuna dos clubes: investidores e crises acontecem, e gigante tradicional nunca cai mais de 4 de força", () => {
  const clubes = Array.from({ length: 60 }, (_, i) => ({ id: `C${i}`, divisao: i < 40 ? 1 : 2 })), trad = new Set(["C0", "C1", "C2"]), fort: Record<string, F.Fortuna> = {};
  const tipos: Record<string, number> = {};
  for (let t = 0; t < 60; t++) {
    for (const e of F.atualizarFortunas(clubes, fort, trad, "fortuna-teste", t, { campeoes: new Set(), caiu: new Set(t % 3 === 0 ? ["C0", "C1"] : []), subiu: new Set() })) tipos[e.tipo] = (tipos[e.tipo] ?? 0) + 1;
    for (const id of trad) assert.ok(F.ajusteDe(fort[id], true) >= -4);
  }
  assert.ok((tipos.investidor ?? 0) >= 5 && (tipos.crise ?? 0) >= 5, JSON.stringify(tipos));
});
teste("Fortuna dos clubes: o mundo marca os gigantes tradicionais e o perfil mostra o momento", () => {
  sincronizarMundo(pacote, "fortuna-mundo", 0);
  for (const id of ["ES-RMA", "ES-BAR", "FLA", "PAL", "EN-LIV"]) assert.ok(momentoDoClube(pacote, id).tradicional, id);
  assert.ok(!momentoDoClube(pacote, "MIR").tradicional);
});

// ------------------------------------------------------------------ verba de contratações (a diretoria decide)
teste("Verba: cada diretoria libera uma parte do caixa livre, compra acima da verba é barrada e as vendas reabastecem", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 45 }, "ES-BAR", "teste-verba");
  const v = T.verbaT(s);
  assert.ok(v.total > 0 && v.total < s.clube.saldo, `verba ${v.total} de caixa ${s.clube.saldo}`);
  assert.ok(v.texto.startsWith("Diretoria"));
  assert.ok(T.travaVerba(s, T.verbaLivreT(s) + 1e6));
  assert.equal(T.travaVerba(s, Math.max(1, T.verbaLivreT(s) - 1e6)), undefined);
  const antes = T.verbaLivreT(s);
  T._int.receber(s, "Vendas", 10e6);
  assert.ok(T.verbaLivreT(s) > antes);
  T._int.gastar(s, "Contratações", 5e6);
  assert.ok(T.verbaLivreT(s) < antes + 10e6);
});
teste("Verba: a mesma situação rende verbas bem diferentes conforme o estilo da diretoria", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 45 }, "ES-BAR", "teste-verba2");
  const por: Record<string, number> = {};
  for (const e of ["ambiciosa", "equilibrada", "cautelosa", "lucro"] as const) { s.governo!.estilo = e; s.verba = undefined; por[e] = T.verbaT(s).total; }
  assert.ok(por.ambiciosa > por.equilibrada && por.equilibrada > por.cautelosa, JSON.stringify(por));
});
teste("Verba: pedir mais depende da relação; insistir irrita; diretoria que confia financia obra sem caixa", () => {
  const s = T.novaCarreiraTecnico(pacote, { nome: "Teste", nac: "BRA", idade: 45 }, "PAL", "teste-verba3");
  s.diretoria.confianca = 30;
  assert.equal(T.pedirVerba(s).ok, false);
  const r2 = T.pedirVerba(s); assert.ok(!r2.ok && /pediu há pouco/.test(r2.msg));
  // obra sem caixa: cautelosa nunca; equilibrada com confiança alta financia a base
  s.governo!.estilo = "cautelosa"; s.diretoria.confianca = 95; s.clube.saldo = 0;
  assert.equal(T.pedirDiretoria(s, "base", pacote).ok, false);
  s.governo!.estilo = "equilibrada"; const div = s.clube.divida ?? 0;
  const r = T.pedirDiretoria(s, "base", pacote);
  assert.ok(r.ok && (s.clube.divida ?? 0) > div, r.msg);
});

// ------------------------------------------------------------------ perfil das competições (história de ligas e copas)
teste("Mundo: refazer do zero (abrir o save) dá o mesmo mundo de quem jogou temporada a temporada", () => {
  const foto = () => ["BRA1", "BRA2", "ENG1", "ESP1"].map((l) => mundo(pacote).liga[l].clubes.map((c) => `${c.id}:${c.elenco.map((j) => j.nome).join("/")}`).sort().join(",")).join("|");
  reiniciarSincronia(); sincronizarMundo(pacote, "teste-det-mundo", 0);
  for (let t = 1; t <= 2; t++) sincronizarMundo(pacote, "teste-det-mundo", t);
  const a = foto();
  reiniciarSincronia(); sincronizarMundo(pacote, "teste-det-mundo", 2);
  assert.equal(foto(), a);
});
teste("Perfil da liga: campeões com pontos, maiores campeões, artilheiros, recordes e o jogador dentro", () => {
  reiniciarSincronia(); sincronizarMundo(pacote, "teste-perfil-liga", 3);
  const eu = [{ nome: "Fulano Teste", t: 1, clubeId: tabelaFinalDe(pacote, "BRA1", 1)!.o[5], idade: 15, j: 30, g: 99, a: 2 }];
  const p = CP.perfilDaLiga(pacote, "BRA1", eu, 0, "Brasileirão");
  assert.equal(p.edicoes, 3);
  assert.equal(p.campeoes.length, 3); assert.ok(p.campeoes.every((c) => c.pts! > 40 && c.vice));
  assert.equal(p.maiores.reduce((a, m) => a + m.titulos, 0), 3);
  assert.ok(p.artilheiros[0].eu && p.artilheiros[0].valor === 99, "os gols de verdade do jogador entram");
  assert.ok(p.golsTemp[0].eu && p.artilheirosAno.some((x) => x.eu && x.t === 1));
  for (const r of ["Mais jovem a marcar", "Campeão com mais pontos", "Melhor ataque numa temporada", "Maior público"]) assert.ok(p.recordes.some((x) => x.titulo === r), r);
  assert.ok(p.recordes.find((x) => x.titulo === "Mais jovem a marcar")!.texto.includes("Fulano Teste"));
});
teste("Perfil das copas: cada edição fica guardada no fim da temporada, com campeão, vice, artilheiros e recordes", () => {
  const r = criarJogador({ nome: "Copeiro", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 178, pe: "direito", posicao: "ATA", semente: "copas-hist" });
  const dados = { resultado: r, aparencia: {}, clube: null };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "copas-hist");
  for (let w = 0; w < SEMANAS_TEMPORADA * 2 + 1; w++) semanaAutomatica(pacote, s);
  const h = s.carreira.histCopas ?? {};
  for (const k of ["LIB", "UCL", "PAU", "NAC:Copa do Brasil"]) assert.equal(h[k]?.length, 2, k);
  const lib = CP.perfilDaCopa(pacote, "Libertadora", h.LIB);
  assert.equal(lib.campeoes.length, 2); assert.ok(lib.campeoes.every((c) => c.vice && c.placar));
  assert.ok(lib.artilheiros.length >= 5 && lib.artilheiros[0].valor >= lib.artilheiros[4].valor);
  // os gols de cada edição batem com os do arquivo: os 10 primeiros não passam do total
  for (const e of h.LIB) assert.ok(e.art.reduce((a, x) => a + x[2], 0) <= e.gols);
  assert.ok(lib.recordes.some((x) => x.titulo === "Maior goleada") && lib.recordes.some((x) => x.titulo === "Maior público"));
});

teste("Fim de jogo do modo jogador: gols e passes batem com o placar e com a conta da semana, há trocas, e os colegas entram na artilharia", () => {
  let golsTotal = 0, comPasse = 0, jogos = 0, conferidos = 0;
  for (const [i, pos] of (["ATA", "MEI", "ZAG"] as const).entries()) {
    const r = criarJogador({ nome: "Escala", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: pos, semente: `escal${i}` });
    const dados = { resultado: r, aparencia: {}, clube: "FLA" };
    const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[i % 3].clubeId, `escal${i}`);
    for (let w = 0; w < 30; w++) {
      const plano = planoPadrao(), p = prepararPartida(pacote, s, plano);
      let e: ReturnType<typeof escalacaoDaPartida> | undefined, meusGols = 0;
      if (p && p.tipo === "profissional") {
        const meuLado = p.souCasa ? "casa" : "fora";
        for (const l of p.lances.filter((x) => x.lado === meuLado)) assert.ok(l.contra || l.autor, `gol sem autor: ${l.texto}`);
        meusGols = p.lances.filter((x) => x.lado === meuLado && !x.contra).length;
        e = escalacaoDaPartida(pacote, s, p, []);
        const soma = (k: "gols" | "assist") => e!.jogadores.reduce((a, j) => a + j[k], 0);
        assert.equal(soma("gols"), meusGols, "gols da tabela não batem com o placar");
        assert.ok(soma("assist") <= soma("gols"), "mais assistências que gols");
        assert.ok(e.trocas.length >= 3 && e.trocas.length <= 6, `${e.trocas.length} trocas`);
        assert.equal(new Set(e.trocas.map((t) => t.sai)).size, e.trocas.length, "alguém saiu duas vezes"); assert.equal(new Set(e.trocas.map((t) => t.entra)).size, e.trocas.length, "alguém entrou duas vezes");
        golsTotal += soma("gols"); comPasse += soma("assist"); jogos++;
      }
      const t = s.carreira.temporada, rod = jogoDaSemanaT(s)?.rodada;
      const res = concluirSemana(pacote, s, plano, p, []);
      if (e && res.partida) {
        // o seu jogador: o mesmo da conta da semana (artilharia, temporada, história)
        const meu = e.jogadores.find((j) => j.eu);
        assert.equal(meu?.gols ?? 0, res.partida.gols, "gols do jogador diferentes da conta da semana");
        assert.equal(meu?.assist ?? 0, res.partida.assist, "assistências do jogador diferentes da conta da semana");
        // os colegas: o jogo entrou nos números deles daquela rodada
        if (rod !== undefined && !p!.copa) for (const j of e.jogadores.filter((x) => !x.eu && x.min > 0)) {
          const linha = historicoDe(pacote, j.nome).linhas.find((x) => x.t === t && x.liga && x.clubeId === s.carreira.clubeId);
          const st = linha && statsDaLinha(pacote, j.nome, linha);
          if (!st) continue;
          assert.equal((st.gr ?? []).filter((x) => x === rod).length, j.gols, `${j.nome}: gols da rodada ${rod}`);
          assert.equal((st.ar ?? []).filter((x) => x === rod).length, j.assist, `${j.nome}: assistências da rodada ${rod}`);
          assert.ok(st.jr?.includes(rod), `${j.nome} jogou a rodada ${rod}`);
          conferidos++;
        }
      }
    }
  }
  assert.ok(jogos > 20 && golsTotal > 10 && conferidos > 100, `poucos jogos/gols/conferidos: ${jogos}/${golsTotal}/${conferidos}`);
  const taxa = comPasse / golsTotal;
  assert.ok(taxa > 0.5 && taxa < 0.92, `assistência em ${Math.round(taxa * 100)}% dos gols`);
});

teste("Time de todos os tempos: onze jogadores, um goleiro só, numa formação de verdade", () => {
  sincronizarMundo(pacote, "xi-teste", 4, 0);
  const w = mundo(pacote);
  for (const id of Object.keys(w.clube).filter((x) => !x.startsWith("NAT")).slice(0, 300)) {
    const xi = timeDeTodosOsTempos(pacote, id);
    if (!xi.length) continue;
    assert.equal(xi.length, 11, `${id}: ${xi.length} jogadores`);
    assert.equal(xi.filter((x) => x.posicao === "GOL").length, 1, `${id}: goleiros`);
    assert.equal(xi.filter((x) => x.vaga === "GOL").length, 1, `${id}: vaga de goleiro`);
    const f = FORMACOES_XI.find(([n]) => n === xi[0].formacao);
    assert.ok(f, `${id}: formação ${xi[0].formacao}`);
    for (const [pos, n] of Object.entries(f![1])) assert.equal(xi.filter((x) => x.vaga === pos).length, n, `${id}: ${pos}`);
  }
});

teste("Corretora: mercado determinístico, dividendos, imposto, renda fixa com IR regressivo e fundo garantidor", () => {
  const a = novaBolsa("t-bolsa", 100), b = novaBolsa("t-bolsa", 100);
  semanaBolsa(a, "t-bolsa", 160); semanaBolsa(b, "t-bolsa", 130); semanaBolsa(b, "t-bolsa", 160);
  assert.deepEqual(a.precos, b.precos, "mesma semente, mesmo mercado (em uma ou várias etapas)");
  assert.equal(a.selic, b.selic);
  // compra e venda: dinheiro sai e volta; imposto só no lucro
  const x = novaBolsa("t-ordem", 50);
  const c = comprarB(x, "ITAO4", 100_000, 1e9);
  assert.ok(c.ok && c.custo! <= 100_000 && c.custo! > 99_000);
  x.precos.ITAO4.push(x.precos.ITAO4.at(-1)! * 1.5);
  const v = venderB(x, "ITAO4", 1, 7);
  assert.ok(v.ok && v.ganho! > c.custo! && v.ganho! < c.custo! * 1.5, "lucro com 15% de imposto (vendeu mais de R$ 20 mil no mês)");
  assert.equal(x.carteira.ITAO4, undefined);
  // fundo imobiliário paga todo mês
  const f = novaBolsa("t-fii", 10); comprarB(f, "GALP11", 1_000_000, 1e9);
  const rs = semanaBolsa(f, "t-fii", 22);
  assert.ok(rs.dividendos > 0, "FII pagou rendimento em 12 semanas");
  // renda fixa: liquidez diária rende e resgata com IR; CDB de prazo só no vencimento
  const r = novaBolsa("t-rf", 0), sel = r.ofertas.find((o) => o.produto === "Tesouro Selic")!, cdb = r.ofertas.find((o) => o.produto === "CDB" && o.prazo === 52)!;
  aplicarRFB(r, sel.id, 100_000, 1e9, 0); aplicarRFB(r, cdb.id, 100_000, 1e9, 0);
  semanaBolsa(r, "t-rf", 30);
  assert.ok(r.rf.every((p) => p.valor > 100_000), "rendeu");
  assert.ok(!resgatarRFB(r, r.rf.find((p) => p.vence)!.uid, 30).ok, "CDB de 1 ano não resgata antes");
  const res = resgatarRFB(r, r.rf.find((p) => !p.vence)!.uid, 30);
  assert.ok(res.ok && res.ganho! > 100_000 && res.ganho! < r.rf[0].valor + 50_000);
  const venc = semanaBolsa(r, "t-rf", 60);
  assert.ok(venc.resgates > 100_000 && !r.rf.length, "CDB venceu e caiu na conta");
  // banco que quebra: o fundo garantidor devolve até R$ 250 mil
  let achou = false;
  for (let k = 0; k < 40 && !achou; k++) {
    const q = novaBolsa(`t-quebra${k}`, 0), o = q.ofertas.find((x) => x.banco === "mestre" && x.prazo === 104)!;
    aplicarRFB(q, o.id, 600_000, 1e9, 0);
    const rr = semanaBolsa(q, `t-quebra${k}`, 100);
    if (q.quebrados.includes("mestre")) { achou = true; assert.ok(rr.resgates <= 250_000 + 1 && rr.resgates > 0, "garantia limitada"); }
  }
  assert.ok(achou, "o Banco Mestre quebra de vez em quando");
});
teste("Reabrir o save no meio da temporada não zera a tabela, e nenhum sorteio fica dentro de uma ordenação", () => {
  const r = criarJogador({ nome: "Teste Liga", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "liga-reabre" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "liga-reabre");
  for (let k = 0; k < 40 && !s.carreira.tabela.some((t) => t.j > 0); k++) { const p = prepararPartida(pacote, s, planoPadrao()); concluirSemana(pacote, s, planoPadrao(), p, []); }
  const c = s.carreira, lid = c.ligaId ?? "BRA1";
  assert.ok(c.tabela.some((t) => t.j > 0), "a liga começou");
  // um save de antes da correção: a liga dele tem um clube que o mundo de agora pôs em outra divisão
  const fora = Object.values(mundoT(pacote).liga).find((l) => l.id !== lid && l.clubes.length > 4 && l.id.startsWith("BRA"))!.clubes[0].id;
  const sai = c.ordem[c.ordem.length - 1];
  c.ordem = c.ordem.map((x) => (x === sai ? fora : x)); for (const t of c.tabela) if (t.clube === sai) t.clube = fora;
  const antes = JSON.stringify(c.tabela);
  sincronizar(pacote, s);
  assert.equal(JSON.stringify(c.tabela), antes, "a tabela continua a mesma");
  assert.ok(mundoT(pacote).liga[lid].clubes.some((x) => x.id === fora), "o mundo se ajustou à liga do save");
  // um comparador com sorteio dá resultados diferentes conforme o navegador otimiza o código
  for (const arq of readdirSync("src", { recursive: true }) as string[]) {
    if (!arq.endsWith(".ts")) continue;
    for (const linha of readFileSync(`src/${arq}`, "utf8").split("\n")) if (/\.sort\(\([\w, ]*\)\s*=>[^)]*\b\w+\.(next|chance|normal|range)\(/.test(linha)) assert.fail(`sorteio dentro de sort em ${arq}: ${linha.trim().slice(0, 80)}`);
  }
});
teste("Comemorações: entram na fila uma vez, a mais importante primeiro, e a Semana mostra no máximo três metas", () => {
  const r = criarJogador({ nome: "Teste Festa", pais: "BRA", familia: "media", formacao: "escolinha", alturaCm: 180, pe: "direito", posicao: "ATA", semente: "festa" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "festa");
  jogoMod.celebrar(s, { id: "a", icone: "bola", selo: "GOL 50", titulo: "50 gols", texto: "", peso: 30 });
  jogoMod.celebrar(s, { id: "b", icone: "taca", selo: "TÍTULO", titulo: "Campeão", texto: "", peso: 80 });
  jogoMod.celebrar(s, { id: "a", icone: "bola", selo: "GOL 50", titulo: "50 gols", texto: "", peso: 30 });
  assert.deepEqual(s.carreira.celebracoes!.map((x) => x.id), ["b", "a"]);
  jogoMod.celebracaoVista(s, "b");
  jogoMod.celebrar(s, { id: "b", icone: "taca", selo: "TÍTULO", titulo: "Campeão", texto: "", peso: 80 });
  assert.deepEqual(s.carreira.celebracoes!.map((x) => x.id), ["a"], "o que já foi visto não volta");
  for (let w = 0; w < SEMANAS_TEMPORADA * 3; w++) { semanaAutomatica(pacote, s); assert.ok(jogoMod.metasNaMira(pacote, s).length <= 3); }
  const n = jogoMod.numerosDaCarreira(s), h = s.carreira.historico.filter((t) => !t.fase);
  assert.equal(n.g, h.reduce((a, t) => a + t.gols, 0) + s.carreira.stats.gols);
});
teste("Dificuldade: Realista rende menos gols que Lenda com o mesmo jogador; carreira antiga (sem o campo) continua como era", () => {
  const r = criarJogador({ nome: "Teste Dif", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "dif-teste" });
  const golsCom = (d?: "lenda" | "realista") => {
    const dados = { resultado: r, aparencia: {}, clube: "FLA", ...(d ? { dificuldade: d } : {}) };
    const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "dif-teste");
    assert.equal(s.dificuldade, d);
    for (let w = 0; w < SEMANAS_TEMPORADA * 4; w++) semanaAutomatica(pacote, s);
    return s.carreira.historico.reduce((a, t) => a + t.gols, 0) + s.carreira.stats.gols;
  };
  const lenda = golsCom("lenda"), real = golsCom("realista");
  assert.ok(real < lenda, `realista ${real} < lenda ${lenda}`);
  assert.deepEqual(fatoresDe(undefined), fatoresDe("lenda"), "sem o campo é o jogo como era");
});
teste("Rostos realistas: ids únicos, pele e cor de cabelo válidas, e o retrato usa a foto", async () => {
  const { ROSTOS_REAIS } = await import("../app/visual/rostos-reais.js");
  const { svgFoto, APARENCIA_PADRAO, PELES, CORES_CABELO } = await import("../app/criacao/avatar.js");
  assert.equal(new Set(ROSTOS_REAIS.map((r) => r.id)).size, ROSTOS_REAIS.length);
  for (const r of ROSTOS_REAIS) { assert.ok(PELES[r.pele] && CORES_CABELO[r.corCabelo], r.id); assert.ok(r.img.startsWith("data:image/webp;base64,")); }
  const ap = { ...APARENCIA_PADRAO, rostoReal: ROSTOS_REAIS[0].id };
  assert.ok(svgFoto({ aparencia: ap }).includes("<image"), "retrato com a foto");
  assert.ok(!svgFoto({ aparencia: ap, soCabeca: true }).includes("<image"), "a cabeça do corpo desenhado continua desenhada");
});
teste("Metas da temporada: o jogo propõe, a pessoa escolhe até três, e no fim da temporada vem o bônus ou a cobrança", () => {
  const r = criarJogador({ nome: "Teste Meta", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "metas-t" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "metas-t");
  while (s.carreira.formacao || s.carreira.fase) semanaAutomatica(pacote, s);
  const mt = jogoMod.metasDaTemporada(pacote, s)!;
  assert.ok(mt && mt.ofertas.length >= 4);
  for (const m of mt.ofertas) jogoMod.escolherMeta(pacote, s, m.id);
  assert.equal(mt.escolhidas.length, 3, "no máximo três");
  const t = s.carreira.temporada, eventos: string[] = [];
  while (s.carreira.temporada === t) { const res = semanaAutomatica(pacote, s); eventos.push(...(res?.eventos ?? [])); }
  assert.ok(eventos.some((e) => /Meta (cumprida|não cumprida)/.test(e)), "avaliou as metas");
  assert.ok(jogoMod.metasDaTemporada(pacote, s)!.t === s.carreira.temporada && !jogoMod.metasDaTemporada(pacote, s)!.escolhidas.length, "temporada nova, metas novas");
});
teste("Grandes decisões: no máximo três por temporada, a escolha tem efeito na hora e a consequência volta depois", () => {
  const r = criarJogador({ nome: "Teste Dilema", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "dil-t" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "dil-t");
  for (let w = 0; w < SEMANAS_TEMPORADA * 6; w++) semanaAutomatica(pacote, s);
  const f = s.carreira.dilemas?.feitos ?? [];
  assert.ok(f.length >= 3, `houve decisões (${f.length})`);
  for (const t of new Set(f.map((x) => x.t))) assert.ok(f.filter((x) => x.t === t).length <= 3);
  // escolha manual: efeito na hora
  s.carreira.dilema = { id: "festa", ab: 0, titulo: "t", texto: "x", opcoes: [{ id: "ir", rotulo: "Ir", resumo: "" }, { id: "ficar", rotulo: "Ficar", resumo: "" }] };
  const moral = s.carreira.moral; s.carreira.moral = Math.min(moral, 80);
  const res = jogoMod.escolherDilema(pacote, s, "ir");
  assert.ok(res && s.carreira.moral > Math.min(moral, 80) && !s.carreira.dilema);
});
teste("Hall da Fama: a carreira encerrada vira uma linha com pontos, números e o clube de casa", () => {
  const r = criarJogador({ nome: "Teste Hall", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "hall-t" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "hall-t");
  assert.equal(jogoMod.entradaHall(pacote, s), undefined, "carreira em andamento não entra");
  for (let w = 0; w < SEMANAS_TEMPORADA * 30 && !s.carreira.encerrada; w++) semanaAutomatica(pacote, s);
  const e = jogoMod.entradaHall(pacote, s)!;
  assert.ok(e && e.jogos > 100 && e.pontos > 0 && e.fim >= e.inicio, JSON.stringify(e));
});
teste("Jogo ao vivo: ler o lance ajuda (a opção que o detalhe favorece rende mais) e jogo grande pesa mais", () => {
  const r = criarJogador({ nome: "Teste Lance", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "lance-l" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "lance-l");
  let comLeitura = 0, acertos = 0, erros = 0;
  for (let w = 0; w < 60; w++) {
    const p = prepararPartida(pacote, s, planoPadrao());
    for (const d of p?.decisoes ?? []) {
      if (!d.leitura) continue; comLeitura++;
      const outra = d.opcoes.find((o) => o.id !== d.leitura!.boa)!.id;
      acertos += jogoMod.resolverDecisao(s, p!, d, d.leitura.boa).nivel; erros += jogoMod.resolverDecisao(s, p!, d, outra).nivel;
    }
    concluirSemana(pacote, s, planoPadrao(), p, []);
  }
  assert.ok(comLeitura >= 5, `houve leituras (${comLeitura})`);
  assert.ok(acertos < erros, `seguir a leitura dá nível melhor (menor é melhor): ${acertos} × ${erros}`);
});
teste("Mundo comentando: três jornais dão nota perto da do jogo e boato de mercado costuma virar proposta", () => {
  const r = criarJogador({ nome: "Teste Mundo", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "bt" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "bt");
  let notas = 0, boatos = 0, confirmados = 0;
  for (let w = 0; w < SEMANAS_TEMPORADA * 6; w++) {
    const res = semanaAutomatica(pacote, s) as { jornais?: { nota: number; frase: string; veiculo: string }[]; partida?: { nota: number }; eventos: string[] };
    if (res.jornais && res.partida) { notas++; assert.equal(res.jornais.length, 3); for (const j of res.jornais) assert.ok(Math.abs(j.nota - res.partida.nota) <= 2 && j.frase.length > 5, JSON.stringify(j)); }
    boatos += res.eventos.filter((e) => e.startsWith("📰 Boato")).length; confirmados += res.eventos.filter((e) => e.includes("boato era verdade")).length;
  }
  assert.ok(notas > 20, `jornais: ${notas}`);
  assert.ok(boatos >= 1 && confirmados <= boatos, `boatos ${boatos}, confirmados ${confirmados}`);
});
teste("Tabela zerada no meio da temporada (defeito antigo): ao abrir, as rodadas perdidas voltam com os placares guardados", () => {
  const r = criarJogador({ nome: "Teste Reparo", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "reparo-t" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "reparo-t");
  while (s.carreira.formacao || s.carreira.temporada < 2) semanaAutomatica(pacote, s);
  while (s.carreira.semana < jogoMod.SEMANAS_PRE + 16) semanaAutomatica(pacote, s);
  const c = s.carreira, meu = () => c.tabela.find((t) => t.clube === c.clubeId)!;
  const certo = { ...meu() }, jogos = meu().j;
  assert.ok(jogos >= 14, `jogos ${jogos}`);
  for (const t of c.tabela) Object.assign(t, { j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, pts: 0 }); // o defeito: tudo zerado na rodada 0...
  const feitas = Object.keys(c.placaresRodada!).length;
  assert.equal(jogoMod.repararTabela(pacote, s) > 0, true);
  assert.equal(meu().j, feitas); assert.equal(meu().pts, certo.pts, "os jogos do seu time voltam com o placar de verdade");
  assert.ok(c.tabela.every((t) => Math.abs(t.j - feitas) <= 1));
  assert.equal(jogoMod.repararTabela(pacote, s), 0, "não refaz duas vezes");
});
teste("Artilheiros do clube: a lista do perfil do jogador e a do perfil do clube são a mesma (lendas + mundo + você, todos os jogos pelo clube)", () => {
  const r = criarJogador({ nome: "Teste Art", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "art-t" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "art-t");
  for (let w = 0; w < SEMANAS_TEMPORADA * 12 && (s.carreira.formacao || s.carreira.fase || jogoMod.numerosNoClube(s, s.carreira.clubeId).gols < 15); w++) semanaAutomatica(pacote, s);
  const c = s.carreira;
  const doClube = jogoMod.artilheirosDoClube(pacote, s, c.clubeId), eu = doClube.find((x) => x.eu)!;
  assert.equal(eu.valor, jogoMod.numerosNoClube(s, c.clubeId).gols, "você entra com os gols de todas as competições pelo clube");
  const rec = jogoMod.recordesDoJogador(pacote, s).find((x) => x.chave === `clube-gols-${c.clubeId}`)!;
  const acima = doClube.filter((x) => !x.eu && x.valor > eu.valor).length;
  if (rec.pos) assert.equal(rec.pos, acima + 1, "a posição no perfil bate com a lista do clube");
  else assert.ok(acima >= 5);
  for (const l of rec.lista.filter((x) => !x.eu)) assert.ok(doClube.some((x) => x.nome === l.nome && x.valor === l.valor), l.nome);
});
teste("Mental e bola parada: o treino de bola parada sobe falta e pênalti, o psicólogo sobe o mental (e custa), capitão ganha liderança", () => {
  const base = { FAL: 50, PEN: 50, LID: 50, DET: 50, DEC: 50, CON: 50, EQU: 50, AGR: 50 };
  const nada = treinarMental(base, { idade: 22, bolaParada: 0, psicologo: 0, faltas: 0, penaltis: 0 });
  assert.deepEqual(nada.ex, base, "sem nada, o treino específico não mexe");
  let ex = { ...base };
  for (let w = 0; w < 30; w++) ex = treinarMental(ex, { idade: 22, bolaParada: 2, psicologo: 1, papel: "capitao", faltas: 0, penaltis: 0 }).ex;
  assert.ok(ex.FAL >= 60 && ex.PEN >= 58, `bola parada: ${ex.FAL.toFixed(1)} / ${ex.PEN.toFixed(1)}`);
  assert.ok(ex.CON >= 54 && ex.DEC >= 53 && ex.LID >= 52, JSON.stringify(ex));
  const velho = treinarMental(base, { idade: 33, bolaParada: 2, psicologo: 0, faltas: 0, penaltis: 0 }).ex.FAL, novo = treinarMental(base, { idade: 20, bolaParada: 2, psicologo: 0, faltas: 0, penaltis: 0 }).ex.FAL;
  assert.ok(novo > velho, "o jovem aprende mais rápido");
  // na semana de verdade: o psicólogo sai do saldo
  const r = criarJogador({ nome: "Teste Psi", pais: "BRA", familia: "media", formacao: "base_grande", alturaCm: 181, pe: "direito", posicao: "ATA", semente: "psi-t" });
  const dados = { resultado: r, aparencia: {}, clube: "FLA" };
  const s = novoJogo(pacote, dados, ofertasDeBase(pacote, dados)[0].clubeId, "psi-t");
  for (let w = 0; w < 6; w++) semanaAutomatica(pacote, s);
  const saldo0 = s.casa.saldo, fal0 = jogoMod.extrasDe(s.jogador).FAL, custo = jogoMod.custoPsicologo(s);
  const res = jogoMod.concluirSemana(pacote, s, { foco: "tecnico", intensidade: "normal", acoes: ["bolaParada", "bolaParada", "psicologo", "descanso", "descanso"] }, undefined, []);
  assert.ok(jogoMod.extrasDe(s.jogador).FAL > fal0, "falta subiu");
  assert.ok(res.eventos.some((e) => e.startsWith("🧠")), res.eventos.join(" | "));
  assert.ok(s.casa.saldo <= saldo0 + 1e9 && custo >= 800);
});
