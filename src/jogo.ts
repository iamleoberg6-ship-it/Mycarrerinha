// A carreira jogável, semana a semana. Tudo que o jogo precisa guardar fica num Save (JSON).
// Cada sorteio usa uma semente derivada do save + semana, então recarregar a página não muda resultados.
import { novaBolsa, semanaBolsa, comprar, vender, aplicarRF, resgatarRF, migrarInvestimentosAntigos, type EstadoBolsa } from "./bolsa.js";
import { participantesTorneio, participantesCopa } from "./selecoes-copas.js";
export { participantesTorneio, participantesCopa };
import { figurinhaDeHattrick, figurinhaDeDespedida } from "./clube-vivo.js";
import { TACA_DO_TORNEIO } from "./trofeus.js";
import { fatoresDe, type Dificuldade } from "./dificuldade.js";
import { RNG, clamp } from "./rng.js";
import { ATRIBUTOS, ovr as calcOvr, evoluirSemana, type Atributo, type Atributos, type Grupo, type Intensidade, type Participacao, type Posicao } from "./atributos.js";
import { simularPlacar, desempenhoJogador, sortearLesao, pontuacaoTitular, VAGAS_433 } from "./partida.js";
import { ligaDoPacote, rodadasDaLiga, novaTabela, registrar, ordenar, type Clube, type Liga, type LinhaTabela, type PacoteDados } from "./liga.js";
import { salarioMensal, valorMercado, type TipoAgente } from "./mercado.js";
import { comissaoDo, AGENTE_LEGADO } from "./agentes-banco.js";
import type { NegAgente } from "./agentes.js";
import { custoConsultores, tickConsultores, type DadosConsultores } from "./consultores.js";
import type { DesignMarca } from "./marca-propria.js";
import { salvarMarca, novoNegocios, mesNegocios, sortearProposta, abrirEmpresa, agirEmpresa, decidirMes, abrirUnidade, DECISOES, FRANQUIAVEIS, aplicar, responderProposta, CUSTO_ASSESSOR, type EstadoNegocios, type CtxNegocios, type TipoEmpresa, type AcaoEmpresa, type TipoInvest, type DecisaoMes } from "./negocios.js";
import { novaSaude, semanaSaude, feriasSaude, operar, riscoLesaoSaude, fatorDeclinio, recuperacaoSaude, custoEquipe, type EstadoSaude, type Staff, type ParteCorpo } from "./saude.js";
import { semanaAmor, agendarCasamento, agendarLuaDeMel } from "./amor.js";
import { semanaAcontecimentos } from "./acontecimentos.js";
import { conversaDaSemana, opcoesConversa, responderConversa, type Conversa, type CtxConversa, type OpcaoConversa } from "./conversas.js";
import { novaAgenda, resolverOcasiao, vencidas, agendar, type EstadoAgenda, type EfeitoVida } from "./agenda.js";
import { CADEIAS } from "./cadeias-dados.js";
import { novaCadeia, registrarMarca, semanaCadeia, passoDaAgenda, lerGatilho, pessoaDaCadeia, preencherPessoa, efeitosDaOpcao, type EstadoCadeia, type Cadeia } from "./cadeias.js";
import { parcasIniciais, novoParca, efeitosParcas, semanaSocial, agendarFerias, temFuncao, FUNCOES, type Parca, type PerfilParca, type FuncaoParca, type CtxSocial } from "./vida-social.js";
import { LUXO, MAX_LUXO, mesLuxo, statusLuxo, valoresEmCasa, temEsportivo, HOBBIES, MAX_HOBBIES, semanaHobbies, semanaEstudos, infoCurso, novaAdaptacao, semanaAdaptacao, moralAdaptacao, fatorAdaptacao, ocasioesExterior, linguaNativa, NOME_LINGUA as NOME_LINGUA_ES, NIVEL_LINGUA as NIVEL_LINGUA_ES, type Lingua, mesFundacao, ocasioesFundacao, ganhouCoracaoDeOuro, CUSTO_FUNDACAO, type ItemLuxo, type TipoLuxo, type EstadoHobbies, type Hobby, type EstadoEstudos, type Curso, type Adaptacao, type Fundacao } from "./estilo.js";
import { patrimonioInvestido } from "./negocios.js";
import { novaMidia, feedDaSemana, sortearPauta, postar, responderPauta, type EstadoMidia, type CtxMidia, type EfeitoPost, type TipoPost } from "./midia.js";
import type { PersonalidadeDNA, ResultadoCriacao, TracoId } from "./dna.js";
import { definirPerfil, type Efeitos as EfeitosPerfil } from "./perfil.js";
import { SITUACAO, COMEMORACAO, POS_JOGO, DISPUTA, MEMORIA_RECENTE, contextoPadrao, escolherSituacao, montarDecisao, resolverEfeito, habilidade, sortearNivel, notaEsperada, type Contexto, type Efeito, type Memoria, type Nivel } from "./lances.js";
import { bonusDoTecnico, chanceDeDemissao, NOME_ESTILO, formacaoDoTecnico, vagasNaFormacao, type Tecnico } from "./tecnicos.js";
import { extrasIniciais, evoluirExtras, treinarMental, MENTAL_DILEMA, NOME_EXTRA, type Extras, type Extra } from "./detalhes.js";
import { FUNCAO, funcoesDa, encaixe, type Funcao } from "./funcoes.js";
import { linguaDe } from "./idiomas.js";
import { tecnicoDoClube, tecnicoLivrePara, trocasDeTecnico, lesionadosDoClube, lesoesQueComecam, encaixarNoMundo } from "./mundo.js";
import { noticiasDaVidaDoMundo as sortearNoticiasDaVida, type JogadorDoMundo } from "./vida-mundo.js";
import { recordesDoClube, recordesDaSelecao, recordeDaLiga, comJogador, type Lenda } from "./recordes.js";
import { premiosDoAno, type PremiosDoAno, type IdPremio } from "./premios-mundo.js";
import { candidatosDoAno, naSelecao, eventosDosClubes, type Candidato } from "./mundo.js";
import { textoEventoClube } from "./fortuna.js";
import { mundo, infoClube, idClube, ligaDoClube, sincronizarMundo, alinharLigaAoSave, type TabelasReais, viradaAtual, baseDoClube, ondeJoga, versaoMundo, nivelDaBase, rankingDaLiga, janelaDoMeioAtual, idSelecao, temSelecao, selecaoDe, todasSelecoes, notasDaRodada, selecaoDaRodada, selecaoDoMes, premiosDaLiga, type Selecionado, type PremiosLiga } from "./mundo.js";
import { forcaDoElenco, type JogadorNPC } from "./liga.js";
import { LIGA_DA_BASE, type PaisId } from "./dna.js";
import { montarRevista, minhasPosicoes, LISTAS_REVISTA, type EdicaoRevista, type ListaRevista } from "./revista.js";
import { nomearCopaNacional, participantesNac, ehTorneioContinental, ehFinalissima, ehDeSelecao, TORNEIO_DA_CONF, type TorneioId } from "./copas.js";
import { arquivarCopa, type CopaArquivada, type Eu } from "./historico-copas.js";
import { type TabelaReal, COPAS, ehEstadual, ehMundial, ehCopaDoMundo, SEMANAS_SEL, confederacao, ordemFinal, ufDoClube, forcaNoEstadual, classificados, novaCopa, rodarSemana, jogoDoClubeNaSemana, copaDoClube, rotuloJogo, idaDe, regiaoNaCopa, NOME_FASE, type CopaId, type EstadoCopa, type JogoCopa } from "./copas.js";
import { infoLiga, DA_CIDADE, NA_CIDADE } from "./ligas.js";
import { familiaridadeInicial, penalidade, ganhoSemanal, sugestaoDoTecnico, sugestaoParaEsquema, PODE_JOGAR, type Familiaridade } from "./posicoes.js";
import { todasEstrelas, relacoesDe, relacao, semanaRelacoes, subir, atencao, chanceCamisa, chanceIndicacao, podeAgir, rotuloNivel, famaPorOvr, onzeProvavel, numeroDe, type EstadoRelacoes, type AcaoRel } from "./relacoes.js";
import { estatisticasEstimadas, totaisDaCarreira, type EstatEstimada } from "./perfil-jogador.js";
import { TATUAGEM, custoRemocao, visualDe, NOME_AREA, noArea, VISUAL_PADRAO, type Visual, type AreaTatuagem, type Fisico } from "./visual.js";
import { MARCA, ofertasDaMarca, marcaInteressada, bonusDoMes, limitePatrocinios, type ContratoPatrocinio, type PropostaPatrocinio, type TipoContrato } from "./marcas.js";
import { EVENTO, fasesDe, sortearEvento, preencher, dinheiroDoEfeito, patrocinioDoEfeito, type CtxEvento, type EfeitoEvento } from "./eventos.js";
import { semanaDoClube, gatilhoClube, fimDeTemporadaClube, figurinhaDaSelecao, figurinhaDeGolaco, figurinhaDeFilho } from "./clube-vivo.js";
import type { Vestiario } from "./vestiario.js";
import type { Rival } from "./rival.js";
import type { EstadoTorcida } from "./torcida.js";
import { perfilCidade, type EstadoCidade } from "./cidades.js";
import type { Figurinha } from "./figurinhas.js";
import type { ClausulasContrato } from "./transferencias.js";
import { alvoSeguidores, tetoSeguidores, saltoTransferencia, famaDeReferencia, efeitosVida, gastosDoMes, imposto, semanaRedes, visibilidade, PADRAO_INICIAL, type PadraoVida } from "./vida.js";
import { bonusJovem, chanceSubir, culturaBase, NOME_CULTURA, type Cultura } from "./identidade.js";
import { semanaDoMercado, propostaPorIndicacao, janelaAberta, fimDaTemporadaNoMercado, contratoVencido, decidirAutomatico, type DadosMercado } from "./transferencias.js";
import { gradeDeNumeros, numeroLivre, numeroParaChegada, limparNumeros, type Camisa } from "./numeros.js";
import { semanaDoCaminho, fimDeTemporadaDoCaminho, decidirCaminhoAutomatico, caminhoDe, faseAmadora, IDADE_INICIAL, FASE_INICIAL, CAMINHOS, type Caminho, type Fase, type EstadoCaminho } from "./caminhos.js";
import { elencoDe, nomesDaPartida, narrarGol, narrarPartida, tracosDoElenco, nomeCurto, type LinhaNarracao } from "./narracao.js";
import { escalacaoDoJogo, type GolDoTime } from "./estatisticas-completas.js";
import { plantelDoClube, recordesHistoricosDoClube } from "./perfil-clube.js";
import { registrarJogoReal, carregarJogosReais, type JogoReal, type JogosReais } from "./mundo.js";
import { estatisticaBase, type EstatBase } from "./estatisticas-partida.js";
import { ligacoesDoElenco } from "./relacoes-npc.js";
import { reliquiasDaPartida, premiosDaTemporada, UNIFORME_SELECAO, type Ganho } from "./reliquias.js";
import { gerarFamilia, semanaFamilia, temporadaFamilia, agirFamilia, membro, acoesDe, paiTreinador, riscoLesaoFamilia, type EstadoFamilia, type AcaoFamilia, type CtxFamilia, type EscolhaFamilia } from "./familia.js";
import { agirFilho, programaPreferido, acoesFilho, type AcaoFilho } from "./namoro.js";
import { gostosDe, MAX_ACOES_NAMORO, gravidasDe, estaGravida, marcosDoAno, virarEx, agirEx, type AcaoEx, type Par } from "./namoro.js";
import { novoNamoro, arrumarNamoro, acharPar, baralhoDaSemana, curtir, agirNamoro, efeitosNamoro, semanaNamoro, temporadaNamoro, responderCena, type EstadoNamoro, type AcaoNamoro, type CtxNamoro } from "./namoro.js";
import { casaNaFamilia, atributosDasQuadras, podeTerCarro, vagasGaragem, veiculosDaCasa, ganharReliquia, novoEstado, fecharMes, manutencaoMensal, efeitosDaCasa, alojamentosDoClube, estruturaDoClube, ESTRUTURAS, IMOVEL, nomeImovel, type EstadoCasa, type ClubeCasa } from "./casa.js";
import { valorBrl, curtoBrl } from "./moeda.js";

// ------------------------------------------------------------------ tipos
import { superacaoDe, curvaDoJogador, semanaSuperacao, viradaSuperacao, subirPotencial, pedirMentor, PROJETOS, type Superacao, type Projeto } from "./superacao.js";
import type { Curva } from "./curvas.js";
import { patroDoClube, NOME_COTA_MUNDO, type EstadoPatroMundo, type PatroClubeMundo } from "./patro-mundo.js";
import { MARCA as MARCA_PM } from "./marcas.js";
export interface Jogador {
  nome: string; apelido: string; posicao: Posicao; pais: string; nacionalidade: string; idade: number;
  at: Atributos; pot: number; faixaPot: [number, number]; personalidade: PersonalidadeDNA; tracos: TracoId[];
  perfilId: string; perfilNome: string; aparencia: unknown; numero: string; familia: string;
  /** corpo inteiro: físico, uniforme, roupa do dia a dia e tatuagens */
  visual?: Visual; alturaCm?: number; pe?: string;
  /** quanto domina cada posição (0–100; a natural começa em 100) */
  familiaridade?: Familiaridade;
  /** atributos detalhados (bola parada e mentais): ganham na primeira leitura */
  ex?: Extras;
  /** jeito de crescer (estourou cedo, floresce tarde...) */ curva?: Curva;
}
export interface Stats { jogos: number; titular: number; gols: number; assist: number; notas: number[]; base: number; baseGols: number; baseNotas?: number[];
  /** melhor em campo, seleção da rodada e do mês (na temporada) */
  mvp?: number; selRodada?: number; selMes?: number }
/** Campanha numa copa continental (na temporada). */
export interface CampanhaCopa { id: CopaId; nome: string; fase: string; campeao: boolean; jogos: number; gols: number; assist: number }
export interface ResumoTemporada { /** passagem de meia temporada (trocou de clube no meio do ano) */ parcial?: boolean; extras?: CampanhaCopa[]; mvp?: number; selRodada?: number; selMes?: number; copa?: CampanhaCopa; estadual?: CampanhaCopa; fase?: Fase; ano: number; idade: number; clube: string; clubeId?: string; liga?: string; est?: EstatEstimada; ovr: number; jogos: number; gols: number; assist: number; nota: number; posicao: number; titulo: boolean; base: number; baseGols?: number; premios?: string[];
  /** fotografia do fim da temporada (gráfico de evolução e retrospectiva) */
  valor?: number; salario?: number; fama?: number; seguidores?: number; saldo?: number }
/** Dados da imagem da notícia (o desenho é feito na tela, a partir destes ids). */
export type ImgNoticia = { k: "placar"; casa: string; fora: string; gc: number; gf: number } | { k: "transferencia"; clube: string; tipo: string; ate: number; taxa: number } | { k: "patrocinio"; marca: string } | { k: "trofeu" } | { k: "vida" } | { k: "tatuagem" } | { k: "capa"; edicao: number; clube: string; regional?: boolean }
  | { k: "post"; perfil: string; curtidas: number; comentarios: string[]; casal?: Casal } | { k: "fofoca"; veiculo: string; casal?: Casal } | { k: "jornal"; veiculo: string; secao: string };
export type TipoMarco = "clube" | "amor" | "filho" | "casa" | "recorde" | "lesao" | "escandalo" | "selecao" | "marco";
export interface Marco { ano: number; tipo: TipoMarco; texto: string }
/** Guarda na linha do tempo o que a notícia tem de marcante (namoro, casamento, filho, transferência, recorde, lesão grave, escândalo). */
export function registrarMarco(s: Save, m: Omit<Marco, "ano">) {
  const c = s.carreira, ano = ANO_INICIAL + c.temporada, l = (c.marcos ??= []);
  if (l.some((x) => x.ano === ano && x.texto === m.texto)) return;
  l.push({ ano, ...m });
  if (l.length > 400) l.splice(0, l.length - 400);
}
/** O que merece parar o jogo e ser comemorado na tela inteira (recorde, título, prêmio, convocação, marca redonda,
 *  música da torcida, braçadeira). Fica numa fila: a tela mostra no máximo dois por semana, o resto nas seguintes. */
export type IconeCelebracao = "taca" | "bola" | "placa" | "selecao" | "musica" | "bracadeira" | "estrela" | "chuteira";
export interface Celebracao { id: string; icone: IconeCelebracao; selo: string; titulo: string; texto: string; ano: number; cores?: [string, string]; versos?: string[]; itens?: string[]; peso: number }
export function celebrar(s: Save, x: Omit<Celebracao, "id" | "ano"> & { id?: string }) {
  const c = s.carreira, ano = ANO_INICIAL + c.temporada, id = x.id ?? `${ano}|${x.selo}|${x.titulo}`;
  const fila = (c.celebracoes ??= []), feitas = (c.celebradas ??= []);
  if (fila.some((y) => y.id === id) || feitas.includes(id)) return;
  fila.push({ ...x, id, ano });
  fila.sort((a, b) => b.peso - a.peso);
  if (fila.length > 12) fila.length = 12;
}
/** A tela mostrou: sai da fila e não volta. */
export function celebracaoVista(s: Save, id: string) {
  const c = s.carreira;
  c.celebracoes = (c.celebracoes ?? []).filter((x) => x.id !== id);
  (c.celebradas ??= []).push(id); if (c.celebradas.length > 300) c.celebradas.splice(0, c.celebradas.length - 300);
}
const coresClube = (pacote: PacoteDados, id: string): [string, string] => ((infoClube(pacote, idClube(id))?.cores ?? ["#E3B341", "#FFFFFF"]).slice(0, 2) as [string, string]);
/** Marcas redondas da carreira (gols e jogos somando todos os clubes): 50, 100, 150... */
function marcasRedondas(pacote: PacoteDados, s: Save, antes: { g: number; j: number }) {
  const d = numerosDaCarreira(s), cores = coresClube(pacote, s.carreira.clubeId);
  for (const [k, un, ic] of [["g", "gols", "bola"], ["j", "jogos", "chuteira"]] as const) {
    const passo = k === "g" ? 50 : 100, a = Math.floor(antes[k] / passo), b = Math.floor(d[k] / passo);
    if (b > a && b > 0) {
      const n = b * passo;
      celebrar(s, { id: `marca-${k}-${n}`, icone: ic, selo: k === "g" ? `GOL ${n}` : `JOGO ${n}`, titulo: k === "g" ? `${n} gols na carreira` : `${n} jogos como profissional`,
        texto: k === "g" ? `${s.jogador.apelido} chega ao gol número ${n}.${n >= 200 ? " Poucos jogadores na história fizeram tanto." : ""}` : `${n} jogos com a camisa de um time profissional. Uma carreira de verdade se faz assim.`,
        cores, peso: n % 100 === 0 ? 60 : 35 });
    }
  }
}
/** Gols e jogos de toda a carreira profissional (temporadas fechadas + a atual). */
export function numerosDaCarreira(s: Save): { g: number; j: number } {
  const c = s.carreira, h = c.historico.filter((t) => !t.fase);
  return { g: h.reduce((a, t) => a + (t.gols ?? 0), 0) + (c.fase ? 0 : c.stats.gols), j: h.reduce((a, t) => a + (t.jogos ?? 0), 0) + (c.fase ? 0 : c.stats.jogos) };
}
function marcoDaNoticia(tipo: Noticia["tipo"], titulo: string, texto: string, img?: ImgNoticia): Omit<Marco, "ano"> | undefined {
  if (img?.k === "transferencia" || /^Primeiro contrato profissional|^Contrato homegrown/.test(titulo)) return { tipo: "clube", texto: titulo };
  if (/grávida|namorada nova|noivos|se casaram|Divórcio|Fim do casamento|Noivado desfeito|Troca de namorada|termina com ele/i.test(titulo)) return { tipo: "amor", texto: titulo };
  if (/^Filho fora do casamento|^Nasceu (um|uma)|dedica o gol a/.test(titulo)) return { tipo: "filho", texto: titulo };
  if (/^Recorde na|recordista/.test(titulo)) return { tipo: "recorde", texto: titulo };
  if (tipo === "lesao") { const sem = +(texto.match(/(\d+) semanas/)?.[1] ?? 0); if (sem >= 6) return { tipo: "lesao", texto: `Lesão grave: ${sem} semanas fora` }; }
  if (tipo === "polemica" && /flagra|amante|caso|escândalo|fofoca/i.test(titulo + " " + texto)) return { tipo: "escandalo", texto: titulo };
  return undefined;
}
const VEICULOS_FOFOCA = ["Fofocas do Dia", "Portal Bastidores", "Fuxico Online"];
const VEICULOS_JORNAL = ["Gazeta da Tarde", "Diário Esportivo do Bairro", "Notícias da Manhã"];
const COMENTARIOS_POST = ["Casal lindo 😍", "Ela é perfeita pra ele", "Isso não vai durar, vai", "Foco no futebol, craque!", "Essa foto é antiga, gente", "Torço pelos dois ❤️", "Cadê o treino, hein? 😂"];
/** Notícia da vida pessoal sai como mídia: post de rede social, manchete de fofoca ou recorte de jornal. */
/** A parceira que aparece na arte: o id e a profissão dão o mesmo retrato que o app mostra. */
export interface Casal { id: string; profissao: string }
export function noticiaDeRomance(s: Save, tipo: Noticia["tipo"], titulo: string, texto: string, par?: Casal) {
  const rng = rngDe(s, "midia", titulo);
  let img: ImgNoticia;
  if (tipo === "polemica") img = { k: "fofoca", veiculo: rng.pick(VEICULOS_FOFOCA), casal: par };
  else if (rng.chance(0.6)) {
    const handle = "@" + s.jogador.apelido.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");
    img = { k: "post", perfil: handle, curtidas: rng.int(2000, 300000), comentarios: [rng.pick(COMENTARIOS_POST), rng.pick(COMENTARIOS_POST)], casal: par };
  } else img = { k: "jornal", veiculo: rng.pick(VEICULOS_JORNAL), secao: "Vida pessoal" };
  noticia(s, tipo, titulo, texto, img);
}
export interface Noticia { semana: string; titulo: string; texto: string; tipo: "jogo" | "clube" | "vida" | "dinheiro" | "polemica" | "lesao"; img?: ImgNoticia }
export interface Carreira {
  /** patrocínios dos clubes do mundo (master, fornecedor e manga), guardados quando o clube aparece */ patroMundo?: EstadoPatroMundo;
  /** projetos para esticar o potencial (treino extra, mentoria...) */ superacao?: Superacao;
  clubeId: string; salario: number; anosContrato: number; formacao: boolean; agente: TipoAgente;
  moral: number; fama: number; seguidores: number; cansaco: number; lesao: number; relTecnico: number; formaUlt: number[];
  /** jogos seguidos como titular (o técnico não mexe em quem vem jogando) */ seqTitular?: number;
  suspensao?: number;
  /** temporadas (ano) cujo pacote de figurinhas já foi aberto e colado no álbum */
  pacotesAbertos?: number[];
  /** temporada cuja janela do meio do ano (dos outros clubes) já virou notícia */
  meioNoticiado?: number;
  /** temporada em que saíram as notícias da vida dos outros jogadores do mundo */
  vidaNoticiada?: number;
  /** modelos de frase das últimas partidas (a narração evita repetir) */
  frasesVistas?: string[];
  /** consequências que voltam: um técnico que não esqueceu, uma polêmica que ressurge */
  fios?: Fio[];
  /** copas continentais da temporada, suspensão na copa, estatísticas na copa, tabela final da temporada passada (vagas)
   *  e o jogo de quarta já jogado nesta semana (entra no resumo da semana) */
  copas?: Partial<Record<CopaId, EstadoCopa>>; /** a história de cada copa (uma edição por temporada; chave = id, ou NAC:nome) */ histCopas?: Record<string, CopaArquivada[]>; suspensaoCopa?: number; statsCopa?: { jogos: number; gols: number; assist: number; notas: number[] };
  /** estadual da temporada (fica em `copas`): suspensão e estatísticas separadas das da copa continental */
  /** nota, gols e assistências do jogador em cada rodada da liga (para a seleção da rodada e do mês) */
  notasRodada?: Record<number, { nota: number; gols: number; assist: number }>;
  /** seleção nacional: jogos, gols e assistências na carreira, convocações, estreia, Copas do Mundo e convocação de cada data */
  selecao?: { jogos: number; gols: number; assist: number; notaSoma?: number; notaJogos?: number; convocacoes: number; estreia?: number; copas: { ano: number; fase: string; jogos: number; gols: number; assist?: number; campeao: boolean; id?: CopaId }[]; conv: Record<string, boolean>; naTorneio?: Partial<Record<CopaId, { jogos: number; gols: number; assist: number }>>; naCopa?: { jogos: number; gols: number; assist: number } };
  /** o que ficou das copas de cada temporada (Intercontinental e Mundial usam) */
  palmares?: Record<number, Palmares>;
  /** estatísticas na Intercontinental e no Mundial */
  statsExtra?: Partial<Record<CopaId, { jogos: number; gols: number; assist: number; notas: number[] }>>;
  /** prêmios da liga na última temporada terminada (craque, seleção, artilheiro...) */
  premiosLiga?: PremiosLiga;
  /** prêmios do mundo da temporada passada (Bola de Ouro, Melhor da Europa, Rei da América...) */
  premiosMundo?: PremiosDoAno;
  /** vencedores de cada prêmio do mundo, ano a ano */
  /** vida fora de campo: negócios e investimentos, saúde do corpo, imprensa e redes */
  negocios?: EstadoNegocios; saude?: EstadoSaude; midia?: EstadoMidia;
  /** Revista ISPN: as listas dos 100 melhores das últimas temporadas */
  revista?: Record<number, EdicaoRevista>;
  /** agenda de momentos com escolha, parças, garagem, hobbies, estudos, adaptação no exterior e fundação */
  agenda?: EstadoAgenda; parcas?: Parca[]; luxo?: ItemLuxo[]; hobbies?: EstadoHobbies; estudos?: EstadoEstudos; adaptacao?: Adaptacao; fundacao?: Fundacao;
  /** última semana em que fez churrasco com os parças */
  churrasco?: number;
  /** linha do tempo da vida: o que aconteceu de marcante, com o ano (o resto a tela tira do histórico) */
  marcos?: Marco[];
  galeriaPremios?: Partial<Record<IdPremio, { ano: number; nome: string; clubeId: string; nacionalidade: string; eu?: boolean }[]>>;
  suspensaoEstadual?: number; statsEstadual?: { jogos: number; gols: number; assist: number; notas: number[] };
  tabelaAnterior?: TabelaReal;
  /** tabela final real de cada temporada (decide acesso e rebaixamento no mundo) e a primeira temporada com a pirâmide valendo */
  tabelasReais?: TabelasReais; /** os jogos de liga do seu time como aconteceram: minutos, gols e passes dos colegas */ jogosReais?: JogosReais; piramideDesde?: number; avisosCopa?: Record<string, string>; /** fila de comemorações para a tela inteira e as que já foram vistas */ celebracoes?: Celebracao[]; anuncioFechado?: string; celebradas?: string[]; /** avisos que nasceram fora da semana (convocação) e entram no próximo resumo */ avisosPendentes?: string[]; /** metas da temporada escolhidas pela pessoa */ metasTemp?: MetasTemporada; /** a grande decisão esperando resposta, as já tomadas e as consequências marcadas */ dilema?: Dilema; dilemas?: { feitos: { t: number; id: string; opcao: string }[]; consequencias: Consequencia[]; ultimo?: number }; meioSemana?: { semana: number; resumo: ResumoPartida; participacao: Participacao; nota: number; eventos: string[] };
  /** liga do clube atual (saves antigos: Série A) */
  ligaId?: string;
  /** comissão acordada com o agente do banco (sem ela, vale a de referência) e conversa de comissão em aberto */
  comissaoAgente?: number; negAgente?: NegAgente;
  /** consultores contratados (além do agente principal) e conversa em aberto */
  consultores?: DadosConsultores;
  /** propostas, empréstimo, histórico de transferências, agente */
  mercado?: DadosMercado;
  /** lances já vividos: os recentes aparecem menos, os inéditos mais */
  memoria?: Memoria;
  /** temporada em que chegou ao clube atual por transferência (prêmio de melhor contratação) */
  chegadaClube?: number;
  /** jogos como profissional por clube (camisa de cada clube) */
  jogosPorClube?: Record<string, number>;
  /** números da temporada em cada clube em que jogou (liga): uma figurinha por clube no fim do ano */
  clubesTemp?: Record<string, { jogos: number; gols: number; assist: number; notas: number[] }>;
  /** redes sociais: quanto posta (0–100) e repercussão recente de lances (decai) */
  engajamento?: number; hype?: number;
  /** padrão de vida escolhido (alimentação, carro, lazer, família) */
  padrao?: PadraoVida;
  /** evento fora de campo esperando decisão, e a temporada em que cada evento apareceu */
  evento?: string; eventosVistos?: Record<string, number>;
  /** cadeias de evento em andamento (escolhas, marcas, consequências e ficha), por id do evento */
  cadeias?: Record<string, EstadoCadeia>;
  /** reputação com a torcida do clube atual (0–100) */
  torcida?: number;
  /** relacionamento com outros jogadores */
  relacoes?: EstadoRelacoes;
  /** pai, mãe e irmãos (sorteados na primeira semana, ou como escolhido na criação) e o app de namoro */
  familia?: EstadoFamilia; namoro?: EstadoNamoro; escolhaFamilia?: EscolhaFamilia;
  /** fase amadora ou de academia (várzea, academia nos EUA, high school, universidade) e os convites do caminho */
  fase?: Fase; caminho?: EstadoCaminho;
  /** escolha do número pendente (começo de temporada ou chegada a um clube) e quem saiu do clube nesta temporada */
  escolhaNumero?: "temporada" | "chegada"; saidas?: { clubeId: string; temporada: number; nomes: string[] };
  /** treino de posição em andamento e sugestão do técnico */
  treinoPosicao?: Posicao; sugestaoPos?: { pos: Posicao; aceita?: boolean };
  /** função que o técnico definiu (e de quem foi a decisão) e quando pediu outra por último */
  funcao?: string; funcaoTecnico?: string; funcaoPedida?: number;
  /** maior reputação que teve com a torcida de cada clube */
  torcidaMax?: Record<string, number>;
  /** melhor posição já anunciada em cada lista de recordes (chave: clube-gols-FLA, sel-jogos, liga-BRA1-3...) */
  recordes?: Record<string, number>;
  /** técnico do clube do jogador (decidido pelos resultados reais) e de qual clube ele é */
  tecnico?: Tecnico; tecnicoClube?: string;
  /** pontos do clube nos últimos jogos da liga (3, 1, 0) e temporada da última troca de técnico no meio do ano */
  resultadosClube?: number[]; tecnicoTroca?: number;
  /** placar do clube em cada rodada da liga nesta temporada (gols pró, gols contra), para o calendário */
  placaresRodada?: Record<number, [number, number]>;
  /** tabela do campeonato da base (categoria do jogador) */
  tabelaBase?: { cat: string; t: number; tabela: LinhaTabela[] };
  /** capas de videogame (edição, clube e se foi a edição do país) */
  capas?: { edicao: number; clube: string; regional: boolean }[];
  /** documentários sobre o jogador: ano, título e cenário da capa */
  documentarios?: { ano: number; titulo: string; cenario: number }[];
  /** aposentadoria anunciada (vale no fim desta temporada) */
  aposentadoria?: { temporada: number };
  /** carreira encerrada: a despedida */
  encerrada?: Despedida;
  /** patrocinadores: contratos ativos, proposta na mesa, marcas recusadas na temporada e números do mês para os bônus */
  patrocinios?: ContratoPatrocinio[]; propPatrocinio?: PropostaPatrocinio; recusadas?: string[]; mesStats?: { gols: number; assist: number; notas8: number };
  /** acontecimentos da temporada já vistos (semana absoluta) */
  acontecidos?: Record<string, number>;
  /** o último jogo do jogador (ela comenta no chat) */
  ultimoJogo?: { s: number; resultado: "vitoria" | "derrota" | "empate"; gols: number; nota: number; adv: string };
  /** cláusulas do contrato em vigor (multa, % de venda, bônus) */
  contrato?: ClausulasContrato;
  /** vestiário do clube atual, rival pessoal (e os de antes), torcida de cada clube, cidade onde mora e álbum */
  vestiario?: Vestiario; rival?: Rival; rivaisPassados?: Rival[]; torcidaViva?: EstadoTorcida; cidade?: EstadoCidade; cidadesMoradas?: string[]; album?: Figurinha[];
  /** camisas vendidas com o seu nome em cada temporada (e o lugar no elenco) */ camisasHist?: { ano: number; clube: string; n: number; pos: number; total: number }[];
  bonusEvolucao: number; patrocinioMensal: number; mesesPatrocinio: number; pressao: number; vidaNoturna: number; exposicao: number;
  temporada: number; semana: number; ordem: string[]; tabela: LinhaTabela[]; stats: Stats; historico: ResumoTemporada[];
}
export interface Save { versao: 1; semente: string; /** dificuldade escolhida na criação (sem o campo: "lenda", o jogo como era) */ dificuldade?: Dificuldade; jogador: Jogador; carreira: Carreira; casa: EstadoCasa; noticias: Noticia[]; /** conquistas desbloqueadas que ainda não foram vistas na aba Semana */ conquistasNovas?: { nome: string; legenda: string }[]; /** moeda da carreira (BRL, EUR, USD, GBP, CNY); sem ela, real */ moeda?: string }

export const ANO_INICIAL = 2026;
export const SEMANAS_PRE = 2, RODADAS = 38, SEMANAS_TEMPORADA = SEMANAS_PRE + RODADAS;
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

// ------------------------------------------------------------------ mundo (liga e clubes)
/** Clássicos entre cidades diferentes (os da mesma cidade já contam sozinhos). */
const CLASSICOS_EXTRA: Record<string, true> = { "PAL-SAN": true, "COR-SAN": true, "SAN-SPA": true };
export const ehClassico = (pacote: PacoteDados, a: string, b: string) => { const x = infoClube(pacote, a), y = infoClube(pacote, b); return (!!x && !!y && x.cidade === y.cidade) || [a, b].sort().join("-") in CLASSICOS_EXTRA; };
let ligaCache: { pacote: PacoteDados; liga: Liga } | undefined;
/** A Série A (início de carreira e ofertas da base). */
export function liga(pacote: PacoteDados): Liga {
  if (!ligaCache || ligaCache.pacote !== pacote) ligaCache = { pacote, liga: mundo(pacote).liga.BRA1 };
  return ligaCache.liga;
}
/** A liga em que o jogador está agora. */
export const ligaAtual = (pacote: PacoteDados, s: Save): Liga => mundo(pacote).liga[infoLiga(s.carreira.ligaId).id];
/** Saves de antes das ligas reais: clubes e ligas antigas viram os equivalentes atuais. Devolve true se mudou algo. */
export function migrarSave(pacote: PacoteDados, s: Save): boolean {
  const c = s.carreira, w = mundo(pacote);
  if (c.luxo?.some(ehCarro)) { s.casa.carros = [...(s.casa.carros ?? []), ...c.luxo.filter(ehCarro)]; c.luxo = c.luxo.filter((i) => !ehCarro(i)); }
  if (AGENTE_LEGADO[c.agente]) c.agente = AGENTE_LEGADO[c.agente];
  if (w.clube[c.clubeId]) sincronizar(pacote, s);
  const existe = (id: string) => !!w.clube[id];
  if (existe(c.clubeId) && (c.ligaId ?? "BRA1") === w.info[c.clubeId].ligaId && c.ordem.length === w.liga[c.ligaId ?? "BRA1"]?.clubes.length && c.ordem.every((id) => existe(idClube(id)) && w.info[idClube(id)].ligaId === (c.ligaId ?? "BRA1"))) return false;
  c.clubeId = idClube(c.clubeId);
  if (!existe(c.clubeId)) c.clubeId = "FLA";
  c.ligaId = w.info[c.clubeId].ligaId;
  const l = w.liga[c.ligaId];
  if (c.ordem.length !== l.clubes.length || !c.ordem.every((id) => existe(idClube(id)) && w.info[idClube(id)].ligaId === c.ligaId)) {
    c.ordem = l.clubes.map((x) => x.id);
    c.tabela = novaTabela(l);
  } else {
    c.ordem = c.ordem.map(idClube);
    for (const t of c.tabela) t.clube = idClube(t.clube);
  }
  const m = c.mercado;
  if (m) {
    m.propostas = m.propostas.filter((p) => existe(idClube(p.clubeId))).map((p) => ({ ...p, clubeId: idClube(p.clubeId), ligaId: w.info[idClube(p.clubeId)].ligaId }));
    for (const t of m.transferencias) { t.de = idClube(t.de); t.para = idClube(t.para); }
    if (m.emprestimo) {
      m.emprestimo.origem = idClube(m.emprestimo.origem);
      if (!existe(m.emprestimo.origem)) m.emprestimo = undefined;
      else { const lo = w.liga[w.info[m.emprestimo.origem].ligaId]; m.emprestimo.ligaOrigem = lo.id; m.emprestimo.ordemOrigem = lo.clubes.map((x) => x.id); }
    }
  }
  if (c.jogosPorClube) c.jogosPorClube = Object.fromEntries(Object.entries(c.jogosPorClube).map(([k, v]) => [idClube(k), v]));
  s.casa.clube = clubeCasa(pacote, c.clubeId);
  return true;
}
export const nRodadas = (c: Carreira) => rodadasDaLiga(c.ordem.length).length;
export const clubeDe = (l: Liga, id: string) => l.clubes.find((c) => c.id === id)!;
export function clubeCasa(pacote: PacoteDados, id: string): ClubeCasa {
  const c = infoClube(pacote, id);
  return { id: c.id, nome: c.nome, apelido: c.apelido, cores: c.cores, forca: c.forca };
}
const rngDe = (s: Save, ...partes: (string | number)[]) => new RNG(`${s.semente}|${s.carreira.temporada}|${s.carreira.semana}|${partes.join("|")}`);
export const familiaridadeDe = (j: Jogador): Familiaridade => (j.familiaridade ??= familiaridadeInicial(j.posicao));
/** OVR na posição em que joga, com desconto se ainda não domina a posição. */
export const ovr = (j: Jogador) => calcOvr(j.at, j.posicao) - penalidade(familiaridadeDe(j)[j.posicao] ?? 100);
export const ovrEm = (j: Jogador, p: Posicao) => calcOvr(j.at, p) - penalidade(familiaridadeDe(j)[p] ?? 0);
/** Põe o mundo na temporada da carreira (o mundo envelhece, evolui e troca de clube a cada temporada) e acerta o que
 *  o save guarda dele: amigos que mudaram de clube ou se aposentaram e a camisa do jogador. */
export function sincronizar(pacote: PacoteDados, s: Save) {
  const antes = versaoMundo(), c = s.carreira;
  // saves de antes do acesso e rebaixamento: a pirâmide passa a valer a partir da última temporada jogada
  c.piramideDesde ??= Math.max(0, c.temporada - 1);
  const reais: TabelasReais = { ...(c.tabelaAnterior && c.temporada > 0 ? { [c.temporada - 1]: c.tabelaAnterior } : {}), ...(c.tabelasReais ?? {}) };
  sincronizarMundo(pacote, s.semente, s.carreira.temporada, s.carreira.semana, reais, c.piramideDesde);
  carregarJogosReais(pacote, c.jogosReais);
  encaixarFamiliaNoMundo(pacote, s);
  mudancaDeDivisao(pacote, s);
  repararTabela(pacote, s);
  if (c.tecnicoClube !== c.clubeId && !c.fase) {
    const t = tecnicoDoClube(pacote, idClube(c.clubeId));
    c.tecnico = t ? { ...t } : tecnicoLivrePara(pacote, idClube(c.clubeId), `${c.temporada}-chegada`); c.tecnicoClube = c.clubeId; c.resultadosClube = [];
    if (c.sugestaoPos && !c.sugestaoPos.aceita) c.sugestaoPos = undefined;
  }
  if (versaoMundo() === antes) return;
  // fechou a janela do meio do ano: as notícias saem uma vez
  const meio = janelaDoMeioAtual(pacote);
  if (meio && c.meioNoticiado !== c.temporada) { c.meioNoticiado = c.temporada; noticiasDaVirada(pacote, s, meio, "meio"); }
  // a vida dos outros jogadores do mundo: notícias da temporada, uma vez, sem o jogador da carreira
  if (c.vidaNoticiada !== c.temporada) { c.vidaNoticiada = c.temporada; noticiasDaVidaDoMundo(pacote, s); }
  for (const x of Object.values(c.relacoes?.lista ?? {})) {
    const o = ondeJoga(pacote, x.nome);
    if (o) { x.clubeId = o.clubeId; x.aposentado = undefined; } else if (!x.aposentado && mundo(pacote).info[x.clubeId] && !x.nome.startsWith("Camisa")) x.aposentado = true;
  }
  // ninguém que chegou ao clube fica com a camisa do jogador
  const clube = mundo(pacote).clube[idClube(c.clubeId)], meu = +s.jogador.numero;
  if (clube && escolheNumero(c) && meu) {
    const dono = clube.elenco.find((j) => j.numero === meu);
    if (dono) { dono.numero = numeroParaChegada(clube, dono.posicao, dono.nome, [meu, ...clube.elenco.map((j) => j.numero ?? 0)]); limparNumeros(); }
  }
}
/** Acesso ou rebaixamento: o clube do jogador mudou de divisão no mundo, e a carreira vai junto (tabela e calendário novos). */
/** Saves que pegaram o defeito antigo (a liga mudava ao reabrir e a tabela zerava no meio da temporada): refaz as rodadas
 *  perdidas. Os jogos do seu time voltam com o placar que ficou guardado; os outros são simulados, sempre do mesmo jeito. */
export function repararTabela(pacote: PacoteDados, s: Save): number {
  const c = s.carreira;
  if (c.fase || !c.tabela?.length || !c.placaresRodada) return 0;
  const meu = c.tabela.find((t) => t.clube === c.clubeId);
  const nRod = rodadasDaLiga(c.ordem.length).length;
  // só rodadas que já passaram nesta temporada e existem nesta liga
  const feitas = Object.keys(c.placaresRodada).map(Number).filter((r) => r >= 0 && r < nRod && r < c.semana - SEMANAS_PRE + 1).sort((x, y) => x - y);
  if (!meu || feitas.length <= meu.j) return 0;
  // só quando a tabela inteira foi zerada junto (todos com os mesmos jogos a menos), não numa troca de liga no meio do ano
  if (c.tabela.some((t) => t.j > meu.j + 1)) return 0;
  const faltam = feitas.slice(0, feitas.length - meu.j);
  const l = mundo(pacote).liga[infoLiga(c.ligaId).id], forca = (id: string) => l?.clubes.find((x) => x.id === id)?.forca ?? 50;
  const rng = new RNG(`${s.semente}|reparo-tabela|${c.temporada}`), formas = new Map(c.tabela.map((t) => [t.clube, t.f]));
  let n = 0;
  for (const r of faltam) for (const g of jogosDaRodada(c, r)) {
    const tc = c.tabela.find((t) => t.clube === g.casa), tf = c.tabela.find((t) => t.clube === g.fora);
    if (!tc || !tf) continue;
    const meuJogo = g.casa === c.clubeId || g.fora === c.clubeId, p = c.placaresRodada[r];
    const [a, b] = meuJogo && p ? (g.casa === c.clubeId ? p : [p[1], p[0]]) : simularPlacar(rng, forca(g.casa), forca(g.fora));
    registrar(tc, a, b); registrar(tf, b, a); n++;
  }
  for (const t of c.tabela) t.f = formas.get(t.clube); // a forma é a dos últimos jogos, que já estava certa
  return n;
}
function mudancaDeDivisao(pacote: PacoteDados, s: Save) {
  const c = s.carreira, w = mundo(pacote), id = idClube(c.clubeId), nova = w.info[id]?.ligaId;
  if (c.fase) return;
  // a tabela e o calendário sempre acompanham os clubes que estão na liga do jogador (mesmo sem clube)
  const atual = infoLiga(c.ligaId);
  const la = w.liga[atual.id];
  if (la && !atual.amador) {
    const ids = new Set(la.clubes.map((x) => x.id));
    const tabelaOk = (c.tabela ?? []).length === ids.size && [...ids].every((i) => (c.tabela ?? []).some((t) => t.clube === i));
    const difere = c.ordem.length !== ids.size || !c.ordem.every((x) => ids.has(idClube(x))) || !tabelaOk;
    // no meio da temporada a tabela do save vale: o mundo se ajusta a ela (não zera os jogos já feitos)
    const jogou = c.semana > 0 && (c.tabela ?? []).some((t) => t.j > 0) && (c.tabela ?? []).length === c.ordem.length && c.tabela.every((t) => c.ordem.includes(t.clube));
    // com a temporada andando, nunca zera: se o mundo não conseguir se ajustar, a tabela e o calendário do save continuam valendo
    if (difere && !jogou) { c.ordem = la.clubes.map((x) => x.id); c.tabela = novaTabela(la); }
    else if (difere) alinharLigaAoSave(pacote, atual.id, c.ordem.map(idClube));
  }
  if (!nova || !w.clube[id] || !w.liga[nova] || infoLiga(nova).amador || nova === atual.id) return;
  if (c.mercado?.semClube) return;
  const de = infoLiga(c.ligaId), para = infoLiga(nova), sobe = para.divisao < de.divisao || (para.divisao === de.divisao && para.nivel < de.nivel);
  const l = w.liga[nova];
  c.ligaId = nova; c.ordem = l.clubes.map((x) => x.id); c.tabela = novaTabela(l);
  const clube = infoClube(pacote, id)?.nome ?? "clube", ano = ANO_INICIAL + c.temporada;
  if (sobe) {
    noticia(s, "clube", `Acesso! O ${clube} sobe para a ${para.curto}`, `Depois da campanha na ${de.curto}, o ${clube} joga a ${para.curto} em ${ano}. ${s.jogador.apelido} vai jogar uma divisão acima.`, { k: "trofeu" });
    registrarMarco(s, { tipo: "clube", texto: `Acesso com o ${clube}: da ${de.curto} para a ${para.curto}` });
    c.moral = clamp(c.moral + 6, 0, 100); c.torcida = clamp((c.torcida ?? 50) + 8, 0, 100); c.fama = clamp(c.fama + 2, 0, 100);
  } else {
    noticia(s, "clube", `Rebaixado: o ${clube} cai para a ${para.curto}`, `A campanha na ${de.curto} não foi suficiente. Em ${ano} o ${clube} disputa a ${para.curto}.`);
    registrarMarco(s, { tipo: "clube", texto: `Rebaixado com o ${clube}: da ${de.curto} para a ${para.curto}` });
    c.moral = clamp(c.moral - 8, 0, 100); c.torcida = clamp((c.torcida ?? 50) - 5, 0, 100);
  }
}
/** Quem saiu do clube atual na virada para esta temporada (libera o número e a vaga). */
export function saidasAtuais(pacote: PacoteDados, s: Save): string[] {
  return saidasComNumero(pacote, s).map((x) => x.nome);
}
function saidasComNumero(pacote: PacoteDados, s: Save) {
  sincronizar(pacote, s);
  return s.carreira.temporada > 0 ? viradaAtual(pacote).saidas[idClube(s.carreira.clubeId)] ?? [] : [];
}
/** Elenco do clube atual (o do mundo nesta temporada). */
export function elencoAtual(pacote: PacoteDados, s: Save) {
  sincronizar(pacote, s);
  return mundo(pacote).clube[idClube(s.carreira.clubeId)].elenco;
}
/** O elenco do clube sem quem está fora por lesão grave nesta rodada. */
export function elencoDisponivel(pacote: PacoteDados, s: Save, clubeId = s.carreira.clubeId) {
  sincronizar(pacote, s);
  const fora = lesionadosDoClube(pacote, idClube(clubeId), s.carreira.semana - SEMANAS_PRE), el = mundo(pacote).clube[idClube(clubeId)]?.elenco ?? [];
  return fora.size ? el.filter((x) => !fora.has(x.nome)) : el;
}
/** O time da base do clube na categoria do jogador (sub-17 até 17 anos; sub-20 depois). */
export function timeDaBase(pacote: PacoteDados, clubeId: string, idade: number): JogadorNPC[] {
  const b = baseDoClube(pacote, clubeId), cat = idade <= 17 ? b.filter((j) => j.idade <= 17) : b.filter((j) => j.idade >= 17);
  return cat.length >= 11 ? cat : b;
}
export function gradeDoClube(pacote: PacoteDados, s: Save): Camisa[] {
  return gradeDeNumeros(mundo(pacote).clube[idClube(s.carreira.clubeId)], saidasComNumero(pacote, s), s.jogador.numero);
}
/** Pode escolher número: profissional ou na várzea/colégio/universidade (na base, o número é o da base). */
export const escolheNumero = (c: Carreira) => !c.formacao || faseAmadora(c);
export function escolherNumero(pacote: PacoteDados, s: Save, n: number): { ok: boolean; msg: string } {
  const g = gradeDoClube(pacote, s), j = s.jogador, c = s.carreira;
  if (String(n) !== j.numero && !numeroLivre(g, n)) return { ok: false, msg: `A ${n} já tem dono: ${g[n - 1]?.dono}.` };
  const antes = j.numero;
  j.numero = String(n); c.escolhaNumero = undefined;
  if (antes !== j.numero) noticia(s, "clube", `${j.apelido} com a ${n}`, `${j.apelido} vai usar a camisa ${n} no ${infoClube(pacote, c.clubeId).nome}${g[n - 1]?.liberado ? ", que ficou livre com uma saída do elenco" : ""}.`);
  return { ok: true, msg: antes === j.numero ? `Segue com a ${n}.` : `Agora você é o camisa ${n}.` };
}
/** Escolha automática: mantém o número se estiver livre; senão, o primeiro livre que combina com a posição. */
function numeroAutomatico(pacote: PacoteDados, s: Save) {
  const g = gradeDoClube(pacote, s), atual = +s.jogador.numero;
  const pref = ({ ZAG: [4, 3, 14], LAT: [2, 6, 13], VOL: [5, 8, 15], MEI: [10, 8, 20], PON: [7, 11, 17], ATA: [9, 19, 29] } as Record<string, number[]>)[s.jogador.posicao] ?? [];
  const n = numeroLivre(g, atual) ? atual : [...pref, ...g.map((x) => x.numero)].find((x) => numeroLivre(g, x)) ?? atual;
  escolherNumero(pacote, s, n);
}
export const forma = (c: Carreira) => (c.formaUlt.length ? c.formaUlt.reduce((a, b) => a + b, 0) / c.formaUlt.length : 6.5);

// ------------------------------------------------------------------ início
export interface DadosCriacao { /** dificuldade escolhida na criação */ dificuldade?: Dificuldade; resultado: ResultadoCriacao; aparencia: unknown; clube: string | null; perfil?: string; decisao?: string | null; caminho?: Caminho; cidade?: string; parentes?: EscolhaFamilia }
export interface OfertaBase { clubeId: string; nome: string; apelido: string; cores: string[]; forca: number; estrutura: number; nomeEstrutura: string; moradia: string; fila: number; texto: string; cultura: Cultura; nomeCultura: string }

/** Três clubes oferecem vaga na base. Promessa de clube grande recebe convites dos grandes; os outros, de clubes menores. */
/** Liga onde a carreira começa na base: a primeira divisão do país do jogador (ou de para onde a família foi). */
export function ligaDaBase(pacote: PacoteDados, pais: string): Liga {
  const id = LIGA_DA_BASE[pais as PaisId], w = mundo(pacote);
  return id && id !== "BRA1" && w.liga[id] ? w.liga[id] : liga(pacote);
}
export function ofertasDeBase(pacote: PacoteDados, d: DadosCriacao): OfertaBase[] {
  const l = ligaDaBase(pacote, d.resultado.escolhas.pais), perfil = definirPerfil(d.resultado), rng = new RNG(`ofertas|${d.resultado.escolhas.nome}|${d.resultado.potencial}`);
  const min = perfil.efeitos.forcaMinimaClubeInicial;
  let pool: Clube[];
  if (l.id === liga(pacote).id) {
    const casas = (pacote.clubes as unknown as { id: string; forca: number }[]);
    const forcaPacote = (id: string) => casas.find((c) => c.id === id)?.forca ?? l.clubes.find((c) => c.id === id)?.forca ?? 0;
    pool = l.clubes.filter((c) => (min ? forcaPacote(c.id) >= min : forcaPacote(c.id) <= 72));
  } else {
    // fora do Brasil: promessa de clube grande vai para o terço de cima da liga; os outros, para os três quartos de baixo
    const ord = [...l.clubes].sort((a, b) => b.forca - a.forca);
    pool = min ? ord.slice(0, Math.max(3, Math.ceil(ord.length / 3))) : ord.slice(Math.floor(ord.length / 4));
  }
  if (pool.length < 3) pool = [...l.clubes];
  const escolhidos: Clube[] = [];
  const coracao = l.clubes.find((c) => c.id === d.clube);
  if (coracao && pool.includes(coracao)) escolhidos.push(coracao);
  while (escolhidos.length < 3) { const c = rng.pick(pool); if (!escolhidos.includes(c)) escolhidos.push(c); }
  return escolhidos.map((c) => {
    const cc = clubeCasa(pacote, c.id), est = estruturaDoClube(cc), alojId = alojamentosDoClube(cc)[0], aloj = { nome: nomeImovel(novoEstado(0, alojId, cc), IMOVEL[alojId]) };
    const fila = c.elenco.filter((j) => j.posicao === d.resultado.escolhas.posicao).length;
    const cult = culturaBase(c.id);
    const estrutura = est >= 4 ? "Estrutura de primeiro mundo" : est === 1 ? "Clube pobre, moradia apertada" : est === 2 ? "Clube modesto, pouco conforto" : "Clube organizado";
    const base = cult >= 5 ? "e aqui se vive de revelar garotos: a chance chega cedo." : cult === 4 ? "e aqui se gosta de lançar jovens." : cult <= 2 ? "mas aqui se prefere contratar pronto: subir vai exigir muito." : est >= 4 ? "mas a fila para subir é longa." : "e quem estiver melhor joga.";
    const texto = (c.id === d.clube ? "O clube do seu coração abriu as portas. " : "") + `${estrutura}, ${base}`;
    return { clubeId: c.id, nome: c.nome, apelido: cc.apelido, cores: cc.cores, forca: Math.round(cc.forca), estrutura: est, nomeEstrutura: ESTRUTURAS[est], moradia: aloj.nome, fila, texto, cultura: cult, nomeCultura: NOME_CULTURA[cult] };
  });
}

/** Ofertas de início para cada caminho: base (Série A), várzea da cidade, academia da liga americana ou colégio nos EUA. */
export function ofertasDoCaminho(pacote: PacoteDados, d: DadosCriacao, caminho: Caminho, cidade = "SP"): OfertaBase[] {
  if (caminho === "base") return ofertasDeBase(pacote, d);
  const w = mundo(pacote), r = d.resultado, rng = new RNG(`ofertas|${caminho}|${cidade}|${r.escolhas.nome}|${r.potencial}`);
  // ligas de onde saem as ofertas: várzea da cidade, academia americana, colégio americano, academia europeia, peneira no exterior ou colégio japonês
  const ligasIds: string[] = caminho === "varzea" ? [`VAR-${cidade}`] : caminho === "eua_academia" ? ["USA1"] : caminho === "eua_escola" ? ["USA-HS"]
    : caminho === "academia_elite" ? ["FRA1", "GER1"] : caminho === "peneira_exterior" ? (r.escolhas.pais === "TUR" ? ["GER1"] : ["ESP1", "FRA1"]) : ["JPN-HS"];
  const pool = ligasIds.flatMap((id) => w.liga[id]?.clubes ?? []).filter((c) => !["US-TOR", "US-VAN", "US-MTL"].includes(c.id)); // academia nos EUA (sem os clubes do Canadá)
  const escolhidos: Clube[] = [];
  while (escolhidos.length < 3 && pool.length) escolhidos.push(pool.splice(rng.int(0, pool.length - 1), 1)[0]);
  return escolhidos.map((c) => {
    const cc = clubeCasa(pacote, c.id), info = w.info[c.id];
    const fila = c.elenco.filter((j) => j.posicao === r.escolhas.posicao).length;
    const liga = infoLiga(c.ligaId).curto;
    const texto = caminho === "varzea" ? `Time de bairro ${NA_CIDADE[cidade]}. Terrão, marmanjo e olheiro na beira do campo de vez em quando. Você mora com a família.`
      : caminho === "eua_academia" ? `A família se muda para ${info.cidade}. Academia de clube da liga americana: quem se destaca assina contrato homegrown já aos 15.`
      : caminho === "eua_escola" ? `Colégio em Miami, com time de futebol e aulas em inglês. Depois, bolsa numa universidade e o draft.`
      : caminho === "academia_elite" ? `Categoria de base do ${c.nome} (${liga}). Você se muda para ${info.cidade}; quem se destaca assina contrato de formação aos 15.`
      : caminho === "peneira_exterior" ? `Peneira no ${c.nome} (${liga}), em ${info.cidade}. Aprovado, você entra na base do clube.`
      : `Colégio em ${info.cidade}, com time de futebol. Depois, a universidade e a liga japonesa.`;
    const local = caminho === "varzea" ? { estr: 1, nomeEstr: "Campo de terra", moradia: "Casa dos pais", nomeCult: "Time de bairro" }
      : caminho === "eua_academia" ? { estr: 4, nomeEstr: "Academia profissional", moradia: `Casa da família em ${info.cidade}`, nomeCult: "Academia" }
      : caminho === "eua_escola" ? { estr: 3, nomeEstr: "Estrutura de colégio americano", moradia: "Casa de família anfitriã", nomeCult: "Colégio" }
      : caminho === "academia_elite" ? { estr: 5, nomeEstr: "Categoria de base de elite", moradia: `Alojamento do clube em ${info.cidade}`, nomeCult: "Academia" }
      : caminho === "peneira_exterior" ? { estr: 4, nomeEstr: "Centro de treinamento", moradia: `Alojamento do clube em ${info.cidade}`, nomeCult: "Base" }
      : { estr: 3, nomeEstr: "Estrutura de colégio japonês", moradia: `Alojamento do colégio em ${info.cidade}`, nomeCult: "Colégio" };
    return { clubeId: c.id, nome: c.nome, apelido: cc.apelido, cores: cc.cores, forca: Math.round(c.forca), estrutura: local.estr,
      nomeEstrutura: local.nomeEstr, moradia: local.moradia, fila, texto, cultura: 3 as Cultura, nomeCultura: local.nomeCult };
  });
}

export function novoJogo(pacote: PacoteDados, d: DadosCriacao, clubeId: string, sementeFixa?: string): Save {
  const r = d.resultado, e = r.escolhas, perfil = definirPerfil(r);
  const ef: EfeitosPerfil = { ...perfil.efeitos };
  const dec = perfil.evento?.opcoes.find((o) => o.id === d.decisao);
  if (dec) for (const [k, v] of Object.entries(dec.efeitos)) {
    const chave = k as keyof EfeitosPerfil;
    if (typeof v === "number") (ef as Record<string, unknown>)[chave] = ((ef[chave] as number | undefined) ?? 0) + v; else (ef as Record<string, unknown>)[chave] = v;
  }
  const pers = { ...r.personalidade, profissionalismo: clamp(r.personalidade.profissionalismo + (ef.profissionalismo ?? 0), 1, 20) };
  const semente = sementeFixa ?? `${e.nome}|${r.potencial}|${Date.now() % 100000}`;
  const caminho: Caminho = d.caminho ?? "base", fase = FASE_INICIAL[caminho];
  const l = caminho === "base" ? (liga(pacote).clubes.some((x) => x.id === clubeId) ? liga(pacote) : ligaDoClube(pacote, clubeId)) : ligaDoClube(pacote, clubeId), rng = new RNG(semente);
  const jogador: Jogador = {
    nome: e.nome, apelido: e.apelido || e.nome.split(" ")[0], posicao: e.posicao, pais: e.pais, nacionalidade: r.nacionalidade, idade: IDADE_INICIAL[caminho],
    at: { ...r.atributos }, pot: r.potencial, faixaPot: r.faixaPotencial, personalidade: pers, tracos: r.tracos, perfilId: perfil.id, perfilNome: perfil.nome,
    aparencia: d.aparencia, numero: String(rng.int(26, 49)), familia: e.familia,
    alturaCm: e.alturaCm, pe: e.pe, visual: { ...VISUAL_PADRAO, tatuagens: {}, fisico: fisicoInicial(r.atributos) },
  };
  // quem começa antes dos 16 ainda tem uns anos de desenvolvimento pela frente
  const anosAntes = 16 - jogador.idade;
  if (anosAntes > 0) for (const k of ATRIBUTOS) jogador.at[k] = clamp(Math.round(jogador.at[k] - 2.2 * anosAntes), 15, 99);
  const ordem = l.clubes.map((c) => c.id);
  for (let i = ordem.length - 1; i > 0; i--) { const j = rng.int(0, i); [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; }
  const fama = ef.fama ?? 0;
  const carreira: Carreira = {
    clubeId, salario: fase ? 0 : 3000, anosContrato: fase ? 4 : 2, formacao: true, agente: ef.agente ?? "pai",
    ...(caminho === "base" ? (l.id === liga(pacote).id ? {} : { ligaId: l.id }) : { ligaId: l.id, fase, ...(fase !== "academia" ? { escolhaNumero: "chegada" as const } : {}), caminho: { convites: [], seq: 0, temporadasFase: 0, cidade: d.cidade, tipo: caminho } }),
    moral: 62, fama, seguidores: Math.round((ef.seguidores ?? 0) + 300), cansaco: 0, lesao: 0, relTecnico: clamp(50 + (ef.relTecnico ?? 0), 0, 100), formaUlt: [],
    bonusEvolucao: ef.bonusEvolucao ?? 0, patrocinioMensal: ef.patrocinioMensal ?? 0, mesesPatrocinio: ef.mesesPatrocinio ?? 0, pressao: ef.pressao ?? 0,
    vidaNoturna: r.vidaNoturnaInicial + (ef.vidaNoturna ?? 0), exposicao: ef.exposicao ?? 0,
    temporada: 0, semana: 0, ordem, tabela: novaTabela(l), stats: statsVazias(), historico: [],
    ...(d.parentes && (d.parentes.pai !== "sortear" || d.parentes.irmaos !== "sortear") ? { escolhaFamilia: d.parentes } : {}),
  };
  const cc = clubeCasa(pacote, clubeId);
  const casa = novoEstado(r.dinheiroInicial, fase ? "aloj-familia" : alojamentosDoClube(cc)[0], cc);
  const save: Save = { versao: 1, semente, jogador, carreira, casa, noticias: [] };
  const c = clubeDe(l, clubeId);
  if (!fase) noticia(save, "clube", `Bem-vindo ao ${c.nome}`, `${jogador.apelido} assina com a base do ${c.nome}. Mora em: ${nomeImovel(casa, IMOVEL[casa.imovel])}. Ajuda de custo de ${valorBrl(3000)} por mês.`);
  else noticia(save, "clube", fase === "varzea" ? `${jogador.apelido} no ${c.nome}` : fase === "academia" ? `De mudança para os EUA` : `Primeiro dia no colégio`,
    fase === "varzea" ? `Aos ${jogador.idade} anos, ${jogador.apelido} começa no ${c.nome}, na várzea ${DA_CIDADE[d.cidade ?? "SP"]}. Sem salário: a família banca. Jogando bem, aparece olheiro.`
    : fase === "academia" ? `A família de ${jogador.apelido} se muda para ${infoClube(pacote, clubeId).cidade}. Ele entra na academia do ${c.nome}, aos ${jogador.idade} anos.`
    : `${jogador.apelido} começa o high school no ${c.nome}, em Miami, aos ${jogador.idade} anos. Aulas em inglês de manhã, treino à tarde.`);
  void CAMINHOS;
  if (perfil.evento) noticia(save, "vida", perfil.evento.titulo, dec ? dec.resultado : perfil.evento.texto);
  sincronizar(pacote, save);
  // o nível de cada carreira é o do próprio jogador: números realistas para o OVR que ele tem (as carreiras antigas seguem como eram)
  save.dificuldade = d.dificuldade ?? "realista";
  return save;
}
const statsVazias = (): Stats => ({ jogos: 0, titular: 0, gols: 0, assist: 0, notas: [], base: 0, baseGols: 0 });
/** Trocou de clube no meio da temporada: o que fez no clube antigo vira uma linha própria no histórico (e os números recomeçam). */
export function fecharPassagemNoClube(pacote: PacoteDados, s: Save) {
  const c = s.carreira, j = s.jogador, st = c.stats, sc = c.statsCopa, se = c.statsEstadual;
  if (c.semana <= SEMANAS_PRE || !(st.jogos || st.base || sc?.jogos || se?.jogos)) return;
  const media = (x: number[]) => (x.length ? +(x.reduce((a, b) => a + b, 0) / x.length).toFixed(2) : 0);
  const info = infoClube(pacote, c.clubeId), camp = (id: CopaId | undefined, x?: { jogos: number; gols: number; assist: number; notas?: number[] }) => id && x?.jogos ? { id, nome: COPAS[id].nome, fase: "Até a saída", campeao: false, jogos: x.jogos, gols: x.gols, assist: x.assist, ...(x.notas?.length ? { nota: +(x.notas.reduce((a, b) => a + b, 0) / x.notas.length).toFixed(2) } : {}) } : undefined;
  const copaId = (Object.keys(c.copas ?? {}) as CopaId[]).find((k) => !ehEstadual(k) && !ehDeSelecao(k) && !["INT", "MUN"].includes(k) && c.copas![k]!.clubes.includes(c.clubeId));
  const estId = (Object.keys(c.copas ?? {}) as CopaId[]).find((k) => ehEstadual(k) && c.copas![k]!.clubes.includes(c.clubeId));
  const r: ResumoTemporada = { parcial: true, ...(c.fase ? { fase: c.fase } : {}), ano: ANO_INICIAL + c.temporada, idade: j.idade, clube: info?.nome ?? c.clubeId, clubeId: c.clubeId, liga: infoLiga(c.ligaId).curto,
    ovr: Math.round(ovr(j)), jogos: st.jogos, gols: st.gols, assist: st.assist, nota: media(st.notas), posicao: 0, titulo: false, base: st.base, baseGols: st.baseGols,
    ...(st.mvp ? { mvp: st.mvp } : {}), ...(st.selRodada ? { selRodada: st.selRodada } : {}), ...(st.selMes ? { selMes: st.selMes } : {}) };
  const cp = camp(copaId, sc), ce = camp(estId, se);
  if (cp) r.copa = cp;
  if (ce) r.estadual = ce;
  c.historico.push(r);
  c.stats = statsVazias(); c.statsCopa = undefined; c.statsEstadual = undefined; c.notasRodada = undefined;
}

/** Campanhas da temporada em andamento (copa, estadual, Mundial de Clubes…), no mesmo formato que entram no histórico. */
export function campanhasAtuais(c: Carreira): Pick<ResumoTemporada, "copa" | "estadual" | "extras"> {
  const out: Pick<ResumoTemporada, "copa" | "estadual" | "extras"> = {};
  const minhas = Object.values(c.copas ?? {}).filter((e) => e && e.clubes.includes(c.clubeId)) as EstadoCopa[];
  for (const ec of minhas) {
    const estadual = ehEstadual(ec.id), extra = ec.id === "INT" || ec.id === "MUN" || ec.id === "NAC", sc = estadual ? c.statsEstadual : extra ? c.statsExtra?.[ec.id] : c.statsCopa;
    if (!sc?.jogos) continue;
    const camp = { id: ec.id, nome: COPAS[ec.id].nome, fase: NOME_FASE[ec.chegou[c.clubeId]] ?? "", campeao: ec.campeao === c.clubeId, jogos: sc.jogos, gols: sc.gols, assist: sc.assist, ...(sc.notas.length ? { nota: +(sc.notas.reduce((a, b) => a + b, 0) / sc.notas.length).toFixed(2) } : {}) };
    if (extra) (out.extras ??= []).push(camp); else out[estadual ? "estadual" : "copa"] = camp;
  }
  return out;
}
export function rotuloSemana(c: Carreira): string {
  const ano = ANO_INICIAL + c.temporada;
  const r = c.semana - SEMANAS_PRE + 1;
  if (c.semana >= SEMANAS_TEMPORADA) return `Mundial de Clubes ${ano} · ${["1ª rodada", "2ª rodada", "3ª rodada", "oitavas", "quartas", "semifinal", "final"][c.semana - SEMANAS_TEMPORADA] ?? "fim"}`;
  return c.semana < SEMANAS_PRE ? `Pré-temporada ${ano} · semana ${c.semana + 1}` : r > nRodadas(c) ? `Temporada ${ano} · fim de calendário` : `Temporada ${ano} · rodada ${r}`;
}
/** Durante o fechamento da temporada, as notícias saem com a data "Fim da temporada" (e não a da semana do calendário). */
let rotuloFim: string | undefined;
export function noticia(s: Save, tipo: Noticia["tipo"], titulo: string, texto: string, img?: ImgNoticia) {
  s.noticias.unshift({ semana: rotuloFim ?? rotuloSemana(s.carreira), titulo, texto, tipo, ...(img ? { img } : {}) });
  s.noticias = s.noticias.slice(0, 80);
  const m = marcoDaNoticia(tipo, titulo, texto, img);
  if (m) registrarMarco(s, m);
}

// ------------------------------------------------------------------ calendário
export interface Jogo { casa: string; fora: string }
export function jogosDaRodada(c: Carreira, rodada: number): Jogo[] {
  return rodadasDaLiga(c.ordem.length)[rodada].map(([a, b]) => ({ casa: c.ordem[a], fora: c.ordem[b] }));
}
/** Adversário da semana, seja jogo de liga, de copa ou de seleção (o de meio de semana também conta). */
export function adversarioDaSemana(pacote: PacoteDados, s: Save): string | undefined {
  const cp = jogoCopaDaSemana(pacote, s);
  if (cp) {
    const meu = [cp.jogo.casa, cp.jogo.fora].includes(s.carreira.clubeId) ? s.carreira.clubeId : idSelecao(s.jogador.nacionalidade);
    return cp.jogo.casa === meu ? cp.jogo.fora : cp.jogo.casa;
  }
  return jogoDaSemana(s)?.adversario;
}
export function jogoDaSemana(s: Save): (Jogo & { rodada: number; souCasa: boolean; adversario: string }) | undefined {
  const c = s.carreira;
  if (c.semana < SEMANAS_PRE || c.semana - SEMANAS_PRE >= nRodadas(c)) return;
  const r = c.semana - SEMANAS_PRE, j = jogosDaRodada(c, r).find((x) => x.casa === c.clubeId || x.fora === c.clubeId);
  if (!j) return;
  return { ...j, rodada: r, souCasa: j.casa === c.clubeId, adversario: j.casa === c.clubeId ? j.fora : j.casa };
}

// ------------------------------------------------------------------ escalação
export type Escalacao = "titular" | "banco" | "base" | "fora" | "lesionado" | "semJogo" | "suspenso";
export const NOME_ESCALACAO: Record<Escalacao, string> = {
  titular: "Titular", banco: "No banco", base: "Jogo da base", fora: "Fora dos relacionados", lesionado: "Lesionado", semJogo: "Sem jogo", suspenso: "Suspenso",
};
/** Média dos 11 melhores do elenco (o nível de titular do clube). */
const mediaTitulares = (el: { ovr: number }[]) => { const t = el.map((x) => x.ovr).sort((a, b) => b - a).slice(0, 11); return t.length ? t.reduce((a, b) => a + b, 0) / t.length : 65; };
/** Confiança que o técnico tem só pelo nível: quem está acima da média dos titulares começa com crédito. */
export function confiancaPeloNivel(pacote: PacoteDados, s: Save): number {
  if (s.carreira.mercado?.semClube) return 0;
  return clamp(50 + (ovr(s.jogador) - mediaTitulares(elencoDisponivel(pacote, s))) * 4, 0, 90);
}
export function escalacao(pacote: PacoteDados, s: Save, cansacoPrevisto = s.carreira.cansaco, copa = false, estadual = false): Escalacao {
  const c = s.carreira, j = s.jogador;
  if (c.mercado?.semClube) return "semJogo"; // sem clube: treina sozinho, não joga
  if (c.lesao > 0) return "lesionado";
  if (!copa && c.semana < SEMANAS_PRE) return "semJogo";
  if (copa ? (estadual ? c.suspensaoEstadual : c.suspensaoCopa) : c.suspensao) return "suspenso";
  if (c.vestiario?.geladeira && c.vestiario.clubeId === c.clubeId && !c.formacao) return "fora"; // geladeira do técnico
  if (copa) { const e = escalacao(pacote, { ...s, carreira: { ...c, suspensao: 0, semana: Math.max(c.semana, SEMANAS_PRE) } }, cansacoPrevisto); return e === "base" ? "fora" : e; }
  const elenco = elencoDisponivel(pacote, s), tec = c.tecnico;
  const fn = funcaoDoJogador(s);
  const ajusteFuncao = fn ? clamp((encaixe(j.at, extrasDe(j), fn) - ovr(j)) * 0.2, -3, 3) : 0;
  // técnico que fala a sua língua conversa melhor com você (a adaptação ao país já pesa em campo)
  const comunicacao = tec && linguaDe(tec.nacionalidade) === linguaDe(j.nacionalidade) ? 0.5 : 0;
  // o técnico confia em quem é bom: a confiança nunca fica abaixo do que o nível dele merece no elenco
  const confia = Math.max(c.relTecnico, confiancaPeloNivel(pacote, s));
  // cansaço só pesa quando é alto (os rivais também rodam); um pouco cansado ainda joga
  const cansacoPesa = Math.max(0, cansacoPrevisto - 40) * 0.75;
  // uma nota ruim isolada pesa pouco; quem vem sendo titular ganha crédito (até +3)
  const formaEf = 6.5 + (forma(c) - 6.5) * 0.6, sequencia = Math.min(3, c.seqTitular ?? 0);
  const meu = sequencia + pontuacaoTitular(ovr(j), formaEf, confia, cansacoPesa) + bonusJovem(c.clubeId, j.idade) + bonusDoTecnico(tec, j.posicao, j.idade) + ajusteFuncao + comunicacao;
  const rivais = elenco.filter((x) => x.posicao === j.posicao);
  const rank = rivais.filter((x) => pontuacaoTitular(x.ovr, 6.5, 50, 0) + bonusDoTecnico(tec, x.posicao, x.idade) > meu).length;
  // a formação do técnico decide quantas vagas a posição tem; craque sem vaga no esquema joga adaptado em outra
  let vagas = vagasNaFormacao(tec, j.posicao);
  if (vagas === 0 && rivais.every((x) => x.ovr <= ovr(j) - 2) && ovr(j) >= mediaTitulares(elenco) + 2) vagas = 1;
  if (rank < vagas) return "titular";
  // relacionados: 11 titulares e uns 12 no banco, cerca de dois por posição
  if (rank <= vagas + 2 || ovr(j) >= mediaTitulares(elenco) - 2) return "banco";
  if (j.idade <= 19) {
    // garoto da base em grande fase ganha chance de ficar no banco do profissional
    const sub = chanceSubir(c.clubeId);
    if (faseAmadora(c)) return "banco"; // várzea, colégio e universidade: não existe time de base
    if (forma(c) >= sub.formaMin && c.relTecnico >= 60 && rngDe(s, "relacionado").chance(sub.chance)) return "banco";
    return "base";
  }
  return "fora";
}

// ------------------------------------------------------------------ copas continentais
/** As copas da temporada (criadas no começo dela pela tabela final da anterior). */
export function copasDe(pacote: PacoteDados, s: Save): Partial<Record<CopaId, EstadoCopa>> {
  const c = s.carreira, w = mundo(pacote);
  // a copa nacional leva o nome do país do clube (Copa do Brasil, Copa do Rei...)
  const paisClube = w.info[c.clubeId]?.pais;
  if (paisClube) nomearCopaNacional(paisClube);
  const algum = Object.values(c.copas ?? {})[0];
  if (c.copas && algum && algum.temporada === c.temporada) {
    // save de antes da copa nacional existir: entra já nesta temporada, com as semanas que passaram simuladas
    if (!c.copas.NAC && paisClube) {
      const pn = participantesNac(w.liga, paisClube, (lid) => infoLiga(lid)), forca = (id: string) => w.clube[id]?.forca ?? 60;
      if (pn.length) { const e = novaCopa("NAC", c.temporada, pn, forca, (id) => w.clube[id]?.pais ?? "", regiaoNaCopa, s.semente); for (let sem = 0; sem < c.semana; sem++) rodarSemana(e, sem, forca, rngDe(s, "nac-atraso", String(sem))); c.copas.NAC = e; }
    }
    return c.copas;
  }
  const fonte = { ligas: w.liga, tabelaReal: c.tabelaAnterior, semente: s.semente, temporada: c.temporada, cidade: (id: string) => w.info[id]?.cidade ?? "" };
  const forca = (id: string) => w.clube[id]?.forca ?? 60, pais = (id: string) => w.clube[id]?.pais ?? "";
  const copas: Partial<Record<CopaId, EstadoCopa>> = Object.fromEntries((Object.keys(COPAS) as CopaId[]).filter((id) => !["INT", "MUN", "SEL", "COP", "EUR", "AME", "AFR", "ASI", "FIN", "NAC"].includes(id)).map((id) => [id, novaCopa(id, c.temporada, classificados(fonte, id), forca, pais, regiaoNaCopa, s.semente)]));
  // copa nacional do país do clube: primeira e segunda divisão, mata-mata
  if (paisClube) { const pn = participantesNac(w.liga, paisClube, (lid) => infoLiga(lid)); if (pn.length) copas.NAC = novaCopa("NAC", c.temporada, pn, forca, pais, regiaoNaCopa, s.semente); }
  // Intercontinental: campeões da temporada passada (Concacaf = campeão mexicano, Libertadora, Asiática, Champions)
  const p = palmaresDe(pacote, s, c.temporada - 1);
  const ints = [p.campeoes.CON ?? p.ordens.MEX1?.[0], p.campeoes.LIB, p.campeoes.ACL, p.campeoes.UCL];
  if (ints.every(Boolean) && new Set(ints).size === 4) copas.INT = novaCopa("INT", c.temporada, ints as string[], forca, pais, regiaoNaCopa, s.semente);
  // Mundial de Clubes: a cada quatro anos, 32 clubes, no fim da temporada
  // seleção do jogador: três datas FIFA (Eliminatórias nos anos antes da Copa, amistosos no resto)
  const nac = s.jogador.nacionalidade;
  if (temSelecao(nac)) {
    const minha = selecaoDe(pacote, nac)!, rs = new RNG(`${s.semente}|datas|${c.temporada}`), elim = c.temporada % 4 !== 0;
    const conf = confederacao(nac), cand = todasSelecoes(pacote).filter((x) => x.pais !== nac && (!elim || confederacao(x.pais) === conf));
    const advs = rs.shuffle([...cand].sort((a, b) => Math.abs(a.forca - minha.forca) - Math.abs(b.forca - minha.forca)).slice(0, 8)).slice(0, 3).map((x) => x.id);
    if (advs.length === 3) { const e = novaCopa("SEL", c.temporada, [minha.id, ...advs], forca, pais, regiaoNaCopa, s.semente); for (const j of e.jogos) j.fase = elim ? "eliminatorias" : "amistoso"; copas.SEL = e; }
  }
  // Copa do Mundo de seleções (2030, 2034...): 32 seleções, grupos e mata-mata nas semanas 40 a 46
  if (ehCopaDoMundo(c.temporada)) copas.COP = novaCopa("COP", c.temporada, participantesCopa(pacote, c.temporada), forca, pais, (id) => confederacao(w.clube[id]?.pais ?? ""), s.semente);
  // Eurocopa, Copa América, Copa Africana e Copa da Ásia (2028, 2032...): no fim da temporada, como a Copa
  const confNat = (id: string) => confederacao(w.clube[id]?.pais ?? "");
  if (ehTorneioContinental(c.temporada)) for (const id of ["EUR", "AME", "AFR", "ASI"] as TorneioId[]) copas[id] = novaCopa(id, c.temporada, participantesTorneio(pacote, id, c.temporada), forca, pais, confNat, s.semente);
  // Finalíssima: campeão da Eurocopa × campeão da Copa América do ano anterior, jogo único numa data FIFA
  if (ehFinalissima(c.temporada)) { const pp = palmaresDe(pacote, s, c.temporada - 1), a = pp.campeoes.EUR, b = pp.campeoes.AME; if (a && b) copas.FIN = novaCopa("FIN", c.temporada, [a, b], forca, pais, confNat, s.semente); }
  if (ehMundial(c.temporada)) copas.MUN = novaCopa("MUN", c.temporada, participantesMundial(pacote, s, c.temporada), forca, pais, (id) => confederacao(pais(id) || w.info[id]?.pais || ""), s.semente);
  c.copas = copas;
  return c.copas;
}

// ------------------------------------------------------------------ histórico das copas (Intercontinental e Mundial)
/** O que ficou de uma temporada: campeão e até onde cada clube foi em cada copa continental, e a tabela final de algumas ligas. */
export interface Palmares { campeoes: Partial<Record<CopaId, string>>; chegou: Partial<Record<CopaId, Record<string, string>>>; ordens: Record<string, string[]> }
const LIGAS_PALMARES = ["MEX1", "USA1", "BRA1", "ESP1", "KSA1"];
const simulados = new Map<string, Palmares>();
/** Palmarés de uma temporada: o guardado na carreira, ou (antes da carreira começar) simulado, sempre igual. */
export function palmaresDe(pacote: PacoteDados, s: Save, t: number): Palmares {
  const guardado = s.carreira.palmares?.[t];
  if (guardado) return guardado;
  const k = `${s.semente}|${t}`, ja = simulados.get(k);
  if (ja) return ja;
  const w = mundo(pacote), forca = (id: string) => w.clube[id]?.forca ?? 60, pais = (id: string) => w.clube[id]?.pais ?? "";
  const fonte = { ligas: w.liga, semente: `${s.semente}|sim`, temporada: t, cidade: (id: string) => w.info[id]?.cidade ?? "" };
  const p: Palmares = { campeoes: {}, chegou: {}, ordens: Object.fromEntries(LIGAS_PALMARES.map((l) => [l, ordemFinal(fonte, l)])) };
  for (const id of ["LIB", "UCL", "ACL", "CON"] as CopaId[]) {
    const e = novaCopa(id, t, classificados(fonte, id), forca, pais, regiaoNaCopa, `${s.semente}|sim`), rng = new RNG(`${s.semente}|sim|${id}|${t}`);
    for (let sem = 0; sem < SEMANAS_TEMPORADA; sem++) rodarSemana(e, sem, forca, rng);
    p.campeoes[id] = e.campeao; p.chegou[id] = e.chegou;
  }
  simulados.set(k, p);
  return p;
}
const PONTOS_FASE: Record<string, number> = { grupos: 1, liga: 1, playoff: 1.5, oitavas: 2, quartas: 3, semi: 4, final: 5 };
const SEDES = ["BRA1", "ESP1", "USA1", "KSA1"]; // 2029 Brasil, 2033 Espanha, 2037 EUA, 2041 Arábia...
/**
 * Os 32 do Mundial (critério da FIFA adaptado): por continente, os campeões das quatro últimas temporadas e depois o
 * ranking de resultados nelas (até 2 por país, fora campeões). Europa 12, América do Sul 6, Ásia 4, Concacaf 4
 * (campeões e melhores de México e EUA), África 4 e Oceania 1 (convidados) e 1 do país-sede.
 */
export function participantesMundial(pacote: PacoteDados, s: Save, t: number): string[] {
  const w = mundo(pacote), ps = [t - 1, t - 2, t - 3, t - 4].map((x) => palmaresDe(pacote, s, x)), pais = (id: string) => w.info[id]?.pais ?? "";
  const lista: string[] = [];
  const porCopa = (id: CopaId, n: number) => {
    const campeoes = [...new Set(ps.map((p) => p.campeoes[id]).filter(Boolean) as string[])].slice(0, n);
    const pts: Record<string, number> = {};
    for (const p of ps) for (const [cl, f] of Object.entries(p.chegou[id] ?? {})) pts[cl] = (pts[cl] ?? 0) + (PONTOS_FASE[f] ?? 0) + (p.campeoes[id] === cl ? 2 : 0);
    const sel = [...campeoes];
    for (const cl of Object.keys(pts).sort((a, b) => pts[b] - pts[a])) {
      if (sel.length >= n) break;
      if (sel.includes(cl) || lista.includes(cl) || sel.filter((x) => pais(x) === pais(cl)).length >= 2) continue;
      sel.push(cl);
    }
    lista.push(...sel);
  };
  porCopa("UCL", 12); porCopa("LIB", 6); porCopa("ACL", 4); porCopa("CON", 4);
  // África e Oceania (convidados) e o país-sede
  lista.push(...Object.values(w.clube).filter((c) => c.ligaId === "CONV" && confederacao(c.pais) === "CAF").sort((a, b) => b.forca - a.forca).slice(0, 4).map((c) => c.id));
  lista.push(...Object.values(w.clube).filter((c) => c.ligaId === "CONV" && confederacao(c.pais) === "OFC").map((c) => c.id).slice(0, 1));
  const sede = SEDES[Math.floor((t - 3) / 4) % SEDES.length], daSede = ps[0].ordens[sede]?.find((x) => !lista.includes(x));
  if (daSede) lista.push(daSede);
  const forca = (id: string) => w.clube[id]?.forca ?? 60;
  return lista.slice(0, 32).sort((a, b) => forca(b) - forca(a));
}
/** O clube do jogador ainda tem jogo no Mundial, ou a seleção dele (com ele convocado) na Copa do Mundo: a temporada só acaba depois. */
export const noMundial = (s: Save) => {
  const c = s.carreira, e = c.copas?.MUN, nat = idSelecao(s.jogador.nacionalidade);
  const clube = !!e && e.jogos.some((j) => j.gc === undefined && (j.casa === c.clubeId || j.fora === c.clubeId));
  const selecao = TORNEIOS_FIM.some((id) => { const cop = c.copas?.[id]; return !!cop && c.selecao?.conv[chaveConv(id, c.temporada, 0)] === true && cop.jogos.some((j) => j.gc === undefined && (j.casa === nat || j.fora === nat)); });
  return clube || selecao;
};
const TROFEU_PREMIO: Record<IdPremio, [string, number, [string, string]]> = {
  BOLA: ["bola", 15, ["#E3B341", "#B8892B"]], BEST: ["estrela", 10, ["#E3B341", "#1E3A6B"]], UEFA: ["placa", 9, ["#C0C8D8", "#0B2F7A"]], REI: ["prato", 8, ["#E3B341", "#2E7D4F"]],
  ASIA: ["placa", 6, ["#E3B341", "#8A1C1C"]], AFR: ["placa", 6, ["#E3B341", "#2E7D4F"]], KOPA: ["bola", 6, ["#C0C8D8", "#8F96A3"]], YASHIN: ["placa", 6, ["#E3B341", "#222222"]], CHUTEIRA: ["chuteira", 8, ["#E3B341", "#B8892B"]],
};
/** Fim da temporada: os prêmios do mundo, com o jogador do usuário concorrendo com os números da liga dele. */
function premiosDoMundo(pacote: PacoteDados, s: Save, r: ResumoTemporada, ev: string[]) {
  const c = s.carreira, j = s.jogador, w = mundo(pacote), ano = r.ano;
  const fonte = { ligas: w.liga, tabelaReal: { ligaId: infoLiga(c.ligaId).id, ordem: ordenar(c.tabela).map((x) => x.clube) }, semente: `${s.semente}|sim`, temporada: c.temporada };
  const campeaoLiga: Record<string, string | undefined> = {};
  for (const id of Object.keys(w.liga)) if (id !== "SELECOES" && id !== "CONV") campeaoLiga[id] = ordemFinal(fonte, id)[0];
  const faseDe = (e: EstadoCopa | undefined, id: string) => !e ? undefined : e.campeao === id ? "campeao" : e.chegou[id];
  const cands: Candidato[] = candidatosDoAno(pacote);
  const minimo = Math.ceil(nRodadas(c) * 0.5);
  const meus = c.selecao?.copas.filter((x) => x.ano === ano) ?? [];
  if (!c.fase && r.jogos >= minimo) cands.push({ nome: j.apelido, clubeId: c.clubeId, posicao: j.posicao, nota: r.nota, gols: r.gols, assist: r.assist, jogos: r.jogos, idade: j.idade, ligaId: infoLiga(c.ligaId).id, ovr: ovr(j) + (c.fama - 50) / 10, nacionalidade: j.nacionalidade, minimo, eu: true });
  // Revista ISPN: os 100 melhores do mundo, da Europa, das Américas e sub-21 (troféu com a posição para quem entra)
  try {
    const campeoes = [...Object.values(campeaoLiga), ...Object.values(c.copas ?? {}).map((e) => e?.campeao)].filter(Boolean) as string[];
    const eu = cands.filter((x) => (x as { eu?: boolean }).eu);
    const ed = montarRevista(pacote, ano, eu, campeoes);
    const rev = (c.revista ??= {}); rev[ano] = ed;
    for (const k of Object.keys(rev).map(Number).sort((x, y) => x - y).slice(0, -3)) delete rev[k];
    const CORES_ISPN: Record<ListaRevista, [string, string]> = { mundo: ["#C8102E", "#E3B341"], europa: ["#0B2F7A", "#E3B341"], americas: ["#0B7A3B", "#E3B341"], sub21: ["#7A3BC8", "#E3B341"] };
    for (const m of minhasPosicoes(ed)) {
      const nomeL = LISTAS_REVISTA.find((x) => x.id === m.id)!.nome, nomeT = `ISPN · ${m.pos}º · ${nomeL} ${ano}`;
      receberReliquias(s, [{ conquista: `trofeu-ispn-${m.id}`, reliquia: { id: `rel-ispn-${m.id}-${ano}`, chave: `trofeu-ispn-${m.id}`, tipo: "trofeu", nome: nomeT, legenda: `Revista ISPN · ${infoClube(pacote, c.clubeId)?.nome ?? ""} · ${ano}`, ano, cores: CORES_ISPN[m.id], modelo: "placa" } }], ev);
      r.premios = [...(r.premios ?? []), nomeT];
      c.fama = clamp(c.fama + (m.pos <= 10 ? 3 : m.pos <= 50 ? 1.5 : 0.5), 0, 100);
      noticia(s, "jogo", `${j.apelido} é o ${m.pos}º da lista da ISPN`, `A revista ISPN colocou ${j.apelido} em ${m.pos}º lugar entre ${nomeL.toLowerCase().replace("os 100 melhores", "os 100 melhores")} de ${ano}.`, { k: "trofeu" });
    }
  } catch (err) { console.error(err); }
  const p = premiosDoAno(cands, {
    semente: s.semente, ano, campeaoLiga, regiaoLiga: (id) => infoLiga(id).regiao, nivelLiga: (id) => infoLiga(id).nivel, confederacao,
    faseCopa: (copa, id) => faseDe(c.copas?.[copa as CopaId], id),
    faseSelecao: (copa, x) => { const cop = c.copas?.[copa as CopaId], nat = idSelecao(x.nacionalidade); if (!cop) return undefined; return (x.eu ? meus.some((m) => (m.id ?? "COP") === copa) : naSelecao(pacote, x.nacionalidade, x.nome)) ? faseDe(cop, nat) : undefined; },
  });
  c.premiosMundo = p;
  const gal = (c.galeriaPremios ??= {}), nome = (x: { nome: string; eu?: boolean }) => (x.eu ? j.apelido : x.nome), clube = (id: string) => infoClube(pacote, id)?.nome ?? "";
  for (const pr of p.premios) {
    const v = pr.ranking[0];
    (gal[pr.id] ??= []).push({ ano, nome: v.nome, clubeId: v.clubeId, nacionalidade: v.nacionalidade, ...(v.eu ? { eu: true } : {}) });
    const pos = pr.ranking.findIndex((x) => x.eu);
    if (pos === 0) {
      if (pr.id === "BOLA") ganharCapa(s, false);
      const [modelo, fama, cores] = TROFEU_PREMIO[pr.id], nomeT = `${pr.nome} ${ano}`;
      receberReliquias(s, [{ conquista: `trofeu-mundo-${pr.id}`, reliquia: { id: `rel-trofeu-mundo-${pr.id}-${ano}`, chave: `trofeu-mundo-${pr.id}`, tipo: "trofeu", nome: nomeT, legenda: `${clube(c.clubeId)} · ${ano}`, ano, cores, modelo } }], ev);
      r.premios = [...(r.premios ?? []), nomeT];
      c.fama = clamp(c.fama + fama, 0, 100);
      celebrar(s, { id: `mundo-${pr.id}-${ano}`, icone: pr.id === "BOLA" ? "bola" : "taca", selo: pr.nome.toUpperCase(), titulo: pr.id === "BOLA" ? "O melhor jogador do mundo" : `${pr.nome} ${ano}`,
        texto: `${j.apelido} (${clube(c.clubeId)}) ${pr.id === "BOLA" ? "é eleito o melhor do planeta" : `ganha o prêmio ${pr.nome}`}. ${pr.ranking.slice(1, 3).map((x, i) => `${i + 2}º ${nome(x)}`).join(" · ")}`,
        cores: pr.id === "BOLA" ? ["#8A6A14", "#F2D27A"] : coresClube(pacote, c.clubeId), peso: pr.id === "BOLA" ? 100 : pr.id === "BEST" ? 95 : 70 });
      noticia(s, "jogo", `${j.apelido} ganha ${pr.id === "BOLA" ? "a" : "o"} ${pr.nome}!`, `${j.apelido} (${clube(c.clubeId)}) é ${pr.id === "BOLA" ? "o melhor jogador do mundo" : `o vencedor do prêmio ${pr.nome}`} de ${ano}.`, { k: "trofeu" });
    } else if (pos > 0 && (pr.id === "BOLA" || pr.id === "BEST")) {
      c.fama = clamp(c.fama + Math.max(1, 6 - pos), 0, 100);
      noticia(s, "jogo", `${j.apelido} é ${pos + 1}º ${pr.id === "BOLA" ? "na Bola de Ouro" : "no The Best"}`, `${nome(v)} (${clube(v.clubeId)}) venceu. ${j.apelido} terminou em ${pos + 1}º lugar.`);
    }
  }
  // Seleção FIFA do Ano (FIFPro): os 11 do mundo, votados pelos jogadores
  if (p.selecao.length) {
    const eu = p.selecao.some((x) => x.eu);
    if (eu) {
      const nomeT = `Seleção FIFA do Ano ${ano}`;
      receberReliquias(s, [{ conquista: "trofeu-mundo-FIFPRO", reliquia: { id: `rel-trofeu-mundo-FIFPRO-${ano}`, chave: "trofeu-mundo-FIFPRO", tipo: "trofeu", nome: nomeT, legenda: `${clube(c.clubeId)} · os 11 do mundo · ${ano}`, ano, cores: ["#C0C8D8", "#1E3A6B"], modelo: "placa" } }], ev);
      r.premios = [...(r.premios ?? []), nomeT]; c.fama = clamp(c.fama + 4, 0, 100);
    }
    noticia(s, "clube", `Seleção FIFA do Ano ${ano}`, `${eu ? `${j.apelido} está entre os 11 do mundo! ` : ""}${p.selecao.map((x) => nome(x)).join(", ")}.`, { k: "trofeu" });
  }
  const bola = p.premios.find((x) => x.id === "BOLA")?.ranking[0], uefa = p.premios.find((x) => x.id === "UEFA")?.ranking[0], rei = p.premios.find((x) => x.id === "REI")?.ranking[0];
  if (bola) noticia(s, "clube", `Bola de Ouro ${ano}: ${nome(bola)}`, `${nome(bola)} (${clube(bola.clubeId)}) é o melhor do mundo.${uefa ? ` Melhor da Europa: ${nome(uefa)}${uefa.nome !== bola.nome ? " — os votantes da UEFA discordaram" : ""}.` : ""}${rei ? ` Rei da América: ${nome(rei)}.` : ""}`, { k: "trofeu" });
}
/** Torneios de seleções do fim da temporada (semanas 40+): a temporada espera a seleção do jogador sair. */
const TORNEIOS_FIM: CopaId[] = ["COP", "EUR", "AME", "AFR", "ASI"];
/** Chave da convocação: cada data FIFA tem a sua; cada torneio tem uma lista só. */
const chaveConv = (id: CopaId, t: number, semana: number) => id === "SEL" ? `${t}-${semana}` : id === "COP" ? `${t}-copa` : `${t}-${id}`;
/** Participantes dos torneios continentais (em ordem de força): Eurocopa 16, Copa América 16 (10 sul-americanos e
 *  6 convidados da Concacaf), Copa Africana 8, Copa da Ásia 8. As sedes estão sempre. */
const CONVOCADOS: Record<string, number> = { GOL: 3, ZAG: 4, LAT: 3, VOL: 3, MEI: 3, PON: 3, ATA: 3 };
/** Convocado? Nível (com fama e fase) contra os compatriotas da mesma posição no mundo; a decisão de cada data fica guardada. */
export function convocado(pacote: PacoteDados, s: Save, chave = `${s.carreira.temporada}-${s.carreira.semana}`): boolean {
  const c = s.carreira, j = s.jogador, reg = (c.selecao ??= { jogos: 0, gols: 0, assist: 0, convocacoes: 0, copas: [], conv: {} });
  if (chave in reg.conv) return reg.conv[chave];
  const sel = selecaoDe(pacote, j.nacionalidade);
  let sim = false;
  if (sel && j.idade >= 17 && !c.fase && c.lesao <= 0) {
    const meu = ovr(j) + c.fama / 25 + (forma(c) - 6.5) * 1.5;
    sim = sel.elenco.filter((x) => x.posicao === j.posicao && x.ovr > meu).length < (CONVOCADOS[j.posicao] ?? 3);
  }
  reg.conv[chave] = sim;
  const primeira = sim && reg.convocacoes === 0;
  if (sim) { reg.convocacoes++; noticia(s, "jogo", `${j.apelido} convocado`, `${j.apelido} está na lista da ${sel!.nome}${chave.endsWith("copa") ? " para a Copa do Mundo" : ""}.`);
    (c.avisosPendentes ??= []).push(`Convocado: você está na lista da ${sel!.nome}${chave.endsWith("copa") ? " para a Copa do Mundo" : ""}!`); }
  if (primeira) { // primeira convocação: as redes explodem e a figurinha da seleção vai para o álbum
    const ic = infoClube(pacote, sel!.id);
    celebrar(s, { id: `primeira-convocacao`, icone: "selecao", selo: "CONVOCADO", titulo: `Primeira convocação: ${sel!.nome}`,
      texto: `Saiu a lista${chave.endsWith("copa") ? " da Copa do Mundo" : ""}, e o nome de ${j.apelido} está nela. A camisa do país, pela primeira vez.`,
      cores: [ic?.cores[0] ?? "#F2C200", ic?.cores[1] ?? "#0B7A3B"], peso: 85 });
    figurinhaDaSelecao(pacote, s, sel!.nome, [ic?.cores[0] ?? "#F2C200", ic?.cores[1] ?? "#0B7A3B"]);
    c.hype = clamp((c.hype ?? 0) + 0.8, -0.3, 1.5);
    c.seguidores = saltoTransferencia(c.seguidores, alvoDeSeguidores(pacote, s));
  }
  return sim;
}
/** Titular ou banco na seleção: a posição dele entre os convocados da posição. */
export function escalacaoSelecao(pacote: PacoteDados, s: Save, cansaco: number): Escalacao {
  const c = s.carreira, j = s.jogador, sel = selecaoDe(pacote, j.nacionalidade)!;
  if (c.lesao > 0) return "lesionado";
  const meu = pontuacaoTitular(ovr(j), forma(c), 60, cansaco) + c.fama / 30;
  const rank = sel.elenco.filter((x) => x.posicao === j.posicao && pontuacaoTitular(x.ovr, 6.5, 60, 0) > meu).length;
  return rank < ({ GOL: 1, ...VAGAS_433 } as Record<string, number>)[j.posicao] ? "titular" : "banco";
}
/** O jogo da seleção nesta semana (se o jogador foi convocado). */
function jogoDaSelecao(pacote: PacoteDados, s: Save): { copa: EstadoCopa; jogo: JogoCopa } | undefined {
  const c = s.carreira, nat = idSelecao(s.jogador.nacionalidade);
  for (const id of ["SEL", "FIN", ...TORNEIOS_FIM] as CopaId[]) {
    const e = copasDe(pacote, s)[id];
    const jg = e?.jogos.find((x) => x.semana === c.semana && x.gc === undefined && (x.casa === nat || x.fora === nat));
    if (e && jg && convocado(pacote, s, chaveConv(id, c.temporada, c.semana))) return { copa: e, jogo: jg };
  }
}
/** Sede do Mundial da temporada t (liga do país-sede). */
export const sedeDoMundial = (t: number) => SEDES[Math.floor((t - 3) / 4) % SEDES.length];
/** Jogo da copa do clube do jogador nesta semana (quarta), se ele é profissional e o clube está na copa. */
export function jogoCopaDaSemana(pacote: PacoteDados, s: Save): { copa: EstadoCopa; jogo: JogoCopa } | undefined {
  const c = s.carreira;
  if (c.fase) return;
  // seleção primeiro (data FIFA e Copa do Mundo); quem está sem clube também pode ser convocado
  const nac = jogoDaSelecao(pacote, s);
  if (nac) return nac;
  if (c.mercado?.semClube) return;
  const r = jogoDoClubeNaSemana(copasDe(pacote, s), c.clubeId, c.semana);
  return r && r.jogo.gc === undefined ? r : undefined;
}
/** Dias da semana (0 = segunda) travados por jogo de copa: só se joga. */
export function diasTravados(s: Save): number[] {
  const c = s.carreira;
  if (c.fase) return [];
  // convocado para a seleção nesta semana (a decisão já foi tomada quando a semana abriu)
  const nat = idSelecao(s.jogador.nacionalidade), conv = c.selecao?.conv;
  for (const id of ["SEL", "FIN", ...TORNEIOS_FIM] as CopaId[]) {
    const e = c.copas?.[id], jg = e?.jogos.find((x) => x.semana === c.semana && (x.casa === nat || x.fora === nat));
    if (jg && conv?.[chaveConv(id, c.temporada, c.semana)]) return [2];
  }
  if (c.mercado?.semClube) return [];
  const r = jogoDoClubeNaSemana(c.copas, c.clubeId, c.semana);
  return r && (r.jogo.gc === undefined || c.meioSemana?.semana === c.semana) ? [2] : [];
}
/** Ações que valem na semana (os dias de jogo não contam). */
const acoesValidas = (s: Save, p: Plano): Acao[] => { const t = diasTravados(s); return p.acoes.filter((_, i) => !t.includes(i)); };

// ------------------------------------------------------------------ plano da semana
export type Acao = "treino" | "bolaParada" | "psicologo" | "descanso" | "familia" | "amigos" | "redes" | "video";
export const ACOES: Record<Acao, { nome: string; efeito: string }> = {
  treino: { nome: "Treino extra", efeito: "+10% de evolução, +10 de cansaço" },
  bolaParada: { nome: "Bola parada", efeito: "Falta e pênalti sobem bem mais rápido, +6 de cansaço" },
  psicologo: { nome: "Psicólogo do esporte", efeito: "Concentração, decisão e determinação sobem; sessão paga" },
  descanso: { nome: "Descanso", efeito: "−15 de cansaço" },
  familia: { nome: "Família", efeito: "+2 de moral" },
  amigos: { nome: "Sair com amigos", efeito: "+4 de moral, +10 de cansaço, risco de polêmica" },
  redes: { nome: "Redes sociais", efeito: "Mais seguidores e fama, risco de polêmica" },
  video: { nome: "Estudar o adversário", efeito: "Melhora a nota do jogo e a relação com o técnico" },
};
export interface Plano { foco: Grupo; intensidade: Intensidade; acoes: Acao[] }
export const planoPadrao = (): Plano => ({ foco: "tecnico", intensidade: "normal", acoes: ["treino", "descanso", "familia", "video", "descanso"] });

/** O que o plano faz com cansaço e moral antes do jogo (sem sorteios). */
export function previaPlano(s: Save, p: Plano) {
  const casa = efeitosDaCasa(s.casa).total, ac = acoesValidas(s, p), cont = (a: Acao) => ac.filter((x) => x === a).length;
  const cansaco = clamp(s.carreira.cansaco + 10 * cont("treino") + 6 * cont("bolaParada") - 15 * cont("descanso") + 10 * cont("amigos") + (p.intensidade === "alta" ? 10 : p.intensidade === "leve" ? -10 : 0) + 12, 0, 100);
  const moral = clamp(s.carreira.moral + 2 * cont("familia") + 4 * cont("amigos") + cont("psicologo"), 0, 100);
  const evolucao = Math.round(100 * (cont("treino") * 0.1 + (p.intensidade === "alta" ? 0.2 : p.intensidade === "leve" ? -0.2 : 0) + (casa.evolucao + efeitosVida(padraoDe(s.carreira)).evolucao) / 100 + s.carreira.bonusEvolucao));
  return { cansaco: Math.round(cansaco), moral: Math.round(moral), evolucao, notaExtra: Math.min(0.3, 0.15 * cont("video")) };
}

// ------------------------------------------------------------------ partida
export interface Opcao { id: string; rotulo: string }
export interface Decisao { min: number; titulo: string; texto: string; opcoes: Opcao[]; situacao: string;
  /** a leitura do lance: um detalhe do jogo que favorece uma das opções (quem presta atenção acerta mais) */
  leitura?: { texto: string; boa: string };
  /** jogo grande (clássico ou decisivo): acertar e errar pesam mais */
  grande?: boolean }
/** O detalhe do lance que torna uma opção melhor, pelo atributo principal que ela testa. */
const LEITURAS: Record<string, string[]> = {
  FIN: ["O goleiro está adiantado.", "O goleiro deles deu rebote em todas as bolas hoje.", "A zaga recua e deixa espaço para o chute."],
  DRI: ["O zagueiro está pendurado com cartão amarelo: ele não vai dar o bote.", "O marcador está com o peso no pé errado."],
  PAS: ["Um companheiro está livre, entrando pelas costas da zaga.", "O meio deles está aberto: tem linha de passe."],
  VIS: ["Um companheiro está livre, entrando pelas costas da zaga.", "Do outro lado, o lateral deles subiu e deixou o buraco."],
  VEL: ["A defesa deles está alta: tem espaço nas costas.", "O zagueiro do seu lado é lento."],
  ACE: ["A defesa deles está alta: tem espaço nas costas."], CRU: ["Tem gente chegando no segundo pau."],
  CAB: ["O zagueiro que te marca é baixo."], SAL: ["O zagueiro que te marca é baixo."], FOR: ["O marcador é franzino e já se machucou hoje."],
  MAR: ["O atacante deles só sabe ir para o pé bom."], DES: ["O atacante deles só sabe ir para o pé bom."], POS: ["Eles sempre jogam pelo mesmo lado."],
  CALMA: ["O estádio inteiro está te provocando.", "O adversário quer que você perca a cabeça."],
};
function lerLance(rng: RNG, d: Decisao): Decisao["leitura"] {
  const sit = SITUACAO[d.situacao];
  if (!sit || d.opcoes.length < 2 || !rng.chance(0.75)) return undefined;
  const ops = sit.opcoes.filter((o) => d.opcoes.some((x) => x.id === o.id));
  const op = rng.pick(ops), principal = Object.entries(op.teste).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))[0]?.[0];
  const textos = principal ? LEITURAS[principal] : undefined;
  return textos ? { texto: rng.pick(textos), boa: op.id } : undefined;
}
export interface Lance { min: number; lado: "casa" | "fora"; meu?: "gol" | "assist"; texto: string;
  /** gols do seu time: quem fez e quem passou (nome curto e posição); passe "" = sem assistência; contra = gol contra do adversário */
  autor?: string; posAutor?: string; passe?: string; posPasse?: string; contra?: boolean }
export interface Partida {
  tipo: "profissional" | "base"; escalacao: Escalacao; casa: string; fora: string; nomeCasa: string; nomeFora: string; souCasa: boolean;
  /** jogo de copa continental (quarta-feira) */
  copa?: { id: CopaId; jogoId: string; nome: string; rotulo: string; neutro?: boolean; fase?: string;
    /** jogo que decide a vaga (volta ou jogo único): empate no agregado vai para os pênaltis */
    mataMata?: boolean;
    /** gols do jogo de ida, pela ordem casa/fora DESTE jogo */
    ida?: [number, number] };
  /** clima do jogo grande (final, clássico, briga...): selo, texto de abertura e o peso na fama e na torcida */
  clima?: { tag: string; texto: string; peso: number };
  entrada: number; saida: number; golsCasa: number; golsFora: number; lances: Lance[]; decisoes: Decisao[];
  base: { gols: number; assist: number; nota: number }; fAdv: number;
  /** nomes do elenco usados nos textos, contexto do jogo e narração de ambiente */
  nomes: Record<string, string>; ctx: Contexto; abertura: string; narracao: LinhaNarracao[];
  /** modelos de frase usados na narração (para não repetir nos próximos jogos) */
  modelos?: string[];
  /** estatísticas ao vivo: posse por minuto e chutes de fundo (os gols e as suas finalizações entram no jogo) */
  estat?: EstatBase;
}
/** Consequência que volta semanas depois de um lance (ver plantarFios e resolverFios). */
export interface Fio { id: string; quando: number; tipo: "tecnico" | "repercussao"; titulo: string; texto: string; ef?: EfeitoVida }
export interface ResultadoDecisao extends Efeito { min: number; nivel: Nivel; situacao: string; opcao?: string }
/** Decisão extra que a tela abre quando o jogador marca pela primeira vez no jogo: como comemorar. */
export function decisaoComemoracao(s: Save, p: Partida, min: number): Decisao {
  return { min, ...montarDecisao(rngDe(s, "comemoracao", min), COMEMORACAO, { ...p.ctx, min, jaFezGol: (s.carreira.stats.gols + s.carreira.historico.reduce((a, h) => a + h.gols, 0)) > 0 }, p.nomes) };
}
/** Depois do apito final (nem sempre): entrevista, troca de camisa, conversa com o técnico... */
export function decisaoPosJogo(s: Save, p: Partida, resultados: ResultadoDecisao[]): Decisao | undefined {
  if (Math.min(90, p.saida) - p.entrada <= 0) return;
  const meuLado = p.souCasa;
  const [pc, pf] = placarDoJogo(p, resultados), gm = meuLado ? pc : pf, ga = meuLado ? pf : pc;
  let gols = p.lances.filter((l) => l.meu === "gol").length, nota = p.base.nota, amarelos = 0, expulso = false;
  for (const r of resultados) { if (r.meu === "gol") gols++; nota += r.nota; if (r.amarelo) amarelos++; if (r.vermelho || amarelos >= 2) expulso = true; }
  const rng = rngDe(s, "posjogo");
  if (!expulso && !rng.chance(0.5)) return;
  const ctx: Contexto = { ...p.ctx, min: 90, saldo: gm - ga, resultado: gm > ga ? "v" : gm === ga ? "e" : "d", gols, expulso, nota };
  const sit = escolherSituacao(rng, ctx, [], s.carreira.memoria, POS_JOGO);
  if (sit.peso(ctx) <= 0) return;
  return { min: 90, ...montarDecisao(rng, sit, ctx, { ...p.nomes, marco: String(ctx.jogosPro + 1) }) };
}

const ROTULO_FASE: Record<Fase, string> = { varzea: "na várzea", colegial: "pelo colégio", universidade: "pela universidade", academia: "na academia" };
/** Categoria da base pela idade. */
export const categoriaBase = (idade: number) => (idade <= 17 ? "sub-17" : "sub-20");
/** Força dos times da base (sub-17/20) a partir da força do profissional. */
const forcaBase = (forcaPro: number) => 46 + (forcaPro - 70) * 0.6;
/** Na base também tem disputa: se há garotos melhores na posição, na categoria, começa no banco. */
export function reservaNaBase(pacote: PacoteDados, s: Save, cansacoPrevisto = s.carreira.cansaco): boolean {
  const c = s.carreira, j = s.jogador;
  if (!c.formacao || c.fase) return false;
  const meu = pontuacaoTitular(ovr(j), forma(c), c.relTecnico, cansacoPrevisto);
  const rank = timeDaBase(pacote, c.clubeId, j.idade).filter((x) => x.posicao === j.posicao && pontuacaoTitular(x.ovr, 6.5, 50, 0) > meu).length;
  return rank >= VAGAS_433[j.posicao];
}
/** Força do time da base na categoria (os garotos de verdade); sem base, pela força do profissional. */
function forcaDaBase(pacote: PacoteDados, clubeId: string, idade: number, forcaPro: number) {
  const t = timeDaBase(pacote, clubeId, idade);
  return t.length >= 11 ? forcaDoElenco(t) : forcaBase(forcaPro);
}

/** Prepara a partida da semana (domingo, liga) ou, com `copa`, a de quarta pela copa continental. */
/** Força do clube entre 0 e 1 (40 é fraco, 100 é forte), para a posse e os chutes de fundo. */
const forcaNorm = (f: number) => Math.max(0, Math.min(1, (f - 40) / 60));
export function prepararPartida(pacote: PacoteDados, s: Save, plano: Plano, copa?: { copa: EstadoCopa; jogo: JogoCopa }): Partida | undefined {
  sincronizar(pacote, s);
  const selecaoJogo = !!copa && ehDeSelecao(copa.copa.id);
  if (s.carreira.mercado?.semClube && !selecaoJogo) return; // sem clube: não tem jogo (a seleção, sim)
  const l = ligaAtual(pacote, s), c = s.carreira, j = s.jogador, W = mundo(pacote);
  const cj = copa?.jogo, meuId = selecaoJogo ? idSelecao(j.nacionalidade) : c.clubeId;
  const jogo = cj ? { casa: cj.casa, fora: cj.fora, souCasa: cj.casa === meuId, adversario: cj.casa === meuId ? cj.fora : cj.casa } : jogoDaSemana(s);
  if (!jogo) return;
  const clubeM = (id: string) => W.clube[idClube(id)] ?? clubeDe(l, id);
  const mataMata = !!cj && !cj.grupo && !cj.amistoso && !cj.rodada && (cj.perna === 2 || !cj.perna);
  const jIda = cj && cj.perna === 2 ? copa!.copa.jogos.find((x) => x.serie === cj.serie && x.perna === 1 && x.gc !== undefined) : undefined;
  const ida: [number, number] | undefined = jIda ? (jIda.casa === cj!.casa ? [jIda.gc!, jIda.gf!] : [jIda.gf!, jIda.gc!]) : undefined;
  const infoCopa = copa && cj ? { id: copa.copa.id, jogoId: cj.id, nome: COPAS[copa.copa.id].nome, rotulo: rotuloJogo(cj), fase: cj.fase, ...(cj.neutro ? { neutro: true } : {}), ...(mataMata ? { mataMata } : {}), ...(ida ? { ida } : {}) } : undefined;
  // na quarta, o cansaço é o de segunda e terça; no domingo, o da semana inteira (com o jogo de quarta, se houve)
  const prev = cj ? previaPlano(s, { ...plano, acoes: plano.acoes.slice(0, 2) }) : previaPlano(s, plano);
  const esc = selecaoJogo ? escalacaoSelecao(pacote, s, prev.cansaco) : escalacao(pacote, s, prev.cansaco, !!cj, !!copa && ehEstadual(copa.copa.id));
  if (esc === "lesionado" || esc === "fora" || esc === "suspenso") return { tipo: "profissional", escalacao: esc, casa: jogo.casa, fora: jogo.fora, nomeCasa: clubeM(jogo.casa).nome, nomeFora: clubeM(jogo.fora).nome, souCasa: jogo.souCasa, ...(infoCopa ? { copa: infoCopa } : {}), entrada: 0, saida: 0, golsCasa: 0, golsFora: 0, lances: [], decisoes: [], base: { gols: 0, assist: 0, nota: 0 }, fAdv: 0, nomes: {}, ctx: contextoPadrao(), abertura: "", narracao: [] };
  const rng = rngDe(s, cj ? `partida-copa-${cj.id}` : "partida");
  // várzea, colégio e universidade contam como jogos "de formação" (não são profissionais), mas com os times como são
  const amador = !cj && faseAmadora(c), base = !cj && (esc === "base" || amador);
  const meuClube = clubeM(meuId), adv = clubeM(jogo.adversario);
  let fCasa = clubeM(jogo.casa).forca, fFora = clubeM(jogo.fora).forca;
  if (copa && ehEstadual(copa.copa.id)) { fCasa = forcaNoEstadual(fCasa); fFora = forcaNoEstadual(fFora); }
  const ovrEf = ovr(j) * (0.92 + (0.08 * prev.moral) / 100) * (prev.cansaco > 70 ? 0.9 : 1) * fatorAdaptacao(c.adaptacao);
  if (base && !amador) { fCasa = forcaDaBase(pacote, jogo.casa, j.idade, fCasa); fFora = forcaDaBase(pacote, jogo.fora, j.idade, fFora); }
  const meuF = jogo.souCasa ? fCasa : fFora, advF = jogo.souCasa ? fFora : fCasa;
  const reservaBase = base && !amador && reservaNaBase(pacote, s, prev.cansaco);
  const entrada = esc === "banco" || reservaBase ? (rng.chance(reservaBase ? 0.7 : 0.6) ? rng.int(55, 80) : 91) : 0;
  const saida = esc === "titular" && prev.cansaco > 75 ? rng.int(60, 75) : 90;
  const minutos = Math.max(0, Math.min(90, saida) - entrada);
  if (minutos > 0 && (esc === "titular" || base)) {
    const bonus = (ovrEf - (base && !amador ? meuF + 4 : meuClube.forca)) / 11 * fatoresDe(s.dificuldade).puxaTime;
    if (jogo.souCasa) fCasa += bonus; else fFora += bonus;
  }
  const [gc, gf] = simularPlacar(rng, fCasa, fFora);
  const golsMeu = jogo.souCasa ? gc : gf, golsAdv = jogo.souCasa ? gf : gc;
  const d = minutos > 0 ? desempenhoJogador(rng, { posicao: j.posicao, ovrEfetivo: ovrEf, fin: j.at.FIN, passeOuCruz: Math.max(j.at.PAS, j.at.CRU), minutos, golsTime: golsMeu, golsSofridos: golsAdv, fAdv: advF, fatorGol: fatoresDe(s.dificuldade).gol, fatorAssist: fatoresDe(s.dificuldade).assist, expoente: fatoresDe(s.dificuldade).expoente }) : { gols: 0, assistencias: 0, nota: 0 };
  // lances: minutos dos gols; os do jogador caem dentro do tempo em campo
  const lado = (meu: boolean): "casa" | "fora" => (meu === jogo.souCasa ? "casa" : "fora");
  const lances: Lance[] = [];
  const minutosLivres = () => rng.int(2, 89);
  const meusGolsMin: number[] = Array.from({ length: golsMeu }, minutosLivres).sort((a, b) => a - b);
  let g = d.gols, a = d.assistencias;
  for (const m of meusGolsMin) {
    const emCampo = m >= entrada && m <= saida;
    let meu: Lance["meu"];
    if (emCampo && g > 0) { meu = "gol"; g--; } else if (emCampo && a > 0) { meu = "assist"; a--; }
    lances.push({ min: m, lado: lado(true), meu, texto: "" });
  }
  // gol ou passe do jogador que não coube no tempo em campo: um gol do time de fora desse tempo passa para dentro dele
  // (assim o placar, a narração, a tabela do fim de jogo e os números da temporada contam a mesma coisa)
  if ((g > 0 || a > 0) && saida > entrada) for (const l of lances) {
    if (g <= 0 && a <= 0) break;
    if (l.meu || (l.min >= entrada && l.min <= saida)) continue;
    l.min = rng.int(Math.max(2, entrada), Math.max(Math.max(2, entrada), Math.min(89, saida)));
    if (g > 0) { l.meu = "gol"; g--; } else { l.meu = "assist"; a--; }
  }
  lances.sort((x, y) => x.min - y.min);
  for (let i = 0; i < golsAdv; i++) lances.push({ min: minutosLivres(), lado: lado(false), texto: "" });
  // quem é quem, contexto do jogo e narração (sorteios próprios: não mexem no placar)
  const rngN = rngDe(s, cj ? `narracao-${cj.id}` : "narracao"), rngL = rngDe(s, cj ? `lances-${cj.id}` : "lances");
  const cp = (id: string) => infoClube(pacote, id);
  const classico = !cj && (cp(jogo.casa).cidade === cp(jogo.fora).cidade || [jogo.casa, jogo.fora].sort().join("-") in CLASSICOS_EXTRA);
  const chuva = rngN.chance(0.14);
  const naBase = base && !amador;
  const poolMeu = naBase ? timeDaBase(pacote, c.clubeId, j.idade) : selecaoJogo ? meuClube.elenco : elencoDisponivel(pacote, s);
  const poolAdv = naBase ? timeDaBase(pacote, adv.id, j.idade) : selecaoJogo ? adv.elenco : elencoDisponivel(pacote, s, adv.id);
  const elMeu = elencoDe({ ...meuClube, elenco: poolMeu.filter((x) => x.nome !== j.nome) }, false, j.apelido), elAdv = elencoDe({ ...adv, elenco: poolAdv }, false, j.apelido);
  const tracos = tracosDoElenco([...poolMeu, ...poolAdv]);
  const ligacoes = [...ligacoesDoElenco(pacote, poolMeu), ...ligacoesDoElenco(pacote, poolAdv)];
  const estadio = cj?.neutro ? `estádio da ${NOME_FASE[cj.fase].toLowerCase()}` : base && !amador ? `CT do ${cp(jogo.casa).apelido}` : cp(jogo.casa).estadio;
  // as camisas que você já tem (das trocas guardadas e das marcadas na relação): o craque da troca sai dos outros
  const jaTenho = camisasQueTenho(s);
  const nomes = nomesDaPartida(rngN, elMeu, elAdv, { nome: j.apelido, meu: cp(meuId).apelido, adv: cp(jogo.adversario).apelido, estadio, posJogador: j.posicao, jaTenho, tracos });
  const posTab = posicaoNaTabela(undefined, s), reta = c.semana >= SEMANAS_PRE + 28;
  const jogosPro = c.stats.jogos + c.historico.reduce((acc, h) => acc + h.jogos, 0);
  const ctx: Contexto = { pos: j.posicao, min: 0, saldo: 0, base, jaFezGol: false, classico, mandante: jogo.souCasa, reta,
    briga: cj || base || !reta ? "" : posTab <= 3 ? "titulo" : posTab > c.ordem.length - 4 ? "rebaixamento" : "", fama: c.fama, estreia: !base && !cj && jogosPro === 0,
    chuva, idade: j.idade, relTecnico: c.relTecnico, moral: c.moral, jogosPro, namorada: ["namorando", "morando", "noivos", "casados"].includes(namoroDe(c).par?.etapa ?? "") };
  const clima = base ? undefined : climaDoJogo(infoCopa, ctx, estadio);
  if (clima && (clima.peso >= 1.3 || ctx.briga)) ctx.decisiva = true;
  // decisões dentro do tempo em campo: de uma a três, situações diferentes conforme posição, minuto, placar, contexto e memória
  const nDec = minutos <= 0 ? 0 : minutos < 30 ? 1 : rng.chance(0.25) ? 1 : rng.chance(0.7) ? 2 : 3;
  const decisoes: Decisao[] = [], usadas: string[] = [];
  for (const [lo, hi] of janelasDeLance(entrada, saida, nDec)) {
    const min = rng.int(lo, hi);
    const saldo = lances.filter((x) => x.min < min).reduce((acc, x) => acc + (x.lado === lado(true) ? 1 : -1), 0);
    const ctxMin = { ...ctx, min, saldo };
    const sit = ctx.estreia && !decisoes.length ? SITUACAO.estreia : escolherSituacao(rngL, ctxMin, usadas, c.memoria);
    usadas.push(sit.id);
    const dec: Decisao = { min, ...montarDecisao(rngL, sit, ctxMin, nomes), ...(ctx.classico || ctx.decisiva ? { grande: true } : {}) };
    const leitura = lerLance(rngL, dec); if (leitura) dec.leitura = leitura;
    decisoes.push(dec);
  }
  lances.sort((x, y) => x.min - y.min);
  const recentes = c.frasesVistas ?? [], modelosNarr: string[] = [];
  const posNoElenco = (n?: string) => (n ? (Object.keys(elMeu) as (keyof typeof elMeu)[]).find((k) => elMeu[k].includes(n)) : undefined);
  for (const x of lances) {
    const f = narrarGol(rngN, x.lado === lado(true), x.meu, nomes, elMeu, elAdv, recentes); x.texto = f.texto; modelosNarr.push(f.modelo);
    if (x.lado !== lado(true)) continue;
    if (f.contra) { x.contra = true; continue; }
    if (f.autor) { x.autor = f.autor; const pa = f.autor === j.apelido ? j.posicao : posNoElenco(f.autor); if (pa) x.posAutor = pa; }
    if (f.passe !== undefined) { x.passe = f.passe; const pp = f.passe === j.apelido ? j.posicao : posNoElenco(f.passe); if (pp) x.posPasse = pp; }
  }
  const ecoRodada = !base && c.ultimoJogo && semanaAbsJogo(c) - c.ultimoJogo.s <= 1 ? { resultado: c.ultimoJogo.resultado, nota: c.ultimoJogo.nota } : undefined;
  const narr = narrarPartida(rngN, { mandante: jogo.souCasa, classico, chuva, base, pos: j.posicao, nota: d.nota, entrada, saida, eco: ecoRodada }, nomes, elMeu, elAdv, ligacoes, recentes);
  const cat = categoriaBase(j.idade), suf = base && !amador ? ` ${cat}` : "", nomeC = `${clubeM(jogo.casa).nome}${suf}`, nomeF = `${clubeM(jogo.fora).nome}${suf}`;
  void adv;
  return { tipo: base ? "base" : "profissional", escalacao: esc, casa: jogo.casa, fora: jogo.fora, nomeCasa: nomeC, nomeFora: nomeF, souCasa: jogo.souCasa, ...(infoCopa ? { copa: infoCopa } : {}),
    entrada, saida, golsCasa: gc, golsFora: gf, lances, decisoes, base: { gols: d.gols - g, assist: d.assistencias - a, nota: d.nota }, fAdv: advF,
    nomes, ctx, abertura: narr.abertura, narracao: narr.linhas, estat: estatisticaBase(rngDe(s, "estat"), [forcaNorm(infoClube(pacote, jogo.casa)?.forca ?? 60), forcaNorm(infoClube(pacote, jogo.fora)?.forca ?? 60)]), modelos: [...modelosNarr, ...narr.linhas.flatMap((l) => (l.modelo ? [l.modelo] : []))], ...(clima ? { clima } : {}) };
}

/** O tamanho do jogo: final, semifinal, Copa do Mundo, mata-mata de volta, clássico, briga na reta final, estreia. */
function climaDoJogo(copa: Partida["copa"], ctx: Contexto, estadio: string): Partida["clima"] {
  const pick = (l: string[]) => l[(estadio.length + ctx.jogosPro) % l.length];
  const de = copa ? `${COPAS[copa.id].prep} ${copa.nome}` : "";
  if (copa?.fase === "final") return { tag: "FINAL", peso: copa.id === "COP" ? 1.9 : 1.6, texto: pick([`Final ${de}. Estádio lotado, mosaico na arquibancada e a taça exposta na beira do campo.`, `É a final ${de}. Fogos antes do apito, as duas torcidas cantando desde cedo.`]) };
  if (copa?.fase === "semi") return { tag: "SEMIFINAL", peso: copa.id === "COP" ? 1.6 : 1.35, texto: `Semifinal ${de}. Uma vaga na final em jogo${copa.ida ? ", e a ida já foi" : ""}.` };
  if (copa?.id === "COP") return { tag: "COPA DO MUNDO", peso: 1.4, texto: pick(["Jogo de Copa do Mundo. O país inteiro parou para ver.", "Copa do Mundo. Hino, arrepio e o mundo inteiro olhando."]) };
  if (copa?.mataMata && copa.fase !== "playoff") return { tag: copa.ida ? "JOGO DE VOLTA" : "MATA-MATA", peso: 1.25, texto: copa.ida ? `Jogo de volta ${de}. Quem perder, está fora.` : `Mata-mata ${de}: jogo único, quem perder volta para casa.` };
  if (ctx.classico) return { tag: "CLÁSSICO", peso: 1.25, texto: pick(["Clássico. A cidade dividida, a semana inteira só se falou disso.", "Dia de clássico. Arquibancada pulsando desde cedo, as duas torcidas provocando."]) };
  if (ctx.briga === "titulo") return { tag: "BRIGA PELO TÍTULO", peso: 1.2, texto: "Reta final e briga pelo título: cada ponto agora vale ouro." };
  if (ctx.briga === "rebaixamento") return { tag: "CONTRA A QUEDA", peso: 1.2, texto: "Reta final e o fantasma do rebaixamento ronda o estádio. Não dá para perder." };
  if (ctx.estreia) return { tag: "ESTREIA", peso: 1.1, texto: "Sua estreia como profissional. A família está na arquibancada." };
  return undefined;
}

/** Disputa de pênaltis do mata-mata: quem bate primeiro, os batedores e, para cada cobrança, se entra (sem a do jogador,
 *  que é decidida na tela). Até 5 cobranças de cada lado e depois alternadas até alguém errar. */
export interface Disputa { meuPrimeiro: boolean; meu: boolean[]; adv: boolean[]; batMeu: string[]; batAdv: string[] }
export function disputaDePenaltis(s: Save, p: Partida): Disputa {
  const rng = rngDe(s, "disputa", p.copa?.jogoId ?? "");
  const n = p.nomes, uniq = (l: (string | undefined)[]) => [...new Set(l.filter((x): x is string => !!x && x !== n.nome))];
  const batMeu = uniq([n.batedor, n.comp, n.meia, n.ponta, n.capitao, n.zagMeu, n.goleiro]), batAdv = uniq([n.craque, n.ata, n.vol, n.zag, n.lat, n.gol]);
  const chute = () => rng.chance(0.76);
  return { meuPrimeiro: rng.chance(0.5), meu: Array.from({ length: 20 }, chute), adv: Array.from({ length: 20 }, chute), batMeu, batAdv };
}
/** A cobrança do próprio jogador na disputa. */
export function decisaoDisputa(s: Save, p: Partida): Decisao {
  return { min: 120, ...montarDecisao(rngDe(s, "disputa-lance", p.copa?.jogoId ?? ""), DISPUTA, p.ctx, p.nomes) };
}
/** Placar e vencedor de uma sequência de cobranças (ordem: a primeira cobrança é de quem começa). */
export function placarDisputa(cob: { meu: boolean; ok: boolean }[]): { meu: number; adv: number; fim: boolean; venceu?: boolean } {
  let meu = 0, adv = 0, bm = 0, ba = 0;
  for (const x of cob) {
    if (x.meu) { bm++; if (x.ok) meu++; } else { ba++; if (x.ok) adv++; }
    if (bm <= 5 && ba <= 5) {
      if (meu + (5 - bm) < adv) return { meu, adv, fim: true, venceu: false };
      if (adv + (5 - ba) < meu) return { meu, adv, fim: true, venceu: true };
    } else if (bm === ba && meu !== adv) return { meu, adv, fim: true, venceu: meu > adv };
  }
  if (bm === ba && bm >= 5 && meu !== adv) return { meu, adv, fim: true, venceu: meu > adv };
  return { meu, adv, fim: false };
}

/** Janelas de minuto para os lances do jogador: só com ele em campo (depois de entrar, antes de sair),
 *  divididas em partes iguais para os lances não se amontoarem. */
export function janelasDeLance(entrada: number, saida: number, n: number): [number, number][] {
  const ini = entrada > 0 ? entrada + 2 : 5, fim = Math.min(90, saida) - 1;
  n = Math.min(n, fim - ini + 1); // poucos minutos em campo: menos lances
  if (n <= 0) return [];
  const passo = (fim - ini + 1) / n;
  return Array.from({ length: n }, (_, i) => {
    const lo = Math.round(ini + passo * i), hi = Math.max(lo, Math.round(ini + passo * (i + 1)) - 1);
    return [lo, Math.min(hi, fim)] as [number, number];
  });
}

/** Nível do adversário no lance: no profissional o lance já nasce numa situação boa para quem decide. */
const nivelAdversario = (p: Partida) => (p.tipo === "base" ? p.fAdv - 2 : p.fAdv - 6);

export function resolverDecisao(s: Save, p: Partida, d: Decisao, opcaoId: string): ResultadoDecisao {
  const op = SITUACAO[d.situacao].opcoes.find((o) => o.id === opcaoId)!;
  // ler o lance vale: a opção que o detalhe favorece fica mais fácil; ignorar o detalhe custa um pouco
  const leu = d.leitura ? (d.leitura.boa === opcaoId ? 9 : -3) : 0;
  const hab = habilidade(s.jogador.at, s.jogador.personalidade, s.jogador.tracos, op, extrasDe(s.jogador)) - fatoresDe(s.dificuldade).lance + leu;
  const rng = rngDe(s, "decisao", d.situacao, d.min, opcaoId);
  const nivel = sortearNivel(rng, hab, nivelAdversario(p), op);
  const r: ResultadoDecisao = { ...resolverEfeito(rng, op, nivel, { ...p.nomes, marco: String((p.ctx?.jogosPro ?? 0) + 1) }), min: d.min, nivel, situacao: d.situacao, opcao: opcaoId };
  // jogo grande: o que se faz nele pesa mais (nota, fama, torcida e moral)
  if (d.grande) { r.nota = Math.round(r.nota * 1.4 * 10) / 10; const x = r as unknown as Record<string, unknown>; for (const k of ["fama", "moral", "torcida"]) if (typeof x[k] === "number") x[k] = Math.round((x[k] as number) * 1.4 * 10) / 10; }
  // lesão de verdade (duas semanas ou mais) no meio do jogo: não dá para continuar em campo
  if ((r.lesao ?? 0) >= 2 && !r.sai && SITUACAO[d.situacao]?.momento !== "pos") r.sai = true;
  return r;
}
/** Melhor opção pela nota esperada (só para a política automática; a tela não mostra nada disso). */
export function melhorOpcao(s: Save, p: Partida, d: Decisao): string {
  const ops = SITUACAO[d.situacao].opcoes.filter((o) => d.opcoes.some((x) => x.id === o.id));
  return ops.map((op) => ({ id: op.id, v: notaEsperada(habilidade(s.jogador.at, s.jogador.personalidade, s.jogador.tracos, op, extrasDe(s.jogador)) - fatoresDe(s.dificuldade).lance, nivelAdversario(p), op) })).sort((a, b) => b.v - a.v)[0].id;
}

// ------------------------------------------------------------------ fim da semana
/** Resumo de uma partida do jogador (o da copa traz a competição e a fase). */
export interface ResumoPartida { nomeCasa: string; nomeFora: string; idCasa?: string; idFora?: string; golsCasa: number; golsFora: number; nota: number; gols: number; assist: number; minutos: number; tipo: Partida["tipo"]; competicao?: string; rotulo?: string; penaltis?: string; escalacao?: Escalacao; melhorEmCampo?: boolean }
export interface ResumoSemana {
  /** a rodada da liga que acabou de ser jogada, com todos os placares (para a tela da rodada) */
  rodada?: { rodada: number; jogos: { casa: string; fora: string; a: number; b: number }[] };
  /** o que o jogador fez sozinho pela vida no automático */
  vidaAuto?: VidaAuto;
  rotulo: string; escalacao: Escalacao; partida?: ResumoPartida; copa?: ResumoPartida;
  ovrAntes: number; ovrDepois: number; ganhos: [Atributo, number][]; moral: [number, number]; cansaco: [number, number]; fama: [number, number];
  dinheiro?: { salario: number; aluguel: number; gastos?: number }; eventos: string[]; posicaoTabela: number; fimDeTemporada?: ResumoTemporada;
  seguidores?: [number, number]; saldo?: [number, number]; relTecnico?: [number, number]; torcida?: [number, number];
  /** as notas dos três jornais para o jogo de domingo e os posts da torcida que mais repercutiram */
  jornais?: NotaJornal[]; posts?: { autor: string; texto: string; tom: number }[];
}

const POLEMICAS = [
  "Um vídeo seu dançando na balada às 3 da manhã rodou os grupos da torcida.",
  "Você respondeu um torcedor nas redes e virou assunto no programa de esporte.",
  "Uma foto sua na fila do show apareceu no perfil de fofoca na véspera do treino.",
];

/** Aplica uma partida do jogador: decisões, nota, estatísticas, moral, torcida, fama, cansaço, lesão, relíquias e notícia.
 *  Serve para o jogo de domingo (liga) e o de quarta (copa continental). */
/** Guarda as frases da partida (para variar) e planta as consequências dos lances que pedem retorno. */
function registrarNarracaoEFios(s: Save, partida: Partida, decisoes: ResultadoDecisao[]) {
  const c = s.carreira, ab = semanaAbsJogo(c);
  c.frasesVistas = [...(c.frasesVistas ?? []), ...(partida.modelos ?? [])].slice(-400);
  c.fios ??= [];
  decisoes.forEach((d, i) => {
    if (c.fios!.length >= 6) return;
    const r = new RNG(`fio|${s.semente}|${c.temporada}|${c.semana}|${i}|${d.min}`);
    if ((d.relTecnico ?? 0) <= -2) {
      const cobra = r.chance(0.5);
      c.fios!.push({ id: `t${ab}-${i}`, quando: ab + r.int(5, 8), tipo: "tecnico",
        titulo: cobra ? "O técnico não esqueceu" : "Conversa com o técnico",
        texto: cobra ? `${s.jogador.apelido} ouviu do treinador que o episódio da última partida ainda conta. Ele agora cobra mais treino.` : `O técnico chamou ${s.jogador.apelido} para uma conversa e disse que aquilo ficou para trás.`,
        ef: cobra ? { relTecnico: -1, moral: -1 } : { relTecnico: 2 } });
    }
    if (d.noticia) c.fios!.push({ id: `r${ab}-${i}`, quando: ab + r.int(3, 5), tipo: "repercussao", titulo: "A polêmica voltou", texto: `Os programas esportivos voltaram ao assunto que envolve ${s.jogador.apelido}, agora com outras opiniões.` });
  });
}
/**
 * Os gols do seu time como o jogo terminou: os do placar sorteado e os das suas decisões. Do seu jogador só contam os
 * gols e passes até ele sair (expulso ou substituído numa decisão), exatamente como na conta da semana.
 */
export function golsDoJogo(p: Partida, decisoes: ResultadoDecisao[], eu: string): { meus: GolDoTime[]; adv: number[]; foraMin: number } {
  const meuLado = p.souCasa ? "casa" : "fora";
  let amarelos = 0, expulsoMin = 99, saiuMin = 99;
  const valem: ResultadoDecisao[] = [];
  for (const d of [...decisoes].sort((a, b) => a.min - b.min)) {
    const pos = SITUACAO[d.situacao]?.momento === "pos";
    if (!pos && d.min > Math.min(expulsoMin, saiuMin)) continue;
    valem.push(d);
    if (d.amarelo) amarelos++;
    if (d.vermelho || amarelos >= 2) expulsoMin = Math.min(expulsoMin, d.min);
    if (d.sai && !d.vermelho && saiuMin === 99 && expulsoMin === 99) saiuMin = d.min;
  }
  const foraMin = Math.min(expulsoMin, saiuMin), meus: GolDoTime[] = [];
  for (const l of p.lances) {
    if (l.lado !== meuLado) continue;
    if (l.contra) { meus.push({ min: l.min, contra: true }); continue; }
    const credito = l.min <= foraMin ? l.meu : undefined;
    // autor: você (se ainda estava em campo) ou o colega que a narração citou; passe: idem
    const autor = l.meu === "gol" ? (credito ? eu : undefined) : l.autor;
    const passe = l.meu === "assist" ? (credito ? eu : undefined) : l.passe;
    meus.push({ min: l.min, ...(autor ? { autor, ...(l.meu !== "gol" && l.posAutor ? { posAutor: l.posAutor } : {}) } : {}),
      ...(passe !== undefined ? { passe, ...(l.meu !== "assist" && l.posPasse ? { posPasse: l.posPasse } : {}) } : {}) });
  }
  for (const d of valem) if (d.golPro) meus.push({ min: d.min, ...(d.meu === "gol" ? { autor: eu } : {}), ...(d.meu === "assist" ? { passe: eu } : {}) });
  const adv = [...p.lances.filter((l) => l.lado !== meuLado).map((l) => l.min), ...valem.filter((d) => d.golContra).map((d) => d.min)].sort((a, b) => a - b);
  return { meus: meus.sort((a, b) => a.min - b.min), adv, foraMin };
}
/** O placar final [casa, fora] do jogo com as suas decisões: o mesmo da narração, da entrevista e da tabela. */
export function placarDoJogo(p: Partida, decisoes: ResultadoDecisao[]): [number, number] {
  const { meus, adv } = golsDoJogo(p, decisoes, "");
  return p.souCasa ? [meus.length, adv.length] : [adv.length, meus.length];
}
/** A escalação do seu time no fim do jogo (titulares, trocas, gols e passes de cada um), a mesma da tela e da artilharia. */
export function escalacaoDaPartida(pacote: PacoteDados, s: Save, p: Partida, decisoes: ResultadoDecisao[], nota = p.base.nota) {
  const nome = s.jogador.apelido, clube = p.souCasa ? p.casa : p.fora, { meus, foraMin } = golsDoJogo(p, decisoes, nome);
  const saida = Math.min(90, p.saida, foraMin), entrada = Math.max(0, p.entrada);
  const joga = p.tipo === "profissional" && p.escalacao !== "fora" && p.escalacao !== "lesionado" && p.escalacao !== "suspenso" && p.entrada <= 90 && saida > entrada;
  return escalacaoDoJogo({
    semente: `${s.semente}|${s.carreira.temporada}|${s.carreira.semana}|${p.casa}|${p.fora}`, plantel: plantelDoClube(pacote, clube).filter((j) => j.nome !== nome),
    curto: nomeCurto, time: p.souCasa ? 0 : 1, ...(joga ? { eu: { nome, pos: s.jogador.posicao, entrada, saida, nota: +nota.toFixed(1) } } : {}), gols: meus,
  });
}
function aplicarPartida(pacote: PacoteDados, s: Save, partida: Partida, decisoes: ResultadoDecisao[], notaExtra: number, intensidadeAlta: boolean, rng: RNG, eventos: string[]):
  { resumo?: ResumoPartida; participacao: Participacao; nota: number; placar?: [number, number]; placarBase?: [number, number] } {
  registrarNarracaoEFios(s, partida, decisoes);
  const l = ligaAtual(pacote, s), c = s.carreira, j = s.jogador, casa = efeitosDaCasa(s.casa).total, copa = partida.copa;
  const adversario = partida.souCasa ? partida.fora : partida.casa;
  if (partida.escalacao === "lesionado" || partida.escalacao === "suspenso") return { participacao: "naoJogou", nota: 0 };
  if (partida.escalacao === "fora") { c.moral = clamp(c.moral - (copa ? 1 : 3), 0, 100); eventos.push(copa ? "Não foi relacionado para o jogo da copa." : "Não foi relacionado para o jogo."); return { participacao: "naoJogou", nota: 0 }; }
  let gc = partida.golsCasa, gf = partida.golsFora, gols = partida.base.gols, assist = partida.base.assist, nota = partida.base.nota;
  // expulsão: dois amarelos ou um vermelho tiram o jogador do jogo naquele minuto
  let amarelos = 0, expulsoMin = 99, saiuMin = 99;
  const mem: Memoria = c.memoria ?? (c.memoria = { vistos: {}, recentes: [] });
  for (const d of decisoes) { mem.vistos[d.situacao] = (mem.vistos[d.situacao] ?? 0) + 1; mem.recentes = [...mem.recentes.filter((x) => x !== d.situacao), d.situacao].slice(-MEMORIA_RECENTE); }
  for (const d of [...decisoes].sort((a, b) => a.min - b.min)) {
    const pos = SITUACAO[d.situacao]?.momento === "pos";
    if (!pos && d.min > Math.min(expulsoMin, saiuMin)) continue;
    if (d.golPro) { if (partida.souCasa) gc++; else gf++; }
    if (d.golContra) { if (partida.souCasa) gf++; else gc++; }
    if (d.meu === "gol") gols++; if (d.meu === "assist") assist++;
    nota += d.nota;
    if (d.fama) c.fama = clamp(c.fama + d.fama, 0, 100);
    if (d.moral) c.moral = clamp(c.moral + d.moral, 0, 100);
    if (d.relTecnico) c.relTecnico = clamp(c.relTecnico + d.relTecnico, 0, 100);
    if (d.relPar) { const par = namoroDe(c).par; if (par) par.relacao = clamp(par.relacao + d.relPar, 0, 100); }
    if (d.seguidores) c.hype = clamp((c.hype ?? 0) + 2 * d.seguidores, -0.3, 1.5);
    if (d.lesao) c.lesao = Math.max(c.lesao, d.lesao);
    if (d.noticia) noticia(s, "polemica", "Repercussão", d.noticia);
    if (d.amarelo) amarelos++;
    if (d.vermelho || amarelos >= 2) {
      expulsoMin = d.min;
      eventos.push(`${amarelos >= 2 && !d.vermelho ? "Expulso com dois amarelos" : "Cartão vermelho"}${copa ? " na copa" : ""}. Fica fora do próximo jogo${copa ? " da copa" : ""}.`);
      if (copa && ehEstadual(copa.id)) c.suspensaoEstadual = 1; else if (copa) c.suspensaoCopa = 1; else c.suspensao = 1;
    } else if (d.amarelo) eventos.push(`Levou cartão amarelo${copa ? " na copa" : ""}.`);
    if (d.sai && !d.vermelho && saiuMin === 99 && expulsoMin === 99) { saiuMin = d.min; eventos.push(`Saiu de campo aos ${d.min} minutos.`); }
  }
  const foraMin = Math.min(expulsoMin, saiuMin);
  if (foraMin < 99) {
    // tira do jogador os gols e assistências do placar original que vieram depois de ele sair
    for (const x of partida.lances) if (x.meu && x.min > foraMin) { if (x.meu === "gol") gols--; else assist--; }
    partida.saida = Math.min(partida.saida, foraMin);
    if (expulsoMin < 99) nota -= 0.5;
  }
  const minutos = Math.max(0, Math.min(90, partida.saida) - partida.entrada);
  if (minutos > 0) nota = Math.round(clamp(nota + notaExtra, 3, 10) * 10) / 10; else nota = 0;
  const pro = partida.tipo === "profissional";
  const placar: [number, number] | undefined = pro ? [gc, gf] : undefined;
  const placarBase: [number, number] | undefined = partida.tipo === "base" && !copa ? [gc, gf] : undefined;
  // troca de camisa no apito final (o craque do outro lado pediu): vai para o armário
  const craque = partida.nomes.craque;
  if (craque && decisoes.some((d) => d.situacao === "camisa" && d.opcao === "trocar")) {
    const info = infoClube(pacote, adversario), ano = ANO_INICIAL + c.temporada;
    receberReliquias(s, [{ conquista: "camisa-troca", reliquia: { id: `rel-camisa-troca-${craque.replace(/\W+/g, "")}-${ano}`, chave: "camisa-troca", tipo: "camisa", clubeId: adversario, nome: `Camisa de ${craque}`, legenda: `${info?.nome ?? ""}${partida.tipo === "base" ? ` ${categoriaBase(j.idade)}` : ""} · troca no apito final · ${ano}`, ano, cores: [info?.cores[0] ?? "#FFFFFF", info?.cores[1] ?? "#111111"], modelo: info?.padrao ?? "lisa", numero: String(1 + (craque.length * 7) % 30) } }], eventos);
  }
  const resumo: ResumoPartida = { nomeCasa: partida.nomeCasa, nomeFora: partida.nomeFora, idCasa: partida.casa, idFora: partida.fora, golsCasa: gc, golsFora: gf, nota, gols, assist, minutos, tipo: partida.tipo, escalacao: partida.escalacao,
    ...(copa ? { competicao: copa.nome, rotulo: copa.rotulo } : {}) };
  // jogo de liga do time profissional: os números dos colegas (gols, passes, minutos) entram na artilharia, na temporada e na história
  if (pro && !copa) {
    const jl = jogoDaSemana(s);
    if (jl) {
      const cont: Record<string, JogoReal> = {};
      for (const x of escalacaoDaPartida(pacote, s, partida, decisoes).jogadores) if (!x.eu && x.min > 0) cont[x.nome] = [x.min, x.gols, x.assist];
      ((c.jogosReais ??= {})[c.temporada] ??= {})[jl.rodada] = { c: c.clubeId, j: cont };
      registrarJogoReal(pacote, c.temporada, c.clubeId, jl.rodada, cont);
    }
  }
  if (minutos <= 0) {
    if (partida.escalacao === "banco") { c.moral = clamp(c.moral - 1, 0, 100); eventos.push(copa ? "Ficou no banco o jogo da copa todo." : "Ficou no banco o jogo todo."); }
    return { resumo, participacao: "naoJogou", nota: 0, placar, placarBase };
  }
  const participacao: Participacao = pro ? (partida.escalacao === "titular" ? "titular" : "entrou") : "base";
  // melhor em campo: na liga, contra as notas dos outros jogadores dos dois times na rodada; nas copas, contra uma régua sorteada
  if (pro) {
    const jl = !copa ? jogoDaSemana(s) : undefined, lid = infoLiga(c.ligaId).id;
    if (jl) (c.notasRodada ??= {})[jl.rodada] = { nota, gols, assist };
    const outros = jl ? notasDaRodada(pacote, lid, jl.rodada, [partida.casa, partida.fora]).map((x) => x.nota) : [];
    const regua = outros.length ? Math.max(...outros) : clamp(8.2 + rng.normal(0, 0.5), 7.3, 9.5);
    if (nota >= regua && nota >= 6.8) {
      resumo.melhorEmCampo = true; c.stats.mvp = (c.stats.mvp ?? 0) + 1; c.moral = clamp(c.moral + 2, 0, 100);
      eventos.push(`Melhor em campo${copa ? ` (${COPAS[copa.id].curto})` : ""}!`);
      const total = (c.stats.mvp ?? 0) + c.historico.reduce((a, h) => a + (h.mvp ?? 0), 0), ano = ANO_INICIAL + c.temporada;
      if ([1, 10, 25, 50, 100].includes(total)) receberReliquias(s, [{ conquista: `trofeu-mvp-${total}`, reliquia: { id: `rel-trofeu-mvp-${total}`, chave: `trofeu-mvp-${total}`, tipo: "trofeu", nome: total === 1 ? "Primeiro prêmio de melhor em campo" : `${total} prêmios de melhor em campo`, legenda: `${partida.nomeCasa} ${gc} × ${gf} ${partida.nomeFora} · ${ano}`, ano, cores: ["#E3B341", "#9A7420"], modelo: "estrela" } }], eventos);
    }
  }
  if (copa && ehDeSelecao(copa.id) && copa.fase !== "amistoso") {
    const sl = (c.selecao ??= { jogos: 0, gols: 0, assist: 0, convocacoes: 0, copas: [], conv: {} });
    sl.jogos++; sl.gols += gols; sl.assist += assist; sl.notaSoma = (sl.notaSoma ?? 0) + nota; sl.notaJogos = (sl.notaJogos ?? 0) + 1;
    if (copa.id !== "SEL") { const nc = ((sl.naTorneio ??= {})[copa.id] ??= { jogos: 0, gols: 0, assist: 0 }); nc.jogos++; nc.gols += gols; nc.assist += assist; }
    c.fama = clamp(c.fama + (copa.id === "COP" ? 1.5 : copa.id === "SEL" ? 0.7 : 1.1) + gols * 0.5, 0, 100);
    // a camisa da seleção na competição: uma por torneio e ano, com o uniforme do país
    { const ano = ANO_INICIAL + c.temporada, sel = selecaoDe(pacote, j.nacionalidade), us = sel ? UNIFORME_SELECAO[sel.id] : undefined;
      if (sel && us) receberReliquias(s, [{ conquista: "camisa-selecao", reliquia: { id: `rel-camisa-selecao-${copa.id}-${ano}`, chave: "camisa-selecao", tipo: "camisa", nome: `Camisa da seleção · ${COPAS[copa.id].curto}`, legenda: `${sel.nome} · ${COPAS[copa.id].nome} ${ano}`, ano, cores: us.cores, modelo: us.padrao, numero: String(j.numero ?? 10) } }], eventos); }
    if (!sl.estreia) {
      sl.estreia = ANO_INICIAL + c.temporada; eventos.push("Estreia pela seleção!");
      const sel = selecaoDe(pacote, j.nacionalidade)!, info = infoClube(pacote, sel.id);
      receberReliquias(s, [{ conquista: "camisa-selecao", reliquia: { id: "rel-camisa-selecao", chave: "camisa-selecao", tipo: "camisa", nome: "Camisa da estreia pela seleção", legenda: `${sel.nome} · ${partida.nomeCasa} ${gc} × ${gf} ${partida.nomeFora} · ${ANO_INICIAL + c.temporada}`, ano: ANO_INICIAL + c.temporada, cores: UNIFORME_SELECAO[sel.id]?.cores ?? [info.cores[0], info.cores[1] ?? "#FFFFFF"], modelo: UNIFORME_SELECAO[sel.id]?.padrao ?? "lisa", numero: j.numero } }], eventos);
    }
  } else if (copa && ehDeSelecao(copa.id)) {
    // amistoso da seleção: conta nas estatísticas (jogos, gols, assistências), fora das copas; a estreia vai para o armário
    const sl = (c.selecao ??= { jogos: 0, gols: 0, assist: 0, convocacoes: 0, copas: [], conv: {} });
    sl.jogos++; sl.gols += gols; sl.assist += assist;
    if (!sl.estreia) {
      sl.estreia = ANO_INICIAL + c.temporada; eventos.push("Estreia pela seleção!");
      const sel = selecaoDe(pacote, j.nacionalidade)!, info = infoClube(pacote, sel.id);
      receberReliquias(s, [{ conquista: "camisa-selecao", reliquia: { id: "rel-camisa-selecao", chave: "camisa-selecao", tipo: "camisa", nome: "Camisa da estreia pela seleção", legenda: `${sel.nome} · ${partida.nomeCasa} ${gc} × ${gf} ${partida.nomeFora} · ${ANO_INICIAL + c.temporada}`, ano: ANO_INICIAL + c.temporada, cores: UNIFORME_SELECAO[sel.id]?.cores ?? [info.cores[0], info.cores[1] ?? "#FFFFFF"], modelo: UNIFORME_SELECAO[sel.id]?.padrao ?? "lisa", numero: j.numero } }], eventos);
    }
  } else if (copa) { const vazio = () => ({ jogos: 0, gols: 0, assist: 0, notas: [] as number[] }); const sc = ehEstadual(copa.id) ? (c.statsEstadual ??= vazio()) : copa.id === "INT" || copa.id === "MUN" || copa.id === "NAC" ? ((c.statsExtra ??= {})[copa.id] ??= vazio()) : (c.statsCopa ??= vazio()); sc.jogos++; sc.gols += gols; sc.assist += assist; sc.notas.push(nota); }
  else if (pro) {
    c.seqTitular = partida.escalacao === "titular" ? (c.seqTitular ?? 0) + 1 : 0;
    c.stats.jogos++; if (partida.escalacao === "titular") c.stats.titular++; c.stats.gols += gols; c.stats.assist += assist; c.stats.notas.push(nota);
    const t = (c.clubesTemp ??= {})[c.clubeId] ??= { jogos: 0, gols: 0, assist: 0, notas: [] };
    t.jogos++; t.gols += gols; t.assist += assist; t.notas.push(nota);
  }
  else { c.stats.base++; c.stats.baseGols += gols; (c.stats.baseNotas ??= []).push(nota); }
  if (pro) { const ms = (c.mesStats ??= { gols: 0, assist: 0, notas8: 0 }); ms.gols += gols; ms.assist += assist; if (nota >= 8) ms.notas8++; }
  if (pro && !copa) { c.jogosPorClube ??= {}; c.jogosPorClube[c.clubeId] = (c.jogosPorClube[c.clubeId] ?? 0) + 1; }
  { const k = c.contrato, n = c.jogosPorClube?.[c.clubeId] ?? 0; if (pro && !copa && k?.bonusJogos && k.bonusJogosCada && n % k.bonusJogosCada === 0) { s.casa.saldo += k.bonusJogos; noticia(s, "dinheiro", "Bônus por jogos", `Pela cláusula do contrato: ${valorBrl(k.bonusJogos)} por ${n} jogos com o clube.`); eventos.push(`Bônus por jogos: ${valorBrl(k.bonusJogos)}.`); } }
  if (!copa) {
    // relíquias do jogo: estreia, primeiro gol, hat-trick, golaços, marcas
    const meusGols = partida.souCasa ? gc : gf, golsAdv = partida.souCasa ? gf : gc, cc = clubeCasa(pacote, c.clubeId);
    const totPro = (k: "jogos" | "gols") => c.stats[k] + c.historico.reduce((a, h) => a + h[k], 0);
    const ganhos = reliquiasDaPartida({
      tipo: partida.tipo, ano: ANO_INICIAL + c.temporada, semana: c.semana, adversario: clubeCasa(pacote, adversario).apelido, clubeId: c.clubeId, clubeNome: cc.nome, cores: cc.cores, numero: j.numero,
      padrao: infoClube(pacote, c.clubeId).padrao, ligaId: infoLiga(c.ligaId).id,
      placar: `${meusGols} × ${golsAdv}`, gols, minutos, jogosPro: totPro("jogos"), golsPro: totPro("gols"),
      jogosBase: c.stats.base + c.historico.reduce((a, h) => a + h.base, 0), golsBase: c.stats.baseGols + c.historico.reduce((a, h) => a + (h.baseGols ?? 0), 0),
      jogosNoClube: c.jogosPorClube?.[c.clubeId] ?? 0,
      golacos: decisoes.filter((d) => d.nivel === 0 && d.meu === "gol" && d.min <= foraMin).map((d) => `${d.situacao}/${d.opcao}`),
    }, (id) => (s.casa.reliquias ?? []).some((r) => r.id === id));
    receberReliquias(s, ganhos, eventos);
    // golaços (relíquias de bola) viram figurinha de golaço no álbum
    if (gols >= 3) figurinhaDeHattrick(pacote, s, `${c.temporada}-${c.semana}`, `${gols} gols contra o ${clubeCasa(pacote, adversario).apelido} · ${meusGols} × ${golsAdv}`);
    for (const g of ganhos) if (g.reliquia.id.startsWith("bola-")) figurinhaDeGolaco(pacote, s, g.reliquia.id, `${g.reliquia.nome ?? "Golaço"} · ${meusGols} × ${golsAdv} contra o ${clubeCasa(pacote, adversario).apelido}`);
  }
  c.formaUlt = [...c.formaUlt.slice(-4), nota];
  // gol prometido a um filho: se marcou, a comemoração é para ele (e vira notícia); se não, fica devendo
  { const nf = namoroDe(c), abP = semanaAbsJogo(c);
    for (const fi of nf.filhos ?? []) if (fi.promessa === abP && minutos > 0) {
      fi.promessa = undefined;
      if (gols > 0) {
        fi.relacao = clamp((fi.relacao ?? 70) + 12, 0, 100); c.moral = clamp(c.moral + 3, 0, 100); c.fama = clamp(c.fama + 0.2, 0, 100);
        const gesto = ANO_INICIAL + c.temporada - fi.ano <= 2 ? "embalando o bebê" : "apontando para a arquibancada";
        eventos.push(`⚽ Gol prometido cumprido: você comemorou ${gesto} para ${fi.nome}.`);
        noticia(s, "vida", `${j.apelido} cumpre promessa e dedica o gol a ${fi.nome}`, `Na comemoração, ${gesto}. A foto rodou as redes.`);
      } else { fi.relacao = clamp((fi.relacao ?? 70) - 2, 0, 100); eventos.push(`O gol prometido para ${fi.nome} não saiu. Fica para a próxima.`); }
    } }
  const pesoJogo = partida.clima?.peso ?? 1;
  if (pro) c.torcida = clamp((c.torcida ?? 50) + ((nota - 6.5) * (copa ? 2 : 1.5) + gols) * pesoJogo, 0, 100);
  c.moral = clamp(c.moral + 3 * (nota - 6.5), 0, 100);
  c.relTecnico = clamp(c.relTecnico + (nota - 6.5) * (pro ? 1 : 1.5) * (c.tecnico?.estilo === "linha-dura" ? 1.5 : 1), 0, 100);
  const grande = (mundo(pacote).clube[c.clubeId] ?? clubeDe(l, c.clubeId)).forca >= 75 ? 1.5 : 1, vitrine = copa && !ehEstadual(copa.id) ? 1.5 : 1;
  c.fama = clamp(c.fama + (1 - c.fama / 110) * (pro ? pesoJogo * vitrine * grande * (0.5 * gols + (nota >= 8 ? 0.3 : 0)) : 0.1 * gols + (nota >= 8 ? 0.1 : 0)), 0, 100);
  c.cansaco = clamp(c.cansaco + (30 * minutos) / 90, 0, 100);
  const l2 = sortearLesao(rng, c.cansaco, intensidadeAlta, j.idade, 1 - fatoresDe(s.dificuldade).lesao * (1 - casa.lesao / 100) * (pro ? 1 : 0.6) * riscoLesaoFamilia(c.familia) * riscoLesaoSaude(saudeDe(c)));
  if (l2) { c.lesao = Math.max(c.lesao, l2.semanas); eventos.push(`Lesão ${l2.tipo === "leve" ? "leve" : l2.tipo === "media" ? "muscular" : "grave"}${copa ? " no jogo da copa" : ""}: ${l2.semanas} ${l2.semanas > 1 ? "semanas" : "semana"} fora.`); noticia(s, "lesao", "Lesão", `${j.apelido} se machucou e fica ${l2.semanas} ${l2.semanas > 1 ? "semanas" : "semana"} fora.`); }
  const res = (partida.souCasa ? gc - gf : gf - gc) > 0 ? "vitória" : gc === gf ? "empate" : "derrota";
  if (pro) c.ultimoJogo = { s: semanaAbsJogo(c), resultado: res === "vitória" ? "vitoria" : res, gols, nota, adv: infoClube(pacote, adversario)?.nome ?? "" };
  // imprensa: uma atuação muito boa ou muito ruim vira coluna na semana seguinte
  if (pro && (nota >= 8 || nota <= 4.5)) (c.fios ??= []).push({ id: `p${semanaAbsJogo(c)}`, quando: semanaAbsJogo(c) + 1, tipo: "repercussao", titulo: nota >= 8 ? "A imprensa exaltou a atuação" : "A imprensa cobrou a atuação", texto: nota >= 8 ? `Colunistas dedicaram o espaço da semana a ${j.apelido}, depois de uma atuação de destaque.` : `Os comentaristas apontaram ${j.apelido} entre os pontos fracos da rodada.` });
  noticia(s, "jogo", `${copa ? `${COPAS[copa.id].curto}: ` : ""}${partida.nomeCasa} ${gc} × ${gf} ${partida.nomeFora}`,
    `${res[0].toUpperCase() + res.slice(1)}${copa ? ` pela ${copa.nome} (${copa.rotulo.toLowerCase()})` : pro ? "" : faseAmadora(c) ? ` ${ROTULO_FASE[c.fase!]}` : " na base"}. ${j.apelido} jogou ${minutos} minutos${gols ? `, fez ${gols} ${gols > 1 ? "gols" : "gol"}` : ""}${assist ? `, deu ${assist} ${assist > 1 ? "assistências" : "assistência"}` : ""} e tirou nota ${nota.toFixed(1)}.`, { k: "placar", casa: partida.casa, fora: partida.fora, gc, gf });
  return { resumo, participacao, nota, placar, placarBase };
}

/** Quarta-feira: aplica o jogo da copa do jogador e roda a rodada da copa. Fica guardado para o resumo da semana. */
export function concluirJogoDaCopa(pacote: PacoteDados, s: Save, plano: Plano, partida: Partida, decisoes: ResultadoDecisao[], disputa?: { venceu: boolean; bateu?: boolean; converteu?: boolean; placar?: string }): ResumoPartida | undefined {
  const c = s.carreira, eventos: string[] = [], rng = rngDe(s, "copa-quarta"), info = partida.copa;
  if (!info) return;
  if (partida.escalacao === "suspenso") { if (ehEstadual(info.id)) c.suspensaoEstadual = 0; else c.suspensaoCopa = 0; eventos.push(`Cumpriu suspensão no ${COPAS[info.id].curto}.`); }
  const r = aplicarPartida(pacote, s, partida, decisoes, previaPlano(s, { ...plano, acoes: plano.acoes.slice(0, 2) }).notaExtra, plano.intensidade === "alta", rng, eventos);
  const e = copasDe(pacote, s)[info.id]!, w = mundo(pacote), forca = (id: string) => w.clube[id]?.forca ?? 60;
  const placar = r.placar ?? (partida.lances.length || partida.entrada ? [partida.golsCasa, partida.golsFora] as [number, number] : undefined);
  // pênaltis jogados na tela: valem se o agregado terminou mesmo empatado
  const meuId = ehDeSelecao(info.id) ? idSelecao(s.jogador.nacionalidade) : c.clubeId, advId = partida.casa === meuId ? partida.fora : partida.casa;
  const empatou = !!placar && !!info.mataMata && placar[0] + (info.ida?.[0] ?? 0) === placar[1] + (info.ida?.[1] ?? 0);
  const pen = empatou && disputa ? (disputa.venceu ? meuId : advId) : undefined;
  rodarSemana(e, c.semana, forca, rngDe(s, "copa-rodada"), placar ? { id: info.jogoId, gc: placar[0], gf: placar[1], ...(pen ? { penaltis: pen } : {}) } : undefined);
  const jg = e.jogos.find((x) => x.id === info.jogoId)!;
  if (pen && disputa?.bateu) {
    const j = s.jogador;
    if (disputa.converteu) { c.moral = clamp(c.moral + (disputa.venceu ? 5 : 2), 0, 100); if (disputa.venceu) { c.torcida = clamp((c.torcida ?? 50) + 4, 0, 100); c.fama = clamp(c.fama + 1, 0, 100); } }
    else { c.moral = clamp(c.moral - (disputa.venceu ? 2 : 7), 0, 100); if (!disputa.venceu) { c.torcida = clamp((c.torcida ?? 50) - 4, 0, 100); noticia(s, "polemica", `${j.apelido} perde pênalti na disputa`, `${j.apelido} desperdiçou a cobrança e ${ehDeSelecao(info.id) ? "a seleção foi eliminada" : "o time foi eliminado"}${disputa.placar ? ` (${disputa.placar} nos pênaltis)` : ""}.`); } }
    if (disputa.converteu && disputa.venceu) noticia(s, "jogo", `${j.apelido} converte e ${ehDeSelecao(info.id) ? "a seleção" : "o time"} passa nos pênaltis`, `Frieza na marca da cal${disputa.placar ? `: ${disputa.placar} na disputa` : ""}.`);
  }
  const resumo: ResumoPartida = r.resumo ?? { nomeCasa: partida.nomeCasa, nomeFora: partida.nomeFora, idCasa: partida.casa, idFora: partida.fora, golsCasa: jg.gc!, golsFora: jg.gf!, nota: 0, gols: 0, assist: 0, minutos: 0, tipo: "profissional", competicao: info.nome, rotulo: info.rotulo, escalacao: partida.escalacao };
  if (jg.penaltis) { resumo.penaltis = w.info[jg.penaltis]?.nome; eventos.push(`Decisão nos pênaltis: ${w.info[jg.penaltis]?.nome} passou.`); }
  noticiasDaCopa(pacote, s, e, eventos);
  resolverCamisaPedida(pacote, s, advId, r.participacao === "titular" || r.participacao === "entrou", eventos);
  c.meioSemana = { semana: c.semana, resumo, participacao: r.participacao, nota: r.nota, eventos };
  return resumo;
}
/** Notícias da rodada da copa: classificação/eliminação do clube do jogador e o campeão. */
function noticiasDaCopa(pacote: PacoteDados, s: Save, e: EstadoCopa, eventos: string[]) {
  const c = s.carreira, w = mundo(pacote), nome = (id: string) => w.info[id]?.nome ?? id, meu = e.clubes.includes(c.clubeId);
  // estaduais dos outros estados: sem notícia (só o do clube do jogador e o do estado dele)
  if (ehEstadual(e.id) && !meu && COPAS[e.id].uf !== ufDoClube(c.clubeId, w.info[c.clubeId]?.cidade ?? "")) return;
  const da = COPAS[e.id].prep;
  const chave = `${e.temporada}-${e.fase}`, avisos = (c.avisosCopa ??= {});
  if (avisos[e.id] === chave) return;
  avisos[e.id] = chave;
  if (e.fase === "fim" && e.campeao) {
    noticia(s, "jogo", `${nome(e.campeao)} é campeão ${da} ${COPAS[e.id].nome}`, `${nome(e.campeao)} conquista ${da === "da" ? "a" : "o"} ${COPAS[e.id].curto} ${ANO_INICIAL + e.temporada}.`, { k: "trofeu" });
    if (e.campeao === c.clubeId) eventos.push(`CAMPEÃO ${da.toUpperCase()} ${COPAS[e.id].curto.toUpperCase()}!`);
  } else if (meu && e.fase !== "grupos" && e.fase !== "liga" && e.fase !== "turno" && e.fase !== "derby") {
    const ORDEM = ["derby", "desafio", "turno", "grupos", "liga", "playoff", "oitavas", "quartas", "semi", "final", "fim"];
    const passou = ORDEM.indexOf(e.chegou[c.clubeId]) >= ORDEM.indexOf(e.fase);
    if (passou) { eventos.push(`${nome(c.clubeId)} classificado: ${NOME_FASE[e.fase].toLowerCase()} ${da} ${COPAS[e.id].curto}.`); noticia(s, "clube", `${COPAS[e.id].curto}: ${nome(c.clubeId)} avança`, `O ${nome(c.clubeId)} está nas ${NOME_FASE[e.fase].toLowerCase()} ${da} ${COPAS[e.id].nome}.`); }
    else if (avisos[`${e.id}-fora`] !== String(e.temporada)) { avisos[`${e.id}-fora`] = String(e.temporada); eventos.push(`${nome(c.clubeId)} eliminado ${da} ${COPAS[e.id].curto}.`); noticia(s, "clube", `${COPAS[e.id].curto}: fim do sonho`, `O ${nome(c.clubeId)} está fora ${da} ${COPAS[e.id].nome} (${NOME_FASE[e.chegou[c.clubeId]].toLowerCase()}).`); }
  }
}
/** Roda as copas na semana (os jogos que ainda não foram jogados) e dá as notícias. */
function avancarCopas(pacote: PacoteDados, s: Save, eventos: string[]) {
  const c = s.carreira, w = mundo(pacote), forca = (id: string) => w.clube[id]?.forca ?? 60;
  for (const e of Object.values(copasDe(pacote, s))) {
    if (!e || !e.jogos.some((x) => x.semana === c.semana && x.gc === undefined)) continue;
    rodarSemana(e, c.semana, forca, rngDe(s, `copa-rodada-${e.id}`));
    noticiasDaCopa(pacote, s, e, eventos);
  }
}

/** Uma sessão com o psicólogo do esporte: cara para quem ganha pouco, barata para quem ganha muito. */
export const custoPsicologo = (s: Save) => Math.round(clamp(s.carreira.salario * 0.02, 800, 40000) / 100) * 100;
export function concluirSemana(pacote: PacoteDados, s: Save, plano: Plano, partida: Partida | undefined, decisoes: ResultadoDecisao[]): ResumoSemana {
  sincronizar(pacote, s);
  const l = ligaAtual(pacote, s), c = s.carreira, j = s.jogador, rng = rngDe(s, "semana");
  const casa = efeitosDaCasa(s.casa).total;
  const rotulo = rotuloSemana(c);
  const ovrAntes = ovr(j), atAntes = { ...j.at }, moral0 = c.moral, cansaco0 = c.cansaco, fama0 = c.fama, lesao0 = c.lesao;
  const segIni = c.seguidores, saldoIni = s.casa.saldo, relIni = c.relTecnico, torcIni = c.torcida ?? 50;
  const numeros0 = numerosDaCarreira(s);
  const eventos: string[] = [...(c.avisosPendentes ?? [])]; c.avisosPendentes = undefined;
  const validas = acoesValidas(s, plano), travados = diasTravados(s);
  const cont = (a: Acao) => validas.filter((x) => x === a).length;

  // 0. consultores: contrato que vence e consultor que larga (com o desconto forte)
  if (c.consultores) for (const nota of tickConsultores(c.consultores, semanaAbsJogo(c), rngDe(s, "consultores"))) noticia(s, "clube", "Consultor", nota);

  // 1. a semana fora de campo
  const prev = previaPlano(s, plano);
  c.cansaco = prev.cansaco; c.moral = prev.moral;
  c.relTecnico = clamp(c.relTecnico + cont("video") + (cont("treino") >= 2 ? 1 : 0), 0, 100);
  // quem é melhor que o elenco ganha a confiança do técnico aos poucos (sobe até o que o nível merece)
  { const alvo = confiancaPeloNivel(pacote, s); if (c.relTecnico < alvo) c.relTecnico = clamp(c.relTecnico + Math.min(3, (alvo - c.relTecnico) / 4), 0, 100); }
  if (c.tecnico?.estilo === "motivador" && !c.fase && !c.mercado?.semClube) c.moral = clamp(c.moral + 1, 0, 100);
  if (cont("redes")) {
    c.engajamento = clamp((c.engajamento ?? 40) + 9 * cont("redes"), 0, 100);
    c.fama = clamp(c.fama + 0.15 * cont("redes"), 0, 100); c.exposicao = clamp(c.exposicao + 2 * cont("redes"), 0, 100);
  }
  if (cont("amigos")) c.vidaNoturna = clamp(c.vidaNoturna + 2 * cont("amigos"), 0, 100);
  let polemica = false;
  plano.acoes.forEach((a, dia) => {
    if (travados.includes(dia)) return;
    const risco = a === "amigos" ? (dia === 4 && partida ? 0.1 : 0.05) : a === "redes" ? 0.01 + j.personalidade.temperamento / 400 : 0;
    if (risco && rng.chance(risco)) {
      const t = rng.pick(POLEMICAS);
      c.moral = clamp(c.moral - 5, 0, 100); c.relTecnico = clamp(c.relTecnico - 4, 0, 100); c.fama = clamp(c.fama + 1, 0, 100); c.torcida = clamp((c.torcida ?? 50) - 2, 0, 100);
      polemica = true;
      eventos.push(`Polêmica na ${DIAS[dia].toLowerCase()}: ${t}`);
      noticia(s, "polemica", "Polêmica", t);
    }
  });

  // 2. o jogo (o de quarta, pela copa, já foi aplicado em concluirJogoDaCopa)
  const jogo = jogoDaSemana(s);
  if (partida?.escalacao === "suspenso") { c.suspensao = 0; eventos.push("Cumpriu suspensão."); }
  const rj = partida && jogo ? aplicarPartida(pacote, s, partida, decisoes, prev.notaExtra, plano.intensidade === "alta", rng, eventos) : undefined;
  let participacao: Participacao = rj?.participacao ?? (c.semana < SEMANAS_PRE ? "base" : "naoJogou");
  // seleção da rodada (e, a cada quatro rodadas, do mês): o jogador entra se a nota dele estiver entre as melhores da posição
  if (jogo && !c.fase) {
    const lid = infoLiga(c.ligaId).id, eu = (r: number): Selecionado[] => { const x = c.notasRodada?.[r]; return x ? [{ nome: s.jogador.apelido, clubeId: c.clubeId, posicao: s.jogador.posicao, nota: x.nota, gols: x.gols, assist: x.assist, eu: true }] : []; };
    if (c.notasRodada?.[jogo.rodada] && selecaoDaRodada(pacote, lid, jogo.rodada, eu(jogo.rodada)).some((x) => x.eu)) {
      c.stats.selRodada = (c.stats.selRodada ?? 0) + 1; c.fama = clamp(c.fama + 0.3, 0, 100); eventos.push(`Seleção da ${jogo.rodada + 1}ª rodada!`);
    }
    if ((jogo.rodada + 1) % 4 === 0) {
      const rs = [0, 1, 2, 3].map((k) => jogo.rodada - 3 + k);
      if (selecaoDoMes(pacote, lid, rs, rs.flatMap(eu)).some((x) => x.eu)) {
        c.stats.selMes = (c.stats.selMes ?? 0) + 1; c.fama = clamp(c.fama + 1, 0, 100); c.moral = clamp(c.moral + 3, 0, 100);
        eventos.push("Seleção do mês!");
        noticia(s, "jogo", `${s.jogador.apelido} na seleção do mês`, `Rodadas ${rs[0] + 1} a ${rs[3] + 1} da ${infoLiga(c.ligaId).curto}: ${s.jogador.apelido} está entre os onze melhores.`);
      }
    }
  }
  const resumoPartida = rj?.resumo, placarMeuJogo = rj?.placar, placarBase = rj?.placarBase;
  let notaSemana = rj?.nota ?? 0;
  // semana com jogo de copa: o que aconteceu na quarta entra na evolução e no resumo
  const quarta = c.meioSemana?.semana === c.semana ? c.meioSemana : undefined;
  if (quarta) {
    eventos.unshift(...quarta.eventos);
    const peso: Record<string, number> = { titular: 4, entrou: 3, base: 2, naoJogou: 1, ferias: 0 };
    if ((peso[quarta.participacao] ?? 0) > (peso[participacao] ?? 0)) participacao = quarta.participacao;
    if (!notaSemana) notaSemana = quarta.nota;
  }

  // 3. a rodada da liga
  const rodadaJogos: { casa: string; fora: string; a: number; b: number }[] = [];
  if (jogo) {
    for (const g of jogosDaRodada(c, jogo.rodada)) {
      const meu = g.casa === c.clubeId || g.fora === c.clubeId;
      const [a, b] = meu && placarMeuJogo ? placarMeuJogo : simularPlacar(rng, l.clubes.find((x) => x.id === g.casa)?.forca ?? 50, l.clubes.find((x) => x.id === g.fora)?.forca ?? 50);
      rodadaJogos.push({ casa: g.casa, fora: g.fora, a, b });
      registrar(c.tabela.find((t) => t.clube === g.casa)!, a, b);
      registrar(c.tabela.find((t) => t.clube === g.fora)!, b, a);
      if (meu) { const [gp, gc] = g.casa === c.clubeId ? [a, b] : [b, a]; c.resultadosClube = [...(c.resultadosClube ?? []).slice(-9), gp > gc ? 3 : gp === gc ? 1 : 0]; (c.placaresRodada ??= {})[jogo.rodada] = [gp, gc]; }
    }
    // tabela da base (sub-17 ou sub-20 do clube, conforme a idade): os mesmos confrontos, com a força dos times da base
    if (c.formacao && !c.fase) {
      const cat = categoriaBase(j.idade);
      if (!c.tabelaBase || c.tabelaBase.cat !== cat || c.tabelaBase.t !== c.temporada) c.tabelaBase = { cat, t: c.temporada, tabela: novaTabela(l) };
      const fb = (id: string) => forcaDaBase(pacote, id, j.idade, (mundo(pacote).clube[idClube(id)] ?? clubeDe(l, id))?.forca ?? 50), rb = rngDe(s, "tabela-base");
      for (const g of jogosDaRodada(c, jogo.rodada)) {
        const meu = g.casa === c.clubeId || g.fora === c.clubeId;
        const [a, b] = meu && placarBase ? placarBase : simularPlacar(rb, fb(g.casa), fb(g.fora));
        const tb = c.tabelaBase.tabela;
        registrar(tb.find((t) => t.clube === g.casa)!, a, b); registrar(tb.find((t) => t.clube === g.fora)!, b, a);
      }
    }
  }

  // 3b. a rodada das copas continentais (os jogos de quarta que faltam)
  avancarCopas(pacote, s, eventos);

  // 4. evolução e recuperação
  if (c.lesao > 0 && participacao !== "titular" && participacao !== "entrou") { participacao = "ferias"; }
  const evoluido = evoluirSemana(j.at, j.pot, { curva: curvaDoJogador(j, s.semente), idade: j.idade, foco: plano.foco, intensidade: plano.intensidade, participacao, moral: c.moral, personalTrainer: !!saudeDe(c).equipe.preparador, fatorDeclinio: fatorDeclinio(saudeDe(c)), profissionalismo: j.personalidade.profissionalismo, fClube: fatorDoClube(pacote, s) });
  { const fe = fatoresDe(s.dificuldade).evolucao; if (fe !== 1) for (const k of Object.keys(evoluido) as Atributo[]) { const d0 = evoluido[k] - j.at[k]; if (d0 > 0) evoluido[k] = j.at[k] + d0 * fe; } }
  const vida = efeitosVida(padraoDe(c));
  // família e namoro: a semana deles mexe na moral, no treino e na recuperação
  const fam = familiaDe(pacote, s), cidadeAgora = infoClube(pacote, c.clubeId).cidade;
  const sf = semanaFamilia(fam, { semanaAbs: semanaAbsJogo(c), exterior: infoLiga(c.ligaId).regiao !== "BRA" && s.jogador.pais === "BRA", padraoFamilia: padraoDe(c).familia, polemica, clubeId: c.clubeId, nota: notaSemana, ovrJogador: ovr(j) });
  eventos.push(...sf.avisos);
  if (sf.pressao) c.pressao = clamp(c.pressao + sf.pressao, 0, 100);
  const nam = namoroDe(c), ctxN = ctxNamoro(pacote, s);
  const sn = semanaNamoro(nam, { ...ctxN, mudouDeCidade: nam.par && nam.par.cidadeClube !== cidadeAgora ? cidadeAgora : undefined });
  eventos.push(...sn.avisos);
  // a casa e a família: filhos que moram com você querem um quarto deles; os pais gostam do quarto de hóspedes
  { const est = casaNaFamilia(s.casa, nam.filhos ?? [], fam.membros);
    if (c.semana === 6 && (nam.filhos ?? []).some((f) => !f.pensao && !f.adulto && ANO_INICIAL + c.temporada - f.ano >= 2) && !est.filhos) eventos.push("As crianças dividem o quarto com vocês. Um quarto só delas ajudaria (dá para montar na tela da casa)."); }
  // marcos da infância dos filhos (primeiros passos, primeira palavra, escola...), um por ano, no meio da temporada
  if (c.semana === 14) for (const m of marcosDoAno(nam, ANO_INICIAL + c.temporada)) {
    const fi = nam.filhos![m.filho], perto = semanaAbsJogo(c) - (fi.contato ?? -99) <= 6;
    eventos.push(`👶 ${m.texto}${perto ? "" : " Você viu pelo vídeo que mandaram."}`);
    c.moral = clamp(c.moral + (perto ? 3 : 1), 0, 100);
    if (perto) fi.relacao = clamp((fi.relacao ?? 70) + 3, 0, 100);
  }
  if (sn.custo) s.casa.saldo -= sn.custo;
  if (sn.escandalo) { c.fama = clamp(c.fama + 1.5, 0, 100); c.torcida = clamp((c.torcida ?? 50) - 4, 0, 100); c.exposicao = clamp(c.exposicao + 10, 0, 100); }
  if (sn.noticia) noticiaDeRomance(s, sn.escandalo ? "polemica" : "vida", sn.noticia, sn.escandalo ? `As fotos rodaram as redes. Patrocinadores e torcida comentam a vida pessoal de ${s.jogador.apelido}.` : `${s.jogador.apelido} confirmou. A vida segue.`, nam.par);
  const en = efeitosNamoro(nam);
  const mult = 1 + cont("treino") * 0.1 + (casa.evolucao + vida.evolucao + en.evolucao) / 100 + c.bonusEvolucao - (c.treinoPosicao ? 0.1 : 0) + (paiTreinador(fam) ? 0.05 : 0);
  for (const k of ATRIBUTOS) j.at[k] = clamp(j.at[k] + (evoluido[k] - j.at[k]) * (evoluido[k] > j.at[k] ? mult : 1), 1, 99);
  // projeto de superação: o trabalho fora do treino estica o potencial
  {
    const sup = superacaoDe(c), r2 = semanaSuperacao(sup, { idade: j.idade, curva: curvaDoJogador(j, s.semente), prof: j.personalidade.profissionalismo, treinos: cont("treino"), video: cont("video") > 0, salario: c.salario, saldo: s.casa.saldo, clubeId: c.clubeId, ano: ANO_INICIAL + c.temporada });
    if (r2.custo) s.casa.saldo -= r2.custo;
    c.cansaco = clamp(c.cansaco + r2.cansaco, 0, 100); c.moral = clamp(c.moral + r2.moral, 0, 100); if (r2.pressao) c.pressao = clamp(c.pressao + r2.pressao, 0, 100);
    subirPotencial(j, r2.subiu); eventos.push(...r2.avisos);
  }
  // quadras em casa: treino extra por conta própria, cada esporte puxa atributos diferentes (até o potencial)
  if (!c.fase && ovr(j) < j.pot) for (const k of atributosDasQuadras(s.casa)) j.at[k] = clamp(j.at[k] + 0.05, 1, 99);
  // a função puxa o treino para o que ela pede; os detalhados amadurecem (determinação acelera)
  {
    const fn = funcaoDoJogador(s), jogou = participacao === "titular" || participacao === "entrou";
    if (fn && jogou) for (const [k, p] of Object.entries(fn.pesos)) if ((ATRIBUTOS as readonly string[]).includes(k) && j.at[k as Atributo] < j.pot) j.at[k as Atributo] = clamp(j.at[k as Atributo] + 0.012 * (p ?? 0), 1, 99);
    j.ex = evoluirExtras(extrasDe(j), j.idade, jogou, plano.foco === "tecnico", extrasDe(j).DET);
    // treino específico, psicólogo e o que aconteceu em campo
    const todas = decisoes, cobrou = (sit: string) => todas.filter((d) => d.situacao === sit && d.nivel === 0).length;
    const grande = (partida?.clima?.peso ?? 1) >= 1.25 && (resumoPartida?.nota ?? 0) >= 7.5;
    const psi = cont("psicologo"), custo = custoPsicologo(s) * psi;
    if (psi) { s.casa.saldo -= custo; }
    const tm = treinarMental(extrasDe(j), { idade: j.idade, bolaParada: cont("bolaParada"), psicologo: psi, papel: c.vestiario?.papel, jogoGrandeBom: grande, faltas: cobrou("faltaPerigosa"), penaltis: cobrou("penalti") });
    j.ex = tm.ex;
    const fala = (Object.entries(tm.ganho) as [Extra, number][]).filter(([, v]) => v >= 0.2).map(([k, v]) => `${NOME_EXTRA[k].toLowerCase()} +${v.toFixed(1).replace(".", ",")}`);
    if (fala.length) eventos.push(`🧠 Mental e bola parada: ${fala.join(", ")}${psi ? ` (psicólogo: ${valorBrl(custo)})` : ""}.`);
  }
  // saúde: desgaste do corpo, lesão grave que vira crônica, crises de dor, equipe particular
  {
    const sd = saudeDe(c), minutos = (resumoPartida?.minutos ?? 0) + (quarta?.resumo?.minutos ?? 0);
    const ss = semanaSaude(sd, rngDe(s, "saude"), { minutos, intensidadeAlta: plano.intensidade === "alta", cansaco: c.cansaco, vidaNoturna: c.vidaNoturna, idade: j.idade, descansos: cont("descanso"), alimentacao: padraoDe(c).alimentacao, recuperacaoCasa: casa.recuperacao, lesaoNova: c.lesao > lesao0 ? c.lesao : 0, ano: ANO_INICIAL + c.temporada });
    eventos.push(...ss.avisos);
    if (ss.lesao) c.lesao = Math.max(c.lesao, ss.lesao);
    if (ss.moral) c.moral = clamp(c.moral + ss.moral, 0, 100);
    if (ss.pressao) c.pressao = clamp(c.pressao + ss.pressao, 0, 100);
    if (ss.noticia) noticia(s, "lesao", ss.noticia, `Os exames de ${j.apelido} mostram um problema que vai exigir cuidado daqui para frente.`);
  }
  if (c.lesao > 0) c.lesao--;
  c.cansaco = clamp(c.cansaco - 20 - casa.recuperacao - vida.recuperacao - en.recuperacao - recuperacaoSaude(saudeDe(c)), 0, 100);
  c.moral = clamp(c.moral + 0.18 * (60 + casa.moral + vida.moral + sf.moral + en.moral + en.conforto / 3 - c.moral) + sn.moral, 0, 100);
  c.fama = clamp(c.fama + (casa.fama + vida.fama) * 0.02 + en.fama, 0, 100);
  if (vida.noite) c.vidaNoturna = clamp(c.vidaNoturna + 0.3 * vida.noite, 0, 100);
  if (en.noite) c.vidaNoturna = clamp(c.vidaNoturna + en.noite, 0, 100);
  if (en.pressao) c.pressao = clamp(c.pressao + en.pressao, 0, 100);
  if (en.torcida) c.torcida = clamp((c.torcida ?? 50) + en.torcida, 0, 100);
  if (en.engajamento) c.engajamento = clamp((c.engajamento ?? 40) + en.engajamento, 0, 100);
  if (participacao !== "titular" && participacao !== "entrou") c.fama = clamp(c.fama * 0.995, 0, 100);
  { // a fama volta aos poucos para o tamanho real do jogador e do clube
    const cl = mundo(pacote).clube[idClube(c.clubeId)] ?? clubeDe(l, c.clubeId), ref = famaDeReferencia(ovr(j), visibilidade(c.clubeId, c.ligaId, cl?.fClube ?? 1));
    // acima do tamanho real, a fama cai mais rápido quanto mais inflada estiver: um título ou uma Copa dão um pico,
    // mas só quem é craque de verdade (ou joga num gigante) fica lá em cima por anos
    const excesso = c.fama - ref;
    c.fama = clamp(c.fama - (excesso > 0 ? excesso * Math.min(0.05, 0.012 + excesso * 0.0012) : excesso * 0.004), 0, 100);
  }
  // redes: quem não posta perde engajamento; repercussão de lance passa
  c.engajamento = clamp((c.engajamento ?? 40) - 2.5, 0, 100);
  c.hype = (c.hype ?? 0) * 0.85;
  c.torcida = clamp((c.torcida ?? 50) + (50 - (c.torcida ?? 50)) * 0.005, 0, 100);
  (c.torcidaMax ??= {})[c.clubeId] = Math.max(c.torcidaMax[c.clubeId] ?? 0, c.torcida);
  const seg0 = c.seguidores;
  c.seguidores = semanaRedes(c.seguidores, alvoDeSeguidores(pacote, s));
  if (Math.abs(c.seguidores - seg0) >= Math.max(5000, seg0 * 0.01)) eventos.push(`${c.seguidores > seg0 ? "+" : "−"}${Math.abs(c.seguidores - seg0).toLocaleString("pt-BR")} seguidores nas redes.`);

  // 4b. mercado financeiro: a semana da bolsa e da renda fixa (só para quem já abriu a corretora ou tem aplicação antiga)
  if (c.negocios?.bolsa || (c.negocios && (c.negocios.invest.rendaFixa > 0 || c.negocios.invest.acoes > 0))) {
    const rb = semanaBolsa(bolsaDe(s), s.semente, semanaAbsJogo(c));
    if (rb.dividendos || rb.resgates) s.casa.saldo += Math.round(rb.dividendos + rb.resgates);
    eventos.push(...rb.avisos);
    for (const x of rb.noticias.slice(0, 2)) noticia(s, "dinheiro", x.titulo, x.texto);
  }
  // 5. dinheiro no fim do mês
  let dinheiro: ResumoSemana["dinheiro"];
  if (c.semana % 4 === 3) {
    // bônus por gol do contrato (antes de os números do mês zerarem)
    const bonusGol = c.fase || c.formacao ? 0 : (c.contrato?.bonusGol ?? 0) * (c.mesStats?.gols ?? 0);
    if (bonusGol) eventos.push(`Bônus por gol do contrato: ${valorBrl(bonusGol)}.`);
    const pat = fecharMesPatrocinios(s, eventos) + bonusGol;
    // várzea, academia, colégio e universidade: a família paga o custo de vida
    const liquido = salarioLiquido(c) + pat, g = c.fase ? { itens: [], total: 0 } : gastosDoMes(padraoDe(c), c.ligaId, c.salario, c.fama, c.formacao, manutencaoMensal(s.casa), c.cidade ? perfilCidade(c.cidade.nome, c.cidade.pais).custo : 1);
    const { aluguel } = fecharMes(s.casa, liquido - g.total);
    if (c.mesesPatrocinio > 0) c.mesesPatrocinio--; else c.patrocinioMensal = 0;
    // equipe particular, parças com função, fundação e garagem fecham o mês junto
    const extra = mesVidaFora(s, eventos);
    const equipe = custoEquipe(saudeDe(c)) + extra;
    if (equipe) s.casa.saldo -= equipe;
    const mn = mesNegocios(negociosDe(c), rngDe(s, "negocios-mes"), ctxNegocios(pacote, s));
    s.casa.saldo += mn.lucro; // o rendimento dos investimentos fica aplicado
    if (mn.moral) c.moral = clamp(c.moral + mn.moral, 0, 100);
    if (mn.fama) c.fama = clamp(c.fama + mn.fama, 0, 100);
    if (mn.torcida) c.torcida = clamp((c.torcida ?? 50) + mn.torcida, 0, 100);
    eventos.push(...mn.avisos);
    for (const x of mn.noticias) noticia(s, x.polemica ? "polemica" : "dinheiro", x.titulo, x.texto);
    if (negociosDe(c).empresas.length || mn.invest) eventos.push(`Negócios no mês: ${mn.lucro >= 0 ? "+" : "−"}${valorBrl(Math.abs(Math.round(mn.lucro)))} das empresas${mn.invest ? `, ${mn.invest >= 0 ? "+" : "−"}${valorBrl(Math.abs(Math.round(mn.invest)))} nos investimentos` : ""}.`);
    dinheiro = { salario: Math.round(liquido), aluguel, gastos: g.total + equipe };
    noticia(s, "dinheiro", "Fechou o mês", `${valorBrl(Math.round(liquido))} de salário líquido, ${valorBrl(g.total)} de custo de vida${aluguel ? `, ${valorBrl(aluguel)} de aluguel` : ""}.`);
    if (s.casa.saldo < 0) { c.moral = clamp(c.moral - 4, 0, 100); eventos.push("Conta no vermelho: o custo de vida está maior que o salário."); noticia(s, "dinheiro", "Conta no vermelho", "Os gastos passaram do que entra. Hora de rever o padrão de vida."); }
  }

  // 6. avança
  const ganhos = ATRIBUTOS.map((k) => [k, j.at[k] - atAntes[k]] as [Atributo, number]).sort((x, y) => y[1] - x[1]).slice(0, 3);
  c.meioSemana = undefined;
  c.semana++;
  let fim: ResumoTemporada | undefined;
  // Copa do Mundo: a lista sai antes da primeira rodada (e a temporada continua se ele foi chamado)
  if (c.semana === SEMANAS_TEMPORADA) for (const id of TORNEIOS_FIM) if (c.copas?.[id]?.clubes.includes(idSelecao(s.jogador.nacionalidade))) convocado(pacote, s, chaveConv(id, c.temporada, 0));
  if (c.semana >= SEMANAS_TEMPORADA && !noMundial(s)) fim = fimDeTemporada(pacote, s, eventos);
  // 7. mercado: propostas da janela, renovação, empréstimo; nos caminhos de formação, olheiros e convites
  semanaDoMercado(pacote, s, rngDe(s, "mercado"), eventos);
  semanaDoCaminho(pacote, s, notaSemana, notaSemana > 0, eventos);
  // consequências que voltam: o técnico que não esqueceu, a polêmica que ressurge
  if (c.fios?.length) {
    const agora = semanaAbsJogo(c);
    c.fios = c.fios.filter((f) => {
      if (f.quando > agora) return true;
      noticia(s, f.tipo === "tecnico" ? "clube" : /exaltou/.test(f.titulo) ? "jogo" : "polemica", f.titulo, f.texto);
      if (f.ef) aplicarEfeitoVida(pacote, s, f.ef);
      return false;
    });
  }
  // 8. patrocinadores: proposta vence em 4 semanas; marcas novas aparecem conforme a fama
  if (c.propPatrocinio && semanaAbsJogo(c) >= c.propPatrocinio.expira) { eventos.push(`A proposta da ${MARCA[c.propPatrocinio.marca]?.nome ?? "marca"} expirou.`); c.propPatrocinio = undefined; }
  if (!c.propPatrocinio && (c.patrocinios?.length ?? 0) < limitePatrocinios(c.fama)) {
    const r3 = rngDe(s, "patrocinio");
    if (r3.chance(0.025 + c.fama / 700)) {
      const m = marcaInteressada(r3, c.fama, j.idade, c.patrocinios ?? [], c.recusadas ?? [], c.seguidores, infoClube(pacote, c.clubeId)?.pais, j.pais);
      if (m) { c.propPatrocinio = { marca: m.id, opcoes: ofertasDaMarca(r3, m, c.fama, c.seguidores), expira: semanaAbsJogo(c) + 4 }; eventos.push(`Proposta de patrocínio: ${m.nome}.`); noticia(s, "dinheiro", `${m.nome} quer patrocinar ${j.apelido}`, `A marca mandou três modelos de contrato. A proposta vale por quatro semanas.`, { k: "patrocinio", marca: m.id }); }
    }
  }
  // 9. relações: convivência, redes, túnel do jogo e troca de camisa
  {
    const rr = relacoesDe(c), r4 = rngDe(s, "relacoes"), ano = ANO_INICIAL + c.temporada, clube = mundo(pacote).clube[idClube(c.clubeId)];
    const naBase = c.formacao && !c.fase;
    semanaRelacoes(rr, r4, naBase ? timeDaBase(pacote, c.clubeId, j.idade) : clube ? elencoAtual(pacote, s) : [], c.clubeId, ano, cont("amigos"));
    const est = todasEstrelas(pacote);
    for (let k = 0; k < cont("redes"); k++) {
      const seguidas = est.filter((e) => (rr.lista[e.nome]?.nivel ?? 0) > 0);
      const e = seguidas.length && r4.chance(0.7) ? r4.pick(seguidas) : r4.pick(est.slice(0, 60));
      subir(relacao(rr, e.nome, e.clubeId, ano), 2 * atencao(c.fama, e.fama));
    }
    if (jogo && partida && participacao !== "naoJogou" && participacao !== "base") for (const e of est.filter((x) => x.clubeId === jogo.adversario)) subir(relacao(rr, e.nome, e.clubeId, ano), 2);
    // troca de camisa pedida para o jogo da liga (a do jogo de copa ou de seleção já foi resolvida na quarta)
    if (jogo) resolverCamisaPedida(pacote, s, jogo.adversario, rj?.participacao === "titular" || rj?.participacao === "entrou", eventos);
    rr.camisaPedida = undefined;
  }
  // 10. treino de posição e sugestão do técnico
  {
    const fam = familiaridadeDe(j);
    if (c.treinoPosicao && c.treinoPosicao !== j.posicao) {
      const p = c.treinoPosicao, antes = fam[p] ?? 0;
      fam[p] = clamp(antes + ganhoSemanal(j.at, j.posicao, p, c.sugestaoPos?.pos === p && !!c.sugestaoPos.aceita, cont("treino")), 0, 100);
      if (antes < PODE_JOGAR && fam[p]! >= PODE_JOGAR) { eventos.push(`Já dá para jogar de ${NOME_POSICAO[p].toLowerCase()}.`); noticia(s, "clube", "Posição nova", `${j.apelido} já está pronto para jogar de ${NOME_POSICAO[p].toLowerCase()}. Ainda falta lapidar, mas o técnico pode contar com ele ali.`); }
      if (fam[p]! >= 100) { c.treinoPosicao = undefined; eventos.push(`Domina a posição de ${NOME_POSICAO[p].toLowerCase()}.`); }
    } else if (!c.fase && !c.formacao && vagasNaFormacao(c.tecnico, j.posicao) === 0 && (!c.sugestaoPos || (c.sugestaoPos.aceita === false && rngDe(s, "sugestao-esquema").chance(0.08)))) {
      // o esquema do técnico não tem a posição do jogador: ele pede que você se adapte a uma que ele usa
      const f = formacaoDoTecnico(c.tecnico), usadas = (["ZAG", "LAT", "VOL", "MEI", "PON", "ATA"] as Posicao[]).filter((x) => vagasNaFormacao(c.tecnico, x) > 0);
      const p = sugestaoParaEsquema(j.at, j.posicao, fam, usadas);
      if (p) { c.sugestaoPos = { pos: p }; eventos.push(`O técnico joga no ${f}, sem ${NOME_POSICAO[j.posicao].toLowerCase()}: quer você como ${NOME_POSICAO[p].toLowerCase()}.`); noticia(s, "clube", "Conversa com o técnico", `"No meu ${f} não tem ${NOME_POSICAO[j.posicao].toLowerCase()}", disse o técnico a ${j.apelido}. "Te vejo de ${NOME_POSICAO[p].toLowerCase()}. Topa treinar?"`); }
    } else if (!c.sugestaoPos && c.semana > 2 && rngDe(s, "sugestao").chance(0.025)) {
      const p = sugestaoDoTecnico(j.at, j.posicao, fam);
      if (p) { c.sugestaoPos = { pos: p }; eventos.push(`O técnico quer testar você como ${NOME_POSICAO[p].toLowerCase()}.`); noticia(s, "clube", "Conversa com o técnico", `O técnico chamou ${j.apelido}: "Vejo você jogando de ${NOME_POSICAO[p].toLowerCase()}. Topa treinar?"`); }
    }
  }
  // 11. vida fora de campo: de vez em quando, uma decisão
  if (c.evento && !EVENTO[c.evento]) c.evento = undefined;
  if (!c.evento && c.semana > 0) {
    const r2 = rngDe(s, "evento");
    if (r2.chance(0.14)) {
      const ctx = contextoEvento(pacote, s), e = sortearEvento(r2, ctx, c.eventosVistos ??= {});
      if (e) { c.evento = e.id; c.eventosVistos[e.id] = c.temporada; eventos.push(`Fora de campo: ${e.titulo}.`); }
    }
  }
  // protótipo do empresário: a consequência da marca abre um painel na Semana, com nome e ficha
  for (const cad of Object.values(CADEIAS)) {
    const est = c.cadeias?.[cad.id];
    const cons = est && semanaCadeia(est, cad, semanaAbsJogo(c), c.fama);
    if (cons && est) { const txt = cad.consequencias[cons], pessoa = est.pessoa; eventos.push(`${pessoa?.nome ?? ""}: ${txt.titulo}.`); noticia(s, "vida", preencherPessoa(txt.titulo, pessoa), preencherPessoa(txt.texto, pessoa), { k: "vida" }); }
  }
  // 12. negócios (propostas pelo celular) e imprensa/redes (feed da semana e pedido de entrevista)
  {
    const n = negociosDe(c), ab = semanaAbsJogo(c);
    if (n.proposta && ab > n.proposta.expira) { eventos.push(`A proposta "${n.proposta.titulo}" expirou.`); n.proposta = undefined; }
    const p = sortearProposta(n, rngDe(s, "negocio-prop"), ctxNegocios(pacote, s));
    if (p) { n.proposta = p; eventos.push(`Proposta de negócio: ${p.titulo}.`); }
    const m = midiaDe(s), cm = ctxMidia(pacote, s, { nota: Math.max(notaSemana, quarta?.resumo.minutos ? quarta.nota : 0) || undefined, gols: (resumoPartida?.gols ?? 0) + (quarta?.resumo.gols ?? 0), minutos: (resumoPartida?.minutos ?? 0) + (quarta?.resumo.minutos ?? 0), adv: jogo ? infoClube(pacote, jogo.adversario)?.apelido : undefined, polemica, escandalo: !!sn.escandalo });
    feedDaSemana(m, rngDe(s, "feed"), cm);
    const tinha = !!m.pauta;
    sortearPauta(m, rngDe(s, "pauta"), cm);
    if (m.pauta && !tinha) eventos.push("Pedido de entrevista: a imprensa quer falar com você.");
    c.fama = clamp(c.fama + 0.02 * (m.imprensa - 50) / 50, 0, 100);
  }
  semanaVidaFora(pacote, s, eventos, !!jogoDaSemana(s) || !!jogoCopaDaSemana(pacote, s));
  if (!fim) {
    // acontecimentos da temporada: o gol que viraliza, a gripe, o salário atrasado...
    const ac = semanaAcontecimentos(agendaDe(c), rngDe(s, "acontece"), { ab: semanaAbsJogo(c), semana: c.semana, ano: ANO_INICIAL + c.temporada, apelido: j.apelido, clube: infoClube(pacote, c.clubeId)?.nome ?? "", cidade: infoClube(pacote, c.clubeId)?.cidade ?? "",
      idade: j.idade, fama: c.fama, salario: c.salario, saldo: s.casa.saldo, jogou: !!resumoPartida && resumoPartida.minutos > 0, nota: resumoPartida?.nota ?? 0, gols: resumoPartida?.gols ?? 0,
      resultado: c.ultimoJogo && c.ultimoJogo.s >= semanaAbsJogo(c) - 1 ? c.ultimoJogo.resultado : undefined, classico: !!jogo && ehClassico(pacote, jogo.casa, jogo.fora), titular: participacao === "titular",
      fClube: mundo(pacote).clube[idClube(c.clubeId)]?.fClube ?? 1, exterior: infoLiga(c.ligaId).regiao !== "BRA", seguranca: temFuncao(parcasDe(s), "seguranca"), temporadaBoa: forma(c) >= 7, profissional: !c.formacao && !c.fase && !c.mercado?.semClube }, (c.acontecidos ??= {}));
    if (ac) { aplicarEfeitoVida(pacote, s, ac.ef); eventos.push(`${ac.bom ? "👍" : "👎"} ${ac.titulo}.`); noticia(s, ac.bom ? "vida" : "polemica", ac.titulo, ac.texto); }
  }
  if (!fim) semanaDoClube(pacote, s, eventos, { jogou: !!resumoPartida && resumoPartida.minutos > 0 && resumoPartida.tipo === "profissional", titular: participacao === "titular", nota: resumoPartida?.nota ?? 0, gols: resumoPartida?.gols ?? 0, adv: jogo?.adversario, rodada: jogo?.rodada, grande: (partida?.clima?.peso ?? 1) >= 1.2 });
  checarRecordes(pacote, s, eventos);
  if (!fim) { noticiasDeLesao(pacote, s, eventos); demissaoNoMeio(pacote, s, eventos); }
  if (!fim && !c.formacao) marcasRedondas(pacote, s, numeros0);
  if (!fim) semanaDilemas(pacote, s, eventos);
  return {
    ...(jogo && rodadaJogos.length ? { rodada: { rodada: jogo.rodada, jogos: rodadaJogos } } : {}),
    rotulo, escalacao: partida?.escalacao ?? (c.semana - 1 < SEMANAS_PRE ? "semJogo" : "fora"), partida: resumoPartida, ...(quarta ? { copa: quarta.resumo } : {}),
    ovrAntes, ovrDepois: ovr(j), ganhos, moral: [moral0, c.moral], cansaco: [cansaco0, c.cansaco], fama: [fama0, c.fama], dinheiro, eventos,
    seguidores: [segIni, c.seguidores], saldo: [saldoIni, s.casa.saldo], relTecnico: [relIni, c.relTecnico], torcida: [torcIni, c.torcida ?? 50],
    posicaoTabela: posicaoNaTabela(fim ? s.carreira.historico.at(-1)!.posicao : undefined, s), fimDeTemporada: fim,
    ...(resumoPartida && notasDosJornais(s, resumoPartida) ? { jornais: notasDosJornais(s, resumoPartida) } : {}),
    ...((midiaDe(s).feed ?? []).length && (resumoPartida?.minutos ?? 0) > 0 ? { posts: midiaDe(s).feed.slice(0, 2).map((x) => ({ autor: `${x.autor} ${x.arroba.startsWith("@") ? x.arroba : "@" + x.arroba}`, texto: x.texto, tom: Number(x.tom) })) } : {}),
  };
}

export function salarioLiquido(c: Carreira): number {
  const s = c.salario, ir = c.formacao ? 0 : imposto(s, c.ligaId);
  return s - ir - comissaoDo(c.agente, c.comissaoAgente) * s - custoConsultores(c.consultores?.lista ?? [], s) + c.patrocinioMensal;
}
export function contextoEvento(pacote: PacoteDados, s: Save): CtxEvento {
  const c = s.carreira, info = infoClube(pacote, c.clubeId), li = infoLiga(c.ligaId);
  const fam = familiaDe(pacote, s), ano = ANO_INICIAL + c.temporada, pai = membro(fam, "pai");
  const base = { pais: s.jogador.pais, paisClube: info.pais, idade: s.jogador.idade, fama: c.fama, salario: c.salario, saldo: s.casa.saldo, exterior: li.regiao !== "BRA", golfo: li.id === "KSA1",
    titular: c.stats.titular > c.stats.jogos / 2, nome: s.jogador.apelido, clube: info.nome, cidade: info.cidade, liga: li.curto, temporada: c.temporada, seguidores: c.seguidores,
    paiVelho: !!pai && ano - pai.nasc >= 50, irmaoJoga: fam.membros.some((m) => (m.futebol?.fase === "amador" || m.futebol?.fase === "base") && ano - m.nasc >= 12 && ano - m.nasc <= 19),
    irmaoPro: fam.membros.some((m) => m.futebol?.fase === "pro"), proposta: (c.mercado?.propostas.length ?? 0) > 0 };
  return { ...base, fase: fasesDe(base, c.formacao) };
}
/** Personagem de uma cadeia: nas de família é o parente real do jogador (com o nome que ele já tem no jogo). */
function pessoaDeCadeia(cad: Cadeia, pais: string, fam: EstadoFamilia | undefined, ano: number) {
  if (!cad.familia) return pessoaDaCadeia(cad, pais);
  const m = cad.familia === "pai" || cad.familia === "mae" ? fam && membro(fam, cad.familia)
    : cad.familia === "irmaoJoga" ? fam?.membros.find((x) => (x.futebol?.fase === "amador" || x.futebol?.fase === "base") && ano - x.nasc >= 12 && ano - x.nasc <= 19)
    : fam?.membros.find((x) => x.futebol?.fase === "pro");
  return m ? { nome: m.nome, bio: m.profissao } : undefined;
}
/** Evento esperando decisão (com o texto já preenchido). */
export function eventoPendente(pacote: PacoteDados, s: Save) {
  const e = s.carreira.evento ? EVENTO[s.carreira.evento] : undefined;
  if (!e) return undefined;
  const ctx = contextoEvento(pacote, s), cad = CADEIAS[e.id], pessoa = cad ? pessoaDeCadeia(cad, ctx.paisClube ?? "BRA", familiaDe(pacote, s), ANO_INICIAL + s.carreira.temporada) : undefined;
  return { id: e.id, titulo: e.titulo, texto: preencher(e.texto, ctx, pessoa), opcoes: e.opcoes.map((o) => ({ id: o.id, rotulo: o.rotulo, custo: dinheiroDoEfeito(efeitosDaEscolha(e.id, o.id, o.efeitos, ctx.paisClube), s.carreira.salario) })) };
}
/** Efeitos de uma escolha: as cadeias têm o dinheiro do país; os outros eventos, os efeitos fixos. */
function efeitosDaEscolha(eventoId: string, opcaoId: string, fixos: EfeitoEvento, pais = "BRA"): EfeitoEvento {
  const oc = CADEIAS[eventoId]?.inicio.opcoes.find((x) => x.id === opcaoId);
  return oc ? efeitosDaOpcao(oc, pais) : fixos;
}
function aplicarEfeito(s: Save, f: EfeitoEvento): string[] {
  const c = s.carreira, notas: string[] = [];
  const din = dinheiroDoEfeito(f, c.salario);
  if (din) { s.casa.saldo += din; notas.push(`${din > 0 ? "+" : "−"}${valorBrl(Math.abs(din))}`); }
  if (f.moral) c.moral = clamp(c.moral + f.moral, 0, 100);
  if (f.fama) c.fama = clamp(c.fama + f.fama, 0, 100);
  if (f.relTecnico) c.relTecnico = clamp(c.relTecnico + f.relTecnico, 0, 100);
  if (f.engajamento) c.engajamento = clamp((c.engajamento ?? 40) + f.engajamento, 0, 100);
  if (f.hype) c.hype = clamp((c.hype ?? 0) + f.hype, -0.3, 1.5);
  if (f.pressao) c.pressao = clamp(c.pressao + f.pressao, 0, 100);
  if (f.vidaNoturna) c.vidaNoturna = clamp(c.vidaNoturna + f.vidaNoturna, 0, 100);
  if (f.cansaco) c.cansaco = clamp(c.cansaco + f.cansaco, 0, 100);
  if (f.evolucao) c.bonusEvolucao += f.evolucao;
  const pat = patrocinioDoEfeito(f, c.salario);
  if (pat && f.patrocinio) { c.patrocinioMensal += pat; c.mesesPatrocinio = Math.max(c.mesesPatrocinio, f.patrocinio.meses); notas.push(`patrocínio de ${valorBrl(pat)}/mês`); }
  if (c.familia && (f.pais || f.irmao || f.irmaoPot || f.irmaoPara)) {
    const ms = c.familia.membros;
    for (const m of ms) if (f.pais && (m.parentesco === "pai" || m.parentesco === "mae")) m.relacao = clamp(m.relacao + f.pais, 0, 100);
    const novo = ms.find((m) => m.futebol && (m.futebol.fase === "amador" || m.futebol.fase === "base" || m.futebol.fase === "crianca"));
    const pro = ms.find((m) => m.futebol?.fase === "pro");
    const irm = (f.irmaoPot || f.irmaoPara ? novo : pro ?? novo);
    if (irm && f.irmao) irm.relacao = clamp(irm.relacao + f.irmao, 0, 100);
    if (novo?.futebol && f.irmaoPot) novo.futebol.pot = Math.min(95, novo.futebol.pot + f.irmaoPot);
    if (novo?.futebol && f.irmaoPara) { novo.futebol.fase = "parou"; novo.futebol.clubeId = undefined; novo.profissao = "Estudante"; }
  }
  return notas;
}
/** O jogador decide o evento fora de campo. */
const TITULOS_DOC = ["BASTIDORES", "SEM FILTRO", "PÉ NO CHÃO", "NOVENTA MINUTOS", "A NOVA ERA", "DE VOLTA AO BAIRRO"];
export function resolverEvento(pacote: PacoteDados, s: Save, opcaoId: string): { titulo: string; texto: string } | undefined {
  const c = s.carreira, e = c.evento ? EVENTO[c.evento] : undefined, o = e?.opcoes.find((x) => x.id === opcaoId);
  if (!e || !o) return;
  c.evento = undefined;
  const ctx = contextoEvento(pacote, s), pais = ctx.paisClube ?? "BRA";
  const cad = CADEIAS[e.id], oc = cad?.inicio.opcoes.find((x) => x.id === opcaoId);
  // o personagem é sorteado pelo país do clube agora e fica até o fim da cadeia
  const est = cad ? ((c.cadeias ??= {})[cad.id] ??= novaCadeia()) : undefined;
  if (cad && est && !est.pessoa) { est.pessoa = pessoaDeCadeia(cad, pais, familiaDe(pacote, s), ANO_INICIAL + c.temporada); est.pais = pais; }
  let texto = preencher(o.resultado, ctx, est?.pessoa), notas = aplicarEfeito(s, oc ? efeitosDaEscolha(e.id, opcaoId, o.efeitos, pais) : o.efeitos);
  if (o.risco && rngDe(s, "evento-risco", e.id).chance(o.risco.chance)) { texto += " " + preencher(o.risco.resultado, ctx); notas = [...notas, ...aplicarEfeito(s, o.risco.efeitos)]; }
  const final = texto + (notas.length ? ` (${notas.join(", ")})` : "");
  if (e.id === "marca-propria" && opcaoId === "lancar") abrirEmpresa(negociosDe(s.carreira), "marca", ctxNegocios(pacote, s), rngDe(s, "marca-propria"), 0);
  if (e.id === "documentario" && opcaoId === "aceitar") { const r = rngDe(s, "documentario", ANO_INICIAL + s.carreira.temporada); (s.carreira.documentarios ??= []).push({ ano: ANO_INICIAL + s.carreira.temporada, titulo: r.pick(TITULOS_DOC), cenario: r.int(0, 5) }); }
  if (cad && oc && est) {
    const ab = semanaAbsJogo(c);
    est.ficha.push(preencherPessoa(cad.fichaInicio.replace("{quando}", rotuloSemana(c)), est.pessoa));
    registrarMarca(est, cad, oc.marca, ab);
    if (oc.proximo) agendar(agendaDe(c), ab, passoDaAgenda(cad, oc.proximo, est.pais ?? pais, est.pessoa));
  }
  if (e.id === "videogame" && opcaoId === "aceitar") { ganharCapa(s, true); return { titulo: e.titulo, texto: final }; }
  noticia(s, "vida", e.titulo, final, { k: "vida" });
  return { titulo: e.titulo, texto: final };
}
/** Capa de videogame: IAFC da edição seguinte (temporada 2026 → IAFC 27). Regional pelo evento; mundial com a Bola de Ouro. */
export function ganharCapa(s: Save, regional: boolean) {
  const c = s.carreira, edicao = ANO_INICIAL + c.temporada + 1, ed = String(edicao % 100).padStart(2, "0");
  if ((c.capas ??= []).some((x) => x.edicao === edicao)) return;
  c.capas.push({ edicao, clube: c.clubeId, regional });
  noticia(s, "vida", `${s.jogador.apelido} é a capa do IAFC ${ed}`, regional ? `A edição do país do novo IAFC ${ed} sai com ${s.jogador.apelido} na capa.` : `O melhor do mundo estampa a capa mundial do IAFC ${ed}. Lançamento em todas as lojas.`, { k: "capa", edicao, clube: c.clubeId, ...(regional ? { regional: true } : {}) });
}
export const semanaAbsJogo = (c: Carreira) => c.temporada * SEMANAS_TEMPORADA + c.semana;
// ------------------------------------------------------------------ detalhados, função, idiomas e curso de técnico
export const extrasDe = (j: Jogador): Extras => (j.ex ??= extrasIniciais(j.nome, j.at, j.personalidade, j.idade));
/** A função que o técnico definiu (escolhe pelo estilo dele e pelo que o jogador faz melhor; muda quando muda o técnico ou a posição). */
export function funcaoDoJogador(s: Save): Funcao | undefined {
  const c = s.carreira, j = s.jogador, tec = c.tecnico, atual = FUNCAO[c.funcao ?? ""];
  if (atual && atual.pos === j.posicao && c.funcaoTecnico === (tec?.nome ?? "")) return atual;
  const gosto = (f: Funcao) => !tec ? 0 : tec.estilo === "ofensivo" ? ((f.gol ?? 1) > 1 || (f.efeito.ataque ?? 0) > 0.008 ? 3 : 0) : tec.estilo === "defensivo" ? ((f.efeito.defesa ?? 0) > 0 ? 3 : 0) : tec.estilo === "posse" ? ((f.assist ?? 1) > 1 || (f.efeito.meio ?? 0) > 0.008 ? 3 : 0) : 0;
  const f = funcoesDa(j.posicao).sort((a, b) => encaixe(j.at, extrasDe(j), b) + gosto(b) - (encaixe(j.at, extrasDe(j), a) + gosto(a)))[0];
  c.funcao = f?.id; c.funcaoTecnico = tec?.nome ?? "";
  return f;
}
/** Pedir ao técnico para jogar de outro jeito (uma vez por mês): ele aceita se você rende ali e a relação deixa. */
export function pedirFuncao(s: Save, id: string): { ok: boolean; msg: string } {
  const c = s.carreira, j = s.jogador, f = FUNCAO[id], atual = funcaoDoJogador(s), ab = semanaAbsJogo(c);
  if (!f || f.pos !== j.posicao) return { ok: false, msg: "Essa função não é da sua posição." };
  if (atual?.id === id) return { ok: false, msg: "Você já joga assim." };
  if (c.funcaoPedida !== undefined && ab - c.funcaoPedida < 4) return { ok: false, msg: "Você pediu há pouco. Espere umas semanas." };
  c.funcaoPedida = ab;
  const ganho = encaixe(j.at, extrasDe(j), f) - (atual ? encaixe(j.at, extrasDe(j), atual) : 0);
  if (c.relTecnico >= 45 && ganho >= -4) { c.funcao = id; c.relTecnico = clamp(c.relTecnico + 1, 0, 100); return { ok: true, msg: `O técnico topou: você passa a jogar como ${f.nome.toLowerCase()}.` }; }
  c.relTecnico = clamp(c.relTecnico - 2, 0, 100);
  return { ok: false, msg: c.relTecnico < 45 ? "O técnico não gostou do pedido: a relação com ele ainda não permite." : `O técnico acha que você rende mais como ${atual?.nome.toLowerCase() ?? "está"}.` };
}

// ------------------------------------------------------------------ família e namoro
/** A família da carreira (sorteada na primeira vez; saves antigos ganham a sua). */
export function familiaDe(pacote: PacoteDados, s: Save): EstadoFamilia {
  const c = s.carreira, j = s.jogador;
  return (c.familia ??= gerarFamilia(pacote, { semente: s.semente, nome: j.nome, pais: j.pais, origem: j.familia, idade: j.idade - c.temporada, ano: ANO_INICIAL, escolha: c.escolhaFamilia }));
}
/** Irmão profissional é jogador do mundo: a cada sincronização entra no elenco do clube dele e na história (a temporada
 *  atual é guardada no próprio irmão, com o OVR de agora). Quem não é mais profissional sai do mundo. */
function encaixarFamiliaNoMundo(pacote: PacoteDados, s: Save) {
  const t = s.carreira.temporada;
  for (const m of familiaDe(pacote, s).membros) {
    const fb = m.futebol;
    if (!fb || m.parentesco !== "irmao") continue;
    const pro = fb.fase === "pro" && !!fb.clubeId, idade = ANO_INICIAL + t - m.nasc;
    const temps = (fb.temporadas ??= []);
    if (pro) {
      const agora = { t, clubeId: fb.clubeId!, ovr: fb.ovr, pot: fb.pot, posicao: fb.posicao, idade };
      const i = temps.findIndex((x) => x.t === t);
      if (i >= 0) temps[i] = agora; else temps.push(agora);
    }
    encaixarNoMundo(pacote, { nome: m.nome, posicao: fb.posicao, ovr: fb.ovr, pot: fb.pot, idade, nacionalidade: s.jogador.nacionalidade }, pro ? fb.clubeId : undefined, temps);
  }
}
export const namoroDe = (c: Carreira): EstadoNamoro => { const n = (c.namoro ??= novoNamoro()); arrumarNamoro(n); return n; };
export const agendaDe = (c: Carreira): EstadoAgenda => (c.agenda ??= novaAgenda());
export const parcasDe = (s: Save): Parca[] => (s.carreira.parcas ??= parcasIniciais(rngDe(s, "parcas-iniciais"), s.jogador.nacionalidade, ANO_INICIAL + s.carreira.temporada));
export const luxoDe = (c: Carreira): ItemLuxo[] => (c.luxo ??= []);
/** Carros moram na garagem da casa, não na lista de luxo. */
export const carrosDe = (s: Save): ItemLuxo[] => (s.casa.carros ??= []);
const ehCarro = (i: ItemLuxo) => LUXO[i.tipo].cat === "carro";
export const hobbiesDe = (c: Carreira): EstadoHobbies => (c.hobbies ??= { ativos: [], nivel: {} });
export const estudosDe = (c: Carreira): EstadoEstudos => (c.estudos ??= { idiomas: {}, formacoes: [] });
/** Cidade natal: a do primeiro clube da carreira. */
export function cidadeNatal(pacote: PacoteDados, s: Save): string {
  const id = s.carreira.historico[0]?.clubeId ?? s.carreira.clubeId;
  return infoClube(pacote, id)?.cidade ?? "sua cidade";
}
export function ctxSocial(pacote: PacoteDados, s: Save, temJogo: boolean): CtxSocial {
  const c = s.carreira, j = s.jogador, n = namoroDe(c), par = n.par, l = luxoDe(c);
  const patrimonio = s.casa.saldo + patrimonioInvestido(negociosDe(c)) + l.reduce((a, i) => a + i.valor, 0);
  return { semanaAbs: semanaAbsJogo(c), semana: c.semana, ano: ANO_INICIAL + c.temporada, idade: j.idade, fama: c.fama, saldo: s.casa.saldo, salario: c.salario, patrimonio,
    vidaNoturna: c.vidaNoturna, apelido: j.apelido, nac: j.nacionalidade, cidadeNatal: cidadeNatal(pacote, s), clube: infoClube(pacote, c.clubeId)?.nome ?? "", exterior: infoLiga(c.ligaId).regiao !== "BRA" && j.nacionalidade === "BRA", temJogo,
    assessor: !!negociosDe(c).assessor, ferias: c.semana < SEMANAS_PRE || c.semana >= SEMANAS_TEMPORADA - 1, casado: par?.etapa === "casados", nomePar: par?.nome.split(" ")[0],
    familia: familiaDe(pacote, s).membros, filhos: n.filhos ?? [], parcas: parcasDe(s), carroEsportivo: temEsportivo([...l, ...carrosDe(s)]), valoresEmCasa: valoresEmCasa(l) };
}
/** Aplica o efeito de um momento da agenda (ou de um acontecimento) na vida do jogador. */
export function aplicarEfeitoVida(pacote: PacoteDados, s: Save, ef: EfeitoVida) {
  const c = s.carreira, cl = (x: number) => clamp(x, 0, 100);
  if (ef.moral) c.moral = cl(c.moral + ef.moral);
  if (ef.fama) c.fama = cl(c.fama + ef.fama);
  if (ef.torcida) c.torcida = cl((c.torcida ?? 50) + ef.torcida);
  if (ef.relTecnico) c.relTecnico = cl(c.relTecnico + ef.relTecnico);
  if (ef.cansaco) c.cansaco = cl(c.cansaco + ef.cansaco);
  if (ef.lesao) c.lesao = Math.max(c.lesao, ef.lesao);
  if (ef.dinheiro) s.casa.saldo += Math.round(ef.dinheiro);
  if (ef.engajamento) c.engajamento = cl((c.engajamento ?? 40) + ef.engajamento);
  if (ef.hype) c.hype = clamp((c.hype ?? 0) + ef.hype, -0.3, 1.5);
  if (ef.imprensa) { const m = midiaDe(s); m.imprensa = cl(m.imprensa + ef.imprensa); }
  if (ef.vidaNoturna) c.vidaNoturna = cl(c.vidaNoturna + ef.vidaNoturna);
  if (ef.desgaste) { const sd = saudeDe(c); sd.desgaste = cl(sd.desgaste + ef.desgaste); }
  if (ef.pressao) c.pressao = cl(c.pressao + ef.pressao);
  if (ef.adaptacao && c.adaptacao) c.adaptacao.valor = cl(c.adaptacao.valor + ef.adaptacao);
  if (ef.impacto && c.fundacao) { c.fundacao.impacto += ef.impacto; c.fundacao.impactoAno += ef.impacto; }
  if (ef.evolucao) c.bonusEvolucao += ef.evolucao * 0.25;
  if (ef.familiar) { const m = familiaDe(pacote, s).membros.find((x) => x.id === ef.familiar![0]); if (m && !m.falecido) m.relacao = cl(m.relacao + ef.familiar[1]); }
  if (ef.filho) { const fs = namoroDe(c).filhos ?? []; for (const [i, f] of fs.entries()) if (ef.filho[0] < 0 || ef.filho[0] === i) f.relacao = cl((f.relacao ?? 50) + ef.filho[1]); }
  if (ef.parca) { const p = parcasDe(s).find((x) => x.id === ef.parca![0]); if (p) p.lealdade = cl(p.lealdade + ef.parca[1]); }
  if (ef.luto) agendaDe(c).luto = { semanas: ef.luto, quem: "" };
  if (ef.noticia) noticia(s, ef.noticia.tipo ?? "vida", ef.noticia.titulo, ef.noticia.texto);
  if (ef.marco) registrarMarco(s, ef.marco);
  if (ef.gatilho) gatilhoVida(pacote, s, ef.gatilho);
}
function gatilhoVida(pacote: PacoteDados, s: Save, g: string) {
  if (gatilhoClube(pacote, s, g)) return;
  const lc = lerGatilho(g);
  if (lc) {
    const cad = CADEIAS[lc.cadId];
    if (cad) { const est = ((s.carreira.cadeias ??= {})[cad.id] ??= novaCadeia()), ab = semanaAbsJogo(s.carreira); registrarMarca(est, cad, lc.marca, ab); if (lc.proximo) agendar(agendaDe(s.carreira), ab, passoDaAgenda(cad, lc.proximo, est.pais ?? "BRA", est.pessoa)); }
    return;
  }
  const c = s.carreira, [k, a, b] = g.split(":"), ps = parcasDe(s);
  if (k === "parca-divida") { const p = ps.find((x) => x.id === a); if (p) p.divida = (p.divida ?? 0) + +b; }
  else if (k === "parca-afastar") c.parcas = ps.filter((x) => x.id !== a);
  else if (k === "parca-novo") { const n = ps.length + 1 + Math.floor(rngDe(s, "parca-id").next() * 1000); ps.push(novoParca(rngDe(s, "parca-novo"), s.jogador.nacionalidade, ANO_INICIAL + c.temporada, new Set(ps.map((x) => x.nome)), a as PerfilParca, `p${n}`)); }
  else if (k === "familiar-hospital") { const m = familiaDe(pacote, s).membros.find((x) => x.id === a); if (m) m.tratamento = true; }
  else if (k === "familia-todos") { for (const m of familiaDe(pacote, s).membros) if (!m.falecido) m.relacao = clamp(m.relacao + +a, 0, 100); }
  else if (k === "filho-boleiro") { const f = (namoroDe(c).filhos ?? [])[+a], r = rngDe(s, "filho-boleiro", a); if (f) f.futebol = { fase: "escolinha", ovr: r.int(28, 38), pot: r.int(55, 88) }; }
  else if (k === "par") { const par = namoroDe(c).par; if (par) par.relacao = clamp(par.relacao + +a, 0, 100); }
  else if (k === "garagem-furto") {
    const l = luxoDe(c), val = l.filter((i) => ["relogio", "joia", "arte"].includes(LUXO[i.tipo].cat)).sort((x, y) => y.valor - x.valor);
    const levar = a === "tudo" ? val.slice(0, 3) : val.slice(0, 1);
    c.luxo = l.filter((i) => !levar.includes(i));
  }
  else if (k.startsWith("par-") || k === "ex-reatar") gatilhoAmor(pacote, s, k, a);
  else if (k.startsWith("filho-") && a) {
    // a escolha do pai quando a bolsa estourou vale no parto
    const g = gravidasDe(namoroDe(c)).find((x) => x.mae === decodeURIComponent(a));
    if (g) g.presenca = k === "filho-licenca" ? "licenca" : k === "filho-presente" ? "presente" : "ausente";
  }
  else if (k === "esports") hobbiesDe(c).esports = { valor: 400_000, titulos: 0 };
  else if (k === "musica") hobbiesDe(c).musica = ANO_INICIAL + c.temporada;
}
function gatilhoAmor(pacote: PacoteDados, s: Save, k: string, a?: string) {
  const c = s.carreira, n = namoroDe(c), p = n.par, ab = semanaAbsJogo(c);
  if (k === "par-fim" && p) { virarEx(n, p, ab, "ela"); n.par = undefined; n.mudancaDecidida = n.mudanca; }
  else if (k === "par-vem" && p && n.mudanca) { p.cidadeClube = n.mudanca; p.cidade = n.mudanca; n.mudancaDecidida = n.mudanca; }
  else if (k === "par-distancia") n.mudancaDecidida = n.mudanca;
  else if (k === "par-longe" && p) { p.cidadeClube = "outra cidade"; n.mudanca = n.mudancaDecidida = infoClube(pacote, c.clubeId)?.cidade; }
  else if (k === "par-famosa" && p) { p.famosa = true; registrarMarco(s, { tipo: "amor", texto: `${p.nome.split(" ")[0]} vira celebridade: casal do ano` }); }
  else if (k === "par-filho" && p && !estaGravida(n, p.nome) && rngDe(s, "par-filho").chance(0.55)) { gravidasDe(n).push({ mae: p.nome, parto: ab + 36, caso: false }); noticia(s, "vida", `${p.nome.split(" ")[0]} está grávida: o jogador vai ser pai`, `${s.jogador.apelido} confirmou a novidade nas redes.`); }
  else if (k === "ex-reatar" && a && !p) {
    const r = rngDe(s, "ex-reatar", a), cidade = infoClube(pacote, c.clubeId)?.cidade ?? "";
    const profs = ["influencer", "psicologa", "modelo", "medica", "jornalista", "personal", "advogada", "professora", "arquiteta"] as const;
    n.ex = n.ex.filter((x) => x !== a);
    const rec = (n.exes ?? []).find((x) => x.par.nome === a);
    if (rec) { n.exes = n.exes!.filter((x) => x !== rec); n.par = { ...rec.par, etapa: "namorando", relacao: 58, desde: ab, cidade, cidadeClube: cidade }; noticia(s, "vida", `${s.jogador.apelido} e ${a.split(" ")[0]} reatam`, "O casal foi visto junto de novo num restaurante."); return; }
    n.par = { id: `ex-${ab}`, nome: a, idade: s.jogador.idade + r.int(-2, 2), cidade, profissao: r.pick(profs), jeito: r.pick(["romântica", "tranquila", "ciumenta", "independente", "caseira"]), bio: "", interesse: 60, etapa: "namorando", relacao: 58, desde: ab, conversas: 5, cidadeClube: cidade };
    noticia(s, "vida", `${s.jogador.apelido} e ${a.split(" ")[0]} reatam`, "O casal foi visto junto de novo num restaurante.");
  }
}
/** A semana fora de campo: agenda, parças, hobbies, estudos, adaptação, fundação, garagem, luto. */
function semanaVidaFora(pacote: PacoteDados, s: Save, eventos: string[], temJogo: boolean) {
  const c = s.carreira, j = s.jogador, a = agendaDe(c), ab = semanaAbsJogo(c), rng = rngDe(s, "vida-fora");
  const uid0 = a.uid;
  for (const v of vencidas(a, ab)) { aplicarEfeitoVida(pacote, s, v.ef); eventos.push(`${v.o.titulo}: ${v.texto}`); posOcasiao(s, v.o.chave, v.ef); }
  if (a.luto && a.luto.semanas > 0) { c.moral = clamp(c.moral - 1, 0, 100); a.luto.semanas--; if (!a.luto.semanas) a.luto = undefined; }
  // parças
  const ps = parcasDe(s), ep = efeitosParcas(ps);
  c.moral = clamp(c.moral + ep.moral, 0, 100); c.cansaco = clamp(c.cansaco + ep.cansaco, 0, 100);
  c.engajamento = clamp((c.engajamento ?? 40) + ep.engajamento, 0, 100); c.vidaNoturna = clamp(c.vidaNoturna + ep.vidaNoturna, 0, 100);
  for (const p of ps) {
    if (p.divida && p.perfil !== "interesseiro" && rng.chance(0.04)) { s.casa.saldo += p.divida; eventos.push(`${p.apelido} pagou o que devia: ${valorBrl(p.divida)}.`); p.divida = undefined; p.lealdade = clamp(p.lealdade + 5, 0, 100); }
    p.lealdade = clamp(p.lealdade - 0.15, 0, 100);
  }
  // hobbies
  const h = hobbiesDe(c);
  if (h.ativos.length || h.esports) {
    const eh = semanaHobbies(h, a, rng, ab, c.fama);
    c.moral = clamp(c.moral + eh.moral, 0, 100); c.pressao = clamp(c.pressao + eh.pressao, 0, 100); c.vidaNoturna = clamp(c.vidaNoturna + eh.vidaNoturna, 0, 100);
    c.engajamento = clamp((c.engajamento ?? 40) + eh.engajamento, 0, 100); s.casa.saldo += eh.dinheiro;
    if (eh.desgaste) { const sd = saudeDe(c); sd.desgaste = clamp(sd.desgaste + eh.desgaste, 0, 100); }
    if (eh.imprensa) { const m = midiaDe(s); m.imprensa = clamp(m.imprensa + eh.imprensa, 0, 100); }
    eventos.push(...eh.avisos);
  }
  // estudos
  const es = estudosDe(c);
  if (es.atual) {
    const r = semanaEstudos(es, c.cansaco > 80);
    s.casa.saldo -= r.custo; c.cansaco = clamp(c.cansaco + r.cansaco, 0, 100);
    if (r.concluiu) { eventos.push(`Formado: ${r.concluiu}!`); noticia(s, "vida", `${j.apelido} conclui curso`, `${r.concluiu}. O jogador estudou nas horas vagas, entre treinos e viagens.`); registrarMarco(s, { tipo: "marco", texto: `Conclui: ${r.concluiu}` }); c.moral = clamp(c.moral + 4, 0, 100); }
  }
  // adaptação no exterior: só quando o país tem outra língua
  const paisLiga = infoLiga(c.ligaId).pais, nativa = linguaNativa(j.nacionalidade);
  if (linguaNativa(paisLiga) === nativa && paisLiga !== "INT") c.adaptacao = undefined;
  else if (!infoLiga(c.ligaId).amador && paisLiga !== "INT") {
    if (!c.adaptacao || c.adaptacao.pais !== paisLiga) { c.adaptacao = novaAdaptacao(paisLiga, nativa, es.idiomas, ab); eventos.push(`Vida nova em outro país: adaptação ${Math.round(c.adaptacao.valor)}%.`); }
    const par = namoroDe(c).par;
    semanaAdaptacao(c.adaptacao, es.idiomas, !!par && ["morando", "noivos", "casados"].includes(par.etapa), ps.some((p) => p.funcao));
    c.moral = clamp(c.moral + moralAdaptacao(c.adaptacao), 0, 100);
    // morando no país, a língua dele vem com o tempo: um nível a cada ~6 meses (mais rápido bem adaptado)
    {
      const l = linguaNativa(paisLiga) as Lingua, nivel = es.idiomas[l] ?? 0;
      if (nivel < 3) {
        const im = (es.imersao ??= {});
        im[l] = (im[l] ?? 0) + 0.6 + c.adaptacao.valor / 200;
        if (im[l]! >= 26) { im[l] = 0; es.idiomas[l] = nivel + 1; eventos.push(`Morando fora, você já fala ${NOME_LINGUA_ES[l].toLowerCase()}: nível ${NIVEL_LINGUA_ES[nivel + 1].toLowerCase()}.`); noticia(s, "clube", "Língua nova", `${s.jogador.apelido} já se vira em ${NOME_LINGUA_ES[l].toLowerCase()} (${NIVEL_LINGUA_ES[nivel + 1].toLowerCase()}).`); }
      }
    }
    ocasioesExterior(a, rng, c.adaptacao, ab, par?.etapa === "casados", par?.nome.split(" ")[0]);
  }
  // fundação
  if (c.fundacao) ocasioesFundacao(a, rng, c.fundacao, ab);
  // garagem: coisa nova dá alegria por umas semanas; o status puxa a fama
  const l = luxoDe(c);
  if (l.some((i) => ab - i.novidade <= 4)) c.moral = clamp(c.moral + 0.8, 0, 100);
  c.fama = clamp(c.fama + Math.min(0.03, statusLuxo([...l, ...carrosDe(s)]) / 3000), 0, 100);
  // a vida a dois: datas, crises, a ex, a mudança, a carreira dela
  { const n = namoroDe(c), par = n.par; semanaAmor(a, rng, n, { semanaAbs: ab, semana: c.semana, ano: ANO_INICIAL + c.temporada, fama: c.fama, salario: c.salario, exterior: infoLiga(c.ligaId).regiao !== "BRA", apelido: j.apelido, temFilhoComEla: !!par && (n.filhos ?? []).some((f) => f.mae === par.nome) }); }
  // família, filhos, parças, convites, encrencas
  const so = semanaSocial(a, rng, ctxSocial(pacote, s, temJogo), eventos);
  aplicarEfeitoVida(pacote, s, so.ef);
  for (const n of so.noticias) if (n) noticia(s, n.tipo ?? "vida", n.titulo, n.texto);
  for (const o of a.pendentes) if (+o.uid.slice(1) > uid0) eventos.push(`Na agenda: ${o.titulo}.`);
}
/** O mês: custo dos parças com função e da fundação, valorização da garagem. Devolve o custo total. */
function mesVidaFora(s: Save, eventos: string[]): number {
  const c = s.carreira, ps = parcasDe(s);
  let custo = efeitosParcas(ps).custo;
  mesLuxo(luxoDe(c), rngDe(s, "luxo-mes"));
  mesLuxo(carrosDe(s), rngDe(s, "luxo-mes-carro"));
  if (c.fundacao) {
    const f = mesFundacao(c.fundacao);
    custo += f.custo; c.torcida = clamp((c.torcida ?? 50) + f.torcida, 0, 100);
    const m = midiaDe(s); m.imprensa = clamp(m.imprensa + f.imprensa, 0, 100);
    if (f.impacto) eventos.push(`${c.fundacao.nome}: mais ${f.impacto} pontos de impacto no mês.`);
  }
  if (custo) s.casa.saldo -= custo;
  return custo;
}
/** Fim de temporada fora de campo: prêmio humanitário, filhos que jogam bola e a escolha das férias. */
function fimDeTemporadaVida(pacote: PacoteDados, s: Save, r: ResumoTemporada, ev: string[]) {
  const c = s.carreira, f = c.fundacao, ano = r.ano;
  if (f && ganhouCoracaoDeOuro(f)) {
    const nome = `Prêmio Coração de Ouro ${ano}`;
    f.premios.push(ano); (r.premios ??= []).push(nome);
    receberReliquias(s, [{ conquista: "trofeu-coracao", reliquia: { id: `rel-trofeu-coracao-${ano}`, chave: "trofeu-coracao", tipo: "trofeu", nome, legenda: `${f.nome} · ${f.impactoAno} pontos de impacto em ${ano}`, ano, cores: ["#E58FB1", "#B8892B"], modelo: "estrela" } }], ev);
    c.torcida = clamp((c.torcida ?? 50) + 5, 0, 100); c.fama = clamp(c.fama + 2, 0, 100);
    noticia(s, "vida", `${s.jogador.apelido} ganha o Prêmio Coração de Ouro`, `O trabalho da ${f.nome} em ${f.cidade} foi reconhecido como o mais importante do futebol no ano.`);
  }
  if (f) f.impactoAno = 0;
  // filhos que jogam bola: crescem uma temporada
  const w = mundo(pacote), rr = rngDe(s, "filhos-bola");
  for (const fi of namoroDe(c).filhos ?? []) {
    const fb = fi.futebol, idade = ano + 1 - fi.ano;
    if (!fb || fb.fase === "parou") continue;
    // treinar com o pai (até 12 vezes por temporada) e o treinador particular aceleram; muito treino ainda sobe um pouco o teto
    const extraTreino = Math.min(6, (fb.treino ?? 0) * 0.5) + (fb.personal === ano ? 2.5 : 0);
    if (fb.fase !== "pro") { if ((fb.treino ?? 0) >= 10 && fb.pot < 92) fb.pot += 1; fb.ovr = Math.min(fb.pot, Math.round(fb.ovr + rr.int(2, 7) + extraTreino)); }
    fb.treino = 0;
    if (fb.fase === "escolinha" && idade >= 14) { fb.fase = "base"; fb.clubeId = c.clubeId; noticia(s, "vida", `Filho de ${s.jogador.apelido} entra na base`, `${fi.nome}, ${idade} anos, passou na peneira do ${infoClube(pacote, c.clubeId)?.nome ?? "clube"}.`); registrarMarco(s, { tipo: "filho", texto: `${fi.nome} entra na base do ${infoClube(pacote, c.clubeId)?.nome ?? "clube"}` }); }
    else if (fb.fase === "base" && idade >= 18) {
      const forca = fb.clubeId ? w.clube[fb.clubeId]?.forca ?? 70 : 70;
      if (fb.ovr >= forca - 16) { fb.fase = "pro"; noticia(s, "vida", `${fi.nome} assina o primeiro contrato`, `O filho de ${s.jogador.apelido} vira jogador profissional aos ${idade} anos.`); registrarMarco(s, { tipo: "filho", texto: `${fi.nome} vira jogador profissional` }); c.moral = clamp(c.moral + 8, 0, 100); }
      else { fb.fase = "parou"; ev.push(`${fi.nome} foi dispensado da base e decidiu estudar.`); }
    }
  }
  agendarFerias(agendaDe(c), ctxSocial(pacote, s, false));
}
/** Um momento que puxa o próximo (depois do casamento, a lua de mel). */
function posOcasiao(s: Save, chave: string, ef: EfeitoVida) {
  if (chave.startsWith("casamento-") && ef.marco) agendarLuaDeMel(agendaDe(s.carreira), semanaAbsJogo(s.carreira), s.carreira.salario);
}
// ------------------------------------------------------------------ ações da vida fora de campo (tela)
type Res = { ok: boolean; msg: string };
export function responderOcasiaoJogo(pacote: PacoteDados, s: Save, uid: string, opcao: string): Res {
  const r = resolverOcasiao(agendaDe(s.carreira), uid, opcao, rngDe(s, "ocasiao", uid, opcao));
  if (!r) return { ok: false, msg: "Esse momento já passou." };
  aplicarEfeitoVida(pacote, s, r.ef);
  posOcasiao(s, r.o.chave, r.ef);
  return { ok: true, msg: r.texto };
}
export function churrascoJogo(s: Save): Res {
  const c = s.carreira, ab = semanaAbsJogo(c);
  if (c.churrasco === ab) return { ok: false, msg: "Já teve churrasco nesta semana." };
  c.churrasco = ab;
  for (const p of parcasDe(s)) p.lealdade = clamp(p.lealdade + 5, 0, 100);
  c.moral = clamp(c.moral + 3, 0, 100); c.vidaNoturna = clamp(c.vidaNoturna + 2, 0, 100); c.cansaco = clamp(c.cansaco + 4, 0, 100); s.casa.saldo -= 3_000;
  return { ok: true, msg: "Churrasco na sua casa: pagode, resenha e os parças felizes." };
}
export function funcaoParcaJogo(s: Save, id: string, f: FuncaoParca | ""): Res {
  const ps = parcasDe(s), p = ps.find((x) => x.id === id);
  if (!p) return { ok: false, msg: "Esse parça não está mais por perto." };
  if (f) { for (const x of ps) if (x.funcao === f) x.funcao = undefined; p.funcao = f; p.lealdade = clamp(p.lealdade + 10, 0, 100); return { ok: true, msg: `${p.apelido} agora é o seu ${FUNCOES[f].nome.toLowerCase()}.` }; }
  p.funcao = undefined; p.lealdade = clamp(p.lealdade - 10, 0, 100);
  return { ok: true, msg: `${p.apelido} não trabalha mais para você.` };
}
export function afastarParcaJogo(pacote: PacoteDados, s: Save, id: string): Res {
  const c = s.carreira, ps = parcasDe(s), p = ps.find((x) => x.id === id);
  if (!p) return { ok: false, msg: "Esse parça não está mais por perto." };
  c.parcas = ps.filter((x) => x !== p);
  if ((p.perfil === "fofoqueiro" || p.lealdade < 35) && rngDe(s, "afastar", id).chance(0.45)) {
    noticia(s, "polemica", `Ex-parça detona ${s.jogador.apelido}`, `${p.apelido}, amigo de infância afastado, contou bastidores da vida do jogador num podcast.`);
    c.moral = clamp(c.moral - 4, 0, 100); c.torcida = clamp((c.torcida ?? 50) - 2, 0, 100);
    return { ok: true, msg: `${p.apelido} saiu do grupo atirando: deu entrevista contando tudo.` };
  }
  void pacote;
  return { ok: true, msg: `${p.apelido} saiu do grupo.` };
}
export function comprarLuxoJogo(s: Save, t: TipoLuxo): Res {
  const c = s.carreira, x = LUXO[t];
  if (c.fama < x.famaMin) return { ok: false, msg: `Isso é para quem tem fama ${x.famaMin}.` };
  if (s.casa.saldo < x.preco) return { ok: false, msg: "Não tem dinheiro em conta para isso." };
  const carro = x.cat === "carro";
  if (carro) { const g = podeTerCarro(s.casa); if (!g.ok) return g; }
  else if (luxoDe(c).length >= MAX_LUXO) return { ok: false, msg: "O cofre está cheio. Venda alguma coisa." };
  s.casa.saldo -= x.preco;
  const novo = { uid: `l${Date.now() % 1e7}${(carro ? carrosDe(s) : luxoDe(c)).length}`, tipo: t, valor: x.preco, ano: ANO_INICIAL + c.temporada, novidade: semanaAbsJogo(c) };
  if (carro) carrosDe(s).push(novo); else luxoDe(c).push(novo);
  if (x.preco >= 3_000_000) { noticia(s, "dinheiro", `${s.jogador.apelido} compra ${x.nome.toLowerCase()}`, `Aquisição de ${curtoBrl(x.preco)} chamou atenção nas redes.`); registrarMarco(s, { tipo: "marco", texto: `Compra ${x.nome.toLowerCase()}` }); }
  return { ok: true, msg: carro ? `${x.emoji} ${x.nome} na vaga ${veiculosDaCasa(s.casa)} de ${vagasGaragem(s.casa)} da garagem.` : `${x.emoji} ${x.nome} guardado no cofre.` };
}
export function venderLuxoJogo(s: Save, uid: string): Res {
  const l = luxoDe(s.carreira), carros = carrosDe(s), i = [...l, ...carros].find((x) => x.uid === uid);
  if (!i) return { ok: false, msg: "Esse item não está mais com você." };
  if (carros.includes(i)) s.casa.carros = carros.filter((x) => x !== i); else s.carreira.luxo = l.filter((x) => x !== i);
  s.casa.saldo += i.valor;
  return { ok: true, msg: `Vendeu ${LUXO[i.tipo].nome.toLowerCase()} por ${valorBrl(i.valor)}.` };
}
export function hobbyJogo(s: Save, hb: Hobby): Res {
  const h = hobbiesDe(s.carreira);
  if (h.ativos.includes(hb)) { h.ativos = h.ativos.filter((x) => x !== hb); return { ok: true, msg: `Largou o ${HOBBIES[hb].nome.toLowerCase()} por enquanto.` }; }
  if (h.ativos.length >= MAX_HOBBIES) return { ok: false, msg: `No máximo ${MAX_HOBBIES} hobbies: o tempo não dá para tudo.` };
  h.ativos.push(hb);
  return { ok: true, msg: `${HOBBIES[hb].emoji} ${HOBBIES[hb].nome} entrou na rotina.` };
}
export function matricularJogo(s: Save, curso: Curso | ""): Res {
  const e = estudosDe(s.carreira);
  if (!curso) { e.atual = undefined; return { ok: true, msg: "Curso trancado." }; }
  if (e.atual) return { ok: false, msg: "Um curso de cada vez." };
  e.atual = { curso, progresso: 0 };
  return { ok: true, msg: `Matriculado: ${infoCurso(curso).nome}.` };
}
export function criarFundacaoJogo(pacote: PacoteDados, s: Save): Res {
  const c = s.carreira;
  if (c.fundacao) return { ok: false, msg: "A fundação já existe." };
  if (s.casa.saldo < CUSTO_FUNDACAO) return { ok: false, msg: "Não tem dinheiro em conta para isso." };
  s.casa.saldo -= CUSTO_FUNDACAO;
  const cidade = cidadeNatal(pacote, s);
  c.fundacao = { nome: `Fundação ${s.jogador.apelido}`, cidade, criada: ANO_INICIAL + c.temporada, nivel: 1, impacto: 0, impactoAno: 0, premios: [] };
  noticia(s, "vida", `${s.jogador.apelido} cria fundação em ${cidade}`, "A fundação vai cuidar de crianças e famílias do bairro onde o jogador cresceu.");
  registrarMarco(s, { tipo: "marco", texto: `Cria a Fundação ${s.jogador.apelido} em ${cidade}` });
  c.torcida = clamp((c.torcida ?? 50) + 3, 0, 100);
  return { ok: true, msg: `A Fundação ${s.jogador.apelido} abriu as portas em ${cidade}.` };
}
export function nivelFundacaoJogo(s: Save, n: 0 | 1 | 2 | 3): Res {
  const f = s.carreira.fundacao;
  if (!f) return { ok: false, msg: "Crie a fundação primeiro." };
  f.nivel = n;
  return { ok: true, msg: "Doação mensal ajustada." };
}
export { temFuncao };
export const negociosDe = (c: Carreira): EstadoNegocios => (c.negocios ??= novoNegocios());
/** A corretora do jogador (bolsa e renda fixa): nasce na primeira vez e traz junto o dinheiro das aplicações antigas. */
export function bolsaDe(s: Save): EstadoBolsa {
  const n = negociosDe(s.carreira);
  if (!n.bolsa) { n.bolsa = novaBolsa(s.semente, semanaAbsJogo(s.carreira)); migrarInvestimentosAntigos(n.bolsa, n.invest, semanaAbsJogo(s.carreira)); }
  return n.bolsa;
}
const mesAbs = (c: Carreira) => Math.floor(semanaAbsJogo(c) / 4);
export function comprarAtivo(s: Save, ticker: string, valor: number) { const r = comprar(bolsaDe(s), ticker, valor, s.casa.saldo); if (r.custo) s.casa.saldo -= r.custo; return r; }
export function venderAtivo(s: Save, ticker: string, fracao: number) { const r = vender(bolsaDe(s), ticker, fracao, mesAbs(s.carreira)); if (r.ganho) s.casa.saldo += r.ganho; return r; }
export function aplicarRendaFixa(s: Save, oferta: string, valor: number) { const r = aplicarRF(bolsaDe(s), oferta, valor, s.casa.saldo, semanaAbsJogo(s.carreira)); if (r.custo) s.casa.saldo -= r.custo; return r; }
export function resgatarRendaFixa(s: Save, uid: string) { const r = resgatarRF(bolsaDe(s), uid, semanaAbsJogo(s.carreira)); if (r.ganho) s.casa.saldo += r.ganho; return r; }
export const saudeDe = (c: Carreira): EstadoSaude => (c.saude ??= novaSaude());
export const midiaDe = (s: Save): EstadoMidia => (s.carreira.midia ??= novaMidia(rngDe(s, "midia-inicio")));
export function ctxNegocios(pacote: PacoteDados, s: Save): CtxNegocios {
  const c = s.carreira;
  void pacote;
  return { ano: ANO_INICIAL + c.temporada, semanaAbs: semanaAbsJogo(c), fama: c.fama, seguidores: c.seguidores, saldo: s.casa.saldo, apelido: s.jogador.apelido, numero: String(s.jogador.numero ?? 10) };
}
export function ctxMidia(pacote: PacoteDados, s: Save, x: Partial<CtxMidia> = {}): CtxMidia {
  const c = s.carreira, j = s.jogador, ult = c.formaUlt.slice(-3), r = c.resultadosClube?.at(-1);
  return { pais: infoClube(pacote, c.clubeId)?.pais, apelido: j.apelido, clube: infoClube(pacote, c.clubeId)?.apelido ?? "time", gols: 0, minutos: 0, polemica: false, escandalo: false, lesionado: c.lesao > 0,
    forma: ult.length ? ult.reduce((a, b) => a + b, 0) / ult.length : 6.5, fama: c.fama, seguidores: c.seguidores, janela: !!janelaAberta(c), relTecnico: c.relTecnico,
    selecao: (c.selecao?.convocacoes ?? 0) > 0, base: c.formacao || !!c.fase, semanaAbs: semanaAbsJogo(c), temperamento: j.personalidade.temperamento, carisma: j.personalidade.carisma ?? 10,
    patrocinios: c.patrocinios?.length ?? 0, resultado: r === undefined ? undefined : r === 3 ? "v" : r === 1 ? "e" : "d", ...x };
}
/** Aplica o efeito de um post ou de uma entrevista na carreira. */
function aplicarMidia(s: Save, ef: EfeitoPost) {
  const c = s.carreira, m = midiaDe(s);
  if (ef.engajamento) c.engajamento = clamp((c.engajamento ?? 40) + ef.engajamento, 0, 100);
  if (ef.hype) c.hype = clamp((c.hype ?? 0) + ef.hype, -0.3, 1.5);
  if (ef.torcida) c.torcida = clamp((c.torcida ?? 50) + ef.torcida, 0, 100);
  if (ef.moral) c.moral = clamp(c.moral + ef.moral, 0, 100);
  if (ef.relTecnico) c.relTecnico = clamp(c.relTecnico + ef.relTecnico, 0, 100);
  if (ef.fama) c.fama = clamp(c.fama + ef.fama, 0, 100);
  if (ef.cansaco) c.cansaco = clamp(c.cansaco + ef.cansaco, 0, 100);
  if (ef.dinheiro) s.casa.saldo += ef.dinheiro;
  if (ef.imprensa) m.imprensa = clamp(m.imprensa + ef.imprensa, 0, 100);
  if (ef.noticia) noticia(s, ef.noticia.polemica ? "polemica" : "clube", ef.noticia.titulo, ef.noticia.texto);
}
export function postarJogo(pacote: PacoteDados, s: Save, t: TipoPost): { ok: boolean; msg: string } {
  const ef = postar(midiaDe(s), t, rngDe(s, "post", t), ctxMidia(pacote, s));
  if ("erro" in ef) return { ok: false, msg: ef.erro };
  aplicarMidia(s, ef);
  return { ok: true, msg: ef.msg };
}
export function responderEntrevistaJogo(pacote: PacoteDados, s: Save, id: string): { ok: boolean; msg: string } {
  const ef = responderPauta(midiaDe(s), id, ctxMidia(pacote, s));
  if ("erro" in ef) return { ok: false, msg: ef.erro };
  aplicarMidia(s, ef);
  return { ok: true, msg: ef.msg };
}
export function abrirEmpresaJogo(pacote: PacoteDados, s: Save, tipo: TipoEmpresa): { ok: boolean; msg: string } {
  const r = abrirEmpresa(negociosDe(s.carreira), tipo, ctxNegocios(pacote, s), rngDe(s, "empresa", tipo));
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.ok) { noticia(s, "dinheiro", `${s.jogador.apelido} vira empresário`, r.msg); registrarMarco(s, { tipo: "marco", texto: r.msg.replace(" abriu as portas!", ": primeiro dia do negócio") }); }
  return r;
}
/** Convida um amigo (nível Amigo ou acima) para divulgar a marca: quanto mais amigos no elenco, mais fácil ele aceitar. */
export function convidarEmbaixador(pacote: PacoteDados, s: Save, uid: string, nome: string): { ok: boolean; msg: string } {
  const c = s.carreira, e = negociosDe(c).empresas.find((x) => x.uid === uid && x.tipo === "marca");
  if (!e?.marca) return { ok: false, msg: "Essa marca não existe mais." };
  const ab = semanaAbsJogo(c), lista = relacoesDe(c).lista, rel = lista[nome];
  if (!rel || rel.nivel < 40 || rel.aposentado) return { ok: false, msg: `${nome} ainda não é amigo o bastante para isso.` };
  if (e.marca.embaixadores?.includes(nome)) return { ok: false, msg: `${nome} já divulga a marca.` };
  if (e.marca.ultimoConvite === ab) return { ok: false, msg: "Você já fez um convite nesta semana. Espere a próxima." };
  e.marca.ultimoConvite = ab;
  const amigos = Object.values(lista).filter((x) => x.nivel >= 40 && !x.aposentado).length;
  const chance = Math.min(0.85, 0.2 + 0.12 * Math.min(amigos, 5) + (rel.nivel - 40) / 200);
  if (rngDe(s, "embaixador", nome).chance(chance)) {
    e.marca.embaixadores = [...(e.marca.embaixadores ?? []), nome];
    return { ok: true, msg: `${nome} topou divulgar ${e.marca.nome}.` };
  }
  return { ok: false, msg: `${nome} agradeceu, mas não quer fechar isso agora.` };
}
export function salvarMarcaNegocio(pacote: PacoteDados, s: Save, uid: string, marca: DesignMarca): { ok: boolean; msg: string } {
  return salvarMarca(negociosDe(s.carreira), uid, marca);
}
export function agirEmpresaJogo(pacote: PacoteDados, s: Save, uid: string, acao: AcaoEmpresa): { ok: boolean; msg: string } {
  const r = agirEmpresa(negociosDe(s.carreira), uid, acao, ctxNegocios(pacote, s)), c = s.carreira;
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.ganho) s.casa.saldo += r.ganho;
  if (r.cansaco) c.cansaco = clamp(c.cansaco + r.cansaco, 0, 100);
  if (r.engajamento) c.engajamento = clamp((c.engajamento ?? 40) + r.engajamento, 0, 100);
  if (r.ok && acao === "vender") registrarMarco(s, { tipo: "marco", texto: r.msg });
  return r;
}
/** Decisão do mês de um negócio (fica marcada até o mês fechar). */
export function decidirMesJogo(s: Save, uid: string, op: DecisaoMes): { ok: boolean; msg: string } {
  return decidirMes(negociosDe(s.carreira), uid, op);
}
/** Abre uma unidade por franquia e cobra o custo. */
export function franquiaJogo(pacote: PacoteDados, s: Save, uid: string): { ok: boolean; msg: string } {
  const r = abrirUnidade(negociosDe(s.carreira), uid, ctxNegocios(pacote, s));
  if (r.ok && r.custo) s.casa.saldo -= r.custo;
  return r;
}
export function aplicarJogo(s: Save, tipo: TipoInvest, valor: number): { ok: boolean; msg: string } {
  const r = aplicar(negociosDe(s.carreira), tipo, valor, s.casa.saldo);
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.ganho) s.casa.saldo += r.ganho;
  return r;
}
export function responderPropostaNegocio(pacote: PacoteDados, s: Save, aceitar: boolean): { ok: boolean; msg: string } {
  const r = responderProposta(negociosDe(s.carreira), aceitar, ctxNegocios(pacote, s), rngDe(s, "proposta-neg"));
  if (r.custo) s.casa.saldo -= r.custo;
  return r;
}
export function assessorJogo(s: Save, on: boolean) { negociosDe(s.carreira).assessor = on; return { ok: true, msg: on ? `Assessor financeiro contratado: ${valorBrl(CUSTO_ASSESSOR)} por mês.` : "Assessor dispensado." }; }
export function equipeJogo(s: Save, k: Staff, on: boolean) { saudeDe(s.carreira).equipe[k] = on; return { ok: true, msg: on ? "Contratado. Começa já na semana que vem." : "Dispensado." }; }
export function tratarJogo(s: Save, parte: ParteCorpo) {
  const sd = saudeDe(s.carreira), cr = sd.cronicas.find((x) => x.parte === parte);
  if (!cr) return { ok: false, msg: "Nada para tratar aí." };
  cr.tratando = !cr.tratando;
  return { ok: true, msg: cr.tratando ? (sd.equipe.fisio ? "Tratamento começou: sessões com o fisioterapeuta toda semana." : "Tratamento marcado, mas sem fisioterapeuta particular ele quase não avança.") : "Tratamento interrompido." };
}
export function operarJogo(s: Save, parte: ParteCorpo) {
  const r = operar(saudeDe(s.carreira), parte, rngDe(s, "cirurgia", parte));
  if (!r.semanas) return { ok: false, msg: r.msg };
  s.carreira.lesao = Math.max(s.carreira.lesao, r.semanas);
  noticia(s, "lesao", `${s.jogador.apelido} passa por cirurgia`, `${r.msg} Fica ${r.semanas} semanas fora.`);
  return { ok: true, msg: r.msg };
}
export function ctxFamilia(pacote: PacoteDados, s: Save): CtxFamilia {
  const c = s.carreira, jg = jogoDaSemana(s), w = mundo(pacote);
  return { semanaAbs: semanaAbsJogo(c), ano: ANO_INICIAL + c.temporada, idadeJogador: s.jogador.idade, exterior: infoLiga(c.ligaId).regiao !== "BRA" && s.jogador.pais === "BRA",
    salario: c.salario, saldo: s.casa.saldo, profissional: !c.fase && !!w.clube[c.clubeId], clubeId: c.clubeId, forcaClube: w.clube[c.clubeId]?.forca ?? 60,
    relTecnico: c.relTecnico, fama: c.fama, jogoEmCasa: !!jg?.souCasa, janela: !!janelaAberta(c) && !c.formacao && s.jogador.idade >= 18, temporada: c.temporada };
}
export function ctxNamoro(pacote: PacoteDados, s: Save): CtxNamoro {
  const c = s.carreira;
  return { ano: ANO_INICIAL + c.temporada, semente: s.semente, semanaAbs: semanaAbsJogo(c), idadeJogador: s.jogador.idade, fama: c.fama, cidade: infoClube(pacote, c.clubeId).cidade, salario: c.salario, saldo: s.casa.saldo, vidaNoturna: c.vidaNoturna,
    pais: paisOndeMora(pacote, s), paisJogador: s.jogador.pais };
}
/** País onde o jogador mora agora (a cidade escolhida, senão o país do clube). */
export function paisOndeMora(pacote: PacoteDados, s: Save): string {
  return s.carreira.cidade?.pais ?? infoClube(pacote, s.carreira.clubeId)?.pais ?? s.jogador.pais ?? "BRA";
}
/** O jogador fala com alguém da família (ligar, visitar, presente, levar ao jogo, indicar o irmão...). */
export function agirFamiliaJogo(pacote: PacoteDados, s: Save, id: string, acao: AcaoFamilia): { ok: boolean; msg: string } {
  const c = s.carreira, f = familiaDe(pacote, s);
  const r = agirFamilia(f, id, acao, ctxFamilia(pacote, s), rngDe(s, "familia", id, acao));
  if (!r.ok) return r;
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.moral) c.moral = clamp(c.moral + r.moral, 0, 100);
  if (r.cansaco) c.cansaco = clamp(c.cansaco + r.cansaco, 0, 100);
  let msg = r.msg;
  if (r.indicacaoClube) {
    const p = propostaPorIndicacao(pacote, s, r.indicacaoClube);
    msg += p ? ` O ${infoClube(pacote, r.indicacaoClube).nome} fez uma proposta! Veja no Mercado.` : " A diretoria agradeceu, mas não fez proposta agora.";
  }
  if (acao === "indicarBase" && membro(f, id)?.futebol?.fase === "base") noticia(s, "clube", "Irmão na base", `${membro(f, id)!.nome} passou no teste e agora treina na base do ${infoClube(pacote, c.clubeId).nome}.`);
  return { ok: true, msg };
}
/** App de namoro: curtir ou passar um perfil. */
export function curtirPerfil(pacote: PacoteDados, s: Save, id: string, sim: boolean) {
  const n = namoroDe(s.carreira), ctx = ctxNamoro(pacote, s);
  baralhoDaSemana(n, ctx);
  return curtir(n, id, sim, ctx);
}
export function perfisDaSemana(pacote: PacoteDados, s: Save) { return baralhoDaSemana(namoroDe(s.carreira), ctxNamoro(pacote, s)); }
export function agirFilhoJogo(pacote: PacoteDados, s: Save, i: number, acao: AcaoFilho): { ok: boolean; msg: string } {
  const c = s.carreira, r = agirFilho(namoroDe(c), i, acao, ctxNamoro(pacote, s));
  if (!r.ok) return r;
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.moral) c.moral = clamp(c.moral + r.moral, 0, 100);
  if (r.cansaco) c.cansaco = clamp(c.cansaco + r.cansaco, 0, 100);
  if (r.fama) c.fama = clamp(c.fama + r.fama, 0, 100);
  return { ok: true, msg: r.msg };
}
export function agirExJogo(pacote: PacoteDados, s: Save, id: string, acao: AcaoEx): { ok: boolean; msg: string } {
  const c = s.carreira, r = agirEx(namoroDe(c), id, acao, ctxNamoro(pacote, s));
  if (!r.ok) return r;
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.moral) c.moral = clamp(c.moral + r.moral, 0, 100);
  if (r.noticia) noticia(s, "vida", r.noticia, "O casal foi visto junto de novo.");
  return { ok: true, msg: r.msg };
}
export function agirNamoroJogo(pacote: PacoteDados, s: Save, id: string, acao: AcaoNamoro, extra?: string): { ok: boolean; msg: string } {
  const c = s.carreira, r = agirNamoro(namoroDe(c), id, acao, ctxNamoro(pacote, s), extra);
  if (!r.ok) return r;
  if (r.custo) s.casa.saldo -= r.custo;
  if (r.moral) c.moral = clamp(c.moral + r.moral, 0, 100);
  if (r.cansaco) c.cansaco = clamp(c.cansaco + r.cansaco, 0, 100);
  if (r.fama) c.fama = clamp(c.fama + r.fama, 0, 100);
  if (r.engajamento) c.engajamento = clamp((c.engajamento ?? 40) + r.engajamento, 0, 100);
  if (r.torcida) c.torcida = clamp((c.torcida ?? 50) + r.torcida, 0, 100);
  if (r.noticia) noticiaDeRomance(s, r.escandalo ? "polemica" : "vida", r.noticia, r.escandalo ? `Os programas de fofoca não falam de outra coisa.` : `${s.jogador.apelido} assumiu o relacionamento nas redes.`);
  return { ok: true, msg: r.msg };
}
/** O jogo mais recente (para ela comentar no chat). */
function ctxConversa(pacote: PacoteDados, s: Save, p: Par): CtxConversa {
  const c = s.carreira, ab = semanaAbsJogo(c), u = c.ultimoJogo && ab - c.ultimoJogo.s <= 1 ? c.ultimoJogo : undefined, prox = jogoDaSemana(s);
  return { apelido: s.jogador.apelido, clube: infoClube(pacote, c.clubeId)?.nome ?? "", adv: u?.adv, resultado: u?.resultado, gols: u?.gols, nota: u?.nota, foraDeCasa: !!prox && !prox.souCasa,
    exterior: infoLiga(c.ligaId).regiao !== "BRA" && s.jogador.nacionalidade === "BRA", fama: c.fama, semanaAbs: ab, gostoDela: gostosDe(p).gosta[0], profissao: p.profissao };
}
/** A conversa da semana no chat (começa um assunto novo se ainda não houver). */
export function chatDe(pacote: PacoteDados, s: Save, id: string): { conversa: Conversa; opcoes: OpcaoConversa[] } | undefined {
  const n = namoroDe(s.carreira), p = acharPar(n, id);
  if (!p) return;
  const cx = ctxConversa(pacote, s, p), cv = conversaDaSemana(p, cx);
  return { conversa: cv, opcoes: opcoesConversa(p, cv, cx) };
}
export function responderChatJogo(pacote: PacoteDados, s: Save, id: string, fala: string): { ok: boolean; msg: string } {
  const c = s.carreira, n = namoroDe(c), ab = semanaAbsJogo(c), p = acharPar(n, id);
  if (!p) return { ok: false, msg: "Conversa não encontrada." };
  if (n.semana !== ab) { n.semana = ab; n.feitas = 0; }
  if (n.feitas >= MAX_ACOES_NAMORO) return { ok: false, msg: "Já foram programas demais nesta semana." };
  const r = responderConversa(p, fala, ctxConversa(pacote, s, p), rngDe(s, "conversa", id, fala, p.conversa?.hist.length ?? 0));
  if (!r.ok) return { ok: false, msg: "Essa conversa já acabou." };
  n.feitas++;
  if (r.fim) {
    p.conversas += r.revelou ? 2 : 1;
    if (r.convite) p.topouSair = ab;
    const total = p.conversa?.total ?? r.delta;
    return { ok: true, msg: `${total >= 8 ? "Ótima conversa" : total >= 0 ? "Conversa boa" : "A conversa esfriou"} (relação ${total >= 0 ? "+" : ""}${total}).${r.convite ? ` ${p.nome.split(" ")[0]} topou sair: é só marcar.` : ""}${r.revelou ? " Agora você sabe do que ela gosta." : ""}` };
  }
  return { ok: true, msg: "" };
}
export function responderCenaJogo(s: Save, id: string, opcao: string): { ok: boolean; msg: string } {
  const r = responderCena(namoroDe(s.carreira), id, opcao), c = s.carreira;
  if (r.fama) c.fama = clamp(c.fama + r.fama, 0, 100);
  return r;
}
/** Paga os patrocínios do mês (fixo + bônus) e encerra os contratos que acabaram. */
function fecharMesPatrocinios(s: Save, eventos: string[]): number {
  const c = s.carreira, ms = c.mesStats ?? { gols: 0, assist: 0, notas8: 0 };
  let total = 0;
  for (const k of c.patrocinios ?? []) {
    const b = bonusDoMes(k, ms);
    total += k.mensal + b;
    if (b) eventos.push(`Bônus da ${MARCA[k.marca]?.nome}: ${valorBrl(b)}.`);
    k.restantes--;
  }
  for (const k of (c.patrocinios ?? []).filter((x) => x.restantes <= 0)) noticia(s, "dinheiro", `Fim do contrato com a ${MARCA[k.marca]?.nome}`, `O contrato de ${k.meses} meses terminou. A marca pode voltar a procurar ${s.jogador.apelido}.`);
  c.patrocinios = (c.patrocinios ?? []).filter((x) => x.restantes > 0);
  c.mesStats = { gols: 0, assist: 0, notas8: 0 };
  return total;
}
export function aceitarPatrocinio(s: Save, tipo: TipoContrato): ContratoPatrocinio | undefined {
  const c = s.carreira, p = c.propPatrocinio, o = p?.opcoes.find((x) => x.tipo === tipo);
  if (!p || !o) return;
  const k: ContratoPatrocinio = { ...o, marca: p.marca, restantes: o.meses, desde: ANO_INICIAL + c.temporada };
  (c.patrocinios ??= []).push(k);
  c.propPatrocinio = undefined;
  if (o.luvas) s.casa.saldo += o.luvas;
  c.fama = clamp(c.fama + 1, 0, 100);
  const m = MARCA[p.marca];
  noticia(s, "dinheiro", `${s.jogador.apelido} é o novo rosto da ${m.nome}`, `Contrato ${tipo === "fixo" ? "de valor fixo" : tipo === "desempenho" ? "por desempenho" : "de longo prazo"}: ${o.meses} meses, ${valorBrl(o.mensal)} por mês${o.luvas ? ` e ${valorBrl(o.luvas)} de luvas` : ""}. "${m.slogan}"`, { k: "patrocinio", marca: m.id });
  return k;
}
export function recusarPatrocinio(s: Save) {
  const c = s.carreira;
  if (!c.propPatrocinio) return;
  (c.recusadas ??= []).push(c.propPatrocinio.marca);
  c.propPatrocinio = undefined;
}
export const receitaPatrocinios = (c: Carreira) => (c.patrocinios ?? []).reduce((a, k) => a + k.mensal, 0);
/** Estúdio de tatuagem: paga e a tatuagem aparece no corpo. */
export function tatuar(s: Save, area: AreaTatuagem, id: string): { ok: boolean; msg: string } {
  const t = TATUAGEM[id], v = visualDe(s.jogador);
  if (!t || !t.areas.includes(area)) return { ok: false, msg: "Esse desenho não cabe aí." };
  if (v.tatuagens[area]) return { ok: false, msg: `Já tem tatuagem ${noArea(area)}. Tire antes com laser.` };
  if (s.casa.saldo < t.preco) return { ok: false, msg: "Dinheiro não dá." };
  s.casa.saldo -= t.preco; v.tatuagens[area] = id;
  s.carreira.moral = clamp(s.carreira.moral + 2, 0, 100); s.carreira.hype = clamp((s.carreira.hype ?? 0) + 0.05, -0.3, 1.5);
  noticia(s, "vida", "Tatuagem nova", `${s.jogador.apelido} apareceu com ${t.nome.toLowerCase()} ${noArea(area)}. A foto rodou as redes.`, { k: "tatuagem" });
  return { ok: true, msg: `${t.nome} ${noArea(area)}: ${valorBrl(t.preco)}.` };
}
export function removerTatuagem(s: Save, area: AreaTatuagem): { ok: boolean; msg: string } {
  const v = visualDe(s.jogador), id = v.tatuagens[area];
  if (!id) return { ok: false, msg: "Não tem tatuagem aí." };
  const custo = custoRemocao(id);
  if (s.casa.saldo < custo) return { ok: false, msg: "O laser é caro: dinheiro não dá." };
  s.casa.saldo -= custo; delete v.tatuagens[area];
  return { ok: true, msg: `Removida com laser: ${valorBrl(custo)}.` };
}
function fisicoInicial(at: Record<string, number>): Fisico {
  const vals = Object.values(at), media = vals.reduce((a, b) => a + b, 0) / vals.length;
  return at.FOR >= media + 6 ? "forte" : at.FOR <= media - 6 ? "magro" : "atletico";
}
/** Amigos mais próximos (para a bio e o perfil). */
export function melhoresAmigos(pacote: PacoteDados, c: Carreira, n = 2): { nome: string; clube: string; nivel: number }[] {
  return Object.values(c.relacoes?.lista ?? {}).filter((x) => x.nivel >= 40).sort((a, b) => b.nivel - a.nivel).slice(0, n)
    .map((x) => ({ nome: x.nome, clube: infoClube(pacote, x.clubeId)?.nome ?? x.clubeId, nivel: x.nivel }));
}
export const NOME_POSICAO: Record<Posicao, string> = { ZAG: "Zagueiro", LAT: "Lateral", VOL: "Volante", MEI: "Meia", PON: "Ponta", ATA: "Centroavante" };
/** Responder à sugestão de posição do técnico. */
export function responderSugestao(s: Save, aceita: boolean): string {
  const c = s.carreira, sg = c.sugestaoPos;
  if (!sg || sg.aceita !== undefined) return "";
  if (aceita) { sg.aceita = true; c.treinoPosicao = sg.pos; c.relTecnico = clamp(c.relTecnico + 4, 0, 100); return `Combinado: você treina de ${NOME_POSICAO[sg.pos].toLowerCase()} (rende 30% mais por ser pedido do técnico).`; }
  sg.aceita = false; c.relTecnico = clamp(c.relTecnico - 2, 0, 100); return "Você agradeceu e preferiu seguir na sua posição.";
}
export function treinarPosicao(s: Save, p: Posicao | undefined): string {
  s.carreira.treinoPosicao = p && p !== s.jogador.posicao ? p : undefined;
  return p ? `Treino de ${NOME_POSICAO[p].toLowerCase()} começa nesta semana.` : "Sem treino de posição.";
}
/** Passa a jogar na posição (a partir de 70% de domínio). */
export function mudarPosicao(s: Save, p: Posicao): { ok: boolean; msg: string } {
  const j = s.jogador, fam = familiaridadeDe(j);
  if (p === j.posicao) return { ok: false, msg: "Já é a sua posição." };
  if ((fam[p] ?? 0) < PODE_JOGAR) return { ok: false, msg: `Precisa de ${PODE_JOGAR}% de domínio para jogar ali.` };
  j.posicao = p;
  noticia(s, "clube", "Mudança de posição", `${j.apelido} passa a jogar de ${NOME_POSICAO[p].toLowerCase()}.`);
  return { ok: true, msg: `Agora você joga de ${NOME_POSICAO[p].toLowerCase()}.` };
}
/** Uma conversa com outro jogador (até 3 por semana, uma por pessoa). */
// ------------------------------------------------------------------ troca de camisa
/** Camisas que você já tem: das trocas guardadas no armário e das marcadas na relação. */
export function camisasQueTenho(s: Save): Set<string> {
  return new Set<string>([...(s.casa.reliquias ?? []).filter((r) => r.chave === "camisa-troca").map((r) => r.nome.replace(/^Camisa d[eoa] /, "")), ...Object.entries(relacoesDe(s.carreira).lista).filter(([, x]) => x.camisa).map(([n]) => n)]);
}
export interface LinhaTroca { nome: string; posicao: string; ovr: number; numero: number; nivel: number; chance: number; tenho: boolean; pedida: boolean }
/** Escalação provável do adversário da semana (clube ou seleção), com a chance de troca de cada um. */
export function trocaDeCamisa(pacote: PacoteDados, s: Save): { adv: string; onze: LinhaTroca[] } | undefined {
  const c = s.carreira, adv = adversarioDaSemana(pacote, s);
  if (!adv) return;
  if (c.formacao && !c.fase && escalacao(pacote, s) === "base") return; // jogo da base: os profissionais não estão lá
  const cl = mundo(pacote).clube[idClube(adv)];
  if (!cl) return;
  const pool = cl.id.startsWith("NAT-") ? cl.elenco : elencoDisponivel(pacote, s, cl.id);
  const rr = relacoesDe(c), tenho = camisasQueTenho(s);
  return { adv: cl.id, onze: onzeProvavel(pool).map((j) => {
    const nivel = rr.lista[j.nome]?.nivel ?? 0;
    return { nome: j.nome, posicao: j.posicao, ovr: j.ovr, numero: j.numero ?? numeroDe(j.nome), nivel, chance: chanceCamisa(nivel, c.fama, famaPorOvr(j.ovr)), tenho: tenho.has(j.nome), pedida: rr.camisaPedida === j.nome };
  }) };
}
/** Pede (ou cancela) a camisa de um jogador da escalação do adversário. Um pedido por jogo. */
function pedirCamisa(pacote: PacoteDados, s: Save, nome: string): { ok: boolean; msg: string } {
  const t = trocaDeCamisa(pacote, s), l = t?.onze.find((x) => x.nome === nome);
  if (!t || !l) return { ok: false, msg: "Só dá para pedir a camisa de quem joga contra você nesta semana." };
  const rr = relacoesDe(s.carreira);
  if (l.pedida) { rr.camisaPedida = undefined; return { ok: true, msg: `Pedido cancelado: você não vai pedir a camisa de ${nome}.` }; }
  if (l.tenho) return { ok: false, msg: `Você já tem a camisa de ${nome}.` };
  const antes = rr.camisaPedida;
  rr.camisaPedida = nome;
  return { ok: true, msg: `${antes ? `Pedido trocado: no lugar de ${antes}, ` : "Combinado: "}depois do jogo você pede a camisa de ${nome}. Chance de ${Math.round(100 * l.chance)}%.` };
}
/** No apito final: se você jogou, pede a camisa combinada; a camisa vem com as cores do clube ou da seleção. */
function resolverCamisaPedida(pacote: PacoteDados, s: Save, adv: string, jogou: boolean, eventos: string[]) {
  const c = s.carreira, rr = relacoesDe(c), nome = rr.camisaPedida;
  if (!nome) return;
  const cl = mundo(pacote).clube[idClube(adv)], j = cl?.elenco.find((x) => x.nome === nome);
  if (!cl || !j) return; // pedido de outro jogo da semana
  rr.camisaPedida = undefined;
  if (!jogou) { eventos.push(`Você não entrou em campo e não deu para pedir a camisa de ${nome}.`); return; }
  const ano = ANO_INICIAL + c.temporada, x = rr.lista[nome] ?? relacao(rr, nome, ondeJoga(pacote, nome)?.clubeId ?? cl.id, ano);
  if (!rngDe(s, "camisa", nome, ano).chance(chanceCamisa(x.nivel, c.fama, famaPorOvr(j.ovr)))) { subir(x, -2); eventos.push(`Você pediu, mas ${nome} trocou a camisa com outro jogador.`); return; }
  x.camisa = true; subir(x, 8);
  const info = infoClube(pacote, cl.id), us = UNIFORME_SELECAO[cl.id];
  receberReliquias(s, [{ conquista: "camisa-troca", reliquia: { id: `rel-camisa-troca-${nome.replace(/\W+/g, "")}-${ano}`, chave: "camisa-troca", tipo: "camisa", clubeId: cl.id, nome: `Camisa de ${nome}`, legenda: `${info.nome} · troca depois do jogo · ${ano}`, ano, cores: us?.cores ?? [info.cores[0], info.cores[1] ?? "#FFFFFF"], modelo: us?.padrao ?? info.padrao, numero: String(j.numero ?? numeroDe(nome)) } }], eventos);
  eventos.push(`${nome} trocou de camisa com você no fim do jogo!`);
}
export function agirRelacao(pacote: PacoteDados, s: Save, nome: string, acao: AcaoRel, clubeId?: string): { ok: boolean; msg: string } {
  if (acao === "camisa") return pedirCamisa(pacote, s, nome);
  const c = s.carreira, rr = relacoesDe(c), x = rr.lista[nome], ano = ANO_INICIAL + c.temporada;
  const est = todasEstrelas(pacote).find((e) => e.nome === nome);
  // achado na busca do celular (liga → clube → jogador): vira contato
  const achado = !x && !est && clubeId && ondeJoga(pacote, nome)?.clubeId === idClube(clubeId) ? relacao(rr, nome, clubeId, ano) : undefined;
  const alvo = x ?? achado ?? (est ? relacao(rr, est.nome, est.clubeId, ano) : undefined);
  if (!alvo) return { ok: false, msg: "Jogador não encontrado." };
  const bloqueio = podeAgir(rr, semanaAbsJogo(c), nome);
  if (bloqueio) return { ok: false, msg: bloqueio };
  const fazer = (v: number, msg: string) => { subir(alvo, v); rr.feitas.push(nome); return { ok: true, msg: `${msg} (${rotuloNivel(alvo.nivel).toLowerCase()} · ${Math.round(alvo.nivel)})` }; };
  switch (acao) {
    case "mensagem": return fazer(est && !alvo.companheiro ? 3 * atencao(c.fama, est.fama) : 3, `Você mandou mensagem para ${nome}.`);
    case "jantar": {
      if (!alvo.companheiro) return { ok: false, msg: "Jantar é com companheiro de clube." };
      const custo = Math.round(Math.max(300, c.salario * 0.01));
      if (s.casa.saldo < custo) return { ok: false, msg: "Dinheiro curto para o jantar." };
      s.casa.saldo -= custo;
      return fazer(7, `Jantar com ${nome}: ${valorBrl(custo)}.`);
    }
    case "redes": {
      if (!est) return { ok: false, msg: "Comentar nas redes é para estrela." };
      c.engajamento = clamp((c.engajamento ?? 40) + 3, 0, 100);
      return fazer(3 * atencao(c.fama, est.fama), `Você comentou na foto de ${nome}.`);
    }
    case "indicacao": {
      if (alvo.companheiro) return { ok: false, msg: "Ele já joga com você." };
      if (alvo.nivel < 60) return { ok: false, msg: "Precisa ser parceiro (60+) para pedir isso." };
      if (alvo.indicacao === c.temporada) return { ok: false, msg: "Ele já tentou nesta temporada." };
      const w = mundo(pacote), clube = w.clube[alvo.clubeId];
      if (!janelaAberta(c)) return { ok: false, msg: "Peça na janela de transferências." };
      alvo.indicacao = c.temporada; rr.feitas.push(nome);
      if (!rngDe(s, "indicacao", nome).chance(chanceIndicacao(alvo.nivel, ovr(s.jogador), clube.forca))) return { ok: true, msg: `${nome} falou com a diretoria do ${clube.nome}, mas eles não quiseram agora.` };
      const p = propostaPorIndicacao(pacote, s, clube.id);
      return p ? { ok: true, msg: `${nome} te indicou e o ${clube.nome} fez uma proposta! Veja no Mercado.` } : { ok: true, msg: `${nome} tentou, mas não deu certo agora.` };
    }
  }
}
export const padraoDe = (c: Carreira): PadraoVida => (c.padrao ??= { ...PADRAO_INICIAL });
/** Seguidores que o jogador "deveria" ter no clube atual. */
export function alvoDeSeguidores(pacote: PacoteDados, s: Save, clubeId = s.carreira.clubeId): number {
  const c = s.carreira, cl = mundo(pacote).clube[clubeId];
  const sel = { convocacoes: c.selecao?.convocacoes ?? 0, copas: c.selecao?.copas?.filter((x) => x.jogos > 0).length ?? 0 };
  const vis = Math.max(visibilidade(clubeId, cl?.ligaId, cl?.fClube ?? 1), sel.convocacoes ? 0.9 : 0);
  return alvoSeguidores(c.fama, vis, s.jogador.personalidade.carisma ?? 10, c.engajamento ?? 40, c.hype ?? 0, tetoSeguidores(clubeId, cl?.ligaId, cl?.fClube ?? 1, sel));
}
function posicaoNaTabela(fixa: number | undefined, s: Save): number {
  if (fixa) return fixa;
  return ordenar(s.carreira.tabela).findIndex((t) => t.clube === s.carreira.clubeId) + 1;
}

/** Coloca as relíquias ganhas na casa e conta na semana e nas notícias. */
/** prêmios individuais que a cláusula de bônus por prêmio cobre */
const PREMIOS_COM_BONUS = new Set(["trofeu-craque", "trofeu-artilheiro", "trofeu-garcom", "trofeu-revelacao", "trofeu-sub21", "trofeu-selecao"]);
function receberReliquias(s: Save, ganhos: Ganho[], eventos: string[]) {
  for (const g of ganhos) {
    const r = ganharReliquia(s.casa, g.reliquia);
    if (!r.ok) continue;
    const bp = s.carreira.contrato?.bonusPremio;
    if (bp && PREMIOS_COM_BONUS.has(g.conquista)) { s.casa.saldo += bp; noticia(s, "dinheiro", "Bônus por prêmio", `Pela cláusula do contrato: ${valorBrl(bp)} por ${g.reliquia.nome.toLowerCase()}.`); eventos.push(`Bônus por prêmio: ${valorBrl(bp)}.`); }
    eventos.push(`Relíquia nova: ${r.msg}`);
    (s.conquistasNovas ??= []).push({ nome: g.reliquia.nome, legenda: g.reliquia.legenda });
    noticia(s, "vida", g.reliquia.tipo === "trofeu" ? g.reliquia.nome : `Relíquia: ${g.reliquia.nome}`, `${g.reliquia.legenda}. Já faz parte da coleção de ${s.jogador.apelido}.`, { k: "trofeu" });
  }
}

function fimDeTemporada(pacote: PacoteDados, s: Save, eventos: string[]): ResumoTemporada {
  rotuloFim = `Fim da temporada ${ANO_INICIAL + s.carreira.temporada}`;
  try { return fecharTemporada(pacote, s, eventos); } finally { rotuloFim = undefined; }
}
function fecharTemporada(pacote: PacoteDados, s: Save, eventos: string[]): ResumoTemporada {
  const l = ligaAtual(pacote, s), c = s.carreira, j = s.jogador;
  const posicao = ordenar(c.tabela).findIndex((t) => t.clube === c.clubeId) + 1;
  const titulo = posicao === 1 && c.stats.jogos >= 10;
  const notas = c.stats.notas, media = (x: number[]) => (x.length ? +(x.reduce((a, b) => a + b, 0) / x.length).toFixed(2) : 0);
  const r: ResumoTemporada = { ...(c.fase ? { fase: c.fase } : {}), ano: ANO_INICIAL + c.temporada, idade: j.idade, clube: (mundo(pacote).clube[idClube(c.clubeId)] ?? clubeDe(l, c.clubeId))?.nome ?? "clube", clubeId: c.clubeId, liga: infoLiga(c.ligaId).curto, est: estatisticasEstimadas(j.at, j.posicao, `${s.semente}|${c.temporada}`), ovr: Math.round(ovr(j)), jogos: c.stats.jogos, gols: c.stats.gols, assist: c.stats.assist, nota: media(notas), posicao, titulo, base: c.stats.base, baseGols: c.stats.baseGols,
    ...(c.stats.mvp ? { mvp: c.stats.mvp } : {}), ...(c.stats.selRodada ? { selRodada: c.stats.selRodada } : {}), ...(c.stats.selMes ? { selMes: c.stats.selMes } : {}) };
  // premiação: troféus que vão para a casa
  const cc = clubeCasa(pacote, c.clubeId), ev: string[] = [];
  const ligaId = infoLiga(c.ligaId).id, artilheiro = rankingDaLiga(pacote, ligaId, 999, "g", 1)[0], garcom = rankingDaLiga(pacote, ligaId, 999, "a", 1)[0];
  // premiação da liga: todos os jogadores, com o do usuário competindo com os números dele
  const eu: Selecionado[] = !c.fase && r.jogos ? [{ nome: j.apelido, clubeId: c.clubeId, posicao: j.posicao, nota: r.nota, gols: r.gols, assist: r.assist, jogos: r.jogos, idade: j.idade, eu: true }] : [];
  const pl = c.fase ? undefined : premiosDaLiga(pacote, ligaId, r.ano, eu);
  if (pl) {
    c.premiosLiga = pl;
    const nm = (x?: Selecionado) => x ? `${x.eu ? j.apelido : x.nome} (${infoClube(pacote, x.clubeId)?.nome ?? ""})` : "–";
    noticia(s, "clube", `Prêmios da ${infoLiga(c.ligaId).curto} ${r.ano}`, `Craque: ${nm(pl.craque)}. Artilheiro: ${nm(pl.artilheiro)}, ${pl.artilheiro?.gols ?? 0} gols. Garçom: ${nm(pl.garcom)}, ${pl.garcom?.assist ?? 0} assistências.${pl.revelacao ? ` Revelação: ${nm(pl.revelacao)}.` : ""}`, { k: "trofeu" });
  }
  const premios = premiosDaTemporada(rngDe(s, "premios"), { maxGols: artilheiro?.valor, maxAssist: garcom?.valor, ...(pl ? { craque: !!pl.craque?.eu, naSelecao: pl.selecao.some((x) => x.eu), revelacao: !!pl.revelacao?.eu } : {}), ano: r.ano, idade: j.idade, clubeId: c.clubeId, clubeNome: cc.nome, cores: cc.cores, numero: j.numero,
    padrao: infoClube(pacote, c.clubeId).padrao, ligaCurto: infoLiga(c.ligaId).curto, ligaId: c.ligaId, recemContratado: c.chegadaClube === c.temporada,
    jogos: r.jogos, gols: r.gols, assist: r.assist, nota: r.nota, titulo, base: r.base, golsBase: c.stats.baseGols, notaBase: media(c.stats.baseNotas ?? []),
    temporadasCheias: c.historico.filter((h) => h.jogos >= 15).length });
  receberReliquias(s, premios, ev);
  r.premios = premios.filter((g) => g.reliquia.tipo === "trofeu").map((g) => g.reliquia.nome);
  // copa continental: campanha, e o troféu se o clube foi campeão com o jogador em campo
  // o que faltou das copas (Mundial sem o clube do jogador, ou depois que ele caiu) é jogado agora
  { const w2 = mundo(pacote), forca = (id: string) => w2.clube[id]?.forca ?? 60, rr = rngDe(s, "copas-fim");
    for (const e of Object.values(c.copas ?? {})) if (e) for (let sem = c.semana; sem <= 46 && e.fase !== "fim"; sem++) rodarSemana(e, sem, forca, rr); }
  // palmarés da temporada (campeões e campanhas das copas; tabelas finais de algumas ligas)
  {
    const w2 = mundo(pacote), fonteP = { ligas: w2.liga, tabelaReal: { ligaId: infoLiga(c.ligaId).id, ordem: ordenar(c.tabela).map((x) => x.clube) }, semente: `${s.semente}|sim`, temporada: c.temporada };
    const p: Palmares = { campeoes: {}, chegou: {}, ordens: Object.fromEntries(LIGAS_PALMARES.map((l) => [l, ordemFinal(fonteP, l)])) };
    for (const id of ["LIB", "UCL", "ACL", "CON", "INT", "MUN", "COP", "EUR", "AME", "AFR", "ASI", "FIN"] as CopaId[]) { const e = c.copas?.[id]; if (e) { p.campeoes[id] = e.campeao; if (["LIB", "UCL", "ACL", "CON"].includes(id)) p.chegou[id] = e.chegou; } }
    (c.palmares ??= {})[c.temporada] = p;
    for (const k of Object.keys(c.palmares)) if (+k < c.temporada - 4) delete c.palmares[+k];
  }
  const minhas = Object.values(c.copas ?? {}).filter((e) => e && e.clubes.includes(c.clubeId)) as EstadoCopa[];
  for (const ec of minhas) {
    const estadual = ehEstadual(ec.id), extra = ec.id === "INT" || ec.id === "MUN" || ec.id === "NAC", sc = estadual ? c.statsEstadual : extra ? c.statsExtra?.[ec.id] : c.statsCopa;
    if (!sc?.jogos) continue;
    const campeao = ec.campeao === c.clubeId;
    const camp = { id: ec.id, nome: COPAS[ec.id].nome, fase: campeao ? "Campeão" : NOME_FASE[ec.chegou[c.clubeId]] ?? "", campeao, jogos: sc.jogos, gols: sc.gols, assist: sc.assist, ...(sc.notas.length ? { nota: +(sc.notas.reduce((a, b) => a + b, 0) / sc.notas.length).toFixed(2) } : {}) };
    if (extra) (r.extras ??= []).push(camp); else r[estadual ? "estadual" : "copa"] = camp;
    if (campeao && sc.jogos >= (extra ? 1 : 3)) {
      const nomeT = `Taça ${COPAS[ec.id].prep} ${COPAS[ec.id].curto} ${r.ano}`;
      receberReliquias(s, [{ conquista: `trofeu-copa-${ec.id}`, reliquia: { id: `rel-trofeu-copa-${ec.id}-${r.ano}`, chave: `trofeu-copa-${ec.id}`, tipo: "trofeu", nome: nomeT, legenda: `${cc.nome} · ${COPAS[ec.id].nome} ${r.ano}`, ano: r.ano, cores: ["#E3B341", "#B8892B"], modelo: ec.id === "NAC" ? `copabr:${infoLiga(c.ligaId).pais}` : (TACA_DO_TORNEIO[ec.id] ?? "taca") } }], ev);
      r.premios.push(nomeT);
      const bonus = ec.id === "MUN" ? 14 : estadual ? 3 : 8;
      c.fama = clamp(c.fama + bonus, 0, 100); c.torcida = clamp((c.torcida ?? 50) + bonus * 1.5, 0, 100);
    }
  }
  // a história das copas: cada edição vira uma linha no perfil da competição
  arquivarCopasDaTemporada(pacote, s);
  // torneios de seleções (Copa do Mundo, continentais, Finalíssima): campanha do jogador (se foi convocado) e a taça
  for (const id of ["FIN", ...TORNEIOS_FIM] as CopaId[]) {
    const cop = c.copas?.[id], nc = c.selecao?.naTorneio?.[id], nat = idSelecao(j.nacionalidade);
    if (!cop || !nc || !c.selecao) continue;
    const campeao = cop.campeao === nat, sel = selecaoDe(pacote, j.nacionalidade)!, nomeC = COPAS[id].nome;
    const fase = campeao ? "Campeão" : id === "FIN" ? "Vice" : NOME_FASE[cop.chegou[nat]] ?? "Fase de grupos";
    c.selecao.copas.push({ ano: r.ano, fase, jogos: nc.jogos, gols: nc.gols, assist: nc.assist, campeao, id });
    (r.extras ??= []).push({ id, nome: nomeC, fase, campeao, jogos: nc.jogos, gols: nc.gols, assist: nc.assist });
    if (campeao) {
      const nomeT = `Taça da ${nomeC} ${r.ano}`;
      receberReliquias(s, [{ conquista: `trofeu-copa-${id}`, reliquia: { id: `rel-trofeu-copa-${id}-${r.ano}`, chave: `trofeu-copa-${id}`, tipo: "trofeu", nome: nomeT, legenda: `${sel.nome} · ${nomeC} ${r.ano}`, ano: r.ano, cores: id === "COP" ? ["#E3B341", "#B8892B"] : [COPAS[id].cores[1], COPAS[id].cores[0]], modelo: TACA_DO_TORNEIO[id] ?? "taca" } }], ev);
      r.premios.push(nomeT); c.fama = clamp(c.fama + ({ COP: 20, EUR: 12, AME: 12, AFR: 8, ASI: 8, FIN: 6 } as Record<string, number>)[id], 0, 100);
      noticia(s, "jogo", id === "COP" ? `${sel.nome} campeã do mundo!` : `${sel.nome} campeã da ${nomeC}!`, `${j.apelido} levanta a ${nomeC} ${r.ano}: ${nc.jogos} ${nc.jogos === 1 ? "jogo" : "jogos"} e ${nc.gols} gols.`, { k: "trofeu" });
    } else noticia(s, "jogo", `Fim de ${nomeC} para a ${sel.nome}`, `${sel.nome}: ${fase.toLowerCase()}. ${j.apelido} fez ${nc.jogos} ${nc.jogos === 1 ? "jogo" : "jogos"} e ${nc.gols} gols. Campeã: ${infoClube(pacote, cop.campeao ?? "")?.nome ?? "–"}.`);
  }
  // prêmios do mundo: cada júri vota do seu jeito (veja premios-mundo.ts)
  premiosDoMundo(pacote, s, r, ev);
  if (c.selecao) { c.selecao.naTorneio = undefined; c.selecao.naCopa = undefined; }
  // técnico do clube do jogador: a campanha real decide se ele fica
  avaliarTecnico(pacote, s, posicao, ev);
  // vida no clube: títulos (bônus, aeroporto), figurinha do ano e o balanço da briga com o rival
  fimDeTemporadaClube(pacote, s, r, ev);
  // tabela final (vale para as vagas das copas da próxima temporada)
  { const ord = ordenar(c.tabela); c.tabelaAnterior = { ligaId: infoLiga(c.ligaId).id, ordem: ord.map((t) => t.clube), pts: ord.map((t) => t.pts), gp: ord.map((t) => t.gp), gc: ord.map((t) => t.gc) }; }
  if (!c.fase && !infoLiga(c.ligaId).amador) (c.tabelasReais ??= {})[c.temporada] = c.tabelaAnterior!;
  c.notasRodada = undefined;
  c.copas = undefined; c.statsCopa = undefined; c.suspensaoCopa = undefined; c.statsEstadual = undefined; c.suspensaoEstadual = undefined; c.statsExtra = undefined;
  fimDeTemporadaVida(pacote, s, r, ev);
  r.valor = Math.round(valorMercado(r.ovr, j.idade, Math.max(1, c.anosContrato), mundo(pacote).liga[infoLiga(c.ligaId).id]?.fLiga ?? 0.6));
  r.salario = c.salario; r.fama = Math.round(c.fama); r.seguidores = c.seguidores; r.saldo = Math.round(s.casa.saldo);
  c.historico.push(r);
  if (titulo) { c.fama = clamp(c.fama + 5, 0, 100); c.torcida = clamp((c.torcida ?? 50) + 10, 0, 100); }
  noticia(s, "clube", `Fim da temporada ${r.ano}`, `${r.clube} terminou em ${posicao}º. ${j.apelido}: ${r.jogos} jogos no profissional, ${r.gols} gols, ${r.assist} assistências${r.base ? `, ${r.base} jogos na base` : ""}.`);
  // nova temporada
  { const tf = temporadaFamilia(pacote, familiaDe(pacote, s), rngDe(s, "familia-temporada"), ANO_INICIAL + c.temporada + 1, s.jogador.pais, eventos); c.moral = clamp(c.moral + tf.moral, 0, 100); }
  { const tn = temporadaNamoro(namoroDe(c), eventos, { semente: s.semente, ano: ANO_INICIAL + c.temporada, salario: c.salario, paises: [paisOndeMora(pacote, s), s.jogador.pais] });
    if (tn.casou) agendarCasamento(agendaDe(c), semanaAbsJogo(c), tn.casou, c.salario);
    // filhos que nasceram nesta temporada ganham figurinha (uma por filho)
    for (const [i, f] of (namoroDe(c).filhos ?? []).entries()) if (f.ano === ANO_INICIAL + c.temporada) figurinhaDeFilho(pacote, s, i, f.ano);
    if (tn.custo) s.casa.saldo -= tn.custo;
    if (tn.escandalo) { c.fama = clamp(c.fama + 1, 0, 100); c.torcida = clamp((c.torcida ?? 50) - 4, 0, 100); }
    if (tn.noticia) noticiaDeRomance(s, tn.escandalo ? "polemica" : "vida", tn.noticia, tn.escandalo ? `A vida pessoal de ${s.jogador.apelido} virou assunto nos programas de fofoca.` : `Festa para a família e os amigos do futebol.`, namoroDe(c).par); }
  feriasSaude(saudeDe(c));
  { const st = c.stats, media = st.notas.length ? st.notas.reduce((a, b) => a + b, 0) / st.notas.length : 0;
    const vs = viradaSuperacao(superacaoDe(c), { idade: j.idade, curva: curvaDoJogador(j, s.semente), jogos: st.jogos, media, premios: 0, ano: ANO_INICIAL + c.temporada, sorte: rngDe(s, "pot-tardio").next() });
    subirPotencial(j, vs.subiu); ev.push(...vs.avisos); superacaoDe(c).recusou = []; }
  avaliarMetasTemporada(pacote, s, ev);
  // a cerimônia do fim da temporada: os troféus e prêmios, um por um
  if (!c.fase && (r.titulo || (r.premios ?? []).length)) {
    const lista = [...new Set(r.premios ?? [])], liga = infoLiga(c.ligaId).curto;
    celebrar(s, { id: `temporada-${r.ano}`, icone: "taca", selo: `TEMPORADA ${r.ano}`, titulo: r.titulo ? `Campeão da ${liga}!` : lista.length === 1 ? lista[0] : `${lista.length} prêmios na temporada`,
      texto: `${r.jogos} jogos, ${r.gols} gols, ${r.assist} assistências, nota média ${r.nota.toFixed(1)}. ${r.titulo ? `O ${r.clube} termina em 1º.` : `O ${r.clube} termina em ${r.posicao}º.`}`,
      itens: lista, cores: coresClube(pacote, c.clubeId), peso: r.titulo ? 75 : 50 });
  }
  // os avisos do fim de temporada (troféus, prêmios, figurinhas, camisa mais vendida, potencial) vão para o resumo
  for (const x of ev) if (!eventos.includes(x)) eventos.push(x);
  j.idade++; c.temporada++; c.semana = 0; c.anosContrato--; c.recusadas = [];
  sincronizar(pacote, s);
  noticiasDaVirada(pacote, s);
  noticiasDePatrocinio(pacote, s);
  // a liga pode ter mudado (acesso ou rebaixamento): a tabela nova é a da divisão em que o clube vai jogar
  const lN = ligaAtual(pacote, s);
  c.tabela = novaTabela(lN); c.stats = statsVazias(); c.clubesTemp = undefined; c.resultadosClube = []; c.placaresRodada = {};
  const clube = clubeDe(lN, c.clubeId);
  if (c.fase) { c.anosContrato = Math.max(1, c.anosContrato); fimDeTemporadaDoCaminho(pacote, s, eventos); }
  if (c.fase) { /* várzea, academia, colégio e universidade: a passagem é pelos convites */ }
  else if (c.formacao && j.idade >= 18) {
    c.escolhaNumero = "chegada"; // sobe para o profissional: escolhe o número no elenco de cima
    c.formacao = false; c.anosContrato = 3;
    c.salario = Math.round(salarioMensal({ ovr: ovr(j), idade: j.idade, liga: lN, clube, agente: c.agente, fama: c.fama }));
    noticia(s, "clube", "Primeiro contrato profissional", `${j.apelido} assina por 3 anos: ${valorBrl(c.salario)} por mês.`);
  } else if (c.anosContrato <= 0 && c.formacao) {
    c.anosContrato = 2;
    c.salario = Math.round(Math.max(3000, salarioMensal({ ovr: ovr(j), idade: j.idade, liga: lN, clube, agente: c.agente, fama: c.fama, formacao: true })));
    noticia(s, "clube", "Contrato renovado", `Mais 2 anos na base, ${valorBrl(c.salario)} por mês.`);
  }
  // aposentadoria: anunciada, aos 40, ou sem clube depois dos 35
  if (!c.fase && (c.aposentadoria?.temporada === c.temporada - 1 || r.idade >= 40 || (!!c.mercado?.semClube && r.idade >= 35))) {
    checarRecordes(pacote, s, eventos);
    c.encerrada = despedida(pacote, s, c.aposentadoria?.temporada === c.temporada - 1 ? "anunciada" : r.idade >= 40 ? "idade" : "sem-clube");
    figurinhaDeDespedida(pacote, s, r.ano);
    noticia(s, "clube", `${j.apelido} pendura as chuteiras`, c.encerrada.texto, { k: "trofeu" });
    return r;
  }
  // mercado: fim de empréstimo e contrato vencido
  fimDaTemporadaNoMercado(pacote, s, eventos);
  contratoVencido(pacote, s, eventos);
  // quem saiu do elenco libera o número; começo de temporada é hora de escolher a camisa
  const saidas = saidasAtuais(pacote, s);
  if (saidas.length) {
    const g = gradeDoClube(pacote, s), lib = g.filter((x) => x.liberado).map((x) => x.numero);
    noticia(s, "clube", `Saídas do ${clubeCasa(pacote, c.clubeId).nome}`, `Deixaram o clube: ${saidas.join(", ")}.${lib.length ? ` Camisas livres: ${lib.join(", ")}.` : ""}`);
  }
  if (escolheNumero(c) && !c.escolhaNumero) c.escolhaNumero = "temporada";
  return r;
}

// ------------------------------------------------------------------ técnicos e lesões dos outros
/** Troca o técnico do clube do jogador: notícia, e a relação começa de novo (o novo julga pelo nível e pela fama). */
function trocarTecnico(pacote: PacoteDados, s: Save, motivo: "demitido" | "aposentou", eventos: string[]) {
  const c = s.carreira, j = s.jogador, velho = c.tecnico, clube = infoClube(pacote, c.clubeId);
  const novo = tecnicoLivrePara(pacote, idClube(c.clubeId), `${c.temporada}-${c.semana}`);
  c.tecnico = novo; c.tecnicoClube = c.clubeId;
  if (c.sugestaoPos && !c.sugestaoPos.aceita) c.sugestaoPos = undefined;
  const forcaClube = mundo(pacote).clube[idClube(c.clubeId)]?.forca ?? 70;
  c.relTecnico = Math.round(clamp(50 + (c.fama - 50) / 8 + (ovr(j) - forcaClube) / 2, 25, 75));
  const est = NOME_ESTILO[novo.estilo];
  noticia(s, "clube", `${velho ? `${velho.nome} ${motivo === "aposentou" ? "se aposenta" : "é demitido"}` : "Técnico novo"} no ${clube.nome}`, `${novo.nome} (${NOME_PAIS_CURTO[novo.nacionalidade] ?? novo.nacionalidade}, ${novo.idade} anos) é o novo técnico. Estilo: ${est[0].toLowerCase()}. ${est[1]} Joga no ${formacaoDoTecnico(novo)}.`);
  eventos.push(`Técnico novo: ${novo.nome} (${est[0].toLowerCase()}).`);
}
const NOME_PAIS_CURTO: Record<string, string> = { BRA: "brasileiro", ARG: "argentino", POR: "português", ESP: "espanhol", ITA: "italiano", GER: "alemão", FRA: "francês", ENG: "inglês", NED: "holandês", URU: "uruguaio", MEX: "mexicano", TUR: "turco", USA: "americano", KSA: "saudita", COL: "colombiano", CHI: "chileno", PAR: "paraguaio", ECU: "equatoriano" };
/** Fim da temporada: campanha contra a força do elenco (e o rebaixamento); técnico velho se aposenta. */
function avaliarTecnico(pacote: PacoteDados, s: Save, posicao: number, eventos: string[]) {
  const c = s.carreira;
  if (c.fase || !c.tecnico || c.mercado?.semClube) return;
  const l = mundo(pacote).liga[infoLiga(c.ligaId).id], tec = c.tecnico;
  if (!l) return;
  tec.idade++;
  const esp = [...l.clubes].sort((a, b) => b.forca - a.forca).findIndex((x) => x.id === idClube(c.clubeId)) + 1;
  const r = rngDe(s, "tecnico-fim");
  if (tec.idade >= 70) trocarTecnico(pacote, s, "aposentou", eventos);
  else if (esp && r.chance(chanceDeDemissao(posicao, esp, l.clubes.length, l.rebaixados, c.temporada - tec.desde))) trocarTecnico(pacote, s, "demitido", eventos);
}
/** No meio do campeonato: time muito abaixo do esperado e mal nos últimos jogos derruba o técnico. */
function demissaoNoMeio(pacote: PacoteDados, s: Save, eventos: string[]) {
  const c = s.carreira, rod = c.semana - SEMANAS_PRE, n = nRodadas(c);
  if (c.fase || !c.tecnico || c.mercado?.semClube || rod < 10 || rod > n - 4 || c.tecnicoTroca === c.temporada) return;
  const l = mundo(pacote).liga[infoLiga(c.ligaId).id];
  if (!l) return;
  const ord = ordenar(c.tabela), pos = ord.findIndex((t) => t.clube === c.clubeId) + 1;
  const esp = [...l.clubes].sort((a, b) => b.forca - a.forca).findIndex((x) => x.id === idClube(c.clubeId)) + 1;
  const ultimos = (c.resultadosClube ?? []).slice(-5), pts = ultimos.reduce((a, x) => a + x, 0);
  const z4 = l.rebaixados && pos > l.clubes.length - l.rebaixados;
  if (!esp || ultimos.length < 5 || pts > 4 || (pos < esp + 5 && !z4)) return;
  if (rngDe(s, "tecnico-meio").chance(z4 ? 0.22 : 0.14)) { trocarTecnico(pacote, s, "demitido", eventos); c.tecnicoTroca = c.temporada; }
}
/** Lesões graves que começam nesta rodada: do clube do jogador (com aviso se abre a vaga dele) e dos craques do mundo. */
function noticiasDeLesao(pacote: PacoteDados, s: Save, eventos: string[]) {
  const c = s.carreira, j = s.jogador, rod = c.semana - SEMANAS_PRE;
  if (rod < 0 || c.fase) return;
  const meu = idClube(c.clubeId), nome = (id: string) => infoClube(pacote, id)?.nome ?? id;
  const ls = lesoesQueComecam(pacote, rod), semanas = (x: { ini: number; fim: number }) => x.fim - x.ini;
  for (const x of ls.filter((x) => x.clubeId === meu)) {
    const rival = (mundo(pacote).clube[meu]?.elenco.find((y) => y.nome === x.nome)?.posicao) === j.posicao;
    noticia(s, "lesao", `${x.nome} fora por ${semanas(x)} semanas`, `${x.nome} (${nome(x.clubeId)}) sofreu ${x.tipo}.${rival ? ` Ele joga na sua posição: abre espaço no time.` : ""}`);
    if (rival) eventos.push(`${x.nome}, da sua posição, se machucou: abre espaço no time.`);
  }
  for (const x of ls.filter((x) => x.clubeId !== meu && x.ovr >= 84).sort((a, b) => b.ovr - a.ovr).slice(0, 2))
    noticia(s, "lesao", `${x.nome} se machuca`, `Golpe para o ${nome(x.clubeId)}: ${x.nome} sofreu ${x.tipo} e fica fora por ${semanas(x)} semanas.`);
}

// ------------------------------------------------------------------ recordes e aposentadoria
/** Jogos e gols do jogador por um clube (liga, copa, estadual, Intercontinental, Mundial), contando a temporada em andamento. */
export function numerosNoClube(s: Save, clubeId: string): { jogos: number; gols: number } {
  const c = s.carreira, n = { jogos: 0, gols: 0 };
  for (const h of c.historico) if (h.clubeId === clubeId && !h.fase) {
    for (const x of [h, h.copa, h.estadual, ...(h.extras ?? []).filter((e) => !ehDeSelecao(e.id))]) if (x) { n.jogos += x.jogos; n.gols += x.gols; }
  }
  if (c.clubeId === clubeId && !c.fase && !c.encerrada) for (const x of [c.stats, c.statsCopa, c.statsEstadual, ...Object.values(c.statsExtra ?? {})]) if (x) { n.jogos += x.jogos; n.gols += x.gols; }
  return n;
}
export interface ListaRecorde { chave: string; titulo: string; unidade: string; lista: Lenda[]; pos: number; valor: number; clubeId?: string }
/** As listas de recordes que interessam ao jogador: cada clube por onde passou (gols e jogos), a seleção e o recorde de gols numa temporada da liga atual. */
/** Uma linha do comparativo da seleção: convocado atual (estimado) ou lenda (recorde histórico). */
export interface LinhaSelecao { nome: string; valor: number; situacao: "convocado" | "lenda"; eu?: boolean }
/** Comparativo da seleção do jogador: todos os convocados atuais (estimados) e as lendas, mais o próprio jogador. */
export function comparativoSelecao(pacote: PacoteDados, s: Save): Record<"gols" | "assist" | "jogos", LinhaSelecao[]> {
  const sl = s.carreira.selecao, pais = s.jogador.nacionalidade, forca = infoClube(pacote, idSelecao(pais))?.forca ?? 70;
  const leg = recordesDaSelecao(pais, forca), elenco = selecaoDe(pacote, pais)?.elenco ?? [];
  // estimativa do scout para o convocado: jogos pela idade, gols e passes pela posição e pela nota (determinística)
  const est = (j: JogadorNPC) => {
    const rng = new RNG(`sel-est|${pais}|${j.nome}`);
    const jogos = Math.min(140, Math.round(Math.max(0, j.idade - 19) * rng.range(4, 7)));
    const pg = ({ ATA: 0.42, PON: 0.3, MEI: 0.16, VOL: 0.05, LAT: 0.03, ZAG: 0.03, GOL: 0 } as Record<string, number>)[j.posicao] ?? 0.03;
    const pa = ({ MEI: 0.24, PON: 0.22, ATA: 0.16, LAT: 0.12, VOL: 0.09, ZAG: 0.04, GOL: 0 } as Record<string, number>)[j.posicao] ?? 0.04;
    const fator = Math.max(0.5, Math.min(1.3, (j.ovr - 55) / 25));
    return { jogos, gols: Math.round(jogos * pg * fator * rng.range(0.8, 1.2)), assist: Math.round(jogos * pa * fator * rng.range(0.8, 1.2)) };
  };
  const linhas = (k: "gols" | "assist" | "jogos"): LinhaSelecao[] => {
    const lendas: LinhaSelecao[] = ((leg[k] ?? []) as Lenda[]).map((x) => ({ nome: x.nome, valor: x.valor, situacao: "lenda" }));
    const atuais: LinhaSelecao[] = elenco.map((j) => ({ nome: j.nome, valor: est(j)[k], situacao: "convocado" }));
    const eu: LinhaSelecao = { nome: `${s.jogador.apelido} (você)`, valor: sl?.[k] ?? 0, situacao: "convocado", eu: true };
    const todos = [...lendas, ...atuais].sort((a, b) => b.valor - a.valor);
    const top = todos.slice(0, 10);
    { const i = top.findIndex((x) => x.valor < eu.valor); top.splice(i < 0 ? top.length : i, 0, eu); }
    return top.slice(0, 11);
  };
  return { gols: linhas("gols"), assist: linhas("assist"), jogos: linhas("jogos") };
}
/** Gols de liga de quem jogou no mundo simulado viram gols em todos os jogos oficiais do clube (liga, copas, continental). */
const FATOR_TODOS_OS_JOGOS = 1.22;
/** A lista única de maiores artilheiros do clube, a mesma no seu perfil e no perfil do clube: as lendas de antes de 2026,
 *  quem passou pelo clube no mundo simulado e você. Tudo em jogos oficiais pelo clube (liga, copas, continental; seleção não). */
export function artilheirosDoClube(pacote: PacoteDados, s: Save | undefined, clubeId: string, comVoce = true): Lenda[] {
  const info = infoClube(pacote, clubeId);
  if (!info) return [];
  const c = s?.carreira, feitas = c ? Math.max(0, Math.min(nRodadas(c), c.semana - SEMANAS_PRE)) : 999;
  const por = new Map<string, number>();
  for (const l of recordesDoClube(clubeId, info.forca, info.pais ?? "BRA").gols) por.set(l.nome, Math.max(por.get(l.nome) ?? 0, l.valor));
  for (const x of recordesHistoricosDoClube(pacote, clubeId, [], feitas).golsDoMundo) {
    const v = Math.round(x.valor * FATOR_TODOS_OS_JOGOS);
    if (v > 0) por.set(x.nome, Math.max(por.get(x.nome) ?? 0, v));
  }
  const l: Lenda[] = [...por].map(([nome, valor]) => ({ nome, valor }));
  if (s && comVoce) { const n = numerosNoClube(s, clubeId).gols; if (n > 0) { const ap = s.jogador.apelido; for (let i = l.length - 1; i >= 0; i--) if (l[i].nome === ap) l.splice(i, 1); l.push({ nome: ap, valor: n, eu: true }); } }
  return l.sort((a, b) => b.valor - a.valor || Number(!!a.eu) - Number(!!b.eu));
}
export function recordesDoJogador(pacote: PacoteDados, s: Save): ListaRecorde[] {
  const c = s.carreira, j = s.jogador, out: ListaRecorde[] = [];
  const clubes = [...new Set([...c.historico.filter((h) => !h.fase && h.clubeId && h.jogos).map((h) => h.clubeId!), ...(c.fase || c.formacao || c.encerrada ? [] : [c.clubeId])])];
  for (const id of clubes) {
    const info = infoClube(pacote, id);
    if (!info) continue;
    const rec = recordesDoClube(id, info.forca, info.pais ?? "BRA"), n = numerosNoClube(s, id);
    const artilheiros = artilheirosDoClube(pacote, s, id, false).filter((x) => x.nome !== j.apelido).slice(0, 5);
    for (const [tipo, titulo, unidade] of [["gols", "Maiores artilheiros", "gols"], ["jogos", "Mais jogos", "jogos"]] as const) {
      const { lista, pos } = comJogador(tipo === "gols" ? artilheiros : rec[tipo], j.apelido, n[tipo]);
      out.push({ chave: `clube-${tipo}-${id}`, titulo: `${titulo} do ${info.nome}`, unidade, lista, pos, valor: n[tipo], clubeId: id });
    }
  }
  const sel = selecaoDe(pacote, j.nacionalidade), sl = c.selecao;
  if (sel && sl?.jogos) {
    const rec = recordesDaSelecao(j.nacionalidade, infoClube(pacote, sel.id)?.forca ?? sel.forca);
    for (const [tipo, titulo, unidade] of [["gols", "Maiores artilheiros", "gols"], ["jogos", "Mais jogos", "jogos"], ["assist", "Maiores assistentes", "assistências"]] as const) {
      const { lista, pos } = comJogador(rec[tipo] ?? [], j.apelido, sl[tipo] ?? 0);
      out.push({ chave: `sel-${tipo}`, titulo: `${titulo} ${daSelecao(sel.nome)}`, unidade, lista, pos, valor: sl[tipo] ?? 0, clubeId: sel.id });
    }
  }
  if (!c.fase && !c.formacao) {
    const lid = infoLiga(c.ligaId).id, rl = recordeDaLiga(lid, infoLiga(c.ligaId).pais, nRodadas(c));
    const melhor = Math.max(c.stats.gols, ...c.historico.filter((h) => h.liga === infoLiga(c.ligaId).curto && !h.fase).map((h) => h.gols));
    out.push({ chave: `liga-${lid}`, titulo: `Recorde de gols numa temporada da ${infoLiga(c.ligaId).curto}`, unidade: "gols", lista: [rl], pos: melhor > rl.valor ? 1 : 0, valor: melhor });
  }
  return out;
}
const ORD = ["", "maior", "2º maior", "3º maior", "4º maior", "5º maior"];
/** Toda semana: o jogador subiu numa lista de recordes? Notícia (e, se virou o recordista, troféu e fama). */
function checarRecordes(pacote: PacoteDados, s: Save, eventos: string[]) {
  const c = s.carreira, j = s.jogador;
  if (c.fase || c.formacao) return;
  const av = (c.recordes ??= {});
  for (const r of recordesDoJogador(pacote, s)) {
    // recorde de temporada da liga: uma vez por temporada
    const chave = r.chave.startsWith("liga-") ? `${r.chave}-${c.temporada}` : r.chave;
    if (!r.pos || (av[chave] && av[chave] <= r.pos)) continue;
    av[chave] = r.pos;
    const passou = r.lista[r.pos] ?? r.lista[r.pos - 1];
    if (r.chave.startsWith("liga-")) {
      if (c.stats.gols <= (r.lista.find((x) => !x.eu)?.valor ?? 999)) { delete av[chave]; continue; }
      const rec = r.lista[0];
      noticia(s, "jogo", `Recorde na ${infoLiga(c.ligaId).curto}!`, `${j.apelido} chega a ${c.stats.gols} gols e passa ${rec.eu ? "o recorde" : rec.nome}: é o maior artilheiro de uma temporada da história da liga.`, { k: "trofeu" });
      eventos.push("Recorde de gols numa temporada da liga!");
      celebrar(s, { id: `recorde-${chave}`, icone: "bola", selo: "RECORDE DA LIGA", titulo: `${c.stats.gols} gols numa temporada: ninguém fez tanto`,
        texto: `${j.apelido} passa ${rec.eu ? "o próprio recorde" : rec.nome} e vira o maior artilheiro de uma temporada da história da liga.`, cores: coresClube(pacote, c.clubeId), peso: 80 });
      receberReliquias(s, [{ conquista: `recorde-${chave}`, reliquia: { id: `rel-recorde-${chave}`, chave: `recorde-${chave}`, tipo: "trofeu", nome: `Recorde de gols na ${infoLiga(c.ligaId).curto} ${ANO_INICIAL + c.temporada}`, legenda: `${c.stats.gols} gols numa temporada`, ano: ANO_INICIAL + c.temporada, cores: ["#C0C8D8", "#8F96A3"], modelo: "placa" } }], eventos);
      c.fama = clamp(c.fama + 4, 0, 100);
      continue;
    }
    const sel = r.chave.startsWith("sel-"), onde = r.titulo.replace(/^(Maiores artilheiros|Mais jogos) (d[oa]s?|de) /, "");
    const oQue = r.unidade === "gols" ? "artilheiro" : "jogador com mais jogos";
    const nomeAntigo = passou && !passou.eu ? ` Passou ${passou.nome} (${passou.valor}).` : "";
    noticia(s, sel ? "jogo" : "clube", r.pos === 1 ? `${j.apelido}: recordista ${sel ? daSelecao(onde) : `do ${onde}`}` : `${j.apelido} sobe na história ${sel ? daSelecao(onde) : `do ${onde}`}`,
      `Com ${r.valor} ${r.unidade}, ${j.apelido} é agora o ${ORD[r.pos]} ${oQue} da história ${sel ? daSelecao(onde) : `do ${onde}`}.${nomeAntigo}`, r.pos === 1 ? { k: "trofeu" } : undefined);
    if (r.pos <= 2) eventos.push(`Recorde: ${ORD[r.pos]} ${oQue} ${sel ? daSelecao(onde) : `do ${onde}`}.`);
    if (r.pos === 1) {
      const cores = (infoClube(pacote, r.clubeId!)?.cores ?? ["#E3B341", "#FFFFFF"]) as [string, string];
      celebrar(s, { id: `recorde-${r.chave}`, icone: "placa", selo: "RECORDE HISTÓRICO", titulo: `${r.unidade === "gols" ? "Maior artilheiro" : "Quem mais jogou"} da história ${sel ? daSelecao(onde) : `do ${onde}`}`,
        texto: `Com ${r.valor} ${r.unidade}, ${j.apelido} passa todo mundo.${nomeAntigo}`, cores: [cores[0], cores[1] ?? "#FFFFFF"], peso: 90 });
      receberReliquias(s, [{ conquista: `recorde-${r.chave}`, reliquia: { id: `rel-recorde-${r.chave}`, chave: `recorde-${r.chave}`, tipo: "trofeu", nome: `Recordista: ${r.unidade === "gols" ? "maior artilheiro" : "mais jogos"} ${sel ? daSelecao(onde) : `do ${onde}`}`, legenda: `${r.valor} ${r.unidade}`, ano: ANO_INICIAL + c.temporada, cores: [cores[0], cores[1] ?? "#FFFFFF"], modelo: "placa" } }], eventos);
      c.fama = clamp(c.fama + (sel ? 4 : 3), 0, 100);
      if (!sel && r.clubeId === c.clubeId) c.torcida = clamp((c.torcida ?? 50) + 8, 0, 100);
    }
  }
}

export interface Despedida {
  ano: number; idade: number; motivo: "anunciada" | "idade" | "sem-clube"; texto: string;
  nivel: { titulo: string; texto: string };
  /** pontuação de lenda (títulos, prêmios, gols, jogos, seleção): a régua do Hall da Fama */
  pontos?: number;
  /** clube do coração da carreira (onde mais jogou) e se ele aposentou a camisa */
  casa?: { clubeId: string; jogos: number; gols: number; camisa?: string };
  recordes: string[];
}
/** O que fica: nível de lenda (títulos, prêmios, gols, seleção), o clube onde mais jogou (e se ele aposenta a camisa), os recordes. */
export function despedida(pacote: PacoteDados, s: Save, motivo: Despedida["motivo"]): Despedida {
  const c = s.carreira, j = s.jogador, hist = c.historico, ultimo = hist.at(-1)!;
  const t = totaisDaCarreira(hist), sl = c.selecao;
  const premios = hist.flatMap((h) => h.premios ?? []);
  const conta = (re: RegExp) => premios.filter((p) => re.test(p)).length;
  const pontos = t.titulos.length * 3 + conta(/^Bola de Ouro/) * 30 + conta(/^(The Best|Melhor da Europa|Rei da América|Melhor da Ásia|Melhor Africano)/) * 10
    + conta(/^Taça da Copa do Mundo/) * 25 + conta(/^Taça da (Eurocopa|Copa América|Copa Africana|Copa da Ásia)/) * 10 + t.gols / 10 + t.jogos / 40 + (sl?.jogos ?? 0) / 4 + (sl?.gols ?? 0) / 3;
  const ids = [...new Set(hist.filter((h) => h.clubeId && !h.fase).map((h) => h.clubeId!))];
  const porClube = ids.map((id) => ({ id, ...numerosNoClube(s, id) })).sort((a, b) => b.jogos - a.jogos);
  const casa = porClube[0];
  const recs = recordesDoJogador(pacote, s).filter((r) => r.pos === 1).map((r) => r.chave.startsWith("liga-") ? `${r.titulo}: ${r.valor} gols` : `${r.titulo.replace(/^Maiores artilheiros/, "Maior artilheiro").replace(/^Mais jogos/, "Recordista de jogos")}: ${r.valor}`);
  const nomeCasa = casa ? infoClube(pacote, casa.id)?.nome ?? "" : "";
  const recordistaCasa = !!casa && recordesDoJogador(pacote, s).some((r) => r.clubeId === casa.id && r.pos === 1 && !r.chave.startsWith("sel-"));
  // camisa aposentada: muitos jogos, títulos e idolatria (ou o recorde do clube)
  const titulosCasa = hist.filter((h) => h.clubeId === casa?.id && (h.titulo || h.copa?.campeao)).length;
  const aposentaCamisa = !!casa && (casa.jogos >= 250 || (casa.jogos >= 150 && (titulosCasa >= 2 || recordistaCasa)) || (casa.jogos >= 100 && (c.torcidaMax?.[casa.id] ?? 0) >= 90));
  const nivel = pontos >= 220 ? { titulo: "Lenda do futebol mundial", texto: "Um dos maiores da história. Daqui a cinquenta anos ainda vão discutir se ele foi o melhor de todos." }
    : pontos >= 120 ? { titulo: "Craque histórico", texto: "Ganhou o que tinha para ganhar e entrou para a história do futebol do país." }
    : pontos >= 60 ? { titulo: `Ídolo${nomeCasa ? ` do ${nomeCasa}` : ""}`, texto: "A torcida vai cantar o nome dele por muitos anos." }
    : pontos >= 25 ? { titulo: "Carreira sólida", texto: "Uma vida inteira no futebol profissional, com respeito por onde passou." }
    : { titulo: "Carreira de trabalhador da bola", texto: "Nem todo mundo vira craque. Ele viveu do futebol, e isso já é muito." };
  const motivoTxt = motivo === "idade" ? "Aos 40 anos, o corpo pediu." : motivo === "sem-clube" ? "Sem propostas que valessem a pena, decidiu parar." : "Despedida anunciada, com festa no último jogo.";
  const texto = `${motivoTxt} ${j.apelido} encerra a carreira em ${ultimo.ano}: ${t.jogos} jogos, ${t.gols} gols e ${t.titulos.length} títulos${sl?.jogos ? `; ${sl.jogos} jogos e ${sl.gols} gols pela seleção` : ""}.${aposentaCamisa ? ` O ${nomeCasa} aposenta a camisa ${j.numero ?? ""}.` : ""}`;
  if (aposentaCamisa && casa) {
    const info = infoClube(pacote, casa.id);
    receberReliquias(s, [{ conquista: "camisa-aposentada", reliquia: { id: "rel-camisa-aposentada", chave: "camisa-aposentada", tipo: "camisa", nome: `Camisa ${j.numero ?? ""} aposentada`, legenda: `${info?.nome ?? ""} · ${casa.jogos} jogos, ${casa.gols} gols`, ano: ultimo.ano, cores: [info?.cores[0] ?? "#2E7D4F", info?.cores[1] ?? "#FFFFFF"], modelo: info?.padrao ?? "lisa", numero: j.numero } }], []);
  }
  return { ano: ultimo.ano, idade: ultimo.idade, motivo, texto, nivel, pontos: Math.round(pontos), ...(casa ? { casa: { clubeId: casa.id, jogos: casa.jogos, gols: casa.gols, ...(aposentaCamisa ? { camisa: j.numero } : {}) } } : {}), recordes: recs };
}
/** Anunciar que esta é a última temporada (a partir dos 30, ou dos 28 sem clube). Dá para voltar atrás até o fim dela. */
export function anunciarAposentadoria(s: Save): { ok: boolean; msg: string } {
  const c = s.carreira, j = s.jogador;
  if (c.encerrada) return { ok: false, msg: "A carreira já acabou." };
  if (c.fase || c.formacao) return { ok: false, msg: "Ainda nem chegou ao profissional." };
  if (j.idade < (c.mercado?.semClube ? 28 : 30)) return { ok: false, msg: "Cedo demais: a partir dos 30 anos (28 se estiver sem clube)." };
  c.aposentadoria = { temporada: c.temporada };
  c.torcida = clamp((c.torcida ?? 50) + 5, 0, 100);
  noticia(s, "clube", `${j.apelido} anuncia a aposentadoria`, `Esta é a última temporada da carreira. A despedida será no fim do ano.`);
  return { ok: true, msg: "Anunciado: esta é a última temporada." };
}
export function desistirAposentadoria(s: Save): { ok: boolean; msg: string } {
  const c = s.carreira;
  if (!c.aposentadoria || c.encerrada) return { ok: false, msg: "Nada para desfazer." };
  c.aposentadoria = undefined;
  noticia(s, "clube", `${s.jogador.apelido} volta atrás`, `Ainda tem lenha para queimar: a aposentadoria fica para depois.`);
  return { ok: true, msg: "Você continua jogando." };
}

/** Estrutura e cultura do clube no treino do jogador: na base pesam as duas; no profissional, só a estrutura. */
export function fatorDoClube(pacote: PacoteDados, s: Save): number {
  const c = s.carreira;
  if (c.fase) return 1;
  const n = nivelDaBase(pacote, c.clubeId);
  if (!n) return 1;
  return c.formacao ? 0.88 + 0.04 * n.estrutura + 0.02 * n.cultura : 0.92 + 0.03 * n.estrutura;
}
/** Notícias da virada: quem subiu da base e quem chegou ao clube, e as aposentadorias e vendas de craques no mundo. */
/** Notícias da vida dos outros jogadores do mundo (src/vida-mundo.ts): sorteadas pela semente e pela temporada. */
function noticiasDaVidaDoMundo(pacote: PacoteDados, s: Save) {
  const w = mundo(pacote), jogadores: JogadorDoMundo[] = [], porClube = new Map<string, JogadorDoMundo[]>();
  for (const cl of Object.values(w.clube)) {
    if (cl.ligaId === "SELECOES" || cl.id.startsWith("NAT-")) continue;
    const nomeClube = infoClube(pacote, cl.id)?.nome ?? cl.id;
    const lista = cl.elenco.map((j) => ({ nome: j.nome, idade: j.idade, clubeNome: nomeClube, clubeId: cl.id }));
    porClube.set(cl.id, lista);
    jogadores.push(...lista);
  }
  // ligações de cada elenco (quem dividiu clube antes): as notícias usam esses pares
  const ligacoes = [...porClube.values()].flatMap((lista) => ligacoesDoElenco(pacote, lista, 2));
  for (const n of sortearNoticiasDaVida(new RNG(`vida-mundo|${s.semente}|${s.carreira.temporada}`), jogadores, porClube, ligacoes)) noticia(s, n.tipo, n.titulo, n.texto);
}
function noticiasDaVirada(pacote: PacoteDados, s: Save, v = viradaAtual(pacote), quando: "virada" | "meio" = "virada") {
  const c = s.carreira, id = idClube(c.clubeId), nome = (x: string) => infoClube(pacote, x)?.nome ?? x;
  const ch = v.chegadas[id] ?? [], sub = ch.filter((x) => x.motivo === "subiu"), contr = ch.filter((x) => x.motivo === "contratado");
  if (sub.length) noticia(s, "clube", `Da base para o profissional`, `O ${nome(id)} promoveu ${sub.map((x) => `${x.nome} (${x.idade} anos, ${x.posicao === "GOL" ? "goleiro" : x.posicao})`).join(", ")}.`);
  if (contr.length) noticia(s, "clube", `Reforços do ${nome(id)}${quando === "meio" ? " no meio do ano" : ""}`, `Chegaram: ${contr.slice(0, 6).map((x) => `${x.nome}${x.de ? ` (${nome(x.de)})` : ""}`).join(", ")}.`);
  const sa = (v.saidas[id] ?? []).filter((x) => x.motivo === "vendido");
  if (quando === "meio" && sa.length) noticia(s, "clube", `Saídas do ${nome(id)} no meio do ano`, sa.map((x) => `${x.nome} (${nome(x.para!)})`).join(", ") + ".");
  // dança dos técnicos nos grandes e na liga do jogador
  if (quando === "virada") {
    const w = mundo(pacote), lid = infoLiga(c.ligaId).id;
    const tr = trocasDeTecnico(pacote).filter((x) => x.clubeId !== id && ((w.clube[x.clubeId]?.forca ?? 0) >= 79 || w.clube[x.clubeId]?.ligaId === lid)).sort((a, b) => (w.clube[b.clubeId]?.forca ?? 0) - (w.clube[a.clubeId]?.forca ?? 0)).slice(0, 5);
    // investidores e crises: o seu clube, a sua liga e os casos grandes do mundo
    for (const ev of eventosDosClubes(pacote, c.temporada)) {
      if (ev.clubeId !== id && w.clube[ev.clubeId]?.ligaId !== lid && !(ev.forte && ev.tipo === "investidor")) continue;
      const tit = ev.tipo === "investidor" ? (ev.clubeId === id ? "Seu clube tem dono novo" : "Investidor chega") : ev.tipo === "recuperou" ? "Fim da crise" : "Crise financeira";
      noticia(s, "clube", tit, textoEventoClube(ev, nome(ev.clubeId)) + (ev.clubeId === id ? (ev.tipo === "investidor" ? " Vem reforço por aí, e a briga por vaga vai apertar." : ev.tipo === "recuperou" ? "" : " Salário pode atrasar, e os melhores do elenco estão na vitrine.") : ""));
    }
    if (tr.length) noticia(s, "clube", "Dança dos técnicos", tr.map((x) => `${nome(x.clubeId)}: sai ${x.saiu ?? "–"}${x.motivo === "aposentou" ? " (aposentado)" : x.motivo === "levado" ? "" : " (demitido)"}, chega ${x.entrou}${x.de ? ` (do ${nome(x.de)})` : ""}`).join(". ") + ".");
  }
  const dest = [...v.destaques].sort((a, b) => b.ovr - a.ovr).slice(0, 3);
  for (const x of dest) {
    if (x.motivo === "aposentou") noticia(s, "clube", `${x.nome} pendura as chuteiras`, `Aos ${x.idade} anos, ${x.nome} anuncia a aposentadoria. Último clube: ${nome(x.de!)}.`);
    else noticia(s, "clube", `${x.nome} troca de clube`, `${x.nome} deixa o ${nome(x.de!)} e assina com o ${nome(x.para!)}.`);
  }
}

// ------------------------------------------------------------------ política automática (para testes e balanceamento)
export function planoAutomatico(s: Save): Plano {
  const c = s.carreira, foco: Grupo = (["fisico", "tecnico", "tatico"] as Grupo[])[(c.semana + c.temporada) % 3];
  const acoes: Acao[] = c.cansaco > 40 ? ["descanso", "treino", "descanso", "familia", "video"] : ["treino", "familia", "treino", "video", "descanso"];
  return { foco, intensidade: c.cansaco > 60 ? "leve" : "normal", acoes };
}
/** Joga uma semana inteira sem interface, escolhendo a primeira opção de cada decisão. */
export function semanaAutomatica(pacote: PacoteDados, s: Save, decidirMercado = true): ResumoSemana {
  if (s.carreira.dilema) { const d = s.carreira.dilema; escolherDilema(pacote, s, rngDe(s, "auto-dilema").pick(d.opcoes).id); }
  sincronizar(pacote, s);
  if (decidirMercado) { decidirAutomatico(pacote, s); decidirCaminhoAutomatico(pacote, s); }
  if (s.carreira.escolhaNumero) numeroAutomatico(pacote, s);
  if (s.carreira.propPatrocinio) aceitarPatrocinio(s, "fixo");
  if (s.carreira.evento) resolverEvento(pacote, s, EVENTO[s.carreira.evento]?.opcoes[0].id ?? "");
  const vida = vidaAutomatica(pacote, s);
  const plano = planoAutomatico(s);
  // quarta: jogo da copa continental
  const jc = jogoCopaDaSemana(pacote, s);
  if (jc) { const pc = prepararPartida(pacote, s, plano, jc); if (pc) concluirJogoDaCopa(pacote, s, plano, pc, decisoesAutomaticas(s, pc)); }
  const p = prepararPartida(pacote, s, plano);
  const res = concluirSemana(pacote, s, plano, p, p ? decisoesAutomaticas(s, p) : []);
  res.vidaAuto = vida;
  return res;
}
export interface VidaAuto { familia: number; filhos: number; par: number; outros: number; amigos: number }
/** No automático o jogador não larga a vida: liga para quem da família está esfriando, sai com a parceira do jeito que ela
 *  gosta, brinca com os filhos, responde os casinhos e os matches e manda mensagem para os amigos. Casos escondidos ficam
 *  por conta do jogador (o automático não arrisca). */
export function vidaAutomatica(pacote: PacoteDados, s: Save): VidaAuto {
  const c = s.carreira, ab = semanaAbsJogo(c), v: VidaAuto = { familia: 0, filhos: 0, par: 0, outros: 0, amigos: 0 };
  const ok = (r: { ok: boolean }, k: keyof VidaAuto) => { if (r.ok) v[k]++; };
  // família: liga para quem está mais distante; visita quem esfriou muito
  const f = familiaDe(pacote, s), ctxF = ctxFamilia(pacote, s);
  const vivos = f.membros.filter((m) => !m.falecido).sort((a, b) => a.relacao - b.relacao);
  for (const m of vivos.filter((m) => m.relacao < 72).slice(0, 3)) ok(agirFamiliaJogo(pacote, s, m.id, "ligar"), "familia");
  if (vivos[0] && vivos[0].relacao < 45 && ab % 6 === 0) ok(agirFamiliaJogo(pacote, s, vivos[0].id, "visitar"), "familia");
  const novo = f.membros.find((m) => acoesDe(m, ctxF).includes("indicarBase"));
  if (novo) ok(agirFamiliaJogo(pacote, s, novo.id, "indicarBase"), "familia");
  // filhos
  const n = namoroDe(c);
  (n.filhos ?? []).forEach((fi, i) => { if ((fi.relacao ?? 70) < 80) { const l = acoesFilho(fi, Math.max(0, ANO_INICIAL + c.temporada - fi.ano)).filter((x) => !["viagem", "parque", "festa", "presente", "gol"].includes(x)); ok(agirFilhoJogo(pacote, s, i, l[ab % l.length]), "filhos"); } });
  // o relacionamento sério: conversa sempre que esfria e um programa que ela curte a cada duas semanas
  const p = n.par;
  if (p && p.etapa !== "match") {
    if (p.relacao < 75) ok(agirNamoroJogo(pacote, s, p.id, "conversar"), "par");
    if (ab % 3 === 0 || p.relacao < 55) { const a = programaPreferido(p, ab, estaGravida(n, p.nome), s.casa.saldo, c.salario); if (a) ok(agirNamoroJogo(pacote, s, p.id, a), "par"); }
  }
  // casinhos e matches: responde para não sumirem
  for (const x of [...(n.ficantes ?? [])]) if (x.relacao < 65) ok(agirNamoroJogo(pacote, s, x.id, "conversar"), "outros");
  for (const m of [...n.matches].slice(0, 3)) if (m.conversas < 4 || m.relacao < 50) ok(agirNamoroJogo(pacote, s, m.id, "conversar"), "outros");
  // amigos de verdade (fora do clube): uma mensagem a cada duas semanas
  if (ab % 2 === 0) {
    const rr = relacoesDe(c), amigos = Object.values(rr.lista).filter((x) => x.nivel >= 45 && !x.companheiro).sort((a, b) => b.nivel - a.nivel).slice(0, 2);
    for (const x of amigos) ok(agirRelacao(pacote, s, x.nome, "mensagem"), "amigos");
  }
  return v;
}
/** Decide os lances de uma partida como a política automática (melhor opção, comemoração, pós-jogo). */
function decisoesAutomaticas(s: Save, p: Partida): ResultadoDecisao[] {
  const ds: ResultadoDecisao[] = [];
  let fora = 99;
  for (const d of p.decisoes) { if (d.min > fora) break; const r = resolverDecisao(s, p, d, melhorOpcao(s, p, d)); ds.push(r); if (r.vermelho || r.sai || ds.filter((x) => x.amarelo).length >= 2) fora = d.min; }
  // primeiro gol do jogador no jogo: comemoração, como na tela
  const golMin = [...p.lances.filter((l) => l.meu === "gol" && l.min <= fora).map((l) => l.min), ...ds.filter((r) => r.meu === "gol").map((r) => r.min)].sort((a, b) => a - b)[0];
  if (golMin !== undefined) { const d = decisaoComemoracao(s, p, golMin); ds.push(resolverDecisao(s, p, d, melhorOpcao(s, p, d))); }
  const pos = decisaoPosJogo(s, p, ds);
  if (pos) ds.push(resolverDecisao(s, p, pos, melhorOpcao(s, p, pos)));
  return ds;
}

// ------------------------------------------------------------------ superação (esticar o potencial)
export function escolherProjeto(s: Save, id: Projeto | ""): { ok: boolean; msg: string } {
  const sup = superacaoDe(s.carreira);
  if (!id) { sup.projeto = undefined; return { ok: true, msg: "Projeto parado. O progresso fica guardado." }; }
  if (id === "mentor" && !sup.mentor) return { ok: false, msg: "Escolha um veterano do clube para pedir a mentoria." };
  sup.projeto = id;
  return { ok: true, msg: `Projeto escolhido: ${PROJETOS.find((p) => p.id === id)!.nome.toLowerCase()}.` };
}
/** Veteranos do seu clube que podem ser mentores (29+ e no mínimo do seu nível). */
export function veteranosMentores(pacote: PacoteDados, s: Save) {
  const c = s.carreira, cl = mundo(pacote).clube[c.clubeId], o = ovr(s.jogador);
  return (cl?.elenco ?? []).filter((x) => x.idade >= 29 && x.ovr >= o - 3 && x.nome !== s.jogador.nome).sort((a, b) => b.ovr - a.ovr).slice(0, 6);
}
export function pedirMentorJogo(pacote: PacoteDados, s: Save, nome: string): { ok: boolean; msg: string } {
  const v = veteranosMentores(pacote, s).find((x) => x.nome === nome);
  if (!v) return { ok: false, msg: "Esse jogador não está mais no clube." };
  return pedirMentor(superacaoDe(s.carreira), { nome: v.nome, clubeId: s.carreira.clubeId, idade: v.idade, nac: v.nacionalidade }, { nac: s.jogador.nacionalidade, fama: s.carreira.fama, relTecnico: s.carreira.relTecnico, sorte: rngDe(s, "mentor", nome).next() });
}

// ------------------------------------------------------------------ patrocínios dos clubes do mundo
/** Master, fornecedor e manga de um clube agora (renova o que venceu). */
export function patroClubeJogo(pacote: PacoteDados, s: Save, clubeId: string): PatroClubeMundo {
  return patroDoClube(pacote, (s.carreira.patroMundo ??= {}), s.semente, idClube(clubeId), s.carreira.temporada).pc;
}
/** Na virada: os clubes da sua liga renovam ou trocam de patrocinador (vira notícia o master e o fornecedor). */
function noticiasDePatrocinio(pacote: PacoteDados, s: Save) {
  const c = s.carreira, l = mundo(pacote).liga[c.ligaId ?? ""], est = (c.patroMundo ??= {}), nome = (x: string) => infoClube(pacote, x)?.nome ?? x;
  if (!l) return;
  const trocas: string[] = [];
  for (const cl of l.clubes) {
    if (!est[cl.id]) patroDoClube(pacote, est, s.semente, cl.id, c.temporada - 1);
    for (const n of patroDoClube(pacote, est, s.semente, cl.id, c.temporada).novos) {
      if (n.cota === "manga" || n.renovou) continue;
      trocas.push(`${nome(cl.id)}: ${MARCA_PM[n.marca]?.nome ?? n.marca} (${NOME_COTA_MUNDO[n.cota]}, até ${ANO_INICIAL + n.ate})`);
    }
  }
  if (trocas.length) noticia(s, "clube", "Mercado de patrocínio", `Novos contratos na liga: ${trocas.slice(0, 8).join("; ")}.`);
}

// ------------------------------------------------------------------ história das copas (perfil das competições)
/** A chave da história de uma copa: o id, e para a copa nacional o nome dela (cada país tem a sua). */
export const chaveCopa = (id: CopaId) => (id === "NAC" ? `NAC:${COPAS.NAC.nome}` : id);
/** No fim da temporada, cada copa terminada vira uma edição na história dela, com você dentro (os seus números de verdade). */
export function arquivarCopasDaTemporada(pacote: PacoteDados, s: Save) {
  const c = s.carreira, j = s.jogador, w = mundo(pacote), nat = idSelecao(j.nacionalidade);
  for (const e of Object.values(c.copas ?? {}) as EstadoCopa[]) {
    if (!e || e.id === "SEL" || !e.campeao) continue;
    let eu: Eu | undefined;
    if (ehDeSelecao(e.id)) { const nc = c.selecao?.naTorneio?.[e.id]; if (nc?.jogos && e.clubes.includes(nat)) eu = { clubeId: nat, nome: j.apelido, idade: j.idade, jogos: nc.jogos, gols: nc.gols, assist: nc.assist ?? 0 }; }
    else if (e.clubes.includes(c.clubeId)) {
      const estadual = ehEstadual(e.id), extra = e.id === "INT" || e.id === "MUN" || e.id === "NAC", sc = estadual ? c.statsEstadual : extra ? c.statsExtra?.[e.id] : c.statsCopa;
      if (sc?.jogos) eu = { clubeId: c.clubeId, nome: j.apelido, idade: j.idade, jogos: sc.jogos, gols: sc.gols, assist: sc.assist };
    }
    const pool = (id: string) => (w.clube[id]?.elenco ?? []).map((x) => ({ nome: x.nome, posicao: x.posicao, ovr: x.ovr, idade: x.idade }));
    const estadio = (id: string) => { const i = w.info[id], k = w.clube[id]; return { nome: i?.estadio ?? (id.startsWith("NAT-") ? "Estádio Nacional" : "Estádio"), capacidade: i?.capacidade || (id.startsWith("NAT-") ? 60000 : 15000), forca: k?.forca ?? 60 }; };
    const k = chaveCopa(e.id), l = ((c.histCopas ??= {})[k] ??= []);
    if (l.some((x) => x.t === c.temporada)) continue;
    l.push(arquivarCopa(e, c.temporada, s.semente, COPAS[e.id].nome, pool, estadio, eu));
    if (l.length > 80) l.shift();
  }
}

// ------------------------------------------------------------------ na mira: as metas mais perto (tela da Semana)
export interface Meta { icone: string; texto: string; falta: number; de?: number; ate?: number; peso: number }
/** As metas que estão perto de acontecer: recorde do clube, marca redonda, artilharia, música da torcida, seleção.
 *  O jogo já sabe todos esses números; a Semana mostra as duas ou três mais perto. */
export function metasNaMira(pacote: PacoteDados, s: Save): Meta[] {
  const c = s.carreira, out: Meta[] = [];
  if (c.fase || c.encerrada) return out;
  if (!c.formacao) {
    for (const r of recordesDoJogador(pacote, s)) {
      if (r.chave.startsWith("liga-")) {
        const alvo = r.lista[0]?.valor ?? 0, falta = alvo - c.stats.gols + 1;
        if (r.pos !== 1 && c.stats.gols >= 8 && falta > 0 && falta <= 8) out.push({ icone: "⚽", texto: `${falta === 1 ? "Falta" : "Faltam"} ${falta} gol${falta > 1 ? "s" : ""} para o recorde de uma temporada da ${infoLiga(c.ligaId).curto} (${alvo})`, falta, de: c.stats.gols, ate: alvo + 1, peso: 70 - falta * 3 });
        continue;
      }
      if (r.pos === 1 || r.valor <= 0) continue;
      const onde = r.titulo.replace(/^(Maiores artilheiros|Mais jogos|Maiores assistentes) (d[oa]s?|de) /, ""), da = r.chave.startsWith("sel-") ? daSelecao(onde).split(" ")[0] : "do";
      const acima = r.pos ? r.lista[r.pos - 2] : r.lista.at(-1);
      if (!acima || acima.eu) continue;
      const falta = acima.valor - r.valor + 1, un = r.unidade === "gols" ? "gol" : r.unidade === "jogos" ? "jogo" : "assistência";
      const plural = falta > 1 ? (un === "assistência" ? "assistências" : `${un}s`) : un;
      const limite = r.unidade === "jogos" ? 12 : 8;
      if (falta > limite) continue;
      const texto = r.pos === 2 ? `${falta === 1 ? "Falta" : "Faltam"} ${falta} ${plural} para ser o ${r.unidade === "gols" ? "maior artilheiro" : r.unidade === "jogos" ? "jogador com mais jogos" : "maior assistente"} da história ${da} ${onde}`
        : r.pos ? `${falta === 1 ? "Falta" : "Faltam"} ${falta} ${plural} para passar ${acima.nome} e ser o ${r.pos - 1}º da história ${da} ${onde}` : `${falta === 1 ? "Falta" : "Faltam"} ${falta} ${plural} para entrar no top ${r.lista.length} da história ${da} ${onde}`;
      out.push({ icone: r.pos === 2 ? "🏅" : "📈", texto, falta, de: r.valor, ate: acima.valor + 1, peso: (r.pos === 2 ? 90 : r.pos ? 60 : 40) - falta * 2 });
    }
    const d = numerosDaCarreira(s);
    for (const [k, un, ic, lim] of [["g", "gols", "⚽", 5], ["j", "jogos", "👟", 4]] as const) {
      const passo = k === "g" ? 50 : 100, prox = (Math.floor(d[k] / passo) + 1) * passo, falta = prox - d[k];
      if (d[k] >= 10 && falta <= lim) out.push({ icone: ic, texto: `${falta === 1 ? "Falta" : "Faltam"} ${falta} para o ${k === "g" ? "gol" : "jogo"} nº ${prox} da carreira`, falta, de: d[k] - (prox - passo), ate: passo, peso: (prox % 100 === 0 ? 65 : 45) - falta * 3 });
    }
    // artilharia da liga
    if (c.semana > SEMANAS_PRE + 4 && c.stats.gols > 0) {
      const feitas = c.semana - SEMANAS_PRE, lid = infoLiga(c.ligaId).id;
      const outros = rankingDaLiga(pacote, lid, feitas, "g", 5);
      const lider = outros[0], meu = c.stats.gols;
      if (lider && meu > lider.valor) out.push({ icone: "🥇", texto: `Você lidera a artilharia da ${infoLiga(c.ligaId).curto}: ${meu - lider.valor} gol${meu - lider.valor > 1 ? "s" : ""} à frente de ${lider.nome}`, falta: 0, peso: 58 });
      else if (lider && lider.valor - meu <= 3) { const atras = lider.valor - meu; out.push({ icone: "🎯", texto: atras === 0 ? `Artilharia: empatado com ${lider.nome} em ${meu} gols` : `Artilharia: ${atras} gol${atras > 1 ? "s" : ""} atrás de ${lider.nome} (${lider.valor})`, falta: atras, peso: 55 - atras * 4 }); }
    }
    // a música da torcida
    const tv = c.torcidaViva?.[c.clubeId], jogos = c.jogosPorClube?.[c.clubeId] ?? 0, t = c.torcida ?? 50;
    if (tv && !tv.musica && jogos >= 12 && t >= 70 && t < 80) out.push({ icone: "🎵", texto: `Torcida em ${Math.round(t)} de 80: falta pouco para ganhar uma música`, falta: 80 - t, de: t, ate: 80, peso: 50 - (80 - t) });
  }
  // as metas que a pessoa escolheu para a temporada: sempre na mira
  for (const m of c.metasTemp?.t === c.temporada ? c.metasTemp.escolhidas : []) {
    const p = progressoMeta(s, m), num = m.tipo === "gols" || m.tipo === "assist" || m.tipo === "titular";
    out.push({ icone: p.ok ? "✅" : "🎯", texto: `${p.ok ? "Cumprida" : "Meta"}: ${m.texto} (${p.texto})`, falta: Math.max(0, p.alvo - p.atual), ...(num ? { de: p.atual, ate: p.alvo } : {}), peso: p.ok ? 30 : 75 });
  }
  // seleção nesta semana
  const conv = c.selecao?.conv?.[`${c.temporada}-${c.semana}`];
  if (conv) out.push({ icone: "🎽", texto: "Convocado: esta semana tem jogo pela seleção", falta: 0, peso: 80 });
  return out.sort((a, b) => b.peso - a.peso).slice(0, 4);
}

// ------------------------------------------------------------------ metas da temporada (a pessoa escolhe)
export type TipoMetaTemp = "gols" | "assist" | "titular" | "nota" | "posicao" | "titulo" | "selecao";
export interface MetaTemp { id: string; tipo: TipoMetaTemp; alvo: number; texto: string; dificil?: boolean }
export interface MetasTemporada { t: number; ofertas: MetaTemp[]; escolhidas: MetaTemp[]; convIni: number; avaliadas?: boolean }
/** As metas que a pessoa pode escolher nesta temporada: o jogo propõe, conforme o momento da carreira, e ela escolhe até três. */
export function metasDaTemporada(pacote: PacoteDados, s: Save): MetasTemporada | undefined {
  const c = s.carreira, j = s.jogador;
  if (c.fase || c.formacao || c.encerrada || c.mercado?.semClube) return undefined;
  if (c.metasTemp?.t === c.temporada) return c.metasTemp;
  const ult = c.historico.filter((h) => !h.fase && h.jogos >= 10).at(-1), o = ovr(j), forca = mundo(pacote).clube[idClube(c.clubeId)]?.forca ?? 70;
  const ofensivo = ["ATA", "PON", "MEI"].includes(j.posicao);
  const golsBase = ult ? ult.gols : Math.round((o - 55) * (j.posicao === "ATA" ? 0.5 : j.posicao === "PON" ? 0.3 : j.posicao === "MEI" ? 0.2 : 0.06));
  const assBase = ult ? ult.assist : Math.round((o - 55) * (["MEI", "PON"].includes(j.posicao) ? 0.3 : 0.12));
  const posAtual = ult?.posicao ?? Math.max(1, Math.round(20 - (forca - 60) / 2));
  const ofertas: MetaTemp[] = [];
  const add = (m: Omit<MetaTemp, "id">) => ofertas.push({ id: `${m.tipo}-${m.alvo}`, ...m });
  if (ofensivo) add({ tipo: "gols", alvo: Math.max(3, Math.round(golsBase * 1.05 + 2)), texto: "" });
  add({ tipo: "assist", alvo: Math.max(2, Math.round(assBase * 1.05 + 1)), texto: "" });
  add({ tipo: "titular", alvo: Math.min(34, Math.max(12, (ult?.jogos ?? 15) + 4)), texto: "" });
  add({ tipo: "nota", alvo: Math.min(8, Math.round(((ult?.nota ?? 6.6) + 0.2) * 10) / 10), texto: "" });
  const querTitulo = forca >= 76 || posAtual <= 3;
  if (!querTitulo || posAtual > 4) add({ tipo: "posicao", alvo: Math.max(2, Math.min(18, posAtual - 2)), texto: "" });
  if (querTitulo) add({ tipo: "titulo", alvo: 1, texto: "", dificil: true });
  if (o >= 74 && j.idade >= 18) add({ tipo: "selecao", alvo: 1, texto: "", dificil: (c.selecao?.convocacoes ?? 0) === 0 });
  for (const m of ofertas) m.texto = textoMeta(m, infoLiga(c.ligaId).curto);
  c.metasTemp = { t: c.temporada, ofertas, escolhidas: [], convIni: c.selecao?.convocacoes ?? 0 };
  return c.metasTemp;
}
export function textoMeta(m: MetaTemp, liga: string): string {
  switch (m.tipo) {
    case "gols": return `Fazer ${m.alvo} gols na ${liga}`;
    case "assist": return `Dar ${m.alvo} assistências na ${liga}`;
    case "titular": return `Começar ${m.alvo} jogos como titular`;
    case "nota": return `Terminar com nota média ${m.alvo.toFixed(1)} ou mais`;
    case "posicao": return m.alvo === 1 ? `Terminar em 1º na ${liga}` : `Terminar entre os ${m.alvo} primeiros da ${liga}`;
    case "titulo": return `Ser campeão da ${liga}`;
    case "selecao": return "Ser convocado para a seleção";
  }
}
/** Onde está cada meta agora: o número atual e o alvo. */
export function progressoMeta(s: Save, m: MetaTemp): { atual: number; alvo: number; ok: boolean; texto: string } {
  const c = s.carreira, notas = c.stats.notas, media = notas.length ? notas.reduce((a, b) => a + b, 0) / notas.length : 0;
  const pos = ordenar(c.tabela).findIndex((t) => t.clube === c.clubeId) + 1;
  switch (m.tipo) {
    case "gols": return { atual: c.stats.gols, alvo: m.alvo, ok: c.stats.gols >= m.alvo, texto: `${c.stats.gols} de ${m.alvo}` };
    case "assist": return { atual: c.stats.assist, alvo: m.alvo, ok: c.stats.assist >= m.alvo, texto: `${c.stats.assist} de ${m.alvo}` };
    case "titular": return { atual: c.stats.titular, alvo: m.alvo, ok: c.stats.titular >= m.alvo, texto: `${c.stats.titular} de ${m.alvo}` };
    case "nota": return { atual: media, alvo: m.alvo, ok: notas.length >= 12 && media >= m.alvo, texto: notas.length ? `média ${media.toFixed(2)}` : "sem jogos ainda" };
    case "posicao": case "titulo": { const alvo = m.tipo === "titulo" ? 1 : m.alvo; return { atual: pos, alvo, ok: pos > 0 && pos <= alvo, texto: pos ? `hoje em ${pos}º` : "–" }; }
    case "selecao": { const n = (c.selecao?.convocacoes ?? 0) - (c.metasTemp?.convIni ?? 0); return { atual: n, alvo: 1, ok: n >= 1, texto: n ? "convocado!" : "ainda não" }; }
  }
}
/** Escolhe (ou tira) uma meta; até três. */
export function escolherMeta(pacote: PacoteDados, s: Save, id: string): { ok: boolean; msg?: string } {
  const mt = metasDaTemporada(pacote, s);
  if (!mt) return { ok: false };
  const i = mt.escolhidas.findIndex((x) => x.id === id);
  if (i >= 0) { if (s.carreira.semana > SEMANAS_PRE + 3) return { ok: false, msg: "A temporada já começou: a meta ficou." }; mt.escolhidas.splice(i, 1); return { ok: true }; }
  if (mt.escolhidas.length >= 3) return { ok: false, msg: "Até três metas por temporada." };
  const m = mt.ofertas.find((x) => x.id === id);
  if (!m) return { ok: false };
  mt.escolhidas.push(m);
  return { ok: true };
}
/** Fim da temporada: quem cumpriu ganha fama, torcida e um bônus; quem não cumpriu ouve a cobrança (moral cai um pouco). */
function avaliarMetasTemporada(pacote: PacoteDados, s: Save, eventos: string[]) {
  const c = s.carreira, mt = c.metasTemp;
  if (!mt || mt.t !== c.temporada || mt.avaliadas || !mt.escolhidas.length) return;
  mt.avaliadas = true;
  const feitas = mt.escolhidas.filter((m) => progressoMeta(s, m).ok), falhas = mt.escolhidas.filter((m) => !progressoMeta(s, m).ok);
  for (const m of feitas) {
    const peso = m.dificil ? 2 : 1, bonus = Math.round(c.salario * 0.5 * peso);
    c.fama = clamp(c.fama + 2 * peso, 0, 100); c.torcida = clamp((c.torcida ?? 50) + 3 * peso, 0, 100); s.casa.saldo += bonus;
    eventos.push(`Meta cumprida: ${m.texto}! Bônus de ${valorBrl(bonus)}.`);
  }
  for (const m of falhas) { c.moral = clamp(c.moral - 3, 0, 100); eventos.push(`👎 Meta não cumprida: ${m.texto}.`); }
  if (feitas.length) celebrar(s, { id: `metas-${ANO_INICIAL + c.temporada}`, icone: "estrela", selo: feitas.length === mt.escolhidas.length ? "TODAS AS METAS" : "METAS CUMPRIDAS", titulo: feitas.length === mt.escolhidas.length ? "Você prometeu e entregou" : `${feitas.length} de ${mt.escolhidas.length} metas cumpridas`, texto: "O que você se propôs no começo do ano virou realidade.", itens: feitas.map((m) => m.texto), cores: coresClube(pacote, c.clubeId), peso: 58 });
  if (falhas.length && !feitas.length) noticia(s, "polemica", `${s.jogador.apelido} fica devendo`, `No começo do ano ele mirou alto: ${falhas.map((m) => m.texto.toLowerCase()).join("; ")}. Não veio. A torcida espera mais na próxima temporada.`);
}

// ------------------------------------------------------------------ grandes decisões (2 a 4 por temporada, com consequência depois)
export interface OpcaoDilema { id: string; rotulo: string; resumo: string }
export interface Dilema { id: string; titulo: string; texto: string; opcoes: OpcaoDilema[]; ab: number; adv?: string }
interface Consequencia { ab: number; dilema: string; opcao: string; adv?: string }
const DILEMAS_POR_TEMPORADA = 3;
/** Temporadas até a mesma decisão poder voltar. */
const INTERVALO_DILEMA: Record<string, number> = { apostas: 4, renovar: 2, vestiario: 2, mentor: 3 };
/** Cada grande decisão: quando aparece, o que acontece na hora e o que volta semanas depois. */
const DILEMAS: { id: string; cond: (pacote: PacoteDados, s: Save) => boolean; montar: (pacote: PacoteDados, s: Save) => Omit<Dilema, "ab" | "id"> }[] = [
  { id: "infiltracao",
    cond: (pacote, s) => { const j = jogoDaSemana(s); return s.carreira.lesao >= 1 && s.carreira.lesao <= 3 && !!j && ehClassico(pacote, j.casa, j.fora); },
    montar: (pacote, s) => { const j = jogoDaSemana(s)!, adv = infoClube(pacote, j.adversario)?.nome ?? "o rival"; return { adv: j.adversario, titulo: `Clássico contra o ${adv}, e você machucado`,
      texto: `O departamento médico diz que dá para jogar com infiltração. Ninguém garante como o músculo vai reagir depois. O técnico deixa a decisão com você.`,
      opcoes: [{ id: "jogar", rotulo: "Jogar com infiltração", resumo: "A torcida não esquece. O corpo talvez cobre depois." }, { id: "poupar", rotulo: "Ficar de fora", resumo: "O corpo agradece. A arquibancada, nem tanto." }] }; } },
  { id: "renovar",
    cond: (_p, s) => s.carreira.anosContrato <= 1 && s.carreira.semana >= 8 && s.carreira.semana <= 30 && !s.carreira.formacao,
    montar: (pacote, s) => ({ titulo: "O clube quer renovar agora, com desconto",
      texto: `A diretoria do ${infoClube(pacote, s.carreira.clubeId)?.nome ?? "clube"} oferece mais três anos, mas pagando 10% a menos. "É um gesto de quem veste a camisa", diz o presidente. Seu empresário acha que dá para esperar algo melhor.`,
      opcoes: [{ id: "renovar", rotulo: "Renovar com desconto", resumo: "Estabilidade e carinho da torcida, menos dinheiro." }, { id: "esperar", rotulo: "Esperar o fim do contrato", resumo: "Pode aparecer proposta melhor. Ou a diretoria se ofender." }] }) },
  { id: "festa",
    cond: (pacote, s) => { const j = jogoDaSemana(s); return !!j && ehClassico(pacote, j.casa, j.fora) && s.carreira.lesao === 0 && !s.carreira.formacao; },
    montar: (pacote, s) => { const j = jogoDaSemana(s)!; return { adv: j.adversario, titulo: "Aniversário do melhor amigo do elenco, na véspera do clássico",
      texto: `A festa é na casa dele, com o elenco todo convidado. O clássico contra o ${infoClube(pacote, j.adversario)?.nome ?? "rival"} é no dia seguinte. Sempre tem alguém com celular na mão.`,
      opcoes: [{ id: "ir", rotulo: "Ir à festa", resumo: "O grupo fica mais unido. Se vazar alguma foto, sobra para você." }, { id: "ficar", rotulo: "Ficar em casa descansando", resumo: "Cabeça no jogo. Alguém pode achar que você se acha." }] }; } },
  { id: "apostas",
    cond: (_p, s) => s.carreira.fama >= 25 && s.carreira.semana >= 6 && !s.carreira.formacao,
    montar: () => ({ titulo: "Uma casa de apostas quer você como garoto-propaganda",
      texto: "A proposta é a maior que você já recebeu fora do campo: três vezes o seu salário, de uma vez só. O contrato é com uma empresa de apostas esportivas, num momento em que o assunto está nas manchetes.",
      opcoes: [{ id: "aceitar", rotulo: "Aceitar o contrato", resumo: "Dinheiro grande agora. A imagem pode pagar o preço." }, { id: "recusar", rotulo: "Recusar", resumo: "Sem o dinheiro. A imprensa vai gostar." }] }) },
  { id: "vestiario",
    cond: (_p, s) => s.carreira.semana >= 10 && !s.carreira.formacao && (s.carreira.jogosPorClube?.[s.carreira.clubeId] ?? 0) >= 8,
    montar: () => ({ titulo: "Briga no vestiário: o capitão contra o seu melhor amigo",
      texto: "Depois da derrota, o capitão culpou seu amigo pelo gol sofrido, na frente de todo mundo. Os dois quase saem no braço. Todos estão olhando para ver de que lado você fica.",
      opcoes: [{ id: "capitao", rotulo: "Apoiar o capitão", resumo: "A hierarquia agradece. O amigo vai lembrar." }, { id: "amigo", rotulo: "Defender o amigo", resumo: "Lealdade. O capitão e o técnico vão anotar." }] }) },
  { id: "entrevista",
    cond: (_p, s) => s.carreira.relTecnico < 70 && s.carreira.semana >= 6 && !s.carreira.formacao,
    montar: (pacote, s) => ({ titulo: "O repórter pergunta: o técnico erra com você?",
      texto: `Ao vivo, depois do jogo, a pergunta vem direta: você concorda com o jeito que ${s.carreira.tecnico?.nome ?? "o técnico"} te usa no ${infoClube(pacote, s.carreira.clubeId)?.nome ?? "clube"}? O microfone está na sua frente.`,
      opcoes: [{ id: "falar", rotulo: "Falar o que pensa", resumo: "A torcida vai adorar a sinceridade. O técnico, não." }, { id: "calar", rotulo: "Desconversar", resumo: "Nenhuma manchete. Nada muda." }] }) },
  { id: "mentor",
    cond: (_p, s) => s.jogador.idade >= 23 && s.carreira.semana >= 4 && !s.carreira.formacao,
    montar: () => ({ titulo: "Um garoto da base pede para treinar com você",
      texto: "Ele tem 17 anos, joga na sua posição e diz que cresceu vendo seus gols. Quer ficar depois do treino aprendendo com você, todos os dias.",
      opcoes: [{ id: "aceitar", rotulo: "Virar o mentor dele", resumo: "Mais cansaço agora. Talvez um herdeiro depois." }, { id: "recusar", rotulo: "Agradecer e recusar", resumo: "Seu tempo continua seu." }] }) },
  { id: "ferias",
    cond: (_p, s) => s.carreira.semana >= SEMANAS_TEMPORADA - 3 && !s.carreira.formacao,
    montar: () => ({ titulo: "Férias: treinar com um preparador ou descansar de verdade",
      texto: "A temporada está acabando. Um preparador famoso oferece um mês de treino particular nas férias. Sua família já reservou a viagem.",
      opcoes: [{ id: "treinar", rotulo: "Treinar nas férias", resumo: "Volta mais forte. O corpo pode reclamar." }, { id: "descansar", rotulo: "Viajar com a família", resumo: "Cabeça e corpo descansados." }] }) },
];
/** Uma grande decisão por vez, até três por temporada, com pelo menos 8 semanas entre elas. */
function semanaDilemas(pacote: PacoteDados, s: Save, eventos: string[]) {
  const c = s.carreira, ab = semanaAbsJogo(c), reg = (c.dilemas ??= { feitos: [], consequencias: [] });
  // consequências que chegaram
  for (const x of reg.consequencias.filter((k) => k.ab <= ab)) consequenciaDilema(pacote, s, x, eventos);
  reg.consequencias = reg.consequencias.filter((k) => k.ab > ab);
  // ninguém respondeu em duas semanas: fica com a opção mais segura
  if (c.dilema && ab - c.dilema.ab >= 2) { const d = c.dilema, r = escolherDilema(pacote, s, d.opcoes[1].id); if (r) eventos.push(`Sem resposta, a decisão foi tomada por você: ${d.opcoes[1].rotulo.toLowerCase()}.`); }
  if (c.dilema || c.fase || c.formacao || c.encerrada) return;
  const nesta = reg.feitos.filter((f) => f.t === c.temporada);
  if (nesta.length >= DILEMAS_POR_TEMPORADA || (reg.ultimo !== undefined && ab - reg.ultimo < 8)) return;
  const rng = rngDe(s, "dilema");
  const candidatos = DILEMAS.filter((d) => !nesta.some((f) => f.id === d.id) && !reg.feitos.some((f) => f.id === d.id && c.temporada - f.t < (INTERVALO_DILEMA[d.id] ?? 1)) && d.cond(pacote, s));
  if (!candidatos.length || !rng.chance(0.4)) return;
  // o que não aconteceu na temporada passada tem preferência (a mesma decisão todo ano cansa)
  const novos = candidatos.filter((x) => !reg.feitos.some((f) => f.id === x.id && f.t === c.temporada - 1));
  const d = rng.pick(novos.length ? novos : candidatos);
  c.dilema = { id: d.id, ab, ...d.montar(pacote, s) };
  eventos.push(`Decisão importante: ${c.dilema.titulo}.`);
}
/** A pessoa decidiu: o que acontece na hora, e o que fica marcado para voltar depois. */
export function escolherDilema(pacote: PacoteDados, s: Save, opcao: string): { titulo: string; texto: string } | undefined {
  const c = s.carreira, d = c.dilema;
  if (!d || !d.opcoes.some((o) => o.id === opcao)) return undefined;
  const reg = (c.dilemas ??= { feitos: [], consequencias: [] }), ab = semanaAbsJogo(c), rng = rngDe(s, "dilema-escolha", d.id, opcao);
  c.dilema = undefined;
  reg.feitos.push({ t: c.temporada, id: d.id, opcao }); reg.ultimo = ab;
  if (reg.feitos.length > 40) reg.feitos.splice(0, reg.feitos.length - 40);
  const depois = (semanas: number) => reg.consequencias.push({ ab: ab + semanas, dilema: d.id, opcao, ...(d.adv ? { adv: d.adv } : {}) });
  const clube = infoClube(pacote, c.clubeId)?.nome ?? "clube";
  let texto = "";
  { // a decisão deixa marca no mental
    const m = MENTAL_DILEMA[`${d.id}:${opcao}`], ex = extrasDe(s.jogador);
    if (m) { for (const [k, v] of Object.entries(m) as [Extra, number][]) ex[k] = clamp(ex[k] + v, 1, 99); s.jogador.ex = ex; }
  }
  switch (`${d.id}:${opcao}`) {
    case "infiltracao:jogar": c.lesao = 0; c.torcida = clamp((c.torcida ?? 50) + 6, 0, 100); c.fama = clamp(c.fama + 2, 0, 100); depois(rng.int(3, 6)); texto = "Você vai para o jogo. A torcida soube e cantou seu nome no aquecimento."; break;
    case "infiltracao:poupar": c.torcida = clamp((c.torcida ?? 50) - 4, 0, 100); c.relTecnico = clamp(c.relTecnico + 3, 0, 100); texto = "Você fica de fora. O técnico entendeu; parte da arquibancada, não."; break;
    case "renovar:renovar": c.anosContrato += 3; c.salario = Math.round(c.salario * 0.9); c.torcida = clamp((c.torcida ?? 50) + 8, 0, 100); c.relTecnico = clamp(c.relTecnico + 4, 0, 100); texto = `Mais três anos no ${clube}. A torcida comemorou a renovação nas redes.`; noticia(s, "clube", `${s.jogador.apelido} renova com o ${clube}`, "Mais três anos de contrato, aceitando ganhar menos para ficar."); break;
    case "renovar:esperar": depois(rng.int(6, 10)); texto = "Você agradece e diz que vai pensar até o fim da temporada. O presidente não sorriu."; break;
    case "festa:ir": c.moral = clamp(c.moral + 6, 0, 100); if (rng.chance(0.4)) depois(1); texto = "A festa foi ótima. O grupo nunca esteve tão unido."; break;
    case "festa:ficar": c.cansaco = clamp(c.cansaco - 8, 0, 100); c.relTecnico = clamp(c.relTecnico + 2, 0, 100); texto = "Noite de sono antes do clássico. No vestiário, alguém fez piada com a sua ausência."; break;
    case "apostas:aceitar": { const v = c.salario * 3; s.casa.saldo += v; depois(rng.int(6, 12)); texto = `Contrato assinado: ${valorBrl(v)} na conta.`; noticia(s, "dinheiro", `${s.jogador.apelido} vira garoto-propaganda de casa de apostas`, "O contrato é um dos maiores do país para um jogador em atividade."); break; }
    case "apostas:recusar": c.fama = clamp(c.fama + 1, 0, 100); midiaDe(s).imprensa = clamp(midiaDe(s).imprensa + 6, 0, 100); texto = "Você recusou. A notícia vazou, e os colunistas elogiaram."; break;
    case "entrevista:falar": c.torcida = clamp((c.torcida ?? 50) + 5, 0, 100); c.relTecnico = clamp(c.relTecnico - 8, 0, 100); depois(rng.int(3, 6)); texto = "A frase virou manchete. Nas redes, a torcida ficou do seu lado."; noticia(s, "polemica", `${s.jogador.apelido} critica o técnico ao vivo`, "Depois do jogo, o jogador disse o que pensa sobre como é usado no time."); break;
    case "entrevista:calar": midiaDe(s).imprensa = clamp(midiaDe(s).imprensa - 3, 0, 100); texto = "Resposta de manual. O repórter ficou sem manchete."; break;
    case "mentor:aceitar": c.cansaco = clamp(c.cansaco + 6, 0, 100); c.moral = clamp(c.moral + 4, 0, 100); depois(rng.int(10, 20)); texto = "Todo dia, depois do treino, mais meia hora com o garoto."; break;
    case "mentor:recusar": texto = "Ele entendeu. Ou disse que entendeu."; break;
    case "ferias:treinar": depois(4); texto = "Mala de treino no lugar da de praia."; break;
    case "ferias:descansar": c.moral = clamp(c.moral + 8, 0, 100); c.cansaco = clamp(c.cansaco - 15, 0, 100); texto = "Viagem com a família. Você volta outra pessoa."; break;
    case "vestiario:capitao": c.relTecnico = clamp(c.relTecnico + 5, 0, 100); c.moral = clamp(c.moral - 3, 0, 100); depois(rng.int(4, 8)); texto = "Você ficou do lado do capitão. Seu amigo saiu do vestiário sem falar com ninguém."; break;
    case "vestiario:amigo": c.relTecnico = clamp(c.relTecnico - 5, 0, 100); c.moral = clamp(c.moral + 3, 0, 100); depois(rng.int(4, 8)); texto = "Você defendeu seu amigo. O capitão te olhou atravessado até o fim do treino."; break;
  }
  registrarMarco(s, { tipo: "marco", texto: `Decidiu: ${d.opcoes.find((o) => o.id === opcao)!.rotulo.toLowerCase()} (${d.titulo.toLowerCase()})` });
  return { titulo: d.titulo, texto };
}
function consequenciaDilema(pacote: PacoteDados, s: Save, x: Consequencia, eventos: string[]) {
  const c = s.carreira, rng = rngDe(s, "consequencia", x.dilema, x.opcao), clube = infoClube(pacote, c.clubeId)?.nome ?? "clube", j = s.jogador;
  const dizer = (bom: boolean, titulo: string, texto: string, tipo: Noticia["tipo"] = bom ? "vida" : "polemica") => { eventos.push(`${bom ? "👍" : "👎"} ${titulo}.`); noticia(s, tipo, titulo, texto); };
  switch (`${x.dilema}:${x.opcao}`) {
    case "infiltracao:jogar":
      if (rng.chance(0.45)) { const sem = rng.int(5, 9); c.lesao = Math.max(c.lesao, sem); dizer(false, "A infiltração cobrou o preço", `O músculo que ${j.apelido} forçou no clássico não aguentou. ${sem} semanas fora.`, "lesao"); }
      else { c.torcida = clamp((c.torcida ?? 50) + 4, 0, 100); dizer(true, "O corpo aguentou", `Semanas depois do clássico, nenhuma sequela. A torcida ainda fala daquele jogo de ${j.apelido} machucado.`); }
      break;
    case "renovar:esperar":
      if (rng.chance(0.5)) { c.fama = clamp(c.fama + 3, 0, 100); c.salario = Math.round(c.salario * 1.2); c.anosContrato += 3; dizer(true, "A espera valeu a pena", `Com outros clubes de olho, o ${clube} voltou com uma proposta 20% maior. ${j.apelido} renovou por mais três anos.`, "clube"); }
      else { c.relTecnico = clamp(c.relTecnico - 10, 0, 100); c.torcida = clamp((c.torcida ?? 50) - 5, 0, 100); dizer(false, "A diretoria não gostou da espera", `No ${clube}, a demora para renovar foi lida como falta de compromisso. O técnico já não conta tanto com ${j.apelido}.`, "clube"); }
      break;
    case "festa:ir": c.relTecnico = clamp(c.relTecnico - 10, 0, 100); c.fama = clamp(c.fama - 2, 0, 100); dizer(false, "Fotos da festa vazaram", `As imagens da festa na véspera do clássico circularam nas redes. O técnico cobrou ${j.apelido} na frente do grupo.`); break;
    case "apostas:aceitar":
      if (rng.chance(0.35)) { c.torcida = clamp((c.torcida ?? 50) - 10, 0, 100); c.fama = clamp(c.fama - 4, 0, 100); dizer(false, "Escândalo de apostas respinga em você", `A empresa que patrocina ${j.apelido} entrou numa investigação. Seu rosto está em todas as reportagens.`); }
      break;
    case "entrevista:falar": if (rng.chance(0.4)) { c.relTecnico = clamp(c.relTecnico - 8, 0, 100); dizer(false, "O técnico respondeu no banco", `Depois das críticas, ${j.apelido} perdeu a vaga em dois treinos seguidos. O recado foi dado.`, "clube"); } else { c.relTecnico = clamp(c.relTecnico + 6, 0, 100); dizer(true, "A conversa resolveu", "Depois da entrevista, você e o técnico conversaram a portas fechadas. Saíram alinhados."); } break;
    case "mentor:aceitar": c.torcida = clamp((c.torcida ?? 50) + 5, 0, 100); c.fama = clamp(c.fama + 2, 0, 100); dizer(true, "O garoto que você ensinou estreou", `O menino da base que treinou com ${j.apelido} estreou no profissional e, na entrevista, dedicou a noite a você.`, "clube"); break;
    case "ferias:treinar": if (rng.chance(0.25)) { c.lesao = Math.max(c.lesao, 2); dizer(false, "Sobrecarga na pré-temporada", "O treino puxado das férias cobrou: um desconforto muscular tira você das primeiras semanas.", "lesao"); } else { for (const k of ["VEL", "RES", "FOR"] as Atributo[]) if (j.at[k] !== undefined) j.at[k] = Math.min(j.pot + 4, j.at[k] + 1.2); dizer(true, "O treino das férias apareceu", "Você voltou mais rápido e mais forte que o resto do elenco."); } break;
    case "vestiario:capitao": c.moral = clamp(c.moral - 4, 0, 100); dizer(false, "A amizade esfriou", "Seu amigo do elenco mal fala com você desde a briga. O vestiário percebeu."); break;
    case "vestiario:amigo": if (rng.chance(0.5)) { c.relTecnico = clamp(c.relTecnico - 6, 0, 100); dizer(false, "O capitão não esqueceu", "Nas conversas com a comissão, o capitão deixou claro que você escolheu um lado."); } else { c.moral = clamp(c.moral + 5, 0, 100); dizer(true, "O vestiário ficou do seu lado", "Com o tempo, o grupo deu razão a você e ao seu amigo. Até o capitão pediu desculpas."); } break;
  }
}

// ------------------------------------------------------------------ enredo da temporada
export interface Enredo { capitulo: string; titulo: string; linha: string }
/** A história da temporada, em uma manchete que muda com ela: a premissa no começo, a briga do meio e a reta final. */
export function enredoDaTemporada(pacote: PacoteDados, s: Save): Enredo | undefined {
  const c = s.carreira, j = s.jogador;
  if (c.fase || c.encerrada || c.mercado?.semClube) return undefined;
  const liga = infoLiga(c.ligaId), clube = infoClube(pacote, c.clubeId)?.nome ?? "clube", ano = ANO_INICIAL + c.temporada;
  const total = nRodadas(c), feitas = Math.max(0, c.semana - SEMANAS_PRE), faltam = total - feitas;
  const tab = ordenar(c.tabela), pos = tab.findIndex((t) => t.clube === c.clubeId) + 1, eu = tab[pos - 1];
  const nome = (id?: string) => (id ? infoClube(pacote, id)?.nome ?? id : "");
  const prox = jogoDaSemana(s), ex = prox && c.historico.some((h) => h.clubeId === prox.adversario && !h.fase) && prox.adversario !== c.clubeId;
  const capitulo = `Temporada ${ano}`;
  // reencontro e clássico da semana sobem para a manchete
  if (ex) return { capitulo, titulo: `Reencontro: ${j.apelido} contra o ${nome(prox!.adversario)}`, linha: "Primeira vez diante do ex-clube. A torcida de lá lembra de você, para o bem ou para o mal." };
  if (c.formacao) return { capitulo, titulo: `Na base do ${clube}`, linha: `${j.idade} anos, sonhando com o profissional. Cada jogo da base é uma vitrine.` };
  if (feitas <= 2) {
    const estreia = c.chegadaClube === c.temporada, copa = !!c.copas?.COP?.clubes.includes(idSelecao(j.nacionalidade));
    return { capitulo, titulo: estreia ? `Primeiro ano no ${clube}` : copa ? `Ano de Copa do Mundo` : `${c.temporada - (c.chegadaClube ?? c.temporada) + 1}º ano no ${clube}`,
      linha: estreia ? "Clube novo, cidade nova, vestiário novo. Os primeiros jogos dizem muito." : copa ? "Quem brilhar na temporada vai para a Copa no fim do ano." : `${liga.curto} começando. A torcida espera mais do que no ano passado.` };
  }
  if (!eu) return undefined;
  const lider = tab[0], vice = tab[1], gapLider = lider.pts - eu.pts, n = tab.length, zona = n - 4;
  if (faltam <= 0) return { capitulo, titulo: pos === 1 ? `Campeão da ${liga.curto}!` : pos > zona ? "A liga acabou na zona de rebaixamento" : `${pos}º lugar na ${liga.curto}`, linha: `A liga terminou com ${eu.pts} pontos. ${pos === 1 ? "A taça é sua." : `O campeão foi o ${nome(lider.clube)}.`} Agora é fechar o ano.` };
  const finalTxt = faltam <= 0 ? `Campanha encerrada: ${feitas} rodadas.` : faltam <= 10 ? `Faltam ${faltam} rodada${faltam === 1 ? "" : "s"}.` : `${feitas} rodadas jogadas.`;
  if (pos === 1) return { capitulo, titulo: faltam <= 10 ? "Reta final: o título está nas suas mãos" : "Na liderança", linha: `${eu.pts - (vice?.pts ?? 0)} ponto${eu.pts - (vice?.pts ?? 0) === 1 ? "" : "s"} à frente do ${nome(vice?.clube)}. ${finalTxt}` };
  if (gapLider <= 6 && pos <= 4) return { capitulo, titulo: "Caça ao líder", linha: `${pos}º lugar, ${gapLider} ponto${gapLider === 1 ? "" : "s"} atrás do ${nome(lider.clube)}. ${finalTxt}` };
  if (pos > zona) { const salvo = tab[zona - 1]; return { capitulo, titulo: "Luta contra o rebaixamento", linha: `${pos}º lugar, ${salvo.pts - eu.pts} ponto${salvo.pts - eu.pts === 1 ? "" : "s"} do ${nome(salvo.clube)}, o primeiro fora da zona. ${finalTxt}` }; }
  if (pos <= 6) return { capitulo, titulo: "Na briga pela vaga continental", linha: `${pos}º lugar na ${liga.curto}. ${finalTxt}` };
  const art = c.stats.gols;
  return { capitulo, titulo: art >= 8 ? `Temporada de ${art} gols` : "Meio da tabela", linha: `${pos}º lugar na ${liga.curto}. ${finalTxt}` };
}

// ------------------------------------------------------------------ Hall da Fama (as carreiras encerradas, neste aparelho)
export interface EntradaHall { id: string; apelido: string; pais: string; posicao: string; dificuldade: string; inicio: number; fim: number; clube: string; clubeId?: string;
  jogos: number; gols: number; assist: number; titulos: number; bolas: number; pontos: number; nivel: string; rostoReal?: string; camisa?: boolean }
/** A linha do Hall da Fama de uma carreira encerrada. */
export function entradaHall(pacote: PacoteDados, s: Save): EntradaHall | undefined {
  const c = s.carreira, d = c.encerrada;
  if (!d) return undefined;
  const t = totaisDaCarreira(c.historico), premios = c.historico.flatMap((h) => h.premios ?? []);
  const ini = c.historico.find((h) => h.jogos && !h.fase)?.ano ?? d.ano;
  return { id: s.semente, apelido: s.jogador.apelido, pais: s.jogador.pais, posicao: s.jogador.posicao, dificuldade: s.dificuldade ?? "lenda", inicio: ini, fim: d.ano,
    clube: d.casa ? infoClube(pacote, d.casa.clubeId)?.nome ?? "" : "", ...(d.casa ? { clubeId: d.casa.clubeId } : {}), jogos: t.jogos, gols: t.gols, assist: t.assist, titulos: t.titulos.length,
    bolas: premios.filter((p) => /^Bola de Ouro/.test(p)).length, pontos: d.pontos ?? 0, nivel: d.nivel.titulo,
    ...((s.jogador.aparencia as { rostoReal?: string } | undefined)?.rostoReal ? { rostoReal: (s.jogador.aparencia as { rostoReal?: string }).rostoReal } : {}), ...(d.casa?.camisa ? { camisa: true } : {}) };
}

/** "da Argentina", "do Brasil", "dos Estados Unidos": o artigo certo para o nome do país/seleção. */
export function daSelecao(nome: string): string {
  const masc = /^(Brasil|Uruguai|Paraguai|Peru|Chile|Equador|México|Canadá|Japão|Senegal|Marrocos|Egito|Catar|Irã|Iraque|Panamá|Haiti|Gabão|Camarões|Congo|Togo|Benim|Mali|Níger|Sudão|Quênia|Vietnã|Líbano|Kuwait|Omã|Bahrein|Iêmen|Afeganistão|Paquistão|Cazaquistão|Uzbequistão|Azerbaijão|Montenegro|País de Gales|Reino Unido|Luxemburgo|Principado)/.test(nome);
  const plural = /^(Estados Unidos|Emirados|Países Baixos|Camarões)/.test(nome);
  const sem = /^(Portugal|Israel|Cuba|Angola|Moçambique|Cabo Verde|Gana|Mônaco|Malta|Chipre|Andorra|San Marino|Honduras|Costa Rica|El Salvador|Trinidad|Jamaica|Singapura|Hong Kong|Taiwan|Timor)/.test(nome);
  return plural ? `dos ${nome}` : sem ? `de ${nome}` : masc ? `do ${nome}` : `da ${nome}`;
}

// ------------------------------------------------------------------ notas dos jornais depois do jogo
export interface NotaJornal { veiculo: string; nota: number; frase: string }
const JORNAIS: { nome: string; ajuste: number; estilo: "seco" | "exigente" | "torcedor" }[] = [
  { nome: "Placar do Dia", ajuste: 0, estilo: "seco" }, { nome: "Diário da Bola", ajuste: -0.5, estilo: "exigente" }, { nome: "Gazeta Torcedora", ajuste: 0.5, estilo: "torcedor" },
];
/** Três jornais dão nota e uma frase sobre a atuação (a nota do jogo, com o temperamento de cada redação). */
export function notasDosJornais(s: Save, p: ResumoPartida): NotaJornal[] | undefined {
  if (!p || p.minutos <= 0 || p.tipo === "base") return undefined;
  const rng = rngDe(s, "jornais", p.nomeCasa, p.nomeFora), ap = s.jogador.apelido;
  const venceu = p.golsCasa !== p.golsFora && ((p.golsCasa > p.golsFora) === (p.idCasa === s.carreira.clubeId));
  return JORNAIS.map((j) => {
    const n = Math.max(2, Math.min(10, Math.round((p.nota + j.ajuste + rng.normal(0, 0.35)) * 2) / 2));
    const feito = p.gols >= 2 ? `${p.gols} gols` : p.gols === 1 ? "o gol" : p.assist ? "a assistência" : "";
    const banda = n >= 8.5 ? 3 : n >= 7 ? 2 : n >= 5.5 ? 1 : 0;
    const frases: Record<typeof j.estilo, string[][]> = {
      seco: [[`Partida para esquecer.`, `Errou o que não podia.`], [`Discreto. ${p.minutos < 60 ? "Pouco tempo em campo." : "Faltou aparecer."}`, `Cumpriu tabela.`], [`Boa atuação${feito ? `, com ${feito}` : ""}.`, `Seguro e participativo.`], [`O melhor em campo${feito ? `: ${feito}` : ""}.`, `Decidiu o jogo.`]],
      exigente: [[`${ap} precisa de muito mais.`, `Não pode jogar assim num clube desse tamanho.`], [`Abaixo do que se espera dele.`, `Pouco para quem ganha o que ele ganha.`], [`Bem${feito ? `, ${feito} salvou a noite` : ""}, mas ainda dá para mais.`, `Correto. Craque mesmo é outra coisa.`], [`Até nós temos que aplaudir.`, `Atuação de gente grande${feito ? `: ${feito}` : ""}.`]],
      torcedor: [[`Dia ruim, acontece com todo mundo.`, `Vai dar a volta por cima.`], [`Lutou${venceu ? ", e o time venceu" : ""}. Merece mais minutos.`, `Esforçado, como sempre.`], [`Que jogador! ${feito ? `${feito[0].toUpperCase()}${feito.slice(1)} para a galera.` : "A torcida gosta."}`, `A torcida gosta do que viu.`], [`Monstro! ${ap} é nosso!`, `Atuação histórica${feito ? `, com ${feito}` : ""}.`]],
    };
    return { veiculo: j.nome, nota: n, frase: rng.pick(frases[j.estilo][banda]) };
  });
}
