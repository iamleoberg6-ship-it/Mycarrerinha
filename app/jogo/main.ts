import { proximasMetas } from "../../src/progresso-conquistas.js";
import { CADEIAS } from "../../src/cadeias-dados.js";
import { preencherPessoa } from "../../src/cadeias.js";
// A semana do jogador: início (criação e ofertas de base), plano da semana, jogo narrado com decisões e resumo.
import { bandeiraSvg } from "../../src/bandeiras";
import { Album, figurinhaArte, type CtxFig, type CapaAlbum } from "../visual/album";
import { cruzar, type GenesFilho } from "../../src/genes";
import { svgFilho, tracosDaMae, tracosDoPai } from "../visual/criancas";
import { xgDoGol, xgDoChute, type Chute, type EventoEst, type TipoEvento } from "../../src/estatisticas-partida";
import { gerarEstatCompleta } from "../../src/estatisticas-completas";
import { escalacaoDaPartida, placarDoJogo } from "../../src/jogo";
import { montarRevista, type EdicaoRevista, type ListaRevista } from "../../src/revista";
import { revistaHtml } from "../visual/revista";
import { estatCompletaHtml } from "../visual/estat-campo";
import { camisaCostas } from "../visual/camisas";
import { kitVisual, calcaoDoClube, meiaoDoClube, numeroCorClube, UNIFORME_CLUBE, UNIFORME_SELECAO } from "../../src/reliquias";
import type { Reliquia } from "../../src/casa";
import pacoteJson from "../../data/pacote-brasil-serie-a-v0.3.json";
import type { PacoteDados } from "../../src/liga";
import { ordenar, type LinhaTabela } from "../../src/liga";
import { COPAS, ehDeSelecao, ufDoClube, NOME_FASE as NOME_FASE_COPA, rotuloJogo, idaDe, copaDoClube, vencedorSerie, type CopaId, type JogoCopa } from "../../src/copas";
import { ATRIBUTOS, GRUPO, type Atributo, type Grupo, type Intensidade } from "../../src/atributos";
import { criarJogador, type EscolhasCriacao } from "../../src/dna";
import { conforto, efeitosDaCasa, imovelAtual, nomeImovel, dinheiro, registrarReliquias, manutencaoMensal, ehDono, vagasGaragem, veiculosDaCasa, podeTerCarro } from "../../src/casa";
import {
  trocaDeCamisa, type LinhaTroca, extrasDe, funcaoDoJogador, pedirFuncao, ACOES, NOME_ESCALACAO, SEMANAS_PRE, SEMANAS_TEMPORADA, clubeCasa, decisaoComemoracao, decisaoPosJogo, clubeDe, concluirSemana, escalacao, forma, jogoDaSemana, adversarioDaSemana, liga, novoJogo,
  ofertasDeBase, ovr, planoPadrao, nRodadas, jogosDaRodada, ehClassico, ligaAtual, semanaAutomatica, categoriaBase, prepararPartida, previaPlano, resolverDecisao, rotuloSemana, campanhasAtuais, salarioLiquido,
  ANO_INICIAL, type ResumoTemporada, type Noticia, type ImgNoticia, type Acao, type DadosCriacao, type Decisao, type Partida, type Plano, type ResultadoDecisao, type ResumoSemana, type Save,
  ofertasDoCaminho, gradeDoClube, escolherNumero, saidasAtuais, agirRelacao, responderSugestao, treinarPosicao, mudarPosicao, familiaridadeDe, melhoresAmigos, semanaAbsJogo, ovrEm,
  migrarSave, tatuar, removerTatuagem, eventoPendente, resolverEvento, padraoDe, alvoDeSeguidores, aceitarPatrocinio, recusarPatrocinio, receitaPatrocinios,
  familiaDe, namoroDe, ctxFamilia, agirFamiliaJogo, perfisDaSemana, curtirPerfil, agirNamoroJogo, agirFilhoJogo, agirExJogo,
  artilheirosDoClube, custoPsicologo, carrosDe, copasDe, jogoCopaDaSemana, diasTravados, escalacaoSelecao, recordesDoJogador, comparativoSelecao, anunciarAposentadoria, desistirAposentadoria, numerosNoClube, type ListaRecorde, concluirJogoDaCopa, chatDe, responderChatJogo, responderCenaJogo, agendaDe, parcasDe, luxoDe, hobbiesDe, estudosDe, responderOcasiaoJogo, churrascoJogo, funcaoParcaJogo, afastarParcaJogo, comprarLuxoJogo, venderLuxoJogo, hobbyJogo, matricularJogo, criarFundacaoJogo, nivelFundacaoJogo, negociosDe, saudeDe, midiaDe, ctxMidia, postarJogo, responderEntrevistaJogo, abrirEmpresaJogo, agirEmpresaJogo, aplicarJogo, responderPropostaNegocio, assessorJogo, equipeJogo, tratarJogo, operarJogo, disputaDePenaltis, decisaoDisputa, placarDisputa, type Disputa, type TipoMarco, reservaNaBase, type ResumoPartida,
} from "../../src/jogo";
import { RNG } from "../../src/rng";
import { vidaDe } from "../../src/vida-npc";
import { acoesDe, parentescoCompleto, idadeDe, rotuloRelacaoFam, NOME_ACAO_FAM, NOME_TRACO, NOME_FASE_IRMAO, NOME_PARENTESCO, MAX_ACOES_FAMILIA, falaSobreVoce, jeitoDe, type AcaoFamilia, type Familiar } from "../../src/familia";
import { NOME_ACAO_FILHO, nomearFilho, acoesFilho, exesDe, acoesEx, NOME_ACAO_EX, TEXTO_FIM, type AcaoFilho, type Filho, type Ex, type AcaoEx } from "../../src/namoro";
import { PROFISSOES, NOME_ETAPA, NOME_ACAO_NAMORO, acoesNamoro, chanceMatch, IDADE_MINIMA_APP, MAX_ACOES_NAMORO, type AcaoNamoro, type Par, type Perfil } from "../../src/namoro";
import { sugerirNomes, pecaSvg, PECAS, FONTES, TAMANHOS, CORES_PALETA, ORDEM_PECAS, DESIGN_PADRAO, type DesignMarca, type PecaMarca } from "../../src/marca-propria";
import { salvarMarcaNegocio, convidarEmbaixador as convidarEmbaixadorJogo } from "../../src/jogo";
import { nomeNoPeito, nomeNaManga, emblemaTouros, coresAtras, corQueAparece, comFilete, type ParteCamisa } from "../visual/peito";
import { MARCA, CLUBE_DA_MARCA, COR_PATROCINIO, NOME_CATEGORIA, NOME_CONTRATO, type ContratoPatrocinio, type OfertaPatrocinio, type TipoContrato } from "../../src/marcas";
import { cartazPatrocinio, logoSvg, simboloMarca , LOGO_E_NOME, fonteDaMarca } from "./poster";
import { svgCorpo, tatuagemPescoco, previaTatuagem, type Kit } from "../visual/corpo";
import { anuncioTransferencia, miniNoticia, capaVideogame, capaDocumentario } from "../visual/cartazes";
import { svgEstadio, aparenciaDoEstadio } from "../visual/estadio";
import { EXTRAS, NOME_EXTRA, DICA_EXTRA } from "../../src/detalhes";
import { funcoesDa, encaixe, estrelasEncaixe } from "../../src/funcoes";
import { svgEscudo } from "../visual/escudos";
import { fotoDoPerfil, svgMulher, PACOTE_MULHERES, roupaDaProfissao } from "../visual/mulheres";
import { rostoParente, rostoAgente } from "../visual/rostos";
/** Arte do casal: o jogador e a parceira lado a lado, com os mesmos retratos do app. */
const casalArte = (s: Save, casal?: { id: string; profissao: string }) => `<div class="casal-arte">${casal ? `<div class="ca-x">${foto(s)}</div><div class="ca-y">${fotoDoPerfil(casal)}</div>` : `<div class="ca-x">${foto(s)}</div>`}</div>`;
import { trofeuSvg } from "../casa/iso";
import { armario, biografia, estatisticasEstimadas, totaisDaCarreira, comCampanhas, clubesDaCarreira, personalidade, estiloDeJogo, pontos, rotuloFama, rotuloTorcida, rotuloTecnico } from "../../src/perfil-jogador";
import { TRACOS, PAISES } from "../../src/dna";
import { DECISOES, FRANQUIAVEIS, MAX_UNIDADES, type DecisaoMes } from "../../src/negocios";
import { patroClubeJogo, chaveCopa } from "../../src/jogo";
import { perfilDaLiga, perfilDaCopa, type PerfilCompeticao, type Nome, type TemporadaEu } from "../../src/competicoes";
import { decidirMesJogo, franquiaJogo, escolherProjeto, veteranosMentores, pedirMentorJogo } from "../../src/jogo";
import { superacaoDe, curvaDoJogador, PROJETOS, metaEtapa, podeEsticar, LIMITE_GANHO, type Projeto } from "../../src/superacao";
import { NOME_CURVA, TEXTO_CURVA } from "../../src/curvas";
import { EMPRESAS, INVEST, CUSTO_ASSESSOR, patrimonioInvestido, type TipoEmpresa, type TipoInvest, type AcaoEmpresa } from "../../src/negocios";
import { corretoraHtml, resumoCorretora, BANCOS, type TelaBolsa } from "./corretora";
import { bolsaDe, comprarAtivo, venderAtivo, aplicarRendaFixa, resgatarRendaFixa, semanaAbsJogo as semanaAbsB } from "../../src/jogo";
import { STAFF, NOME_PARTE, idadeDoCorpo, previsaoAltoNivel, rotuloCorpo, custoEquipe, type Staff, type ParteCorpo } from "../../src/saude";
import { ICONE_ORIGEM, NOME_ORIGEM } from "../../src/agenda";
import { NOME_TOM } from "../../src/conversas";
import { gostosDe, conheceGostos, gravidasDe, estaGravida, NOME_GOSTO, LUGARES, NOME_PEDIDO, quimica, pensamentoDela, acharPar, type Lugar } from "../../src/namoro";
import { NOME_PERFIL, FUNCOES, type FuncaoParca } from "../../src/vida-social";
import { LUXO, MAX_LUXO, HOBBIES, MAX_HOBBIES, CURSOS, NOME_LINGUA, NIVEL_LINGUA, cursosDisponiveis, infoCurso, linguaNativa, DOACAO, NOME_DOACAO, CUSTO_FUNDACAO, type TipoLuxo, type Hobby, type Curso, type Lingua } from "../../src/estilo";
import { POSTS, MAX_POSTS, postsDisponiveis, respostasDaPauta, tituloDaPauta, type TipoPost } from "../../src/midia";
import { valorMercado } from "../../src/mercado";
import { TATUAGENS, TATUAGEM, NOME_AREA, NOME_FISICO, NOME_CASUAL, custoRemocao, visualDe, tatuagemVisivel, type AreaTatuagem, type Fisico, type RoupaCasual } from "../../src/visual";
import { VIDA, ITENS_VIDA, gastosDoMes, imposto, aliquota, fCustoVida, type ItemVida } from "../../src/vida";
import { CAMINHOS, NOME_FASE, caminhosDisponiveis, cidadeDaVarzea, caminhoDe, aceitarConvite, recusarConvite, type Caminho } from "../../src/caminhos";
import { CIDADES_VARZEA, DA_CIDADE } from "../../src/ligas";
import { estrelas as estrelasDoMundo, numeroDe, relacoesDe, rotuloNivel, NOME_ACAO_REL, chanceCamisa, MAX_ACOES_SEMANA, atencao, alternarFavorito, type AcaoRel, type Relacao } from "../../src/relacoes";
import { POSICOES, PODE_JOGAR, semanasParaAprender, afinidade } from "../../src/posicoes";
import { SITUACAO } from "../../src/lances";
import type { LinhaPremio, PremioMundo } from "../../src/premios-mundo";
import { artilheirosDaSelecao } from "../../src/artilheiros";
import { trocasDeTecnicoEm, lesoesDaTemporada } from "../../src/mundo";
import { celebracaoHtml } from "./celebracao";
import { corpoEscudo } from "../visual/escudos";
import { celebracaoVista, numerosDaCarreira, metasNaMira, metasDaTemporada, escolherMeta, escolherDilema, enredoDaTemporada, entradaHall, type EntradaHall } from "../../src/jogo";
import { rostoReal } from "../visual/rostos-reais";
import { NOME_ESTILO, formacaoDoTecnico, vagasNaFormacao, DESC_FORMACAO } from "../../src/tecnicos";
import { infoClube, idClube, idSelecao, mundo, nacionalidadeDe, baseDoClube, nivelDaBase, historicoDe, ondeJoga, rankingDaLiga, statsDaLinha, janelaDoMundo, janelasFeitas, agentesLivres, selecaoDaRodada, selecaoDoMes, type Negocio, type Selecionado } from "../../src/mundo";
import { statsAte } from "../../src/estatisticas";
import type { JogadorNPC } from "../../src/liga";
import { ESTRUTURAS } from "../../src/casa";
import { infoLiga } from "../../src/ligas";
import { titulosDoClube, timeDeTodosOsTempos, plantelDoClube, tecnicoDoClube, recordesHistoricosDoClube, type TitularHistorico, type RecordeNome, type TemporadaUsuario } from "../../src/perfil-clube";
import { culturaBase, NOME_CULTURA, TEXTO_CULTURA, type Cultura } from "../../src/identidade";
import { consultorIniciar, consultorResponder } from "../../src/transferencias";
import { ESPECIALIDADES, NOME_ESP, NOME_DEGRAU, novosConsultores, vagas, pedidoTexto, tabelaMes, valorOferta, eficacia, type Especialidade, type RespostaConsultor, type Oferta } from "../../src/consultores";
import { infoAgente, agenteIniciar, agenteResponder, textoAgente, NOME_PAPEL, NOME_ITEM, negociarItem, pedirAumento, comClausulas, oferecerJogador, aceitar, janelaAberta, mercadoDe, negociar, papelNoClube, pedirParaSair, pedirEmprestimo, podeContratarAgente, proximaJanela, recusar, trocarAgente, JANELAS, NOME_DESTINO, ONDE_DESTINO, type Destino, type PropostaSave } from "../../src/transferencias";
const NOME_PAIS: Record<string, string> = { BRA: "Brasil", ARG: "Argentina", URU: "Uruguai", ESP: "Espanha", POR: "Portugal", ENG: "Inglaterra", ITA: "Itália", GER: "Alemanha", FRA: "França", NED: "Holanda", SEN: "Senegal", JPN: "Japão" };
import { ligasDoAgente, alcanceSoRegional, type TipoAgente } from "../../src/mercado";
import { BANCO, FAMILIA, comissaoDo, perfilAgente, habilidadesDoAgente, type AgenteBanco } from "../../src/agentes-banco";
import type { RespostaAgente } from "../../src/agentes";
import { svgFoto, APARENCIA_PADRAO, CORES_ROUPA, NOMES_ROUPA, CORES_CABELO, NOMES_CABELO_COR, ROSTOS, CABELOS, OLHOS, NARIZES, BOCAS, BARBAS, ACESSORIOS, PIERCINGS, aparenciaCompat, luminancia, type Aparencia } from "../criacao/avatar";
import { acessoriosAtivos, type Marca } from "../../src/marcas";
import { NOME_PAPEL_VEST, NOME_COMP } from "../../src/vestiario";
import { identidade, estiloIdent, seloSvg, faixaComp, bannerComp } from "../visual/torneios";
import { anelNota, repetir, blocoDelta, cartoesEventos, iconesEfeito, corNota, catEvento } from "./visuais";
import { vestiarioDe, albumDe, figurinhaDePatrocinio, camisasDoClube } from "../../src/clube-vivo";
import { fmtMil } from "../../src/camisas";
import { perfilCidade, NOME_CLIMA, inverno } from "../../src/cidades";
import { temOlheiro, rotuloPotencial, disputaNaPosicao } from "../../src/base-olheiro";
import { VAGAS_433 } from "../../src/partida";
import { paiTreinador } from "../../src/familia";
import { NOME_RARIDADE, NOME_TIPO_FIG, type Figurinha } from "../../src/figurinhas";
import { svgComodo } from "../casa/iso";
import { valorBrl, valorEur, numBrl, numEur, simboloAtual, definirMoeda, moedaSugerida, MOEDAS, curtoBrl, curtoEur } from "../../src/moeda.js";
import { botaoAjuda, tour, tourFeito, abrirAjuda } from "../visual/guia";
import { TOUR_JOGADOR, AJUDA_JOGADOR, AJUDA_INICIO } from "../visual/guia-textos";
import { criarAgendador, chaveNuvem, listarNuvem, lerDaNuvem, apagarDaNuvem, nuvemDisponivel } from "../nuvem";
import { instalarIcones } from "../visual/icones";
import { aplicarTema } from "../visual/tema";
instalarIcones();

const pacote = pacoteJson as unknown as PacoteDados;
void liga;
const nomeDe = (id: string) => infoClube(pacote, id).nome;
/** Nome de jogador e de clube clicáveis: abrem o perfil. */
const linkJogador = (nome: string, texto: string = nome) => `<button class="nome-hist" data-hist="${esc(nome)}">${esc(texto)}</button>`;
const linkClube = (id: string, texto?: string) => `<button class="nome-hist" data-perfil-clube="${id}">${esc(texto ?? nomeDe(id))}</button>`;
const CHAVE_SAVE = "mycarrerinha:save", CHAVE_JOGADOR = "mycarrerinha:jogador", CHAVE_PLANO = "mycarrerinha:plano";
const ler = <T>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(k) ?? "null") as T | null; } catch { return null; } };
const gravar = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } };
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const NOME_POS: Record<string, string> = { ZAG: "Zagueiro", LAT: "Lateral", VOL: "Volante", MEI: "Meia", PON: "Ponta", ATA: "Centroavante" };
const NOME_AT: Record<Atributo, string> = { VEL: "Velocidade", RES: "Resistência", FOR: "Força", PAS: "Passe", CRU: "Cruzamento", DRI: "Drible", FIN: "Finalização", CAB: "Cabeceio", MAR: "Marcação", VIS: "Visão", POS: "Posicionamento", COM: "Compostura" };
const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex"], FIM_SEMANA = ["Sáb", "Dom"];

let save: Save | null = ler<Save>(CHAVE_SAVE);
if (save && migrarSave(pacote, save)) gravar(CHAVE_SAVE, save);
// aparência criada no estilo de arte que foi desfeito: volta para o formato do boneco atual
if (save && (save.jogador.aparencia as { v?: number } | undefined)?.v === 2) { save.jogador.aparencia = aparenciaCompat(save.jogador.aparencia); gravar(CHAVE_SAVE, save); }
if (save) registrarReliquias(save.casa);
let plano: Plano = ler<Plano>(CHAVE_PLANO) ?? planoPadrao();
let aba: "semana" | "carreira" | "pessoas" | "mercado" | "vida" | "imprensa" = "semana";
let semanaSub: "jogo" | "treino" | "tempo" = "jogo";
/** semana em que as sub-abas foram vistas pela última vez: cada semana nova volta ao começo de cada aba */
let ultimaSemanaVista = -1;
let verOpcoes = false;
let msgNumero: { texto: string; ok: boolean } | undefined, numeroVisto: number | undefined;
let moedaEscolhida: string | undefined, caminhoSel: Caminho = "base", cidadeSel: string | undefined, msgConvite: { texto: string; ok: boolean } | undefined;
let msgRel: { texto: string; ok: boolean } | undefined, msgPos: { texto: string; ok: boolean } | undefined;
let msgMercado: { texto: string; ok: boolean } | undefined;
/** Cópia na conta Claude (além do navegador): o save completo, por carreira. */
let nuvemStatus: { ok: boolean; quando: number } | undefined;
const pacoteSave = () => JSON.stringify({ app: "mycarrerinha", v: 1, salvoEm: new Date().toISOString(), save, plano, jogador: ler(CHAVE_JOGADOR) });
const nuvem = criarAgendador(() => save ? { chave: chaveNuvem("car", save.semente), modo: "jogador", json: pacoteSave(), rotulo: `${save.jogador.apelido} · ${nomeDe(save.carreira.clubeId)} · ${ANO_INICIAL + save.carreira.temporada}` } : null,
  (ok, quando) => { nuvemStatus = { ok, quando }; const el = document.getElementById("statusNuvem"); if (el) el.textContent = textoNuvem(); });
const textoNuvem = () => !nuvemStatus ? "Cópia na sua conta: aguardando o primeiro envio." : nuvemStatus.ok ? `Cópia na sua conta salva às ${new Date(nuvemStatus.quando).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}.` : "Não deu para salvar na sua conta agora (fora do Claude ou sem conexão). O save no navegador continua valendo.";
const salvar = () => { if (save) gravar(CHAVE_SAVE, save); gravar(CHAVE_PLANO, plano); nuvem.agendar(); };

// ------------------------------------------------------------------ peças visuais
function cores(id: string): string[] { return clubeCasa(pacote, id).cores; }
/** Cor mais escura (fator 0–1 do original): para o fundo do perfil não brigar com o rosto. */
function escurecer(hex: string, f: number): string {
  const c = /^#[0-9a-f]{6}$/i.test(hex) ? hex : "#2C3E50";
  return "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, "0")).join("");
}
function escudo(id: string): string {
  // seleção: a bandeira do país no lugar do escudo
  if (id.startsWith("NAT-")) return bandeiraSvg(id.slice(4));
  const [a, b] = cores(id);
  return svgEscudo(idClube(id), a, b, infoClube(pacote, id)?.nome);
}
/** Uniforme do clube (cores e padrão) com a chuteira do patrocinador de material esportivo, se houver. */
/** Ícone da marca dona do clube, grande no meio do peito (sem o nome, como nas camisas de verdade). */
function patrocinioDoClube(clubeId: string): string | undefined {
  const id = idClube(clubeId), m = MARCA[CLUBE_DA_MARCA[id] ?? ""];
  if (!m) return undefined;
  if (m.id === "redboi") return emblemaTouros(m.cores[1], m.cores[2]);
  return nomeNoPeito(m.nome, COR_PATROCINIO[id] ?? "#FFFFFF");
}
const claroHex = (c: string) => { const n = parseInt(c.replace("#", "").padEnd(6, "0").slice(0, 6), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6; };
function kitDe(s: Save, clubeId = s.carreira.clubeId): Kit {
  const us = UNIFORME_SELECAO[clubeId];
  if (us) {
    // seleção: a camisa, o calção e o meião do país; o escudo é a bandeira
    const info = infoClube(pacote, clubeId);
    return { cor1: us.cores[0], cor2: us.cores[1], escudo: { chave: clubeId, nome: info?.nome ?? "", cores: us.cores }, calcao: us.calcao, meiao: us.meiao, padrao: us.padrao, numero: s.jogador.numero, numeroCor: numeroCorClube(clubeId) } as Kit;
  }
  const info = infoClube(pacote, clubeId), [a0, b0] = info.cores, u = UNIFORME_CLUBE[clubeId];
  const [a, b] = u ? u.cores : [a0, b0];
  const mat = (s.carreira.patrocinios ?? []).map((k) => MARCA[k.marca]).find((m) => m?.categoria === "material");
  const ch = mat?.chuteira ?? (mat ? [mat.cores[0] === "#FFFFFF" ? mat.cores[1] : mat.cores[0], mat.cores[1] === mat.cores[0] ? "#FFFFFF" : mat.cores[1], mat.cores[2]] : undefined);
  const pm = patroClubeJogo(pacote, s, clubeId), mm = pm.master && MARCA[pm.master.marca], fm = pm.fornecedor && MARCA[pm.fornecedor.marca], gm = pm.manga && MARCA[pm.manga.marca];
  const contraste = claroHex(a) ? "#111111" : "#FFFFFF", padrao = u?.padrao ?? info.padrao, b2 = b ?? "#FFFFFF";
  // cada marca na cor que aparece sobre o tecido de trás (camisa branca não recebe marca branca; listras ganham filete)
  const atras = (parte: ParteCamisa) => coresAtras(padrao, a, b2, u?.faixas, parte);
  const cm = mm && mm.id !== "redboi" ? corQueAparece(atras("peito"), [COR_PATROCINIO[idClube(clubeId)], contraste, b2, ...mm.cores]) : undefined;
  const cf = fm ? corQueAparece(atras("alto"), [contraste, b2, ...fm.cores]) : undefined, cg = gm ? corQueAparece(atras("manga"), [contraste, b2, ...gm.cores]) : undefined;
  const peito = mm ? (mm.id === "redboi" ? emblemaTouros(mm.cores[1], mm.cores[2]) : nomeNoPeito(mm.nome, cm!.cor, cm!.filete, fonteDaMarca(mm))) : undefined;
  return { patrocinio: peito, fornecedor: fm ? comFilete(simboloMarca(fm, cf!.cor, a), cf!.filete) : undefined, manga: gm ? comFilete(simboloMarca(gm, cg!.cor, a), cg!.filete) : undefined, ...(gm && LOGO_E_NOME.has(gm.id) ? { mangaNome: nomeNaManga(gm.nome, cg!.cor, cg!.filete, fonteDaMarca(gm)) } : {}), cor1: a, cor2: b ?? "#FFFFFF", faixas: u?.faixas, escudo: { chave: idClube(clubeId), nome: info.nome, cores: u?.escudo ?? [a0, b0] }, numeroCor: numeroCorClube(clubeId), calcao: calcaoDoClube(clubeId), meiao: meiaoDoClube(clubeId), padrao: u?.padrao ?? info.padrao, numero: s.jogador.numero, fonte: clubeId, chuteira: ch ? [ch[0], ch[1]] : undefined, marcaChuteira: mat && ch ? { simbolo: mat.simbolo, cor: ch[2] } : undefined };
}
/** Aparência com os acessórios dos patrocinadores (óculos e fone) por cima. */
function apDe(s: Save, forcar?: Marca): Aparencia {
  const ap: Aparencia = { ...APARENCIA_PADRAO, ...((s.jogador.aparencia as Partial<Aparencia>) ?? {}) };
  const ac = visualDe(s.jogador).semAcessorioPatro && !forcar ? {} : acessoriosAtivos(s.carreira.patrocinios);
  if (forcar?.acessorio) (ac as Record<string, unknown>)[forcar.acessorio.tipo] = forcar.acessorio;
  const o = ac.oculos, f = ac.fone;
  ap.oculosSol = o?.tipo === "oculos" ? { modelo: o.modelo, armacao: o.armacao, lente: o.lente } : null;
  ap.fone = f?.tipo === "fone" ? { cor: f.cor, detalhe: f.detalhe } : null;
  // boné e blusão de marca: liberados pelo patrocínio, usados só se o jogador escolher (no cartaz da campanha, a marca aparece)
  const v = visualDe(s.jogador), ganhas = roupasLiberadas(s);
  const daCampanha = forcar && (forcar.categoria === "material" || forcar.categoria === "energetico") ? forcar : undefined;
  const bone = daCampanha ?? (v.bonePatro && ganhas.some((m) => m.id === v.bonePatro) ? MARCA[v.bonePatro] : undefined);
  const blusao = daCampanha ?? (v.blusaoPatro && ganhas.some((m) => m.id === v.blusaoPatro) ? MARCA[v.blusaoPatro] : undefined);
  ap.bonePatro = bone ? { cor: bone.cores[0], aba: corAba(bone), logo: simboloMarca(bone, bone.cores[1], bone.cores[0]) } : null;
  ap.blusaoPatro = blusao ? { cor: blusao.cores[0], detalhe: blusao.cores[1], logo: simboloMarca(blusao, blusao.cores[1], blusao.cores[0]) } : null;
  return ap;
}
/** Marcas de material esportivo e de energético que já liberaram boné e blusão (fica guardado para sempre). */
function roupasLiberadas(s: Save): Marca[] {
  const v = visualDe(s.jogador) as ReturnType<typeof visualDe>, ids = new Set(v.roupasGanhas ?? []);
  for (const k of s.carreira.patrocinios ?? []) { const m = MARCA[k.marca]; if (m && (m.categoria === "material" || m.categoria === "energetico")) ids.add(m.id); }
  if (ids.size !== (v.roupasGanhas ?? []).length) v.roupasGanhas = [...ids];
  return [...ids].map((id) => MARCA[id]).filter(Boolean);
}
/** Escolha de boné ou blusão de marca (Não usar + uma opção por marca liberada). */
function chipsRoupaPatro(s: Save, campo: "bonePatro" | "blusaoPatro", nome: string): string {
  const ms = roupasLiberadas(s), atual = visualDe(s.jogador)[campo] ?? "";
  if (!ms.length) return "";
  return `<div class="chips" style="flex-wrap:wrap">${[["", "Sem " + nome.toLowerCase()], ...ms.map((m) => [m.id, `${nome} ${m.nome}`])].map(([k, n]) => `<button class="chip${atual === k ? " ativo" : ""}" data-vis="${campo}" data-val="${esc(k)}">${esc(n)}</button>`).join("")}</div>`;
}
/** Aba do boné: a segunda cor da marca, a não ser que suma contra a copa. */
const corAba = (m: Marca) => (m.cores[1].toLowerCase() === m.cores[0].toLowerCase() ? m.cores[2] : m.cores[2] === "#FFFFFF" ? m.cores[0] : m.cores[1]);
function relogioDe(s: Save) {
  const r = visualDe(s.jogador).semAcessorioPatro ? undefined : acessoriosAtivos(s.carreira.patrocinios).relogio;
  return r?.tipo === "relogio" ? { pulseira: r.pulseira, mostrador: r.mostrador } : null;
}
function corpoDe(s: Save, traje: "jogo" | "casual", clubeId?: string): string {
  return svgCorpo({ aparencia: s.jogador.aparencia ? apDe(s) : null, visual: visualDe(s.jogador), alturaCm: s.jogador.alturaCm, traje, kit: kitDe(s, clubeId), relogio: relogioDe(s) });
}
function capaDe(s: Save, edicao: number, clube: string, regional: boolean): string {
  return capaVideogame({ edicao, jogador: s.jogador.apelido, numero: s.jogador.numero, cores: infoClube(pacote, clube)?.cores ?? ["#0B7A3B", "#F5C400"], corpoSvg: corpoDe(s, "jogo", clube), ...(regional ? { edicaoDe: NOME_PAIS[s.jogador.pais] ?? "Brasil" } : {}) });
}
const ESTILOS_CAMISA = new Set(["lisa", "listrasV", "listrasVG", "listrasH", "faixa", "faixaH", "diagonais"]);
/** O padrão da camisa do clube (listras, faixa...) para a foto realista. */
const estiloDoClube = (id: string) => { const p = infoClube(pacote, idClube(id))?.padrao ?? "lisa"; return (ESTILOS_CAMISA.has(p) ? p : "lisa") as "lisa"; };
/** O escudo do clube para o peito da camisa (a seleção usa a bandeira). */
const escudoNoPeito = (id: string) => { if (id.startsWith("NAT-")) return ""; const [a, b] = cores(id); return corpoEscudo(idClube(id), a, b, infoClube(pacote, id)?.nome); };
function foto(s: Save): string {
  const [a, b] = cores(s.carreira.clubeId);
  const ap = { ...APARENCIA_PADRAO, ...((s.jogador.aparencia as Partial<Aparencia>) ?? {}) };
  // o fundo é o do clube: as cores dele, escurecidas para o rosto continuar em destaque
  return svgFoto({ aparencia: ap, fundo: [escurecer(a, 0.55), a], camisa: { cor1: a.toUpperCase() === "#FFFFFF" ? "#F4F4F2" : a, cor2: b ?? "#111111", estilo: estiloDoClube(s.carreira.clubeId), fonte: s.carreira.clubeId }, escudo: escudoNoPeito(s.carreira.clubeId), numero: s.jogador.numero, traje: "jogo", pescoco: tatuagemPescoco(visualDe(s.jogador).tatuagens.pescoco) });
}
/** Rosto de um personagem do jogo (rival, companheiro), sorteado pelo nome: sempre o mesmo para o mesmo nome. */
function fotoNpc(nome: string, clubeId: string, idade = 25): string {
  let h = 2166136261; for (const ch of nome) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const pick = <T,>(l: readonly T[], k: number) => l[(h >>> k) % l.length];
  const [a, b] = cores(clubeId);
  const ap: Aparencia = { ...APARENCIA_PADRAO, pele: (h >>> 3) % 8, rosto: pick(["oval", "redondo", "quadrado", "longo", "largo", "diamante"] as const, 5),
    cabelo: pick(["raspado", "curto", "degrade", "topete", "ondulado", "cacheado", "crespo", "blackpower", "trancas", "undercut", "careca", "moicano"] as const, 7),
    corCabelo: (h >>> 11) % 5, olhos: (h >>> 13) % 4, nariz: pick(["reto", "pequeno", "largo", "achatado", "aquilino", "batata"] as const, 9),
    boca: pick(["neutra", "sorriso", "lado", "fina", "cheia"] as const, 15), barba: idade < 21 ? "nenhuma" : pick(["nenhuma", "sombra", "rala", "cavanhaque", "curta", "cheia", "bigode"] as const, 17) };
  return svgFoto({ aparencia: ap, camisa: { cor1: a.toUpperCase() === "#FFFFFF" ? "#F4F4F2" : a, cor2: b ?? "#111111", estilo: "lisa", fonte: clubeId }, numero: String(((h >>> 19) % 30) + 2), traje: "jogo" });
}
const ICO_GOSTO: Record<string, string> = { praia: "🏖️", balada: "🪩", cinema: "🎬", futebol: "⚽", viagem: "✈️", comida: "🍝", musica: "🎤", natureza: "🥾", moda: "🛍️", games: "🎮" };
const ICO_COMP: Record<string, string> = { parceiro: "🤝", invejoso: "😒", mentor: "🧓", pupilo: "🧒" };
const humor = (rel: number) => (rel >= 70 ? "😄" : rel >= 45 ? "🙂" : rel >= 30 ? "😐" : "😠");
const barra = (nome: string, v: number, max = 100, cor?: string, txt?: string) =>
  `<div class="barra"><span>${nome}</span><b>${txt ?? Math.round(v)}</b><i style="--v:${Math.max(0, Math.min(100, (100 * v) / max))}%${cor ? `;--c:${cor}` : ""}"></i></div>`;
/** Cor do atributo como nos jogos de gestão: verde alto, amarelo médio, laranja baixo. */
const corAt = (v: number) => (v >= 80 ? "#5FD18B" : v >= 70 ? "#B5DB5E" : v >= 60 ? "#F2C14E" : v >= 50 ? "#F2954E" : "#F06A5A");
const estrelas = (n: number) => `<span class="estrelas" aria-label="${n} de 5">${"★".repeat(n)}${'<span style="opacity:.25">' + "★".repeat(5 - n) + "</span>"}</span>`;
const sinal = (v: number, casas = 0) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(casas)}`;

// ------------------------------------------------------------------ telas
function render() {
  definirMoeda(save?.moeda);
  const app = $("app");
  aplicarTema(save ? (UNIFORME_CLUBE[save.carreira.clubeId]?.cores ?? infoClube(pacote, save.carreira.clubeId)?.cores) : undefined);
  if (!save) {
    const dados = ler<DadosCriacao>(CHAVE_JOGADOR);
    app.innerHTML = dados?.resultado ? telaOfertas(dados) : telaInicio();
    return;
  }
  const semAbs = semanaAbsJogo(save.carreira);
  if (semAbs !== ultimaSemanaVista) { ultimaSemanaVista = semAbs; subJogador = "atributos"; subVida = "agenda"; vistaMercado = "eu"; subTabela = "classificacao"; semanaSub = "jogo"; }
  app.innerHTML = save.carreira.encerrada ? telaDespedida(save) : telaSemana(save);
  // primeira vez no jogo: o tour pela tela da semana
  if (!save.carreira.encerrada && aba === "semana" && !tourFeito("jogador") && !document.querySelector("dialog[open]")) setTimeout(() => { if (!document.querySelector("dialog[open]") && document.querySelector(".card-jogador")) tour("jogador", TOUR_JOGADOR); }, 500);
  // sub-abas que rolam: a escolhida fica à vista
  const rol = document.querySelector<HTMLElement>(".sub-abas.rolar"), at = rol?.querySelector<HTMLElement>(".ativo");
  if (rol && at) rol.scrollLeft = Math.max(0, at.offsetLeft - rol.offsetLeft - 16);
}

function telaInicio(): string {
  return `<header class="marca"><strong>Mycarrerinha</strong><span>Carreira</span>${botaoAjuda()}</header>
    <h1>Sua carreira começa na base, na várzea ou nos EUA.</h1>
    <p class="sub" style="font-size:16px">Crie o jogador, escolha por onde começar e jogue semana a semana: treino, descanso, família, redes, o jogo de domingo e a casa que você vai montando com o salário.</p>
    <a class="botao grande" href="criacao.html">Criar meu jogador</a>
    <a class="botao sec" href="tecnico.html">Começar como técnico</a>
    <button class="botao sec" data-acao="exemplo">Começar com um jogador de exemplo</button>
    <button class="botao sec" data-acao="carregar-save">Carregar um save</button><p id="avisoSave" class="sub aviso-save" role="status"></p>`;
}

function telaOfertas(d: DadosCriacao): string {
  const r = d.resultado, disp = caminhosDisponiveis(r.escolhas.pais, r.escolhas.familia, r.potencial);
  if (!disp.includes(caminhoSel)) caminhoSel = "base";
  const moedaAgora = moedaEscolhida ?? moedaSugerida(caminhoSel);
  definirMoeda(moedaAgora);
  const cidade = cidadeSel ?? cidadeDaVarzea(pacote, d.clube);
  const of = ofertasDoCaminho(pacote, d, caminhoSel, cidade);
  const titulo = caminhoSel === "base" ? "Três clubes querem você na base." : caminhoSel === "varzea" ? `Três times da várzea ${DA_CIDADE[cidade]} querem você.` : caminhoSel === "eua_academia" ? "Três academias da liga americana abrem as portas." : caminhoSel === "academia_elite" ? "Três categorias de base de elite querem você." : caminhoSel === "peneira_exterior" ? "Três clubes estrangeiros chamam para peneira." : caminhoSel === "japao_universidade" ? "Três colégios japoneses aceitam você." : "Três colégios nos EUA aceitam você.";
  return `<header class="marca"><strong>Mycarrerinha</strong><span>Primeira decisão</span></header>
    <p class="rotulo">${esc(r.escolhas.nome)} · ${NOME_POS[r.escolhas.posicao]} · OVR ${r.ovr}</p>
    <p class="rotulo" style="margin-top:6px">Moeda da carreira</p><div class="chips" style="flex-wrap:wrap;margin-bottom:6px">${(Object.keys(MOEDAS) as (keyof typeof MOEDAS)[]).map((k) => `<button class="chip${moedaAgora === k ? " ativo" : ""}" data-moeda="${k}">${MOEDAS[k].simbolo} ${MOEDAS[k].curto}</button>`).join("")}</div>
    ${disp.length > 1 ? `<p class="rotulo" style="margin-top:6px">Por onde começar</p><div class="caminhos">${disp.map((k) => `<button class="caminho${caminhoSel === k ? " ativo" : ""}" data-caminho="${k}"><b>${esc(CAMINHOS[k].nome)}</b><small>Começa aos ${CAMINHOS[k].idade}</small></button>`).join("")}</div>
      <p class="sub">${esc(CAMINHOS[caminhoSel].texto)}</p>` : ""}
    ${caminhoSel === "varzea" ? `<div class="chips" style="flex-wrap:wrap;margin-bottom:8px">${Object.entries(CIDADES_VARZEA).map(([k, n]) => `<button class="chip${k === cidade ? " ativo" : ""}" data-cidade="${k}">${esc(n)}</button>`).join("")}</div>` : ""}
    <h1>${esc(titulo)}</h1>
    ${caminhoSel === "base" ? `<p class="sub">A estrutura do clube decide onde você mora. A fila na posição e a cultura do clube decidem quando você chega ao profissional.</p>` : ""}
    <div class="ofertas">${of.map((o) => `<div class="oferta" style="--c1:${o.cores[0].toUpperCase() === "#FFFFFF" ? o.cores[1] : o.cores[0]}"><div class="faixa"></div><div class="corpo">
      <div style="display:flex;gap:10px;align-items:center">${escudo(o.clubeId)}<h2>${esc(o.nome)}</h2></div>
      <p class="sub">${esc(o.texto)}</p>
      <div class="linha-info"><span>Estrutura ${estrelas(o.estrutura)} ${o.nomeEstrutura.toLowerCase()}</span><span>Força do elenco <b>${o.forca}</b></span><span>Na sua posição: <b>${o.fila}</b> no elenco${caminhoSel === "base" ? " profissional" : ""}</span>${caminhoSel === "base" ? `<span>Base: <b>${esc(o.nomeCultura.toLowerCase())}</b></span>` : ""}</div>
      <p class="sub">Moradia: ${esc(o.moradia)}</p>
      <button class="botao" data-assinar="${o.clubeId}">${caminhoSel === "base" ? `Assinar com o ${esc(o.apelido)}` : caminhoSel === "varzea" ? `Jogar no ${esc(o.nome)}` : caminhoSel === "eua_academia" || caminhoSel === "academia_elite" ? `Ir para a academia` : caminhoSel === "peneira_exterior" ? `Fazer a peneira no ${esc(o.apelido)}` : `Estudar no ${esc(o.nome)}`}</button></div></div>`).join("")}</div>
    <a class="botao sec" href="criacao.html" style="width:100%;margin-top:8px">Criar outro jogador</a>`;
}

/** Id da competição a partir do nome guardado no resumo da partida (copas) ou da liga. */
function compPorNome(nome?: string): string {
  const k = (Object.keys(COPAS) as CopaId[]).find((x) => COPAS[x].nome === nome || COPAS[x].curto === nome);
  return k ?? (save ? infoLiga(save.carreira.ligaId).id : "BRA1");
}
function telaSemana(s: Save): string {
  const c = s.carreira, j = s.jogador, clube = clubeDe(ligaAtual(pacote, s), c.clubeId), jogo = jogoDaSemana(s);
  const nProp = mercadoDe(c).propostas.length, jan = janelaAberta(c);
  const prev = previaPlano(s, plano), escPrev = escalacao(pacote, s, prev.cansaco);
  const pos = ordenar(c.tabela).findIndex((t) => t.clube === c.clubeId) + 1;
  const tagCls = escPrev === "titular" ? "titular" : escPrev === "banco" || escPrev === "base" ? "banco" : escPrev === "semJogo" ? "" : "ruim";
  // quarta-feira: jogo da copa continental
  copasDe(pacote, s);
  const jc = jogoCopaDaSemana(pacote, s), travados = diasTravados(s);
  const prevQ = jc ? previaPlano(s, { ...plano, acoes: plano.acoes.slice(0, 2) }) : undefined, natJ = !!jc && ehDeSelecao(jc.copa.id), meuJ = natJ ? idSelecao(j.nacionalidade) : c.clubeId;
  const escQ = jc ? (natJ ? escalacaoSelecao(pacote, s, prevQ!.cansaco) : escalacao(pacote, s, prevQ!.cansaco, true)) : undefined;
  const copaHtml = jc ? (() => {
    const j0 = jc.jogo, ida = idaDe(jc.copa, j0), cls = escQ === "titular" ? "titular" : escQ === "banco" ? "banco" : "ruim";
    return `<p class="rotulo dia-jogo">${faixaComp(jc.copa.id, natJ ? `Convocado · ${linkClube(meuJ)} · ${jc.jogo.fase === "eliminatorias" ? "Eliminatórias" : jc.jogo.fase === "amistoso" ? "Amistoso" : esc(COPAS[jc.copa.id].nome)}` : `Quarta · ${esc(COPAS[jc.copa.id].nome)}`)}</p><div class="confronto"><div class="time">${escudo(j0.casa)}<span>${linkClube(j0.casa)}</span></div><span class="vs">×</span><div class="time dir"><span>${linkClube(j0.fora)}</span>${escudo(j0.fora)}</div></div>
      <div class="linha-info"><span>${j0.neutro ? "Campo neutro" : j0.casa === meuJ ? "Em casa" : "Fora de casa"}</span><span>${esc(rotuloJogo(j0))}</span>${ida ? `<span>Ida: ${linkClube(ida.casa)} <b>${ida.gc} × ${ida.gf}</b> ${linkClube(ida.fora)}</span>` : ""}</div>
      <div><span class="tag ${cls}">Previsão: ${NOME_ESCALACAO[escQ!].toLowerCase()}</span></div>${jogo ? `<p class="rotulo dia-jogo" style="margin-top:10px">${faixaComp(infoLiga(c.ligaId).id, `Domingo · ${esc(infoLiga(c.ligaId).curto)}`)}</p>` : ""}`;
  })() : (() => {
    const m = c.meioSemana;
    if (!m || m.semana !== c.semana) return "";
    const q = m.resumo;
    return `<p class="rotulo dia-jogo">${faixaComp(compPorNome(q.competicao), `Quarta · ${esc(q.competicao ?? "Copa")} · encerrado`)}</p><p style="margin:2px 0 8px;font-size:15px"><b>${esc(q.nomeCasa)} ${q.golsCasa} × ${q.golsFora} ${esc(q.nomeFora)}</b>${q.minutos > 0 ? ` <span class="sub">· nota ${q.nota.toFixed(1)}</span>` : ""}${q.penaltis ? ` <span class="sub">· ${esc(q.penaltis)} nos pênaltis</span>` : ""}</p><p class="rotulo dia-jogo">${faixaComp(infoLiga(c.ligaId).id, `Domingo · ${esc(infoLiga(c.ligaId).curto)}`)}</p>`;
  })();
  const jogoHtml = jogo && !c.mercado?.semClube ? `${copaHtml ? "" : `<p class="rotulo dia-jogo">${faixaComp(c.formacao && !c.fase ? "BASE" : infoLiga(c.ligaId).id, `${esc(infoLiga(c.ligaId).curto)} · rodada ${jogo.rodada + 1}`)}</p>`}<div class="confronto"><div class="time">${escudo(jogo.casa)}<span>${linkClube(jogo.casa)}</span></div><span class="vs">×</span><div class="time dir"><span>${linkClube(jogo.fora)}</span>${escudo(jogo.fora)}</div></div>
      <div class="linha-info"><span>${jogo.souCasa ? "Em casa" : "Fora de casa"}</span><span>${esc(infoLiga(c.ligaId).curto)} · rodada <b>${jogo.rodada + 1}</b> de ${nRodadas(c)}</span><span>${linkClube(c.clubeId)} em <b>${pos || "–"}º</b></span></div>`
    : c.mercado?.semClube ? `<p class="sub"><b style="color:var(--ouro)">Sem clube.</b> Você treina por conta própria e não joga. As propostas chegam no Mercado; o agente pode te oferecer aos clubes.</p>`
    : c.semana >= SEMANAS_PRE + nRodadas(c) && c.copas?.MUN?.clubes.includes(c.clubeId) ? (jc ? "" : `<p class="sub">Semana do Mundial de Clubes.</p>`)
    : c.semana < SEMANAS_PRE ? `<p class="sub">Pré-temporada: sem jogo oficial. Semana de treino forte para chegar bem na estreia.</p>` : `<p class="sub">A ${esc(infoLiga(c.ligaId).curto)} já terminou. Semana de treino até o fim do calendário.</p>`;
  const previsao = escPrev === "semJogo" || (!jogo && c.semana >= SEMANAS_PRE) ? "" : `<div><span class="tag ${tagCls}">${escPrev === "base" ? `Jogo da base (${categoriaBase(j.idade)})${reservaNaBase(pacote, s, prev.cansaco) ? " · reserva" : " · titular"}` : `Previsão: ${NOME_ESCALACAO[escPrev].toLowerCase()}`}</span></div>`;
  const focos: [Grupo, string][] = [["fisico", "Físico"], ["tecnico", "Técnico"], ["tatico", "Tático"]];
  const ints: [Intensidade, string][] = [["leve", "Leve"], ["normal", "Normal"], ["alta", "Puxado"]];
  const acoesDisp = (Object.keys(ACOES) as Acao[]).filter((a) => a !== "video" || jogo);
  const conquistasHtml = cardEnredo(s) + cardConquista(s), miraHtml = cardMetas(s) + cardNaMira(s);
  const pend = [cardDilema(s), ...cardsEmpresario(s), cardAnuncio(s), cardPatrocinio(s), cardEvento(s), cardAgenda(s), cardNumero(s), cardConvites(s), cardSugestao(s), cardNegocioMidia(s), nProp ? `<button class="painel aviso-mercado" data-aba="mercado"><span>📩</span><span><b>${nProp} ${nProp === 1 ? "proposta" : "propostas"} na mesa</b><small>${jan ? `Janela aberta até a semana ${jan.fim + 1}` : "Responda antes que expire"} · tocar para ver ›</small></span></button>` : ""].filter((x) => x.trim());
  nPendencias = pend.length;
  const rotuloJogar = jc && escQ !== "lesionado" ? (aba === "semana" ? "Ir para o jogo de quarta" : "Jogo de quarta") : jogo && escPrev !== "lesionado" ? (aba === "semana" ? "Ir para o jogo" : "Jogar") : (aba === "semana" ? "Fechar a semana" : "Fechar semana");
  const botaoJogar = aba === "semana" ? `<button class="botao grande fixo-jogar" data-acao="jogar">${rotuloJogar}</button>` : `<button class="botao grande fixo-jogar mini" data-acao="jogar" aria-label="${rotuloJogar}" title="${rotuloJogar}"><span aria-hidden="true">▶</span></button>`;
  const nav = `<nav class="abas" role="tablist" aria-label="Menu">${([["semana", "Semana", pend.length ? String(pend.length) : ""], ["carreira", "Carreira", ""], ["pessoas", "Pessoas", (namoroDe(s.carreira).filhos ?? []).some((f) => f.nomear) ? "👶" : ""], ["mercado", "Mercado", nProp ? String(nProp) : ""], ["vida", "Vida", agendaDe(s.carreira).pendentes.length ? String(agendaDe(s.carreira).pendentes.length) : ""]] as const).map(([k, n, badge]) => `<button class="${aba === k ? "ativo" : ""}" data-aba="${k}" role="tab" aria-selected="${aba === k}"><span class="aba-ico">${ICONE_ABA[k]}${badge ? `<i class="aba-badge">${badge}</i>` : ""}</span><span class="aba-nome">${n}</span></button>`).join("")}</nav>`;
  const cabecalho = `<header class="marca"><strong>Mycarrerinha</strong><span>${esc(rotuloSemana(c))}${c.aposentadoria ? " · última temporada" : ""}</span>${botaoAjuda()}<button class="engrenagem${verOpcoes ? " ativo" : ""}" data-acao="opcoes" aria-label="Opções: salvar, carregar e simular" aria-expanded="${verOpcoes}">${ic(`<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>`)}</button></header>
  ${verOpcoes ? opcoesHtml(s) : ""}`;
  if (aba !== "semana") return `${cabecalho}<section class="painel tela-aba">${aba === "carreira" ? abaJogador(s) : aba === "pessoas" ? abaPessoas(s) : aba === "mercado" ? abaMercado(s) : aba === "vida" ? abaVida(s) : abaImprensa(s)}</section>${botaoJogar}${nav}`;
  return `${cabecalho}
  <section class="painel card-jogador" data-acao="perfil" role="button" tabindex="0" aria-label="Abrir o perfil do jogador">
    <span class="num-fundo" aria-hidden="true">${esc(String(j.numero ?? ""))}</span>
    <div class="jogador"><div class="foto">${foto(s)}</div>
      <div><div class="nome">${esc(j.apelido)}</div><div class="det">${NOME_POS[j.posicao]} · ${j.idade} anos · ${linkClube(c.clubeId)}${c.fase ? ` (${NOME_FASE[c.fase].toLowerCase().replace("eua", "EUA")})` : c.formacao ? ` <span class="nowrap">(base)</span>` : ""}</div><div class="det">${esc(j.perfilNome)}</div><div class="det ver-perfil">Ver perfil completo ›</div></div>
      <div class="ovr"><strong>${Math.round(ovr(j))}</strong><span>OVR</span></div></div>
    <div class="barras">${barra("Moral", c.moral, 100, "var(--ouro)")}${barra(`Cansaço <small class="dica-barra">menos é melhor</small>`, c.cansaco, 100, c.cansaco > 60 ? "var(--neg)" : "var(--giz)")}${barra("Forma", forma(c), 10, "var(--giz)", forma(c).toFixed(1))}${barra("Técnico", c.relTecnico, 100, "var(--giz)")}</div>
    <div class="linha-info"><span>Saldo <b>${dinheiro(s.casa.saldo)}</b></span><span>Salário <b>${dinheiro(c.salario)}</b>/mês</span><span>Fama <b>${Math.round(c.fama)}</b></span><span><b>${compacto(c.seguidores)}</b> seguidores</span>${c.lesao ? `<span style="color:var(--neg)">Lesionado: <b>${c.lesao}</b> sem.</span>` : ""}</div>
    ${c.historico.length || (s.casa.reliquias ?? []).length ? `<div class="vitrine-atalhos">${([["v-trofeus", "🏆", "Troféus"], ["v-recordes", "🥇", "Recordes"], ["v-vida", "📈", "Trajetória"], ["v-album", "🌟", "Álbum"]] as const).map(([id, ic, n]) => `<button class="vt" data-acao="perfil" data-secao="${id}"><span aria-hidden="true">${ic}</span>${n}${id === "v-album" && pacotesPendentes(s).length ? `<i class="vt-novo">novo</i>` : ""}</button>`).join("")}</div>` : ""}
  </section>

  ${conquistasHtml}${miraHtml}
  ${pend.length ? `<p class="rotulo pend-titulo">Pendências <i>${pend.length}</i></p><div class="pendencias">${pend.join("")}</div>` : ""}
  <div class="sub-abas rolar semana-abas" role="tablist" aria-label="Partes da semana">${([["jogo", "Jogo"], ["treino", "Treino"], ["tempo", "Tempo livre"]] as const).map(([k, n]) => `<button class="${semanaSub === k ? "ativo" : ""}" data-semsub="${k}" role="tab" aria-selected="${semanaSub === k}">${n}</button>`).join("")}</div>
  ${semanaSub === "jogo" ? `<section class="painel jogo-card"><p class="rotulo">Esta semana</p>${copaHtml}${jogoHtml}${previsao}${cardCraque(s)}</section>` : ""}
  ${semanaSub === "treino" ? `<section class="painel grupo-plano" aria-label="Treino do clube">
    <p class="rotulo">Treino do clube</p>
    <p class="sub" style="margin:8px 0 6px">Foco</p>
    <div class="chips" style="flex-wrap:wrap">${focos.map(([k, n]) => `<button class="chip${plano.foco === k ? " ativo" : ""}" data-foco="${k}">${n}</button>`).join("")}</div>
    <p class="sub" style="margin:10px 0 6px">Intensidade</p>
    <div class="chips" style="flex-wrap:wrap">${ints.map(([k, n]) => `<button class="chip${plano.intensidade === k ? " ativo" : ""}" data-int="${k}">${n}</button>`).join("")}</div>
    ${blocoTreinoPosicao(s)}
  </section>` : ""}
  ${semanaSub === "tempo" ? `<section class="painel grupo-plano" aria-label="Tempo livre">
    <p class="rotulo" style="margin-top:6px">Seu tempo livre</p><p class="sub" style="margin:4px 0 8px">Toque num dia para escolher a atividade daquele dia. Uma por dia.</p>
    <div class="grade-semana" role="grid" aria-label="Tempo livre de segunda a domingo">
      <div class="cab-linha" role="row">${DIAS.map((d, i) => `<span class="cab${travados.includes(i) ? " jogo" : ""}">${d}${travados.includes(i) ? "<small>jogo</small>" : i === 4 && jogo ? "<small>vésp.</small>" : ""}</span>`).join("")}${FIM_SEMANA.map((d, i) => `<span class="cab trav">${d}<small>${jogo ? (i ? "jogo" : "conc.") : "folga"}</small></span>`).join("")}</div>
      ${acoesDisp.map((a) => `<div class="linha-acao" role="row"><div class="acao">${ACOES[a].nome}<small>${esc(a === "psicologo" ? `${ACOES[a].efeito}: ${dinheiro(custoPsicologo(s))}` : ACOES[a].efeito)}</small></div><div class="cels">${DIAS.map((d, i) => travados.includes(i) || (c.meioSemana?.semana === c.semana && i < 2) ? `<span class="cel travado" aria-hidden="true"></span>` : `<button class="cel${plano.acoes[i] === a ? " ativo" : ""}" data-dia="${i}" data-a="${a}" aria-label="${d}: ${ACOES[a].nome}" aria-pressed="${plano.acoes[i] === a}"></button>`).join("")}${FIM_SEMANA.map(() => `<span class="cel travado" aria-hidden="true"></span>`).join("")}</div></div>`).join("")}
    </div>
    ${travados.length ? `<p class="sub" style="margin-top:6px">Quarta é dia de jogo ${(() => { const k = COPAS[jc?.copa.id ?? copaDoClube(s.carreira.copas, s.carreira.clubeId)!.id]; return `${k.prep === "do" ? "pelo" : "pela"} ${esc(k.curto)}`; })()}: só sobram quatro dias livres. O cansaço da quarta chega no domingo.</p>` : ""}
    <div class="previa"><span>Cansaço no jogo <b>${prev.cansaco}</b></span><span>Moral <b>${prev.moral}</b></span><span>Evolução <b>${sinal(prev.evolucao)}%</b></span>${prev.notaExtra ? `<span>Nota <b>+${prev.notaExtra.toFixed(2)}</b></span>` : ""}</div>
  </section>` : ""}
  ${botaoJogar}${nav}`;
}

/** Pendências da semana (para o número na barra). */
let nPendencias = 0;
/** Proposta de negócio e pedido de entrevista: atalhos que levam direto ao lugar de responder. */
/** Consequência do empresário: painel na Semana, com Ver ficha (nome e linhas da ficha) e Ok. */
/** Avisos de família e empresário: no máximo dois abertos; o resto vira um botão "Ok em todos". Cada aviso conta como uma pendência. */
function cardsEmpresario(s: Save): string[] {
  const l = cardEmpresarioLista(s);
  return l.length <= 2 ? l : [...l.slice(0, 2), `<button class="painel aviso-mercado" data-acao="fechar-cadeias"><span>🤝</span><span><b>Mais ${l.length - 2} ${l.length - 2 === 1 ? "aviso" : "avisos"} da família e do empresário</b><small>Tocar marca todos como lidos</small></span></button>`];
}
function cardEmpresarioLista(s: Save): string[] {
  const cads = s.carreira.cadeias ?? {};
  return Object.entries(cads).filter(([, est]) => est.painel).map(([id, est]) => {
    const cad = CADEIAS[id], t = cad.consequencias[est.painel!];
    return `<div class="painel conquista-nova empresario-painel"><span aria-hidden="true">🤝</span><div><b>${esc(preencherPessoa(t.titulo, est.pessoa))}</b><small>${esc(preencherPessoa(t.texto, est.pessoa))}</small>
    <details class="ficha-emp"><summary>Ver ficha</summary><b>${esc(est.pessoa?.nome ?? "")}</b><p class="sub">${esc(est.pessoa?.bio ?? "")}</p><ul>${est.ficha.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></details></div><button class="botao sec peq" data-acao="fechar-cadeia" data-cad="${esc(id)}">Ok</button></div>`;
  });
}
/** Conquista desbloqueada por uma partida: fica na Semana até o jogador tocar em Ok. */
/** As metas mais perto (recorde do clube, marca redonda, artilharia, música da torcida): o que está em jogo. */
function cardNaMira(s: Save): string {
  const m = metasNaMira(pacote, s);
  if (!m.length) return "";
  return `<section class="painel na-mira"><p class="rotulo">🎯 Na mira</p>${m.map((x) => `<div class="mira-linha"><span class="mira-ico">${x.icone}</span><div><b>${esc(x.texto)}</b>${x.de !== undefined && x.ate ? `<i class="mira-barra"><i style="width:${Math.max(4, Math.min(100, (x.de / x.ate) * 100))}%"></i></i>` : ""}</div></div>`).join("")}</section>`;
}
/** Começo da temporada: a pessoa escolhe até três metas (o jogo propõe conforme o momento dela). */
function cardMetas(s: Save): string {
  const mt = metasDaTemporada(pacote, s), c = s.carreira;
  if (!mt || c.semana > SEMANAS_PRE + 3 || mt.escolhidas.length >= 3) return "";
  return `<section class="painel metas-temp"><p class="rotulo">🎯 Metas da temporada ${ANO_INICIAL + c.temporada}</p><p class="sub" style="margin:2px 0 8px">Escolha até três. Cumprir dá fama, torcida e bônus; falhar vira cobrança. ${mt.escolhidas.length}/3 escolhidas.</p>
    <div class="metas-ops">${mt.ofertas.map((m) => { const on = mt.escolhidas.some((x) => x.id === m.id); return `<button class="meta-op${on ? " ativo" : ""}" data-meta="${esc(m.id)}" aria-pressed="${on}"><b>${esc(m.texto)}</b>${m.dificil ? `<small>difícil · vale o dobro</small>` : ""}</button>`; }).join("")}</div></section>`;
}
/** A manchete da temporada: a história que o jogo está contando agora. */
function cardEnredo(s: Save): string {
  const e = enredoDaTemporada(pacote, s);
  return e ? `<section class="enredo"><span class="enredo-cap">${esc(e.capitulo)}</span><h2>${esc(e.titulo)}</h2><p>${esc(e.linha)}</p></section>` : "";
}
/** A grande decisão da vez e o resultado da última escolhida. */
let decisaoTomada: { titulo: string; texto: string } | undefined;
function cardDilema(s: Save): string {
  const d = s.carreira.dilema;
  const ultima = decisaoTomada ? `<div class="painel dilema feito"><p class="rotulo">Decisão tomada</p><b>${esc(decisaoTomada.titulo)}</b><p class="sub" style="margin:4px 0 0">${esc(decisaoTomada.texto)} As consequências podem aparecer nas próximas semanas.</p></div>` : "";
  if (!d) return ultima;
  return ultima + `<div class="painel dilema"><p class="rotulo">⚖ Grande decisão</p><h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p>
    <div class="dilema-ops">${d.opcoes.map((o) => `<button class="dilema-op" data-dilema="${esc(o.id)}"><b>${esc(o.rotulo)}</b><small>${esc(o.resumo)}</small></button>`).join("")}</div></div>`;
}
function cardConquista(s: Save): string {
  const n = s.conquistasNovas ?? [];
  if (!n.length) return "";
  return `<div class="painel conquista-nova"><span aria-hidden="true">🏆</span><div><b>${n.length === 1 ? "Conquista desbloqueada" : `${n.length} conquistas desbloqueadas`}</b><small>${n.map((x) => esc(x.nome)).join(" · ")}</small></div><button class="botao sec peq" data-acao="vista-conquista">Ok</button></div>`;
}
function cardNegocioMidia(s: Save): string {
  return `${(() => { const n = negociosDe(s.carreira), m = midiaDe(s); return (n.proposta ? `<button class="painel aviso-mercado" data-aba="carreira" data-ir="negocios"><span>💼</span><span><b>Proposta de negócio: ${esc(n.proposta.titulo)}</b><small>Tocar para responder ›</small></span></button>` : "") + (m.pauta ? `<button class="painel aviso-mercado" data-aba="amigos" data-ir="redes"><span>🎤</span><span><b>Pedido de entrevista</b><small>${esc(tituloDaPauta(m.pauta))} · tocar para responder ›</small></span></button>` : ""); })()}`;
}
/** Painel de opções (abre pela engrenagem do topo). */
/** Saves guardados na conta: um por carreira (criar outra não apaga a antiga). */
function preencherListaNuvem() {
  void listarNuvem("jogador").then((l) => {
    const el = document.getElementById("listaNuvem");
    if (!el) return;
    el.innerHTML = l.length ? `<b style="color:var(--giz)">Carreiras na sua conta</b>${l.slice(0, 8).map((m) => `<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--linha)"><span>${esc(m.rotulo)}<br><small>${new Date(m.quando).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small></span><span style="display:flex;gap:6px"><button class="botao sec peq" data-acao="nuvem-carregar" data-chave="${esc(m.chave)}">Carregar</button><button class="botao sec peq" data-acao="nuvem-apagar" data-chave="${esc(m.chave)}">Apagar</button></span></div>`).join("")}` : "";
  });
}
function opcoesHtml(s: Save): string {
  void s;
  setTimeout(preencherListaNuvem, 0);
  return `<section class="painel opcoes-topo"><p class="rotulo">Opções</p><p class="sub" style="margin:8px 0">O jogo salva sozinho neste navegador e, dentro do Claude, também na sua conta: se o navegador perder o save, é só carregar a carreira da lista abaixo. Baixar o arquivo é uma cópia extra.</p><div class="ferr-botoes"><button class="botao peq" data-acao="baixar-save">Baixar save</button><button class="botao sec peq" data-acao="carregar-save">Carregar save</button></div><p id="avisoSave" class="sub aviso-save" role="status"></p><p id="statusNuvem" class="sub" style="font-size:12.5px">${textoNuvem()}</p><div id="listaNuvem" class="sub" style="font-size:13px;margin:6px 0"></div><div class="ferr-botoes"><button class="botao sec peq" data-acao="pular">Simular até a próxima janela</button><button class="botao sec peq" data-acao="recomecar">Apagar carreira e recomeçar</button></div><p class="sub" style="margin-top:6px">Simular joga as semanas no automático (decisões e plano padrão) até abrir a próxima janela de transferências com você já profissional (no máximo 60 semanas). As propostas ficam para você decidir.</p><a class="botao sec peq" href="tecnico.html" style="margin-top:8px">Carreira de técnico</a><details class="hall-op"><summary>🏆 Hall da Fama</summary>${hallHtml()}</details></section>`;
}
let vistaTabela: "liga" | "base" | CopaId = "liga", tabelaEscolhida = false, verOutras = false;
let subTabela: "classificacao" | "estatisticas" | "premios" | "revista" | "historia" = "classificacao";
let rvLista: ListaRevista = "mundo", rvAno: number | "previa" = "previa";
const previaRevista = new Map<string, EdicaoRevista>();
/** Revista ISPN no modo jogador: as edições guardadas e a prévia de agora (com você, se já jogou o mínimo). */
function revistaJogHtml(s: Save): string {
  const c = s.carreira, anos = Object.keys(c.revista ?? {}).map(Number).sort((a, b) => b - a);
  if (rvAno !== "previa" && !anos.includes(rvAno)) rvAno = anos[0] ?? "previa";
  let ed: EdicaoRevista | undefined;
  if (rvAno === "previa") {
    const k = `${s.semente}|${c.temporada}|${c.semana}`; ed = previaRevista.get(k);
    if (!ed) {
      const st = c.stats, n = st.notas.length ? st.notas.reduce((a, b) => a + b, 0) / st.notas.length : 0, min = Math.max(4, Math.ceil(Math.max(0, c.semana - SEMANAS_PRE) * 0.5));
      const eu = !c.fase && st.jogos >= min ? [{ nome: s.jogador.apelido, clubeId: c.clubeId, posicao: s.jogador.posicao, nota: n, gols: st.gols, assist: st.assist, jogos: st.jogos, idade: s.jogador.idade, ligaId: infoLiga(c.ligaId).id, ovr: ovr(s.jogador) + (c.fama - 50) / 10, nacionalidade: s.jogador.nacionalidade, minimo: min, eu: true }] : [];
      ed = montarRevista(pacote, ANO_INICIAL + c.temporada, eu, [], Math.max(1, c.semana - SEMANAS_PRE)); previaRevista.clear(); previaRevista.set(k, ed);
    }
  } else ed = c.revista?.[rvAno];
  return `<section class="painel">${revistaHtml(ed, { lista: rvLista, ano: rvAno, anos: ["previa", ...anos], nomeClube: (id) => infoClube(pacote, id)?.nome ?? id, escudo: (id) => escudo(id), foto: (x) => (x.eu ? foto(s) : fotoNpc(x.nome, x.clubeId, x.idade)) })}</section>`;
}
const FASES_MM = ["derby", "desafio", "playoff", "oitavas", "quartas", "semi", "final"];
function tabelaCopaHtml(t: LinhaTabela[], meu: string, zona?: (i: number) => string) {
  return `<table><thead><tr><th>#</th><th>Clube</th><th class="n">P</th><th class="n">J</th><th class="n">SG</th></tr></thead><tbody>${ordenar(t).map((x, i) => `<tr class="${x.clube === meu ? "meu" : ""} ${zona ? zona(i) : ""}"><td>${i + 1}</td><td>${linkClube(x.clube)}</td><td class="n">${x.pts}</td><td class="n">${x.j}</td><td class="n">${x.gp - x.gc}</td></tr>`).join("")}</tbody></table>`;
}
function abaCopa(s: Save, id: CopaId): string {
  const e = copasDe(pacote, s)[id], c = s.carreira;
  if (!e) return `<p class="sub">Sem copa nesta temporada.</p>`;
  const nat = ehDeSelecao(id), meu = nat ? idSelecao(s.jogador.nacionalidade) : c.clubeId, estou = e.clubes.includes(meu);
  const placar = (j: JogoCopa) => j.gc === undefined ? `<span class="sub">sem. ${j.semana + 1}</span>` : `<b>${j.gc} × ${j.gf}</b>${j.penaltis ? ` <small class="sub">(pên. ${linkClube(j.penaltis)})</small>` : ""}`;
  const linhaJogo = (j: JogoCopa) => `<div class="jogo-copa${j.casa === meu || j.fora === meu ? " meu" : ""}"><span>${linkClube(j.casa)}</span>${placar(j)}<span>${linkClube(j.fora)}</span></div>`;
  const meus = e.jogos.filter((j) => j.casa === meu || j.fora === meu);
  const prox = meus.filter((j) => j.gc === undefined).slice(0, 3);
  const status = e.campeao ? `Campeão: <b>${linkClube(e.campeao)}</b>` : `Agora: ${esc(NOME_FASE_COPA[e.fase] ?? e.fase)}`;
  let tabelas = "";
  if (id === "UCL" && e.tabelas.Liga) tabelas = `<p class="sub" style="margin:10px 0 4px">1º–8º direto às oitavas · 9º–24º playoff · 25º–36º eliminados</p>${tabelaCopaHtml(e.tabelas.Liga, meu, (i) => i < 8 ? "z-dir" : i < 24 ? "z-play" : "z-fora")}`;
  else {
    const nomes = Object.keys(e.tabelas), meuG = nomes.find((k) => e.tabelas[k].some((x) => x.clube === meu));
    const ordem = meuG ? [meuG, ...nomes.filter((k) => k !== meuG)] : nomes;
    const zona = id === "LIB" || id === "MUN" || id === "COP" || ["EUR", "AME", "AFR", "ASI"].includes(id) ? (i: number) => (i < 2 ? "z-dir" : "") : COPAS[id].uf ? (i: number) => (i < 4 ? "z-dir" : "z-fora") : (i: number) => (i < 8 ? "z-dir" : "z-fora");
    tabelas = ordem.map((k, i) => { const h = `<p class="rotulo" style="margin:12px 0 4px">${id === "LIB" || id === "MUN" || id === "COP" || ["EUR", "AME", "AFR", "ASI"].includes(id) ? `Grupo ${k}` : COPAS[id].uf ? "Primeira fase · os 4 primeiros vão à semifinal" : k}</p>${tabelaCopaHtml(e.tabelas[k], meu, zona)}`; return i === 0 ? h : `<details><summary class="sub">${id === "LIB" || id === "MUN" || id === "COP" || ["EUR", "AME", "AFR", "ASI"].includes(id) ? `Grupo ${k}` : k}</summary>${h}</details>`; }).join("");
  }
  const mm = FASES_MM.filter((f) => e.jogos.some((j) => j.fase === f)).reverse().map((f) => {
    const series = [...new Set(e.jogos.filter((j) => j.fase === f).map((j) => j.serie!))];
    return `<p class="rotulo" style="margin:12px 0 4px">${esc(NOME_FASE_COPA[f])}</p>${series.map((sr) => {
      const js = e.jogos.filter((j) => j.serie === sr), v = vencedorSerie(e, sr);
      if (js.length === 1) return `<div class="serie${v ? "" : " aberta"}">${linhaJogo(js[0])}</div>`;
      const [a, b] = [js[1].casa, js[1].fora], agg = js.every((j) => j.gc !== undefined) ? [js[0].gf! + js[1].gc!, js[0].gc! + js[1].gf!] : undefined;
      return `<div class="serie${a === meu || b === meu ? " meu" : ""}"><div class="jogo-copa"><span class="${v === a ? "venc" : ""}">${linkClube(a)}</span>${agg ? `<b>${agg[0]} × ${agg[1]}</b>` : `<span class="sub">ida e volta</span>`}<span class="${v === b ? "venc" : ""}">${linkClube(b)}</span></div><small class="sub">${js.map((j) => `${linkClube(j.casa)} ${j.gc ?? "–"}×${j.gf ?? "–"}`).join(" · ")}${js[1].penaltis ? ` · pênaltis: ${linkClube(js[1].penaltis)}` : ""}</small></div>`;
    }).join("")}`;
  }).join("");
  const sl = c.selecao, selInfo = nat && sl ? `<div class="grade-n" style="display:flex;gap:14px;margin:6px 0 10px"><span><b>${sl.convocacoes}</b> <small class="sub">convocações</small></span><span><b>${sl.jogos}</b> <small class="sub">jogos</small></span><span><b>${sl.gols}</b> <small class="sub">gols</small></span><span><b>${sl.assist}</b> <small class="sub">assist.</small></span></div>${sl.copas.length ? `<p class="sub">Torneios: ${sl.copas.map((x) => `${esc(COPAS[x.id ?? "COP"].curto)} ${x.ano} · ${esc(x.fase)} (${x.jogos} j, ${x.gols} g)`).join(" · ")}</p>` : ""}` : "";
  const wrap = (html: string) => `<div class="comp-wrap" style="${estiloIdent(identidade(id))}">${html}</div>`;
  if (id === "SEL") return wrap(`${bannerComp(id, linkClube(meu), e.jogos[0]?.fase === "eliminatorias" ? "Eliminatórias" : "Amistosos")}`) + `<p class="rotulo" style="margin-bottom:2px">${linkClube(meu)} · ${e.jogos[0]?.fase === "eliminatorias" ? "Eliminatórias" : "Amistosos"}</p><p class="sub" style="margin-bottom:6px">Três datas FIFA na temporada. A convocação sai na semana de cada jogo: nível, fase e fama contra os outros ${esc(NOME_POS[s.jogador.posicao] ?? "Goleiro")}s do país.</p>${selInfo}${e.jogos.map((j) => linhaJogo(j) + (j.gc === undefined ? "" : `<small class="sub">${sl?.conv[`${c.temporada}-${j.semana}`] ? "convocado" : "fora da lista"}</small>`)).join("")}${artilheirosHtml(s.jogador.nacionalidade)}`;
  return wrap(`${bannerComp(id, esc(COPAS[id].nome), `${esc(COPAS[id].regiao)} · ${ANO_INICIAL + c.temporada}`)}${selInfo}<p class="sub" style="margin-bottom:8px">${status}${estou && nat ? ` · ${linkClube(meu)}: ${esc(NOME_FASE_COPA[e.chegou[meu]] ?? "na disputa")}` : nat ? " · sua seleção não se classificou" : estou ? ` · ${esc(clubeDe(ligaAtual(pacote, s), meu).nome)}: ${esc(NOME_FASE_COPA[e.chegou[meu]] ?? "na disputa")}` : " · seu clube não está nesta copa"}</p>
    ${prox.length ? `<p class="rotulo" style="margin:6px 0 4px">Seus próximos jogos</p>${prox.map((j) => `<div class="jogo-copa meu"><span>${linkClube(j.casa)}</span><span class="sub">sem. ${j.semana + 1} · ${esc(rotuloJogo(j))}</span><span>${linkClube(j.fora)}</span></div>`).join("")}` : ""}
    ${mm}${tabelas}`);
}
let vistaSelecao: "rodada" | "mes" = "rodada";
/** Seleção da última rodada (ou do último mês) da liga, num 4-3-3; o jogador entra com a nota dele. */
function selecaoHtml(s: Save): string {
  const c = s.carreira;
  if (c.fase) return "";
  const feitas = c.semana - SEMANAS_PRE;
  if (feitas < 1) return "";
  const lid = infoLiga(c.ligaId).id, eu = (r: number): Selecionado[] => { const x = c.notasRodada?.[r]; return x ? [{ nome: s.jogador.apelido, clubeId: c.clubeId, posicao: s.jogador.posicao, nota: x.nota, gols: x.gols, assist: x.assist, eu: true }] : []; };
  const mesFim = Math.floor(feitas / 4) * 4 - 1, temMes = mesFim >= 3;
  const modo = vistaSelecao === "mes" && temMes ? "mes" : "rodada";
  const rs = modo === "mes" ? [mesFim - 3, mesFim - 2, mesFim - 1, mesFim] : [feitas - 1];
  const sel = modo === "mes" ? selecaoDoMes(pacote, lid, rs, rs.flatMap(eu)) : selecaoDaRodada(pacote, lid, rs[0], eu(rs[0]));
  if (sel.length < 11) return "";
  const de = (p: string) => sel.filter((x) => x.posicao === p);
  const cart = (x: Selecionado) => `<div class="sel-j${x.eu ? " eu" : ""}">${escudo(x.clubeId)}${x.eu ? `<b>${esc(x.nome)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(nomeCurtoSel(x.nome))}</button>`}<small>${x.nota.toFixed(1).replace(".", ",")}${x.gols ? ` · ${x.gols}g` : ""}${x.assist ? ` · ${x.assist}a` : ""}</small></div>`;
  const linhas = [[...de("PON").slice(0, 1), ...de("ATA"), ...de("PON").slice(1)], [...de("MEI").slice(0, 1), ...de("VOL"), ...de("MEI").slice(1)], [...de("LAT").slice(0, 1), ...de("ZAG"), ...de("LAT").slice(1)], de("GOL")];
  return `<p class="rotulo" style="margin:16px 0 6px">Seleção ${modo === "mes" ? `do mês · rodadas ${rs[0] + 1} a ${rs[3] + 1}` : `da ${rs[0] + 1}ª rodada`}</p>
    <div class="chips" style="margin-bottom:8px"><button class="chip${modo === "rodada" ? " ativo" : ""}" data-vsel="rodada">Rodada</button>${temMes ? `<button class="chip${modo === "mes" ? " ativo" : ""}" data-vsel="mes">Mês</button>` : ""}</div>
    <div class="campinho">${linhas.map((l) => `<div class="sel-linha">${l.map(cart).join("")}</div>`).join("")}</div>`;
}
/** Prêmios da liga na temporada passada: craque, artilheiro, garçom, revelação e a seleção do campeonato. */
function premiosLigaHtml(s: Save): string {
  const p = s.carreira.premiosLiga;
  if (!p || !p.selecao.length) return "";
  const quem = (x?: Selecionado) => x ? `${x.eu ? `<b style="color:var(--ouro)">${esc(s.jogador.apelido)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(x.nome)}</button>`} <small class="sub">${linkClube(x.clubeId)}</small>` : "–";
  const linha = (rot: string, x: Selecionado | undefined, extra: string) => `<div class="premio-l"><span class="rotulo">${rot}</span><span>${quem(x)}</span><b>${extra}</b></div>`;
  const de = (k: string) => p.selecao.filter((x) => x.posicao === k);
  const cart = (x: Selecionado) => `<div class="sel-j${x.eu ? " eu" : ""}">${escudo(x.clubeId)}${x.eu ? `<b>${esc(s.jogador.apelido)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(nomeCurtoSel(x.nome))}</button>`}<small>${x.nota.toFixed(2).replace(".", ",")}</small></div>`;
  const linhas = [[...de("PON").slice(0, 1), ...de("ATA"), ...de("PON").slice(1)], [...de("MEI").slice(0, 1), ...de("VOL"), ...de("MEI").slice(1)], [...de("LAT").slice(0, 1), ...de("ZAG"), ...de("LAT").slice(1)], de("GOL")];
  return `<p class="rotulo" style="margin:16px 0 6px">Prêmios ${esc(infoLiga(p.ligaId).curto)} ${p.ano}</p>
    ${linha("Craque", p.craque, p.craque ? `nota ${p.craque.nota.toFixed(2).replace(".", ",")}` : "")}
    ${linha("Artilheiro", p.artilheiro, `${p.artilheiro?.gols ?? 0} gols`)}
    ${linha("Garçom", p.garcom, `${p.garcom?.assist ?? 0} assist.`)}
    ${p.revelacao ? linha("Revelação", p.revelacao, `${p.revelacao.idade} anos`) : ""}
    <p class="sub" style="margin:10px 0 6px">Seleção do campeonato</p>
    <div class="campinho">${linhas.map((l) => `<div class="sel-linha">${l.map(cart).join("")}</div>`).join("")}</div>`;
}
/** Prêmios do mundo da temporada passada: Bola de Ouro (top 10), The Best, Melhor da Europa, Rei da América... e a galeria. */
function premiosMundoHtml(s: Save): string {
  const p = s.carreira.premiosMundo;
  if (!p) return "";
  const quem = (x: LinhaPremio) => `${x.eu ? `<b style="color:var(--ouro)">${esc(s.jogador.apelido)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(x.nome)}</button>`} <small class="sub">${linkClube(x.clubeId)}</small>`;
  const bola = p.premios.find((x) => x.id === "BOLA"), outros = p.premios.filter((x) => x.id !== "BOLA");
  const extra = (pr: PremioMundo, x: LinhaPremio) => pr.id === "CHUTEIRA" ? `${x.gols} gols` : pr.id === "YASHIN" ? `nota ${x.nota.toFixed(2).replace(".", ",")}` : `${x.gols} g · ${x.nota.toFixed(2).replace(".", ",")}`;
  const meu = bola?.ranking.findIndex((x) => x.eu) ?? -1;
  const gal = s.carreira.galeriaPremios?.BOLA ?? [];
  const de = (k: string) => p.selecao.filter((x) => x.posicao === k);
  const cart = (x: LinhaPremio) => `<div class="sel-j${x.eu ? " eu" : ""}">${escudo(x.clubeId)}${x.eu ? `<b>${esc(s.jogador.apelido)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(nomeCurtoSel(x.nome))}</button>`}</div>`;
  const linhas = [[...de("PON").slice(0, 1), ...de("ATA"), ...de("PON").slice(1)], [...de("MEI").slice(0, 1), ...de("VOL"), ...de("MEI").slice(1)], [...de("LAT").slice(0, 1), ...de("ZAG"), ...de("LAT").slice(1)], de("GOL")];
  return `<p class="rotulo" style="margin:16px 0 6px">Prêmios do mundo ${p.ano}</p>
    ${bola ? `<p class="sub" style="margin-bottom:4px">Bola de Ouro${meu >= 0 ? ` · você ficou em <b>${meu + 1}º</b>` : ""}</p>${bola.ranking.map((x, i) => `<div class="premio-l${i === 0 ? " ouro" : ""}"><span class="rotulo">${i + 1}º</span><span>${quem(x)}</span><b>${extra(bola, x)}</b></div>`).join("")}` : ""}
    <p class="sub" style="margin:10px 0 4px">Os outros prêmios <small>(cada um com os seus votantes)</small></p>
    ${outros.map((pr) => `<div class="premio-l largo"><span class="rotulo">${esc(pr.nome)}</span><span>${quem(pr.ranking[0])}</span><b>${extra(pr, pr.ranking[0])}</b></div>`).join("")}
    ${p.selecao.length ? `<p class="sub" style="margin:10px 0 6px">Seleção FIFA do Ano <small>(os 11 do mundo, votados pelos jogadores)</small></p><div class="campinho">${linhas.map((l) => `<div class="sel-linha">${l.map(cart).join("")}</div>`).join("")}</div>` : ""}
    ${gal.length > 1 ? `<details style="margin-top:8px"><summary class="sub">Galeria da Bola de Ouro</summary>${[...gal].reverse().map((g) => `<div class="premio-l"><span class="rotulo">${g.ano}</span><span>${g.eu ? `<b style="color:var(--ouro)">${esc(s.jogador.apelido)}</b>` : esc(g.nome)} <small class="sub">${linkClube(g.clubeId)}</small></span><b></b></div>`).join("")}</details>` : ""}`;
}
const nomeCurtoSel = (n: string) => { const p = n.split(" "); return p.length > 2 ? `${p[0]} ${p[p.length - 1]}` : n; };
/** Rodadas já jogadas na temporada em curso (999 = temporada inteira, quando não há jogo em andamento). */
const rodadasFeitas = (s?: Save | null) => (s ? Math.max(0, s.carreira.semana - SEMANAS_PRE) : 999);
/** Artilharia ou assistências da liga até a rodada atual, com você dentro (os outros imaginados; você com os seus
 *  números de verdade). O top N e, se você ficou fora dele, a sua posição real depois de um corte. A mesma lista vale
 *  para a aba Tabela e para a tela depois do jogo. */
function rankingComVoce(s: Save, tipo: "g" | "a", n: number): { x: { nome: string; clubeId: string; valor: number; jogos: number; eu: boolean }; pos: number }[] {
  const c = s.carreira;
  if (c.fase || c.semana <= SEMANAS_PRE) return [];
  const feitas = c.semana - SEMANAS_PRE, lid = infoLiga(c.ligaId).id;
  const meu = tipo === "g" ? c.stats.gols : c.stats.assist; // conta os gols no profissional mesmo para quem ainda é da base
  const l = rankingDaLiga(pacote, lid, feitas, tipo, Math.max(10, n)).map((x) => ({ ...x, eu: false }));
  if (meu > 0) l.push({ nome: s.jogador.apelido, clubeId: c.clubeId, valor: meu, jogos: c.stats.jogos, eu: true });
  const ord = l.sort((a, b) => b.valor - a.valor || Number(b.eu) - Number(a.eu));
  const top = ord.slice(0, n).map((x) => ({ x, pos: ord.indexOf(x) + 1 }));
  const eu = ord.find((x) => x.eu);
  if (eu && ord.indexOf(eu) >= n) top.push({ x: eu, pos: ord.indexOf(eu) + 1 });
  return top;
}
function rankingsHtml(s: Save): string {
  const lista = (tipo: "g" | "a", rot: string) => {
    const top = rankingComVoce(s, tipo, 10);
    if (!top.length) return "";
    return `<p class="rotulo" style="margin:14px 0 6px">${rot}</p><table><tbody>${top.map(({ x, pos }, i) => `${i > 0 && pos > top[i - 1].pos + 1 ? `<tr class="corte"><td colspan="3" class="sub">…</td></tr>` : ""}<tr class="${x.eu ? "meu" : ""}"><td>${pos}</td><td>${x.eu ? `<b>${esc(x.nome)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(x.nome)}</button>`}<br><small class="sub">${linkClube(x.clubeId)} · ${x.jogos} j</small></td><td class="n"><b>${x.valor}</b></td></tr>`).join("")}</tbody></table>`;
  };
  return lista("g", "Artilharia") + lista("a", "Assistências");
}
function abaTabela(s: Save): string {
  const t = ordenar(s.carreira.tabela), c = s.carreira;
  // na base: a tabela da categoria do jogador vem primeiro (a do profissional fica num chip)
  const naBase = c.formacao && !c.fase;
  if (!naBase && vistaTabela === "base") vistaTabela = "liga";
  // quem é da base mas já joga no profissional começa vendo a tabela de cima
  if (naBase && !tabelaEscolhida && vistaTabela === "liga" && !c.stats.jogos) vistaTabela = "base";
  // liga, as copas continentais e o estadual do clube (ou do estado dele)
  const uf = ufDoClube(s.carreira.clubeId, mundo(pacote).info[s.carreira.clubeId]?.cidade ?? "");
  const vistas: [typeof vistaTabela, string][] = [...(naBase ? [["base", `Base ${categoriaBase(s.jogador.idade)}`] as [typeof vistaTabela, string]] : []), ["liga", naBase ? `${infoLiga(s.carreira.ligaId).curto} (profissional)` : infoLiga(s.carreira.ligaId).curto], ...(Object.keys(COPAS) as CopaId[]).filter((k) => k === "INT" || k === "MUN" || ehDeSelecao(k) ? !!s.carreira.copas?.[k] : !COPAS[k].uf || COPAS[k].uf === uf).map((k) => [k, COPAS[k].curto] as [CopaId, string])];
  // primeiro as competições em que você está (clube ou seleção); as outras ficam atrás de "Outras"
  const nat = idSelecao(s.jogador.nacionalidade);
  const minha = (k: typeof vistaTabela) => k === "liga" || k === "base" || !!s.carreira.copas?.[k as CopaId]?.clubes.includes(ehDeSelecao(k as CopaId) ? nat : c.clubeId);
  const minhas = vistas.filter(([k]) => minha(k) || k === vistaTabela), outras = vistas.filter(([k]) => !minha(k) && k !== vistaTabela);
  const chip = ([k, n]: [typeof vistaTabela, string]) => `<button class="chip${vistaTabela === k ? " ativo" : ""}" data-vtab="${k}">${esc(n)}</button>`;
  const chips = s.carreira.fase ? "" : `<div class="chips" style="flex-wrap:wrap;margin-bottom:10px">${minhas.map(chip).join("")}${outras.length ? `<button class="chip outras" data-outras="1" aria-expanded="${verOutras}">${verOutras ? "Menos ▴" : `Outras (${outras.length}) ▾`}</button>` : ""}${verOutras ? outras.map(chip).join("") : ""}</div>`;
  const subT = `<div class="sub-abas rolar">${([["classificacao", "Classificação"], ["estatisticas", "Estatísticas"], ["premios", "Prêmios"], ["historia", "História"], ["revista", "Revista ISPN"]] as const).map(([k, n]) => `<button class="${subTabela === k ? "ativo" : ""}" data-subtab="${k}">${n}</button>`).join("")}</div>`;
  if ((vistaTabela === "liga" || vistaTabela === "base") && subTabela === "historia") return chips + subT + historiaLigaHtml(s);
  if ((vistaTabela === "liga" || vistaTabela === "base") && subTabela === "estatisticas") return chips + subT + (selecaoHtml(s) + rankingsHtml(s) || `<p class="sub">As estatísticas aparecem depois da primeira rodada.</p>`);
  if ((vistaTabela === "liga" || vistaTabela === "base") && subTabela === "revista") return chips + subT + revistaJogHtml(s);
  if ((vistaTabela === "liga" || vistaTabela === "base") && subTabela === "premios") return chips + subT + (premiosLigaHtml(s) + premiosMundoHtml(s) || `<p class="sub">Os prêmios saem no fim da primeira temporada.</p>`);
  if (vistaTabela === "base") {
    const tb = c.tabelaBase && c.tabelaBase.t === c.temporada && c.tabelaBase.cat === categoriaBase(s.jogador.idade) ? ordenar(c.tabelaBase.tabela) : ordenar(novaTabelaDe(c));
    return `${chips}${subT}<div class="comp-wrap" style="${estiloIdent(identidade("BASE"))}">${bannerComp("BASE", `${esc(infoLiga(c.ligaId).curto)} ${categoriaBase(s.jogador.idade)}`, "Os times da base, mesmos confrontos")}<table><thead><tr><th>#</th><th>Clube</th><th class="n">P</th><th class="n">J</th><th class="n">SG</th></tr></thead><tbody>${tb.map((x, i) => `<tr class="${x.clube === c.clubeId ? "meu" : ""}"><td>${i + 1}</td><td>${linkClube(x.clube)} ${categoriaBase(s.jogador.idade)}</td><td class="n">${x.pts}</td><td class="n">${x.j}</td><td class="n">${x.gp - x.gc}</td></tr>`).join("")}</tbody></table></div>`;
  }
  if (vistaTabela !== "liga" && !s.carreira.fase) {
    // nas copas: os jogos desta edição ou a história da competição
    const hist = subTabela === "historia", subC = `<div class="sub-abas">${[["classificacao", "Esta edição"], ["historia", "História"]].map(([k, n]) => `<button class="${(k === "historia") === hist ? "ativo" : ""}" data-subtab="${k}">${n}</button>`).join("")}</div>`;
    return chips + subC + (hist ? historiaCopaHtml(s, vistaTabela as CopaId) : abaCopa(s, vistaTabela));
  }
  const lid = infoLiga(s.carreira.ligaId).id, feitas = Math.max(0, Math.min(nRodadas(c), c.semana - SEMANAS_PRE));
  return `${chips}${subT}<div class="comp-wrap" style="${estiloIdent(identidade(lid))}">${bannerComp(lid, esc(infoLiga(s.carreira.ligaId).nome), `${ANO_INICIAL + c.temporada} · ${feitas ? `${feitas} de ${nRodadas(c)} rodadas` : "antes da 1ª rodada"}`)}<table><thead><tr><th>#</th><th>Clube</th><th class="n">P</th><th class="n">J</th><th class="n">SG</th><th class="forma-th">Forma</th></tr></thead><tbody>${t.map((x, i) => `<tr class="${x.clube === s.carreira.clubeId ? "meu" : ""}"><td>${i + 1}</td><td>${linkClube(x.clube)}</td><td class="n">${x.pts}</td><td class="n">${x.j}</td><td class="n">${x.gp - x.gc}</td><td>${bolinhasForma(x.f)}</td></tr>`).join("")}</tbody></table></div>${calendarioHtml(s)}`;
}

// ------------------------------------------------------------------ perfil das competições (aba Tabela > História)
/** As temporadas do jogador (com a de agora, até a rodada atual), para entrar na história da liga com os números dele. */
function minhasTemporadas(s: Save): TemporadaEu[] {
  const c = s.carreira, nome = s.jogador.apelido;
  const l: TemporadaEu[] = c.historico.filter((r) => !r.fase && r.clubeId && r.jogos > 0).map((r) => ({ nome, t: r.ano - ANO_INICIAL, clubeId: r.clubeId!, idade: r.idade, j: r.jogos, g: r.gols, a: r.assist }));
  if (!c.fase && c.stats.jogos > 0 && !l.some((x) => x.t === c.temporada && x.clubeId === c.clubeId)) l.push({ nome, t: c.temporada, clubeId: c.clubeId, idade: s.jogador.idade, j: c.stats.jogos, g: c.stats.gols, a: c.stats.assist });
  return l;
}
function historiaLigaHtml(s: Save): string {
  const c = s.carreira, lid = infoLiga(c.ligaId).id, feitas = Math.max(0, Math.min(nRodadas(c), c.semana - SEMANAS_PRE));
  return perfilCompHtml(s, lid, perfilDaLiga(pacote, lid, minhasTemporadas(s), feitas, infoLiga(c.ligaId).nome), true);
}
function historiaCopaHtml(s: Save, id: CopaId): string {
  const k = chaveCopa(id), ed = s.carreira.histCopas?.[k] ?? [];
  return perfilCompHtml(s, id, perfilDaCopa(pacote, COPAS[id]?.nome ?? id, ed), false);
}
/** A tela do perfil de uma competição (liga ou copa). */
function perfilCompHtml(s: Save, identId: string, p: PerfilCompeticao, liga: boolean): string {
  const ano = (t?: number) => (t === undefined ? "" : String(ANO_INICIAL + t));
  const quem = (x: Nome) => x.eu ? `<b style="color:var(--ouro)">${esc(s.jogador.apelido)}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(x.nome)}</button>`;
  const sub = (t: string, extra = "") => `<p class="rotulo" style="margin:16px 0 6px">${t}${extra ? ` <small class="sub" style="text-transform:none;letter-spacing:0">${extra}</small>` : ""}</p>`;
  const tabela = (l: Nome[], un: string, comAno = false, anoNaFrente = false) => l.length ? `<table><tbody>${l.map((x, i) => `<tr class="${x.eu ? "meu" : ""}"><td>${anoNaFrente ? ano(x.t) : i + 1}</td><td>${quem(x)} <small class="sub">${linkClube(x.clubeId)}${comAno && !anoNaFrente && x.t !== undefined ? ` · ${ano(x.t)}` : ""}</small></td><td class="n"><b>${x.valor}</b> <small class="sub">${un}</small></td></tr>`).join("")}</tbody></table>` : `<p class="sub">Ainda sem números.</p>`;
  const vazio = !p.edicoes;
  const cab = bannerComp(identId, esc(p.nome), vazio ? "A história começa no fim desta temporada" : `${p.edicoes} ${p.edicoes === 1 ? "edição" : "edições"} desde ${ANO_INICIAL}`);
  const maiores = p.maiores.length ? `${sub("Maiores campeões")}${p.maiores.slice(0, 8).map((m, i) => `<div class="premio-l${i === 0 ? " ouro" : ""}"><span class="rotulo">${"🏆".repeat(Math.min(m.titulos, 5))}${m.titulos > 5 ? "+" : ""}</span><span>${linkClube(m.clube)} <small class="sub">${m.anos.map((t) => ano(t)).join(", ")}</small></span><b>${m.titulos}</b></div>`).join("")}` : "";
  const campeoes = p.campeoes.length ? `${sub("Campeões, ano a ano")}<table><tbody>${p.campeoes.slice(0, 12).map((x) => `<tr class="${x.clube === s.carreira.clubeId ? "meu" : ""}"><td>${ano(x.t)}</td><td><b>${linkClube(x.clube)}</b>${x.vice ? ` <small class="sub">vice: ${linkClube(x.vice)}</small>` : ""}</td><td class="n"><small class="sub">${x.pts !== undefined ? `${x.pts} pts` : esc(x.placar ?? "")}</small></td></tr>`).join("")}</tbody></table>${p.campeoes.length > 12 ? `<p class="sub">…e mais ${p.campeoes.length - 12} edições.</p>` : ""}` : "";
  const recordes = p.recordes.length ? `${sub("Recordes")}${p.recordes.map((r) => `<div style="padding:7px 0;border-bottom:1px solid var(--linha)"><small class="sub" style="display:block">${esc(r.titulo)}${r.t !== undefined ? ` · ${ano(r.t)}` : ""}</small><b${r.eu ? ' style="color:var(--ouro)"' : ""}>${esc(r.texto)}</b></div>`).join("")}` : "";
  const artAno = p.artilheirosAno.length ? `${sub(liga ? "Artilheiro de cada temporada" : "Artilheiro de cada edição")}${tabela(p.artilheirosAno.slice(0, 10), "gols", true, true)}` : "";
  return `<div class="ed"><div class="comp-wrap" style="${estiloIdent(identidade(identId))}">${cab}</div>
    ${vazio && !p.artilheiros.length ? `<p class="sub" style="margin-top:10px">Esta competição ainda não tem história no jogo: no fim da temporada entram o campeão, os artilheiros e os recordes. Volte depois!</p>` : ""}
    ${maiores}${campeoes}
    ${p.artilheiros.length ? `${sub("Maiores artilheiros", liga && !vazio ? "todos os tempos, com a temporada atual" : "todos os tempos")}${tabela(p.artilheiros, "gols")}` : ""}
    ${p.assistentes.length ? `${sub("Maiores garçons", "assistências")}${tabela(p.assistentes, "assist.")}` : ""}
    ${p.jogos.length ? `${sub("Quem mais jogou")}${tabela(p.jogos, "jogos")}` : ""}
    ${p.golsTemp.length ? `${sub(liga ? "Mais gols numa temporada" : "Mais gols numa edição")}${tabela(p.golsTemp, "gols", true)}` : ""}
    ${p.assistTemp.length ? `${sub(liga ? "Mais assistências numa temporada" : "Mais assistências numa edição")}${tabela(p.assistTemp, "assist.", true)}` : ""}
    ${artAno}${recordes}
    <p class="sub" style="margin-top:12px">${liga ? "A história conta desde o começo do jogo. O público é estimado pelo estádio e pelo tamanho do jogo." : "As copas guardam o placar de cada jogo; os gols de cada time são dos jogadores dele (os seus, com os números de verdade). O público é estimado pelo estádio e pela fase."}</p></div>`;
}

/** Os últimos 5 resultados em bolinhas (verde, cinza, vermelho). */
const bolinhasForma = (f?: string) => `<span class="forma">${(f ?? "").padStart(5, "·").split("").map((r) => `<i class="f-${r === "V" ? "v" : r === "E" ? "e" : r === "D" ? "d" : "x"}" title="${r === "V" ? "Vitória" : r === "E" ? "Empate" : r === "D" ? "Derrota" : ""}"></i>`).join("")}</span>`;
/** Calendário da temporada do clube: uma casinha por rodada, com resultado (passado) ou adversário (futuro). */
function calendarioHtml(s: Save): string {
  const c = s.carreira;
  if (c.fase || c.formacao || c.mercado?.semClube) return "";
  const n = nRodadas(c), atual = c.semana - SEMANAS_PRE, pl = c.placaresRodada ?? {};
  const cel: string[] = [];
  for (let r = 0; r < n; r++) {
    const g = jogosDaRodada(c, r).find((x) => x.casa === c.clubeId || x.fora === c.clubeId);
    if (!g) { cel.push(`<div class="cal-r folga"><small>${r + 1}</small><b>—</b></div>`); continue; }
    const casa = g.casa === c.clubeId, adv = casa ? g.fora : g.casa, info = infoClube(pacote, adv), p = pl[r], cl = ehClassico(pacote, c.clubeId, adv);
    const res = p ? (p[0] > p[1] ? "v" : p[0] === p[1] ? "e" : "d") : r < atual ? "x" : "";
    const [k1, k2] = info?.cores ?? ["#555", "#FFF"];
    cel.push(`<div class="cal-r ${res}${r === atual ? " agora" : ""}${cl ? " classico" : ""}" title="Rodada ${r + 1} · ${casa ? "em casa" : "fora"} contra ${esc(info?.nome ?? "")}${p ? ` · ${p[0]}×${p[1]}` : ""}"><small>${r + 1}${cl ? " 🔥" : ""}</small>
      <span class="cal-esc" style="background:linear-gradient(135deg,${k1} 55%,${k2} 55%)"></span><b>${p ? `${p[0]}-${p[1]}` : esc((info?.nome ?? "").replace(/^(CR|SE|SC|EC|FC|CA)\s+/i, "").slice(0, 3).toUpperCase())}</b><i>${casa ? "🏠" : "✈️"}</i></div>`);
  }
  const v = Object.values(pl).filter(([a, b]) => a > b).length, e = Object.values(pl).filter(([a, b]) => a === b).length, d = Object.values(pl).filter(([a, b]) => a < b).length;
  return `<p class="rotulo" style="margin-top:16px">Sua temporada <small>${v}V ${e}E ${d}D</small></p><div class="calendario">${cel.join("")}</div>`;
}
/** Tabela zerada (antes da primeira rodada da base). */
const novaTabelaDe = (c: Save["carreira"]) => c.tabela.map((x) => ({ ...x, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, pts: 0 }));
let msgEvento: { titulo: string; texto: string } | undefined;
let msgVisual: { texto: string; ok: boolean } | undefined, areaTat: AreaTatuagem = "antebracoD", trajeVisto: "jogo" | "casual" = "jogo";
const CHAVE_ANUNCIO = "mycarrerinha:anuncio";
function anuncioDe(s: Save, n: Noticia): string {
  const img = n.img as Extract<ImgNoticia, { k: "transferencia" }>, info = infoClube(pacote, img.clube);
  return anuncioTransferencia({ id: info.id, clube: info.nome, apelidoClube: info.nome, cores: info.cores, liga: infoLiga(info.ligaId).nome, jogador: s.jogador.apelido, numero: s.jogador.numero, tipo: img.tipo as "transferencia", ate: img.ate, taxa: img.taxa, corpoSvg: corpoDe(s, "jogo", img.clube) });
}
function cardAnuncio(s: Save): string {
  const n = s.noticias.find((x) => x.img?.k === "transferencia");
  if (!n) return "";
  const chave = `${s.semente}|${n.semana}|${n.titulo}`;
  if (s.carreira.anuncioFechado === chave || ler<string>(CHAVE_ANUNCIO) === chave) return "";
  return `<section class="painel anuncio-card"><p class="rotulo">Anúncio oficial</p><div class="anuncio-grande">${anuncioDe(s, n)}</div><button class="botao sec peq" data-acao="fechar-anuncio" data-chave="${esc(chave)}">Fechar</button></section>`;
}
function blocoVisual(s: Save): string {
  const v = visualDe(s.jogador), aviso = msgVisual ? `<p class="msg-mercado ${msgVisual.ok ? "ok" : "nao"}">${esc(msgVisual.texto)}</p>` : "";
  msgVisual = undefined;
  const chips = <T extends string>(campo: string, opcoes: [T, string][], atual: T) => `<div class="chips" style="flex-wrap:wrap">${opcoes.map(([k, n]) => `<button class="chip${atual === k ? " ativo" : ""}" data-vis="${campo}" data-val="${k}">${esc(n)}</button>`).join("")}</div>`;
  const atualTat = v.tatuagens[areaTat];
  const designs = TATUAGENS.filter((t) => t.areas.includes(areaTat));
  return `${aviso}<p class="rotulo">Visual</p>
    <div class="visual-duplo"><button class="figura${trajeVisto === "jogo" ? " ativo" : ""}" data-traje="jogo">${corpoDe(s, "jogo")}<small>Uniforme</small></button><button class="figura${trajeVisto === "casual" ? " ativo" : ""}" data-traje="casual">${corpoDe(s, "casual")}<small>Dia a dia</small></button></div>
    <p class="sub" style="margin:12px 0 6px;font-weight:600">Físico</p>${chips("fisico", (Object.keys(NOME_FISICO) as Fisico[]).map((k) => [k, NOME_FISICO[k]]), v.fisico)}
    <p class="sub" style="margin:12px 0 6px;font-weight:600">Uniforme</p>${chips("manga", [["curta", "Manga curta"], ["longa", "Manga longa"]], v.manga)}${chips("caimento", [["justo", "Justo"], ["largo", "Largo"]], v.caimento)}${chips("meiao", [["alto", "Meião alto"], ["baixo", "Meião baixo"]], v.meiao)}
    <p class="sub" style="margin:12px 0 6px;font-weight:600">Segunda pele (por baixo do uniforme)</p>${chips("segundaPele", [["nenhuma", "Sem"], ["braco", "Manga de compressão"], ["corpo", "Corpo todo"]], v.segundaPele ?? "nenhuma")}${(v.segundaPele ?? "nenhuma") !== "nenhuma" ? `<div class="cores-roupa">${CORES_ROUPA.map((c, i) => `<button class="cor${(v.corSegundaPele ?? 1) === i ? " ativo" : ""}" style="--c:${c}" data-vis="corSegundaPele" data-val="${i}" aria-label="${esc(NOMES_ROUPA[i])}"></button>`).join("")}</div>` : ""}
    <p class="sub" style="margin:12px 0 6px;font-weight:600">Dia a dia</p>${chips("casual", (Object.keys(NOME_CASUAL) as RoupaCasual[]).map((k) => [k, NOME_CASUAL[k]]), v.casual)}${roupasLiberadas(s).length ? `<p class="sub" style="margin:8px 0 4px">Blusão de marca (liberado pelo patrocínio)</p>${chipsRoupaPatro(s, "blusaoPatro", "Blusão")}` : ""}${chips("perna", [["bermuda", "Bermuda"], ["calca", "Calça"], ["jeans", "Jeans"], ["jogger", "Calça jogger"]], v.perna)}
    <div class="cores-roupa">${CORES_ROUPA.map((c, i) => `<button class="cor${v.corCasual === i ? " ativo" : ""}" style="--c:${c}" data-vis="corCasual" data-val="${i}" aria-label="${esc(NOMES_ROUPA[i])}"></button>`).join("")}</div>
    <p class="sub" style="margin:12px 0 6px;font-weight:600">Munhequeira (em campo)</p>${chips("munhequeira", [["nenhuma", "Sem"], ["uma", "Um pulso"], ["duas", "Os dois"]], v.munhequeira ?? "nenhuma")}
    ${(v.munhequeira ?? "nenhuma") !== "nenhuma" ? `<div class="cores-roupa"><button class="cor${(v.corMunhequeira ?? -1) < 0 ? " ativo" : ""}" style="--c:linear-gradient(135deg,${cores(s.carreira.clubeId)[0]} 50%,${cores(s.carreira.clubeId)[1] ?? "#fff"} 50%)" data-vis="corMunhequeira" data-val="-1" aria-label="Cor do clube"></button>${CORES_ROUPA.map((c, i) => `<button class="cor${v.corMunhequeira === i ? " ativo" : ""}" style="--c:${c}" data-vis="corMunhequeira" data-val="${i}" aria-label="${esc(NOMES_ROUPA[i])}"></button>`).join("")}</div>` : ""}
    ${blocoAparencia(s)}
    <p class="rotulo" style="margin-top:16px">Estúdio de tatuagem</p>
    <div class="chips" style="flex-wrap:wrap">${(Object.keys(NOME_AREA) as AreaTatuagem[]).map((a) => `<button class="chip${areaTat === a ? " ativo" : ""}" data-tarea="${a}">${esc(NOME_AREA[a])}${v.tatuagens[a] ? " •" : ""}</button>`).join("")}</div>
    ${atualTat ? `<p class="sub" style="margin-top:8px">${esc(NOME_AREA[areaTat])}: <b>${esc(TATUAGEM[atualTat].nome)}</b>. <button class="botao sec peq" data-tat-remover="${areaTat}">Tirar com laser (${dinheiro(custoRemocao(atualTat))})</button></p>`
      : `<div class="tat-lista">${designs.map((t) => `<button class="tat-op" data-tat="${t.id}"><span class="tat-prev">${previaTatuagem(t.id)}</span><b>${esc(t.nome)}</b><small>${dinheiro(t.preco)}</small></button>`).join("")}</div>`}
    ${!tatuagemVisivel(areaTat, v, trajeVisto) ? `<p class="sub">Com essa roupa, a tatuagem nessa parte fica escondida.</p>` : ""}`;
}
let abaAp: "cabelo" | "acessorios" | "rosto" = "cabelo";
/** Barbearia, acessórios e rosto: mexe na aparência do jogador. */
function blocoAparencia(s: Save): string {
  const a = { ...APARENCIA_PADRAO, ...((s.jogador.aparencia as Partial<Aparencia>) ?? {}) }, v = visualDe(s.jogador);
  const chipsAp = <T extends string>(campo: string, ops: { id: T; nome: string }[], atual: T | undefined) => `<div class="chips" style="flex-wrap:wrap">${ops.map((o) => `<button class="chip${atual === o.id ? " ativo" : ""}" data-ap="${campo}" data-val="${o.id}">${esc(o.nome)}</button>`).join("")}</div>`;
  const coresAp = (campo: string, lista: string[], nomes: string[], atual: number) => `<div class="cores-roupa">${lista.map((c, i) => `<button class="cor${atual === i ? " ativo" : ""}" style="--c:${c}" data-ap="${campo}" data-val="${i}" aria-label="${esc(nomes[i])}"></button>`).join("")}</div>`;
  const liga = (campo: string, nome: string, on: boolean | undefined) => `<button class="chip${on ? " ativo" : ""}" data-ap="${campo}" data-val="${on ? "0" : "1"}">${esc(nome)}</button>`;
  const sub = (t: string) => `<p class="sub" style="margin:12px 0 6px;font-weight:600">${t}</p>`;
  const ac = acessoriosAtivos(s.carreira.patrocinios), temPatro = Object.keys(ac).length > 0;
  let corpo = "";
  if (abaAp === "cabelo") corpo = sub("Corte") + chipsAp("cabelo", CABELOS, a.cabelo) + sub("Cor") + coresAp("corCabelo", CORES_CABELO, NOMES_CABELO_COR, a.corCabelo) + sub("Barba") + chipsAp("barba", BARBAS, a.barba);
  else if (abaAp === "acessorios") corpo = sub("Na cabeça") + chipsAp("acessorio", ACESSORIOS, a.acessorio ?? "nenhum") +
    ((a.acessorio === "faixa" || a.acessorio === "bandana") ? coresAp("corAcessorio", CORES_ROUPA, NOMES_ROUPA, a.corAcessorio ?? 0) : "") +
    sub("Piercing") + chipsAp("piercing", PIERCINGS, a.piercing ?? "nenhum") +
    sub("Joias") + `<div class="chips" style="flex-wrap:wrap">${liga("brinco", "Brinco esquerdo", a.brinco)}${liga("brinco2", "Brinco direito", a.brinco2)}${liga("corrente", "Corrente", a.corrente)}</div>` +
    sub("Boné de marca") + (roupasLiberadas(s).length ? chipsRoupaPatro(s, "bonePatro", "Boné") : `<p class="sub">Fechando com uma marca de material esportivo ou de energético, o boné dela fica liberado aqui.</p>`) + sub("Dos patrocinadores") + (temPatro
      ? `<p class="sub">${Object.values(ac).map((x) => x!.tipo === "oculos" ? "Óculos escuros" : x!.tipo === "relogio" ? "Relógio" : "Fone").join(", ")} por contrato (aparecem fora de campo).</p><div class="chips">${`<button class="chip${v.semAcessorioPatro ? "" : " ativo"}" data-vis="semAcessorioPatro" data-val="${v.semAcessorioPatro ? "" : "1"}">${v.semAcessorioPatro ? "Usar de novo" : "Usando"}</button>`}</div>`
      : `<p class="sub">Óculos, relógio e fone de marca só chegam quando você for muito seguido: as marcas de acessório procuram a partir de alguns milhões de seguidores.</p>`);
  else corpo = `<p class="sub">Ajuste fino do rosto (o que a genética não decidiu, a câmera decide).</p>` + sub("Formato") + chipsAp("rosto", ROSTOS, a.rosto) + sub("Olhos") + chipsAp("formatoOlho", OLHOS, a.formatoOlho) + sub("Nariz") + chipsAp("nariz", NARIZES, a.nariz) + sub("Boca") + chipsAp("boca", BOCAS, a.boca);
  return `<p class="rotulo" style="margin-top:16px">Aparência</p><div class="chips">${([["cabelo", "Cabelo e barba"], ["acessorios", "Acessórios"], ["rosto", "Rosto"]] as const).map(([k, n]) => `<button class="chip${abaAp === k ? " ativo" : ""}" data-abaap="${k}">${n}</button>`).join("")}</div>${corpo}`;
}
let cartazNovo: ContratoPatrocinio | undefined;
/** Na campanha de acessório, a foto é fora de campo e com o produto no rosto. */
const fotoCampanha = (s: Save, m: Marca) => m.acessorio ? svgFoto({ aparencia: apDe(s, m), traje: "social", pescoco: tatuagemPescoco(visualDe(s.jogador).tatuagens.pescoco) }) : foto(s);
const cartaz = (s: Save, k: ContratoPatrocinio) => cartazPatrocinio(MARCA[k.marca], fotoCampanha(s, MARCA[k.marca]), s.jogador.apelido, s.jogador.numero, k.desde);
function cardPatrocinio(s: Save): string {
  if (cartazNovo) {
    const k = cartazNovo, m = MARCA[k.marca]; cartazNovo = undefined;
    return `<section class="painel patro"><p class="rotulo">Campanha lançada</p><div class="cartaz-grande">${cartaz(s, k)}</div>
      <p class="sub">Você é o novo rosto da ${esc(m.nome)}. ${esc(NOME_CONTRATO[k.tipo].nome)} · ${k.meses} meses · ${dinheiro(k.mensal)}/mês${k.luvas ? ` · ${dinheiro(k.luvas)} de luvas` : ""}.</p></section>`;
  }
  const p = s.carreira.propPatrocinio, m = p && MARCA[p.marca];
  if (!p || !m) return "";
  const det = (o: OfertaPatrocinio) => o.tipo === "desempenho" ? `${dinheiro(o.mensal)}/mês + ${dinheiro(o.bonusGol)} por gol, ${dinheiro(o.bonusAssist)} por assistência, ${dinheiro(o.bonusNota)} por nota 8+` : `${dinheiro(o.mensal)}/mês${o.luvas ? ` + ${dinheiro(o.luvas)} de luvas` : ""}`;
  return `<section class="painel patro"><p class="rotulo">Proposta de patrocínio · ${esc(NOME_CATEGORIA[m.categoria])}</p>
    <div class="patro-topo">${logoSvg(m, 34)}<span class="sub">“${esc(m.slogan)}”</span></div>
    <div class="patro-opcoes">${p.opcoes.map((o) => `<button class="patro-op" data-patro="${o.tipo}"><b>${NOME_CONTRATO[o.tipo].nome}</b><span>${det(o)}</span><small>${o.meses} meses · ${esc(NOME_CONTRATO[o.tipo].texto)}</small></button>`).join("")}</div>
    <button class="botao sec peq" data-patro="recusar">Recusar a ${esc(m.nome)}</button></section>`;
}
const compacto = (n: number) => n >= 1e6 ? `${(n / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: n >= 1e8 ? 0 : 1 })} mi` : n >= 1e4 ? `${Math.round(n / 1e3).toLocaleString("pt-BR")} mil` : n.toLocaleString("pt-BR");
function cardEvento(s: Save): string {
  if (msgEvento) { const m = msgEvento; msgEvento = undefined; return `<section class="painel evento"><p class="rotulo">Fora de campo · ${esc(m.titulo)}</p><p>${esc(m.texto)}</p></section>`; }
  const e = eventoPendente(pacote, s);
  if (!e) return "";
  return `<section class="painel evento"><p class="rotulo">Fora de campo</p><h2>${esc(e.titulo)}</h2><p class="sub">${esc(e.texto)}</p>
    <div class="ferr-botoes">${e.opcoes.map((o) => `<button class="botao sec" data-evento="${o.id}">${esc(o.rotulo)}${o.custo < 0 ? `<small>${dinheiro(-o.custo)}</small>` : ""}</button>`).join("")}</div></section>`;
}
/** Agentes: o atual, a conversa de comissão em aberto e o botão que abre a tela completa. */
function agentesHtml(s: Save): string {
  const c = s.carreira, pct = (x: number) => `${(x * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
  const n = c.negAgente, a = infoAgente(c.agente), com = comissaoDo(c.agente, c.comissaoAgente), h = habilidadesDoAgente(c.agente);
  const resumo = `<div class="agente atual">${avatarAgente(s, c.agente, "ag-rosto grande")}<div><b>${esc(a.nome)}</b> <span class="sub">· ${esc(a.quem)}</span>
    <p class="sub" style="margin:2px 0">Comissão ${pct(com)}${c.agente === FAMILIA ? "" : ` · Negociação ${estrelas(h.negociacao)} · Rede ${estrelas(h.rede)} · Salário ${estrelas(h.salario)}`}</p></div></div>`;
  const painel = n ? `<div class="agente atual"><div><b>Conversa com ${esc(infoAgente(n.id).quem)}</b><p class="sub" style="margin:2px 0">Ele pede ${pct(n.pedido)} de comissão. Rodada ${n.rodada} de 4.</p>
    <div class="ferr-botoes"><button class="botao peq" data-agente-resp="aceitar">Aceitar</button><button class="botao sec peq" data-agente-resp="recusar">Recusar</button></div>
    <div class="ferr-botoes" style="margin-top:6px">${[0.7, 0.85, 1].map((f) => `<button class="botao sec peq" data-agente-resp="contra" data-com="${Math.round(n.pedido * f * 10000) / 10000}">Oferecer ${pct(n.pedido * f)}</button>`).join("")}</div></div></div>` : "";
  return `${painel}${resumo}<div class="ferr-botoes" style="margin-top:8px"><button class="botao sec peq" data-ag-abrir="1">Ver todos os agentes (${BANCO.length + 1})</button></div>`;
}
/** Estrelas de 1 a 5 (habilidades e nível). */
/** Ordenação e filtros da tela de agentes (ficam entre aberturas). */
let agOrd = { col: "negociacao", desc: true };
let agFiltro = { pais: "", nivelMin: 0, soAceitam: false };
const paisNomeAgente = (id: string) => PAISES.find((x) => x.id === id)?.nome ?? id;
function valorAgente(col: string, a: AgenteBanco): string | number {
  const h = habilidadesDoAgente(a.id), p = perfilAgente(a.id);
  switch (col) {
    case "nome": return a.nome;
    case "pais": return paisNomeAgente(a.pais);
    case "nivel": return a.nivel;
    case "negociacao": return h.negociacao;
    case "rede": return h.rede;
    case "salario": return h.salario;
    case "comissao": return p.comissao;
    case "exige": return p.requisito.fama;
    default: return 0;
  }
}
/** Tela completa de agentes: tabela com estrelas, ordenação por coluna e filtros. */
function telaAgentesHtml(s: Save): string {
  const c = s.carreira, pct = (x: number) => `${(x * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
  const aceitaJogador = (id: string) => { const r = perfilAgente(id).requisito; return c.fama >= r.fama || ovr(s.jogador) >= r.ovr; };
  const paises = [...new Set(BANCO.map((a) => a.pais))].sort((x, y) => paisNomeAgente(x).localeCompare(paisNomeAgente(y), "pt-BR"));
  const lista = BANCO.filter((a) => (!agFiltro.pais || a.pais === agFiltro.pais) && a.nivel >= agFiltro.nivelMin && (!agFiltro.soAceitam || aceitaJogador(a.id) || c.agente === a.id));
  lista.sort((x, y) => {
    const vx = valorAgente(agOrd.col, x), vy = valorAgente(agOrd.col, y);
    const r = typeof vx === "string" ? vx.localeCompare(String(vy), "pt-BR") : (vx as number) - (vy as number);
    return agOrd.desc ? -r : r;
  });
  const th = (col: string, rot: string) => `<th><button class="ag-ord" data-ag-ord="${col}">${rot}${agOrd.col === col ? (agOrd.desc ? " ▼" : " ▲") : ""}</button></th>`;
  const situacao = (id: string) => {
    if (c.agente === id) return `<span class="tag titular">Seu agente</span>`;
    if (c.negAgente?.id === id) return `<small class="sub">Em conversa</small>`;
    const pode = podeContratarAgente(s, id);
    return pode.ok ? `<button class="botao sec peq" data-agente-iniciar="${id}">Negociar</button>` : `<small class="sub">${esc(pode.msg || "Não aceita você")}</small>`;
  };
  const familia = `<tr class="${c.agente === FAMILIA ? "atual" : ""}"><td><div class="ag-nome">${avatarAgente(s, FAMILIA)}<div><b>Família</b><br><small class="sub">Seu pai cuida de tudo. Não cobra, mas conhece pouca gente.</small></div></div></td><td>${esc(paisNomeAgente(s.jogador.pais))}</td><td>—</td><td>—</td><td>—</td><td>—</td><td>0%</td><td>Local</td><td>Sem exigência</td><td>${c.agente === FAMILIA ? `<span class="tag titular">Seu agente</span>` : `<button class="botao sec peq" data-agente="${FAMILIA}">Voltar para a família</button>`}</td></tr>`;
  const linhas = lista.map((a) => {
    const h = habilidadesDoAgente(a.id), p = perfilAgente(a.id), ligas = ligasDoAgente(a.id, s.jogador.pais);
    const alcance = ligas === "todas" ? "Mundo" : alcanceCurto(ligas);
    return `<tr class="${c.agente === a.id ? "atual" : ""}"><td><div class="ag-nome">${avatarAgente(s, a.id)}<div><b>${esc(a.nome)}</b><br><small class="sub">${esc(a.frase)}</small></div></div></td><td>${esc(paisNomeAgente(a.pais))}</td><td>${estrelas(a.nivel)}</td><td>${estrelas(h.negociacao)}</td><td>${estrelas(h.rede)}</td><td>${estrelas(h.salario)}</td><td>${pct(p.comissao)}</td><td>${esc(alcance)}</td><td>${p.requisito.fama ? `fama ${p.requisito.fama}+ ou nível ${p.requisito.ovr}+` : "Sem exigência"}</td><td>${situacao(a.id)}</td></tr>`;
  }).join("");
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">Agentes</h2><button class="botao sec peq" data-ag-fechar="1">Fechar</button></div>
    <div class="ferr-botoes" style="margin:10px 0;flex-wrap:wrap">
      <label class="sub">País <select data-ag-pais><option value="">Todos</option>${paises.map((p) => `<option value="${p}"${agFiltro.pais === p ? " selected" : ""}>${esc(paisNomeAgente(p))}</option>`).join("")}</select></label>
      <label class="sub">Nível mínimo <select data-ag-nivel>${[0, 1, 2, 3, 4, 5].map((n) => `<option value="${n}"${agFiltro.nivelMin === n ? " selected" : ""}>${n ? `${"★".repeat(n)} ou mais` : "Todos"}</option>`).join("")}</select></label>
      <label class="sub"><input type="checkbox" data-ag-aceita${agFiltro.soAceitam ? " checked" : ""}> Só os que aceitam você</label>
    </div>
    <p class="sub" style="margin:0 0 6px">Mostrando ${lista.length} de ${BANCO.length}. Clique no cabeçalho para ordenar.</p>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px">
      <thead><tr>${th("nome", "Agente")}${th("pais", "País")}${th("nivel", "Nível")}${th("negociacao", "Negociação")}${th("rede", "Rede")}${th("salario", "Salário")}${th("comissao", "Comissão")}<th>Alcance</th>${th("exige", "Exige")}<th>Situação</th></tr></thead>
      <tbody>${familia}${linhas}</tbody></table></div>`;
}
function renderAgentesDialog() { if (save) $("telaAgentes").innerHTML = telaAgentesHtml(save); }
/** Cliques na tela de agentes: abrir, fechar e ordenar. */
function agirAgentesDialog(d: DOMStringMap) {
  const dlg = $("dlgAgentes") as HTMLDialogElement;
  if (d.agAbrir !== undefined) { renderAgentesDialog(); dlg.showModal(); }
  else if (d.agFechar !== undefined) dlg.close();
  else if (d.agOrd !== undefined) {
    const col = d.agOrd!;
    agOrd = agOrd.col === col ? { col, desc: !agOrd.desc } : { col, desc: col !== "nome" && col !== "pais" };
    renderAgentesDialog();
  }
}
/** Consultores: equipe, vagas e a conversa em aberto (ver claude/conceito-mercado-agentes.md). */
function consultoresHtml(s: Save): string {
  const c = s.carreira, d = c.consultores ?? novosConsultores(), n = d.negociacao, total = vagas(c.fama);
  const lista = d.lista.map((x) => `<div class="agente atual"><div><b>${esc(NOME_ESP[x.esp])}</b> <span class="sub">· ${esc(NOME_DEGRAU[x.degrau])}</span><p class="sub" style="margin:2px 0">${esc(pedidoTexto(x.oferta))} · ${dinheiro(valorOferta(x.oferta, c.salario))}/mês</p><small class="sub">Eficácia ${Math.round(eficacia(x.degrau, x.desconto) * 100)}%${x.desconto > 0.4 ? " · pagando pouco: pode largar" : ""}</small></div></div>`).join("");
  let corpo: string;
  if (n) {
    const presets = [0.6, 0.8, 1].flatMap((f) => {
      const tab = n.tabela;
      const ofertas: Oferta[] = [{ modelo: "percentual", valor: Math.round((tab * f / c.salario) * 10000) / 10000 }, { modelo: "fixo", valor: Math.round(tab * f) }];
      return ofertas.map((o) => `<button class="botao sec peq" data-cons="contra" data-modelo="${o.modelo}" data-valor="${o.valor}">Oferecer ${esc(pedidoTexto(o))}</button>`);
    }).join("");
    corpo = `<div class="agente atual"><div><b>Conversa com ${esc(NOME_ESP[n.esp])} (${esc(NOME_DEGRAU[n.degrau])})</b><p class="sub" style="margin:2px 0">Ele pede ${esc(pedidoTexto(n.pedido))}. Rodada ${n.rodada} de 4.</p>
      <div class="ferr-botoes"><button class="botao peq" data-cons="aceitar">Aceitar o pedido</button><button class="botao sec peq" data-cons="recusar">Recusar</button></div>
      <div class="ferr-botoes" style="margin-top:6px">${presets}</div></div></div>`;
  } else {
    const abrir = ESPECIALIDADES.filter((e) => !d.lista.some((x) => x.esp === e)).map((e: Especialidade) => `<button class="botao sec peq" data-cons-iniciar="${e}" ${d.lista.length < total ? "" : "disabled"} title="${d.lista.length < total ? "" : "Sem vaga livre"}">Negociar ${esc(NOME_ESP[e])}</button>`).join("");
    corpo = `<div class="ferr-botoes">${abrir || `<small class="sub">Você já tem todas as especialidades disponíveis.</small>`}</div>`;
  }
  return `<p class="rotulo" style="margin-top:16px">Consultores <small>(${d.lista.length}/${total} vagas)</small></p>
    <p class="sub" style="margin-bottom:8px">Especialistas que negociam e trabalham por você.</p>
    <div style="display:flex;flex-direction:column;gap:8px">${lista}${corpo}</div>`;
}
/** Alcance do agente em poucas palavras: o Brasil inteiro vira "Brasil (todas as divisões)". */
function alcanceCurto(ligas: string[]): string {
  const br = ligas.filter((x) => x.startsWith("BRA")), fora = ligas.filter((x) => !x.startsWith("BRA"));
  return [...(br.length >= 4 ? ["Brasil (todas as divisões)"] : br.map((x) => infoLiga(x).curto)), ...fora.map((x) => infoLiga(x).curto)].join(", ");
}
function blocoPatrocinios(s: Save): string {
  const ks = s.carreira.patrocinios ?? [];
  if (!ks.length) return `<p class="rotulo" style="margin-top:16px">Patrocinadores</p><p class="sub">Nenhum ainda. As marcas aparecem conforme a sua fama cresce: uma por categoria, até quatro ao mesmo tempo.</p>`;
  return `<p class="rotulo" style="margin-top:16px">Patrocinadores · ${dinheiro(receitaPatrocinios(s.carreira))}/mês fixos</p>
    <div class="patro-galeria carrossel">${ks.map((k) => `<div class="patro-item">${cartaz(s, k)}<b>${esc(MARCA[k.marca].nome)}</b><small>${esc(NOME_CONTRATO[k.tipo].nome)} · ${dinheiro(k.mensal)}/mês · faltam ${k.restantes} ${k.restantes === 1 ? "mês" : "meses"}</small></div>`).join("")}</div>`;
}
function blocoVida(s: Save): string {
  const c = s.carreira, pd = padraoDe(c), g = gastosDoMes(pd, c.ligaId, c.salario, c.fama, c.formacao, manutencaoMensal(s.casa));
  const ir = c.formacao ? 0 : imposto(c.salario, c.ligaId), ag = comissaoDo(c.agente, c.comissaoAgente) * c.salario, liq = salarioLiquido(c);
  const sobra = liq + receitaPatrocinios(c) - g.total - (imovelAtual(s.casa).categoria === "alojamento" || ehDono(s.casa) ? 0 : imovelAtual(s.casa).aluguel);
  const pct = Math.round(100 * aliquota(c.ligaId));
  return `<p class="rotulo" style="margin-top:16px">Dinheiro do mês</p>
    <div class="kv" style="margin-top:6px"><span>Salário bruto</span><b>${dinheiro(c.salario)}</b>${ir ? `<span>Imposto (${pct}%)</span><b class="neg">−${dinheiro(ir)}</b>` : c.formacao ? "" : `<span>Imposto</span><b>${aliquota(c.ligaId) === 0 ? "isento no Golfo" : "isento (salário abaixo da faixa)"}</b>`}${ag ? `<span>Agente</span><b class="neg">−${dinheiro(ag)}</b>` : ""}${c.patrocinioMensal ? `<span>Campanhas (${c.mesesPatrocinio} meses)</span><b class="pos">+${dinheiro(c.patrocinioMensal)}</b>` : ""}${receitaPatrocinios(c) ? `<span>Patrocinadores (fixo)</span><b class="pos">+${dinheiro(receitaPatrocinios(c))}</b>` : ""}
    ${g.itens.filter((x) => x.valor).map((x) => `<span>${esc(x.nome)}</span><b class="neg">−${dinheiro(x.valor)}</b>`).join("")}
    ${!ehDono(s.casa) && imovelAtual(s.casa).aluguel ? `<span>Aluguel</span><b class="neg">−${dinheiro(imovelAtual(s.casa).aluguel)}</b>` : ""}
    <span><b>Sobra no mês</b></span><b class="${sobra >= 0 ? "pos" : "neg"}">${sobra >= 0 ? "" : "−"}${dinheiro(Math.abs(sobra))}</b></div>
    <p class="rotulo" style="margin-top:16px">Padrão de vida</p>
    ${ITENS_VIDA.map((k) => `<p class="sub" style="margin:10px 0 6px;font-weight:600">${VIDA[k].nome}</p><div class="chips" style="flex-wrap:wrap">${VIDA[k].niveis.map((n, i) => `<button class="chip${pd[k] === i ? " ativo" : ""}" data-vida="${k}" data-nivel="${i}">${esc(n.nome)}</button>`).join("")}</div><p class="sub" style="margin-top:4px">${esc(VIDA[k].niveis[pd[k]].texto)} ${dinheiro(Math.round(VIDA[k].niveis[pd[k]].custo * fCustoVida(c.ligaId)))}/mês${efeitoTxt(VIDA[k].niveis[pd[k]])}</p>`).join("")}
    <p class="rotulo" style="margin-top:16px">Redes sociais</p>
    <div class="kv" style="margin-top:6px"><span>Seguidores</span><b>${compacto(c.seguidores)}</b><span>Tendência</span><b>${tendencia(s)}</b><span>Engajamento</span><b>${Math.round(c.engajamento ?? 40)}/100</b></div><p class="sub" style="margin-top:4px">Engajamento é o quanto seus seguidores interagem: sobe quando você posta (Redes sociais no tempo livre) e cai quando some.</p>
    <p class="sub" style="margin-top:4px">Os seguidores acompanham sua fama, o tamanho do clube e o quanto você posta. Clube grande traz torcida nova de uma vez; ficar sem postar ou ir para um clube menor faz perder aos poucos.</p>`;
}
const efeitoTxt = (n: { moral?: number; recuperacao?: number; evolucao?: number; fama?: number }) => {
  const p = [n.moral ? `moral ${sinal(n.moral)}` : "", n.recuperacao ? `recuperação ${sinal(n.recuperacao)}` : "", n.evolucao ? `evolução ${sinal(n.evolucao)}%` : "", n.fama ? `fama ${sinal(n.fama)}` : ""].filter(Boolean);
  return p.length ? ` · ${p.join(", ")}` : "";
};
function tendencia(s: Save): string {
  const alvo = alvoDeSeguidores(pacote, s), seg = s.carreira.seguidores;
  return alvo > seg * 1.05 ? "subindo ↑" : alvo < seg * 0.95 ? "caindo ↓" : "estável";
}
// ------------------------------------------------------------------ número da camisa
function cardNumero(s: Save): string {
  const c = s.carreira;
  if (!c.escolhaNumero) return "";
  const g = gradeDoClube(pacote, s), clube = infoClube(pacote, c.clubeId), atual = +s.jogador.numero, livreAtual = !g[atual - 1]?.dono;
  const lib = g.filter((x) => x.liberado), saidas = saidasAtuais(pacote, s);
  const sel = numeroVisto ? g[numeroVisto - 1] : undefined;
  const msg = msgNumero ? `<p class="msg-mercado ${msgNumero.ok ? "ok" : "nao"}">${esc(msgNumero.texto)}</p>` : "";
  msgNumero = undefined;
  return `<section class="painel numero-card"><p class="rotulo">${c.escolhaNumero === "chegada" ? `Chegada ao ${esc(clube.nome)}` : "Começo de temporada"} · escolha sua camisa</p>
    ${livreAtual ? `<div class="ferr-botoes"><button class="botao" data-num-manter="1">Manter a ${atual}</button></div>` : `<p class="sub">A ${atual} já tem dono aqui: escolha outra abaixo.</p>`}
    <details${sel || !livreAtual || msg ? " open" : ""}><summary class="sub" style="margin-top:8px">Trocar de número${lib.length ? ` · liberadas: ${lib.map((x) => x.numero).join(", ")}` : ""}</summary>
    <p class="sub">${saidas.length && c.escolhaNumero === "temporada" ? `Saíram do elenco: ${esc(saidas.join(", "))}. ` : ""}${lib.length ? `Camisas liberadas: <b>${lib.map((x) => x.numero).join(", ")}</b>. ` : ""}Toque num número livre para ficar com ele; os ocupados mostram quem usa.</p>${msg}
    <div class="grade-num">${g.map((x) => `<button class="num${x.dono ? " ocupado" : ""}${x.liberado ? " liberado" : ""}${x.meu ? " meu" : ""}${sel?.numero === x.numero ? " visto" : ""}" data-num="${x.numero}" aria-label="${x.numero}${x.dono ? `, de ${esc(x.dono)}` : ", livre"}">${x.numero}</button>`).join("")}</div>
    ${sel?.dono ? `<p class="sub" style="margin-top:8px">A <b>${sel.numero}</b> é de ${esc(sel.dono)} (${NOME_POS[sel.posicao ?? ""] ?? "Goleiro"}).</p>` : ""}
    <div class="legenda-num"><span><i class="num meu"></i>sua</span><span><i class="num liberado"></i>liberada agora</span><span><i class="num ocupado"></i>ocupada</span></div>
    </details></section>`;
}

// ------------------------------------------------------------------ caminhos: convites de peneira, bolsa, draft
const ROTULO_CONVITE = { peneira: "Peneira", profissional: "Contrato profissional", universidade: "Bolsa de estudos", draft: "Draft", homegrown: "Homegrown" } as const;
function cardConvites(s: Save): string {
  const cs = caminhoDe(s.carreira).convites;
  const msg = msgConvite ? `<p class="msg-mercado ${msgConvite.ok ? "ok" : "nao"}">${esc(msgConvite.texto)}</p>` : "";
  msgConvite = undefined;
  if (!cs.length) return msg ? `<section class="painel">${msg}</section>` : "";
  return `<section class="painel convites"><p class="rotulo">${cs.length === 1 ? "Um convite" : `${cs.length} convites`} · escolha um caminho</p>${msg}
    ${cs.map((cv) => { const info = infoClube(pacote, cv.clubeId), li = infoLiga(info.ligaId);
      return `<div class="convite">${escudo(cv.clubeId)}<div><span class="tag">${ROTULO_CONVITE[cv.tipo]}</span><b>${esc(cv.titulo)}</b><small>${esc(li.curto)} · força ${Math.round(info.forca)}</small><p class="sub">${esc(cv.texto)}</p>
        <div class="ferr-botoes"><button class="botao peq" data-convite="${cv.id}" data-op="aceitar">${cv.tipo === "universidade" ? "Aceitar a bolsa" : cv.tipo === "peneira" ? "Ir à peneira" : "Assinar"}</button><button class="botao sec peq" data-convite="${cv.id}" data-op="recusar">${cv.tipo === "draft" ? "Recusar e seguir estudando" : "Recusar"}</button></div></div></div>`; }).join("")}</section>`;
}

// ------------------------------------------------------------------ posições
const ICONE_POS: Record<string, string> = { ZAG: "🛡️", LAT: "↔️", VOL: "⚓", MEI: "🎯", PON: "⚡", ATA: "⚽" };
function blocoTreinoPosicao(s: Save): string {
  const j = s.jogador, c = s.carreira, fam = familiaridadeDe(j), alvo = c.treinoPosicao;
  const sug = c.sugestaoPos?.aceita ? c.sugestaoPos.pos : undefined;
  const info = alvo ? (() => {
    const f = fam[alvo] ?? 0, sem = semanasParaAprender(j.at, j.posicao, alvo, f, sug === alvo);
    return `<div class="treino-pos-info"><div class="tp-barra"><i style="width:${f}%"></i><b style="left:${PODE_JOGAR}%"></b></div>
      <span>${NOME_POS[alvo]}: <b>${Math.round(f)}%</b> · ${f >= PODE_JOGAR ? "já pode jogar ali" : `joga ali a partir de ${PODE_JOGAR}%`} · faltam ~${sem} sem. para dominar${sug === alvo ? " · pedido do técnico (+30%)" : ""}. A evolução normal cai 10% enquanto treina.</span></div>`;
  })() : `<p class="sub" style="margin:4px 0 0">Escolha uma posição para treinar além do treino do clube. Quanto mais parecida com a sua e mais seus atributos combinam, mais rápido.</p>`;
  return `<details class="treino-pos"${msgPos ? " open" : ""}><summary class="rotulo" style="margin-top:8px">Treino de posição · ${alvo ? `${NOME_POS[alvo]} (${Math.round(fam[alvo] ?? 0)}%)` : "nenhum"}</summary>
    <div class="chips" style="flex-wrap:wrap"><button class="chip${!alvo ? " ativo" : ""}" data-tpos="">Nenhum</button>${POSICOES.filter((p) => p !== j.posicao).map((p) => `<button class="chip pos-chip${alvo === p ? " ativo" : ""}" data-tpos="${p}" title="${NOME_POS[p]}">${ICONE_POS[p]} ${NOME_POS[p]} <small>${Math.round(fam[p] ?? 0)}%</small></button>`).join("")}</div>${info}
    ${msgPos ? `<p class="msg-mercado ${msgPos.ok ? "ok" : "nao"}" style="margin:8px 0 0">${esc(msgPos.texto)}</p>` : ""}</details>`;
}
/** Mental e bola parada, a função que o técnico definiu, idiomas e curso de técnico. */
let msgExtra: { texto: string; ok: boolean } | undefined;
function blocoDetalhados(s: Save): string {
  const j = s.jogador, c = s.carreira, ex = extrasDe(j), fn = c.fase || c.formacao ? undefined : funcaoDoJogador(s), o = ovr(j);
  const det = `<p class="rotulo" style="margin-top:16px">Mental e bola parada</p><p class="sub" style="margin:4px 0 8px;font-size:12.5px">Como treinar: <b>Bola parada</b> na semana sobe falta e pênalti; <b>Psicólogo do esporte</b> sobe concentração, decisão e determinação. Em campo também conta: cobrar faltas e pênaltis, jogar bem os jogos grandes e ser capitão (liderança). As grandes decisões fora de campo deixam marca.</p><div class="atrs">${EXTRAS.map((k) => `<div title="${esc(DICA_EXTRA[k])}">${barra(NOME_EXTRA[k], ex[k], 99, ex[k] >= 75 ? "#74D394" : "#E3B341")}</div>`).join("")}</div>`;
  const funcoes = `<p class="rotulo" style="margin-top:16px">Sua função</p>${fn ? `<p class="sub" style="margin:4px 0 8px">O técnico escalou você como <b style="color:var(--giz)">${esc(fn.nome.toLowerCase())}</b>: ${esc(fn.desc.toLowerCase())}</p>` : `<p class="sub" style="margin:4px 0 8px">Na base e na várzea ninguém define função ainda.</p>`}
    ${funcoesDa(j.posicao).map((f) => { const est = estrelasEncaixe(encaixe(j.at, ex, f), o); return `<div class="kv" style="grid-template-columns:1fr auto;align-items:center;margin-bottom:6px"><span><b style="color:var(--giz)">${esc(f.nome)}</b> <span style="color:var(--ouro)">${"★".repeat(est)}${"☆".repeat(5 - est)}</span><br><small>${esc(f.desc)}</small></span>${fn && fn.id !== f.id ? `<button class="botao sec peq" data-pedir-funcao="${f.id}">Pedir</button>` : fn?.id === f.id ? `<span class="tag titular">Atual</span>` : ""}</div>`; }).join("")}
    <p class="sub" style="font-size:12.5px">Quanto mais estrelas, melhor você rende jogando assim. A função pesa na briga por posição e puxa o treino para o que ela pede.</p>`;
  return `${msgExtra ? `<p class="aviso-t ${msgExtra.ok ? "ok" : "erro"}" role="status" style="margin-top:12px">${esc(msgExtra.texto)}</p>` : ""}${det}${funcoes}<p class="sub" style="margin-top:12px">Idiomas e licença de técnico ficam em Vida › Rotina, na parte de Estudos. Morando fora, você também aprende a língua do país com o tempo.</p>`;
}
function blocoPosicoes(s: Save): string {
  const j = s.jogador, fam = familiaridadeDe(j);
  const linhas = [...POSICOES].sort((a, b) => (fam[b] ?? 0) - (fam[a] ?? 0)).map((p) => {
    const f = Math.round(fam[p] ?? 0), atual = p === j.posicao;
    return `<div class="pos-linha${atual ? " atual" : ""}"><span class="pos-nome">${ICONE_POS[p]} ${NOME_POS[p]}</span>
      <span class="pos-fam"><i style="width:${f}%;background:${f >= 100 ? "#74D394" : f >= PODE_JOGAR ? "#E3B341" : "#6B7A70"}"></i></span>
      <span class="pos-num">${f}%</span><span class="pos-ovr">${Math.round(ovrEm(j, p))}</span>
      ${atual ? `<span class="tag titular">Atual</span>` : f >= PODE_JOGAR ? `<button class="botao sec peq" data-mudapos="${p}">Jogar aqui</button>` : `<span class="pos-vazio"></span>`}</div>`;
  }).join("");
  return `<p class="rotulo" style="margin-top:16px">Posições · domínio e OVR em cada uma</p><div class="pos-lista">${linhas}</div>`;
}
function cardSugestao(s: Save): string {
  const sg = s.carreira.sugestaoPos;
  if (!sg || sg.aceita !== undefined) return "";
  const j = s.jogador, sem = semanasParaAprender(j.at, j.posicao, sg.pos, familiaridadeDe(j)[sg.pos] ?? 0, true);
  return `<section class="painel evento sugestao"><p class="rotulo">Conversa com o técnico</p><h2>"Talvez eu queira te usar de ${NOME_POS[sg.pos].toLowerCase()}. Vamos treinar?"</h2>
    <p class="sub">Seus atributos rendem ${Math.round(ovrEm(j, sg.pos) + (100 - (familiaridadeDe(j)[sg.pos] ?? 0)) * 0.07)} de OVR ali (hoje você joga de ${NOME_POS[j.posicao].toLowerCase()} com ${Math.round(ovr(j))}). Com o técnico acompanhando, o treino rende 30% mais: cerca de ${sem} semanas para dominar.</p>
    <div class="ferr-botoes"><button class="botao" data-sug="sim">Topo treinar<small>Técnico +4</small></button><button class="botao sec" data-sug="nao">Prefiro minha posição<small>Técnico −2</small></button></div></section>`;
}
// ------------------------------------------------------------------ relações
/** Escalação provável do adversário da semana (clube ou seleção): a chance de troca com cada um e o pedido. */
function cardCraque(s: Save): string {
  const t = trocaDeCamisa(pacote, s);
  if (!t || !t.onze.length) return "";
  const pedida = t.onze.find((x) => x.pedida), pct = (v: number) => `${Math.round(100 * v)}%`;
  const linha = (x: LinhaTroca) => `<div class="craque-linha">${camisaMini(t.adv, x.numero)}<div><b>${linkJogador(x.nome)}</b><small>${NOME_POS[x.posicao] ?? "Goleiro"} · OVR ${x.ovr} · ${rotuloNivel(x.nivel)}</small></div>
      ${x.tenho ? `<span class="tag">Camisa na coleção</span>` : x.pedida ? `<button class="botao peq" data-rel="${esc(x.nome)}" data-op="camisa">Pedida · ${pct(x.chance)}<small>tocar para cancelar</small></button>` : `<button class="botao sec peq" data-rel="${esc(x.nome)}" data-op="camisa">Pedir a camisa<small>${pct(x.chance)}</small></button>`}</div>`;
  return `<section class="painel craque"><p class="rotulo">Troca de camisa · ${linkClube(t.adv)}</p>
    <p class="sub">${pedida ? `Pedido feito: <b>${esc(pedida.nome)}</b>, ${pct(pedida.chance)} de chance.` : "Nenhum pedido. Escolha um jogador ou deixe sem pedir."} Um pedido por jogo; se você jogar, a troca acontece no apito final. Mais amizade, mais chance.</p>
    <details${pedida ? "" : " open"}><summary>Escalação provável (${t.onze.length})</summary>${t.onze.map(linha).join("")}</details></section>`;
}
function camisaMini(clubeId: string, numero: number): string {
  const [a, b] = cores(clubeId), c2 = b ?? "#FFFFFF";
  return `<svg class="camisa-mini" viewBox="0 0 40 36" aria-hidden="true"><path d="M12 2 L4 7 L1 15 L7 17 L9 13 L9 34 L31 34 L31 13 L33 17 L39 15 L36 7 L28 2 Q20 7 12 2 Z" fill="${a}" stroke="#0A0A0A" stroke-width="1.6" stroke-linejoin="round"/><text x="20" y="27" text-anchor="middle" font-family="Big Shoulders Display,sans-serif" font-weight="800" font-size="13" fill="${c2}" stroke="#0A0A0A" stroke-width=".6">${numero}</text></svg>`;
}
/** Contato aberto na lista (só ele mostra as ações). */
let relAberto: string | undefined;
function linhaRel(s: Save, x: Relacao, acoes: AcaoRel[], extra = "", clubeBusca?: string): string {
  const e = estrelasDoMundo(pacote).find((k) => k.nome === x.nome), cor = x.nivel >= 80 ? "#E3B341" : x.nivel >= 60 ? "#74D394" : x.nivel >= 40 ? "#6FB7E0" : "#8A968E";
  const conhecido = !!relacoesDe(s.carreira).lista[x.nome], fav = relacoesDe(s.carreira).favoritos?.includes(x.nome);
  const aberto = relAberto === x.nome;
  return `<div class="rel-linha${aberto ? " aberta" : ""}"><div class="rel-topo">${conhecido ? `<button class="fav${fav ? " on" : ""}" data-fav="${esc(x.nome)}" aria-label="${fav ? "Tirar dos favoritos" : "Pôr nos favoritos"}" aria-pressed="${!!fav}">★</button>` : ""}${camisaMini(x.clubeId, e?.numero ?? numeroDe(x.nome))}<div class="rel-nome"><button class="nome-hist" data-hist="${esc(x.nome)}"><b>${esc(x.nome)}</b></button>${x.camisa ? ` <span class="selo" title="Camisa trocada">👕</span>` : ""}${e ? ` <span class="selo estrela" title="Estrela">★ ${e.ovr}</span>` : ""}<small>${x.aposentado ? "Aposentado" : linkClube(x.clubeId)}${extra}</small></div>
    <button class="rel-nivel abre" data-relabre="${esc(x.nome)}" aria-expanded="${aberto}" aria-label="Ações com ${esc(x.nome)}"><span style="color:${cor}">${rotuloNivel(x.nivel)} <em class="seta">${aberto ? "▴" : "▾"}</em></span><span class="rel-barra"><i style="width:${x.nivel}%;background:${cor}"></i></span></button></div>
    ${aberto ? `<div class="rel-acoes">${acoes.map((a) => `<button class="chip" data-rel="${esc(x.nome)}" data-op="${a}"${clubeBusca ? ` data-clube="${clubeBusca}"` : ""}>${NOME_ACAO_REL[a]}</button>`).join("")}</div>` : ""}</div>`;
}

// ------------------------------------------------------------------ histórico de qualquer jogador (toca no nome)
function historicoHtml(s: Save, nome: string): string {
  const h = historicoDe(pacote, nome), l = h.linhas, ult = l[l.length - 1], onde = ondeJoga(pacote, nome);
  const rel = relacoesDe(s.carreira).lista[nome];
  if (!ult) return `<button class="fechar" data-acao="fechar-hist" aria-label="Fechar">✕</button><h1 style="margin-top:8px">${esc(nome)}</h1><p class="sub">Sem registro no mundo.</p>`;
  const agora = onde ? (onde.base ? `Base do ${linkClube(onde.clubeId)}` : linkClube(onde.clubeId)) : h.aposentouEm !== undefined ? `Aposentado em ${ANO_INICIAL + h.aposentouEm}` : "Sem clube";
  const pico = l.reduce((a, x) => (x.ovr > a.ovr ? x : a), l[0]);
  const tot = l.reduce((a, x) => { const st = statsDaLinha(pacote, nome, x); if (!st) return a; const e = x.t === s.carreira.temporada ? statsAte(st, Math.max(0, s.carreira.semana - SEMANAS_PRE), x.liga![4]) : st; return { j: a.j + e.j, g: a.g + e.g, a: a.a + e.a }; }, { j: 0, g: 0, a: 0 });
  const clubes = [...new Set(l.map((x) => x.clubeId))];
  const tag = onde && ult.idade <= 23 ? (ult.pot >= 86 ? `<span class="tag titular">Joia</span>` : ult.pot >= 78 && ult.pot - ult.ovr >= 8 ? `<span class="tag banco">Promessa</span>` : "") : "";
  const linhas = [...l].reverse().map((x, i, arr) => {
    const ant = arr[i + 1], d = ant ? x.ovr - ant.ovr : 0, mudou = ant && ant.clubeId !== x.clubeId;
    const st = statsDaLinha(pacote, nome, x), atual = x.t === s.carreira.temporada, feitas = Math.max(0, s.carreira.semana - SEMANAS_PRE);
    const e = st ? (atual ? statsAte(st, feitas, x.liga![4]) : st) : undefined;
    return `<tr${mudou ? ` class="mudou"` : ""}><td>${ANO_INICIAL + x.t}</td><td><span class="hist-clube">${escudo(x.clubeId)}<span>${linkClube(x.clubeId)}${x.base ? " <small>(base)</small>" : ""}</span></span></td><td class="n">${x.idade}</td><td class="n">${e ? e.j : "–"}</td><td class="n">${e ? e.g : "–"}</td><td class="n">${e ? e.a : "–"}</td><td class="n"><b>${x.ovr}</b>${d ? ` <small class="delta ${d > 0 ? "pos" : "neg"}">${d > 0 ? "+" : ""}${d}</small>` : ""}</td></tr>`;
  }).join("");
  const nat = ult.nat ?? nacionalidadeDe(pacote, nome);
  const vida = vidaDe(nome, ult.idade);
  const bandeira = nat ? `<span class="hist-pais">${bandeiraSvg(nat, "escudo bandeira")}<small>${esc(NOME_PAIS[nat] ?? nat)}</small></span>` : "";
  return `<button class="fechar" data-acao="fechar-hist" aria-label="Fechar">✕</button>
    <div class="hist-topo">${onde ? escudo(onde.clubeId) : ""}<div><small>${esc(NOME_POS[ult.posicao] ?? "Goleiro")} · ${ult.idade} anos</small><h1>${esc(nome)}</h1>${bandeira}<span class="sub">${agora}</span></div><div class="ovr"><strong>${ult.ovr}</strong><span>OVR</span></div></div>
    <div class="linha-info" style="margin:10px 0">${tag}<span>Pico <b>${pico.ovr}</b> em ${ANO_INICIAL + pico.t}</span><span><b>${clubes.length}</b> ${clubes.length === 1 ? "clube" : "clubes"}</span>${tot.j ? `<span><b>${tot.j}</b> jogos · <b>${tot.g}</b> gols · <b>${tot.a}</b> assist.</span>` : ""}${rel ? `<span>Relação: <b>${esc(rotuloNivel(rel.nivel))}</b></span>` : ""}</div>
    ${bloco("Fora do campo", [vida.origem, ...vida.familia, ...vida.jeito, `Gosta de ${vida.hobby}.`, `Sonha em ${vida.sonho}.`])}
    <table class="hist"><thead><tr><th>Ano</th><th>Clube</th><th class="n">Id.</th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">OVR</th></tr></thead><tbody>${linhas}</tbody></table>
    ${l[0].t === 0 && !l[0].base ? `<p class="sub" style="margin-top:8px">Antes de ${ANO_INICIAL}: carreira fora do registro do jogo.</p>` : ""}`;
}
/** Irmão jogador: clube, liga, posição, fase e a estatística da temporada (estimada: ele não está no mundo simulado). */
function irmaoHtml(s: Save, m: Familiar): string {
  const fb = m.futebol!, ano = ANO_INICIAL + s.carreira.temporada, idade = idadeDe(m, ano);
  const liga = fb.clubeId ? mundo(pacote).clube[fb.clubeId]?.ligaId : undefined;
  const onde = fb.clubeId ? `${linkClube(fb.clubeId)}${liga ? ` · ${esc(infoLiga(liga).nome)}` : ""}` : "Sem clube";
  const pro = fb.fase === "pro";
  // ele é jogador do mundo: os números vêm da história dele, como os de qualquer jogador
  const linhas = historicoDe(pacote, m.nome).linhas;
  const atual = linhas.find((x) => x.t === s.carreira.temporada && x.clubeId === fb.clubeId);
  const st = pro && atual ? statsDaLinha(pacote, m.nome, atual) : undefined;
  const fmtNota = (n: number) => n.toFixed(2).replace(".", ",");
  const anteriores = linhas.filter((x) => x.t < s.carreira.temporada).map((x) => ({ x, st: statsDaLinha(pacote, m.nome, x) })).filter((v) => v.st && v.st.j > 0);
  const tabela = anteriores.length ? `<p class="rotulo" style="margin-top:14px">Temporadas anteriores</p><table><thead><tr><th>Ano</th><th>Clube</th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">Nota</th></tr></thead><tbody>${anteriores.map(({ x, st: v }) => `<tr><td>${ANO_INICIAL + x.t}</td><td>${linkClube(x.clubeId)}</td><td class="n">${v!.j}</td><td class="n">${v!.g}</td><td class="n">${v!.a}</td><td class="n">${fmtNota(v!.n)}</td></tr>`).join("")}</tbody></table>` : "";
  return `<button class="fechar" data-acao="fechar-hist" aria-label="Fechar">✕</button>
    <h1 style="margin-top:8px">${esc(m.nome)}</h1>
    <p class="sub">${esc(parentescoCompleto(m, s.jogador.idade, ano))} · ${idade} anos · ${esc(NOME_FASE_IRMAO[fb.fase])}</p>
    <dl class="kv"><dt>Clube</dt><dd>${onde}</dd><dt>Posição</dt><dd>${NOME_POS[fb.posicao] ?? "–"}</dd><dt>OVR</dt><dd>${fb.ovr} <small class="sub">(potencial ${fb.pot})</small></dd></dl>
    ${pro ? (st ? `<p class="rotulo" style="margin-top:12px">Temporada ${ano}</p>
      <div class="tiles">${tile(String(st.j), "Jogos", "🏟️")}${tile(String(st.g), "Gols", "⚽")}${tile(String(st.a), "Assistências", "👟")}${tile(fmtNota(st.n), "Nota média", "⭐")}</div>` : `<p class="sub" style="margin-top:12px">Ainda sem jogos nesta temporada.</p>`) : `<p class="sub" style="margin-top:12px">Ainda não joga como profissional, então não tem estatística.</p>`}
    ${bloco("Jeito", jeitoDe(m, s.semente, false))}
    ${tabela}`;
}
/** Bloco com a lista de traços (jeito da pessoa). */
function bloco(titulo: string, itens: string[]): string {
  return itens.length ? `<p class="rotulo" style="margin-top:12px">${titulo}</p><ul class="sub" style="margin:4px 0 0 18px">${itens.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
}
/** Pai, mãe ou irmão sem futebol: jeito, relação e o que ele fala de você. */
/** Topo das fichas de pessoas: foto (quando tem), nome e a linha de quem é. */
const topoFicha = (foto: string | undefined, nome: string, linha: string) => `<button class="fechar" data-acao="fechar-hist" aria-label="Fechar">✕</button>
  <div class="ficha-topo">${foto ? `<span class="ficha-foto">${foto}</span>` : ""}<div><h1 style="margin:0">${esc(nome)}</h1><p class="sub" style="margin:4px 0 0">${linha}</p></div></div>`;
function familiarHtml(s: Save, m: Familiar): string {
  const ano = ANO_INICIAL + s.carreira.temporada, idade = idadeDe(m, ano), cor = corRelFam(m.relacao);
  const saude = m.saude === "doente" ? `<dt>Saúde</dt><dd>${m.tratamento ? "Em tratamento (você paga)" : "Doente, sem tratamento pago"}</dd>` : "";
  return `${topoFicha(rostoParente(m.parentesco, m.id, peleDoJogador(s)) ?? rostoIrmao(s, m), m.nome, `${esc(parentescoCompleto(m, s.jogador.idade, ano))} · ${idade} anos`)}
    <dl class="kv"><dt>Profissão</dt><dd>${esc(m.profissao)}</dd><dt>Relação</dt><dd><span style="color:${cor}">${rotuloRelacaoFam(m.relacao)}</span> <small class="sub">(${Math.round(m.relacao)})</small></dd>${saude}</dl>
    <div class="rel-barra" style="margin:8px 0"><i style="width:${m.relacao}%;background:${cor}"></i></div>
    <p>“${esc(falaSobreVoce(m.relacao))}”</p>
    ${bloco("Jeito", jeitoDe(m, s.semente, false))}`;
}
/** Ficha de uma mulher da sua vida (namorada, esposa, casinho, caso ou match): quem é, o jeito, os gostos e a história de vocês. */
function mulherHtml(s: Save, p: Par, tipo: string): string {
  const c = s.carreira, n = namoroDe(c), ab = semanaAbsJogo(c), prof = PROFISSOES[p.profissao], r = Math.round(p.relacao), cor = corRelFam(r);
  const semanas = Math.max(0, ab - p.desde), tempo = semanas < 8 ? `${Math.max(1, semanas)} ${semanas === 1 ? "semana" : "semanas"}` : semanas < SEMANAS_TEMPORADA ? `${Math.round(semanas / 4.3)} meses` : `${(semanas / SEMANAS_TEMPORADA).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} anos`;
  const g = gostosDe(p), q = Math.round(quimica(p, c.vidaNoturna));
  const filhos = (n.filhos ?? []).map((f, i) => [f, i] as const).filter(([f]) => f.mae === p.nome);
  const gravida = gravidasDe(n).find((x) => x.mae === p.nome);
  const situacao = p.exposto ? "Já saiu na mídia" : n.casos?.includes(p) ? "Ninguém sabe (por enquanto)" : "";
  const gostos = conheceGostos(p)
    ? `<p class="rotulo" style="margin-top:12px">Gostos</p><div class="gostos">${g.gosta.map((x) => `<span class="gosto sim">${ICO_GOSTO[x]}<small>${esc(NOME_GOSTO[x])}</small></span>`).join("")}<span class="gosto nao">${ICO_GOSTO[g.odeia]}<small>não suporta ${esc(NOME_GOSTO[g.odeia])}</small></span></div>`
    : `<p class="sub" style="margin-top:12px">Ela ainda não contou do que gosta. Converse mais um pouco.</p>`;
  return `${topoFicha(fotoDoPerfil(p), p.nome, `${tipo} · ${p.idade} anos`)}
    <p style="margin:10px 0">“${esc(p.bio)}”</p>
    <dl class="kv"><dt>Profissão</dt><dd>${esc(prof.nome)}</dd><dt>Cidade</dt><dd>${esc(p.cidade)}</dd><dt>Jeito</dt><dd>${esc(p.jeito)}</dd>
      <dt>${p.etapa === "match" ? "Conversando há" : "Juntos há"}</dt><dd>${tempo}</dd>
      ${p.etapa !== "match" ? `<dt>Conhece sua família</dt><dd>${p.conheceuFamilia ? "Sim" : "Ainda não"}</dd>` : ""}
      ${p.pet ? `<dt>Bichinho de vocês</dt><dd>${esc(p.pet)}</dd>` : ""}${situacao ? `<dt>Situação</dt><dd>${situacao}</dd>` : ""}${p.famosa ? `<dt>Fama</dt><dd>Celebridade</dd>` : ""}</dl>
    <p class="sub" style="margin:6px 0 0">${esc(prof.efeito)}</p>
    <div class="rel-nivel" style="margin-top:10px"><span style="color:${cor}">${esc(NOME_ETAPA[p.etapa])} · ${r}</span><span class="rel-barra"><i style="width:${r}%;background:${cor}"></i></span></div>
    <div class="rel-nivel"><span>Química · ${q}</span><span class="rel-barra"><i style="width:${q}%;background:linear-gradient(90deg,#E58FB1,#FF5C8A)"></i></span></div>
    <p class="sub" style="margin-top:6px">${esc(pensamentoDela(p))}</p>
    ${gostos}
    ${gravida || filhos.length ? `<p class="rotulo" style="margin-top:12px">Filhos com ela</p>${gravida ? `<p>🍼 Grávida: o bebê chega em ${Math.max(1, gravida.parto - ab)} semanas.</p>` : ""}${filhos.map(([f, i]) => `<p><button class="nome-hist" data-filhoperf="${i}">${esc(f.nome)}</button> <small class="sub">· ${(() => { const k = Math.max(0, ANO_INICIAL + c.temporada - f.ano); return k === 0 ? "bebê" : `${k} ${k === 1 ? "ano" : "anos"}`; })()}</small></p>`).join("")}` : ""}`;
}
function abrirMulher(id: string) {
  if (!save) return;
  const n = namoroDe(save.carreira), par = n.par;
  const achou: [Par, string] | undefined = par?.id === id ? [par, par.etapa === "casados" ? "Sua esposa" : par.etapa === "noivos" ? "Sua noiva" : par.etapa === "morando" ? "Mora com você" : "Sua namorada"]
    : (n.ficantes ?? []).find((x) => x.id === id) ? [(n.ficantes ?? []).find((x) => x.id === id)!, "Casinho"]
    : (n.casos ?? []).find((x) => x.id === id) ? [(n.casos ?? []).find((x) => x.id === id)!, "Caso escondido"]
    : n.matches.find((x) => x.id === id) ? [n.matches.find((x) => x.id === id)!, "Match"]
    : (() => { const e = exesDe(n, save.jogador.idade).find((x) => x.par.id === id); return e ? [e.par, `${e.como === "divorcio" ? "Ex-esposa" : "Ex-namorada"} · ${TEXTO_FIM[e.como]}`] as [Par, string] : undefined; })();
  if (!achou) return;
  $("telaHist").innerHTML = mulherHtml(save, achou[0], achou[1]);
  const d = $("dlgHist") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
function abrirParente(id: string) {
  if (!save) return;
  const m = familiaDe(pacote, save).membros.find((x) => x.id === id);
  if (!m) return;
  $("telaHist").innerHTML = m.futebol ? irmaoHtml(save, m) : familiarHtml(save, m);
  const d = $("dlgHist") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
/** Filho: idade, relação, habilidades (de 3 anos em diante, com o futebol se for o caso) e o jeito. */
function filhoHtml(s: Save, f: Filho, i: number): string {
  const idade = Math.max(0, ANO_INICIAL + s.carreira.temporada - f.ano), r = Math.round(f.relacao ?? 70);
  const h = new RNG(`habilidades|${s.semente}|${f.nome}|${f.ano}`);
  const habs: [string, number][] = [["Futebol", f.futebol ? f.futebol.ovr : h.int(25, 60)], ["Estudo", h.int(35, 90)], ["Sociabilidade", h.int(30, 90)], ["Criatividade", h.int(25, 90)]];
  const barra = (nome: string, v: number) => `<div class="rel-nivel"><span>${nome}</span><span class="rel-barra"><i style="width:${v}%;background:#6FB7E0"></i></span><b>${v}</b></div>`;
  const fase = f.futebol ? { escolinha: "Na escolinha de futebol", base: "Na base de um clube", pro: "Profissional", parou: "Largou o futebol" }[f.futebol.fase] : undefined;
  return `${topoFicha(retratoFilho(s, f, i), f.nome, `${f.menina ? "Filha" : "Filho"} · ${idade === 0 ? "recém-nascid" + (f.menina ? "a" : "o") : `${idade} ${idade === 1 ? "ano" : "anos"}`} · mãe: ${esc(f.mae)}${f.pensao ? " · mora com a mãe" : " · mora com você"}`)}
    <div class="rel-nivel"><span style="color:${corRelFam(r)}">Relação com você · ${r}</span><span class="rel-barra"><i style="width:${r}%;background:${corRelFam(r)}"></i></span></div>
    <p>“${esc(falaSobreVoce(r))}”</p>
    ${f.parto ? `<p class="sub">${f.parto === "ausente" ? "Você não estava no parto: ficou concentrado com o time." : f.parto === "licenca" ? "Você tirou licença-paternidade e estava lá quando nasceu." : "Você correu para a maternidade e viu nascer."}</p>` : ""}
    ${fase && f.futebol ? `<p class="sub">${fase} · OVR ${f.futebol.ovr} (potencial ${f.futebol.pot})</p>${f.futebol.fase === "escolinha" || f.futebol.fase === "base" ? `<p class="sub">Treinos com você nesta temporada: ${f.futebol.treino ?? 0} de 12${f.futebol.personal === ANO_INICIAL + s.carreira.temporada ? " · tem treinador particular" : ""}. Cada treino acelera a evolução no fim da temporada.</p>` : ""}` : ""}
    ${idade >= 3 ? `<p class="rotulo" style="margin-top:12px">Habilidades</p>${habs.map(([n, v]) => barra(n, v)).join("")}` : `<p class="sub" style="margin-top:12px">Ainda é bebê: as habilidades aparecem a partir dos 3 anos.</p>`}
    ${bloco("Jeito", jeitoDe({ id: `filho${i}-${f.ano}`, nome: f.nome }, s.semente, true, meninaDe(f)))}
    <p class="sub" style="margin-top:8px">${esc(quemPuxou(s, f, i))}</p>`;
}
function abrirFilhoPerfil(i: number) {
  if (!save) return;
  const f = (namoroDe(save.carreira).filhos ?? [])[i];
  if (!f) return;
  $("telaHist").innerHTML = filhoHtml(save, f, i);
  const d = $("dlgHist") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
function abrirIrmao(id: string) {
  if (!save) return;
  const m = familiaDe(pacote, save).membros.find((x) => x.id === id);
  if (!m?.futebol) return;
  $("telaHist").innerHTML = irmaoHtml(save, m);
  const d = $("dlgHist") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
function abrirHistorico(nome: string) {
  if (!save) return;
  $("telaHist").innerHTML = historicoHtml(save, nome);
  const d = $("dlgHist") as HTMLDialogElement;
  if (!d.open) d.showModal();
}

// ------------------------------------------------------------------ celular: contatos, busca e app de namoro
let telaCel: "contatos" | "busca" | "match" | "ex" | "agente" | "parcas" = "contatos", subImprensa: "noticias" | "redes" = "noticias", buscaLiga: string | undefined, buscaClube: string | undefined, buscaBase = false;
const iniciais = (nome: string) => nome.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
const peleDoJogador = (s: Save) => (s.jogador.aparencia as { pele?: number } | undefined)?.pele;
/** Rosto do agente: do banco pela região; a família (o pai cuidando da carreira) usa o rosto do pai. */
function rostoDoAgente(s: Save, id: string): string | undefined {
  if (id === FAMILIA) { const pai = familiaDe(pacote, s).membros.find((m) => m.parentesco === "pai" && !m.falecido); return pai ? rostoParente("pai", pai.id, peleDoJogador(s)) : undefined; }
  const a = BANCO.find((x) => x.id === id);
  return a ? rostoAgente(a.id, a.nome, a.pais) : undefined;
}
const hashTxt = (t: string) => { let h = 2166136261; for (const ch of t) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };
/** Irmão e irmã desenhados com as peças da criação de personagem: mesma pele, cor de cabelo e olhos do jogador; o resto varia. */
function rostoIrmao(s: Save, m: Familiar): string | undefined {
  if (m.parentesco !== "irmao" && m.parentesco !== "irma") return undefined;
  const meu = { ...APARENCIA_PADRAO, ...((s.jogador.aparencia as Partial<Aparencia>) ?? {}) }, h = (k: string) => hashTxt(`${m.id}|${k}`);
  const idade = ANO_INICIAL + s.carreira.temporada - m.nasc;
  if (m.parentesco === "irma") {
    const l = PACOTE_MULHERES.filter((x) => Math.abs(x.pele - meu.pele) <= 0), base = (l.length ? l : PACOTE_MULHERES)[h("mulher") % (l.length || PACOTE_MULHERES.length)];
    return svgMulher({ ...base, pele: meu.pele, batom: idade < 16 ? 0 : base.batom, delineado: idade >= 16 && base.delineado }, roupaDaProfissao(m.id, ""));
  }
  const curtos = ["raspado", "curto", "degrade", "topete", "ondulado", "cacheado", "crespo", "risco", "baguncado", "undercut"] as const;
  const crespos = ["crespo", "blackpower", "cacheado", "trancas", "degrade", "raspado"] as const;
  const lista: readonly string[] = ["crespo", "blackpower", "cacheado", "trancas", "dreads"].includes(meu.cabelo) ? crespos : curtos;
  const barbas = ["nenhuma", "sombra", "rala", "cavanhaque", "curta", "bigode"] as const;
  const ap: Aparencia = {
    ...APARENCIA_PADRAO, pele: meu.pele, corCabelo: meu.corCabelo, olhos: meu.olhos, nariz: meu.nariz, sobrancelha: meu.sobrancelha,
    rosto: ROSTOS[h("rosto") % ROSTOS.length].id, cabelo: lista[h("cabelo") % lista.length] as Aparencia["cabelo"],
    formatoOlho: OLHOS[h("olho") % OLHOS.length].id, boca: BOCAS[h("boca") % BOCAS.length].id,
    barba: idade < 17 ? "nenhuma" : barbas[h("barba") % barbas.length], sardas: meu.sardas && h("sardas") % 2 === 0,
    roupaSocial: APARENCIA_PADRAO.roupaSocial, corSocial: h("roupa") % 6, corrente: false, brinco: false, pinta: false,
  };
  return svgFoto({ aparencia: ap, traje: "social" });
}
const avatarAgente = (s: Save, id: string, cls = "ag-rosto") => { const r = rostoDoAgente(s, id); return r ? `<span class="${cls}">${r}</span>` : ""; };
const corRelFam = (n: number) => (n >= 80 ? "#E3B341" : n >= 60 ? "#74D394" : n >= 40 ? "#6FB7E0" : n >= 20 ? "#C9A24D" : "#EC7D69");
function linhaFam(s: Save, m: Familiar): string {
  if (m.falecido) return `<div class="rel-linha em-memoria"><div class="rel-topo"><span class="avatar-fam" style="--c:#8A968E">🕊️</span><div class="rel-nome"><b>${esc(m.nome)}</b><small>${NOME_PARENTESCO[m.parentesco]} · ${m.nasc}–${m.falecido} · em memória</small></div></div></div>`;
  const ctx = ctxFamilia(pacote, s), ano = ANO_INICIAL + s.carreira.temporada, fb = m.futebol, cor = corRelFam(m.relacao);
  const fut = fb ? ` · ${fb.fase === "pro" || fb.fase === "base" ? `${NOME_FASE_IRMAO[fb.fase]}${fb.clubeId ? ` no ${linkClube(fb.clubeId)}` : ""} · OVR ${fb.ovr}` : NOME_FASE_IRMAO[fb.fase]}${fb.clubeId === s.carreira.clubeId && fb.fase === "pro" ? " · joga com você" : ""}` : "";
  return `<div class="rel-linha"><div class="rel-topo">${(() => { const rp = rostoParente(m.parentesco, m.id, peleDoJogador(s)), r = rp ?? rostoIrmao(s, m); return r ? `<span class="avatar-fam foto${rp ? "" : m.parentesco === "irma" ? " desenho-f" : " desenho"}" style="--c:${cor}">${r}</span>` : `<span class="avatar-fam" style="--c:${cor}">${esc(iniciais(m.nome))}</span>`; })()}<div class="rel-nome">${fb ? `<button class="nome-hist" data-irmao="${m.id}">${esc(m.nome)}</button>` : `<button class="nome-hist" data-parente="${m.id}">${esc(m.nome)}</button>`}${m.saude === "doente" ? ` <span class="selo alerta">${m.parentesco === "pai" || m.parentesco === "irmao" ? "Internado" : "Internada"}</span>` : ""}${m.traco ? ` <span class="selo estrela">${NOME_TRACO[m.traco]}</span>` : ""}<small>${esc(parentescoCompleto(m, s.jogador.idade, ano))} · ${idadeDe(m, ano)} anos · ${esc(m.profissao)}${fut}</small></div>
    <div class="rel-nivel"><span style="color:${cor}">${rotuloRelacaoFam(m.relacao)}</span><span class="rel-barra"><i style="width:${m.relacao}%;background:${cor}"></i></span></div></div>
    <div class="rel-acoes">${acoesDe(m, ctx).map((a) => `<button class="chip" data-fam="${m.id}" data-op="${a}">${NOME_ACAO_FAM[a]}</button>`).join("")}</div></div>`;
}
function abaPessoas(s: Save): string {
  const abas = `<div class="sub-abas rolar" role="tablist">${([["contatos", "Família"], ["busca", "Buscar"], ["match", "Match"], ["ex", "Ex"], ["agente", "Agente"], ["parcas", "Parças"]] as const).map(([k, n]) => `<button class="${telaCel === k ? "ativo" : ""}" data-cel="${k}" role="tab" aria-selected="${telaCel === k}">${n}</button>`).join("")}</div>`;
  let msg = msgRel ? `<p class="msg-mercado ${msgRel.ok ? "ok" : "nao"}">${esc(msgRel.texto)}</p>` : "";
  msgRel = undefined;
  let corpo: string;
  if (telaCel === "agente") {
    msg = msgMercado ? `<p class="msg-mercado ${msgMercado.ok ? "ok" : "nao"}">${esc(msgMercado.texto)}</p>` : "";
    msgMercado = undefined;
    corpo = agentesHtml(s) + consultoresHtml(s);
  } else if (telaCel === "parcas") {
    msg = msgVida ? `<p class="msg-mercado ${msgVida.ok ? "ok" : "nao"}">${esc(msgVida.texto)}</p>` : "";
    msgVida = undefined;
    corpo = vidaParcas(s);
  } else corpo = telaCel === "busca" ? celBusca(s) : telaCel === "match" ? celMatch(s) : telaCel === "ex" ? celEx(s) : celContatos(s);
  return `<div class="celular">${abas}${msg}${corpo}</div>`;
}
function abaImprensa(s: Save): string {
  const abas = `<div class="chips" role="tablist" aria-label="Notícias e redes" style="flex-wrap:wrap;margin-bottom:10px">${([["noticias", "Notícias"], ["redes", midiaDe(s).pauta ? "Redes •" : "Redes"]] as const).map(([k, n]) => `<button class="chip${subImprensa === k ? " ativo" : ""}" data-subimp="${k}" role="tab" aria-selected="${subImprensa === k}">${n}</button>`).join("")}</div>`;
  if (subImprensa === "redes") {
    const msg = msgRel ? `<p class="msg-mercado ${msgRel.ok ? "ok" : "nao"}">${esc(msgRel.texto)}</p>` : "";
    msgRel = undefined;
    return `<div class="celular">${abas}${msg}${celRedes(s)}</div>`;
  }
  return abas + abaNoticias(s);
}
const ICONE_POST: Record<string, string> = { torcedor: "🗣️", rival: "😈", jornalista: "🎙️", meme: "😂", fa: "💛" };
function celRedes(s: Save): string {
  const c = s.carreira, m = midiaDe(s), x = ctxMidia(pacote, s), ab = semanaAbsJogo(c);
  const usados = m.posts.semana === ab ? m.posts.n : 0, disp = postsDisponiveis(m, x);
  const pauta = m.pauta ? `<section class="painel entrevista"><p class="rotulo">🎤 Entrevista · ${esc(tituloDaPauta(m.pauta))}</p><h2>“${esc(m.pauta.pergunta)}”</h2>
      <div class="ops">${respostasDaPauta(m.pauta).map((r) => `<button data-pauta="${r.id}"><span>${esc(r.rotulo)}</span><small>${{ humilde: "humilde", confiante: "confiante", polemico: "polêmico" }[r.id]}</small></button>`).join("")}</div></section>` : "";
  const feed = m.feed.length ? m.feed.map((p) => `<div class="post tom${p.tom}"><div class="post-topo"><span>${ICONE_POST[p.tipo]}</span><b>${esc(p.autor)}</b><small>${esc(p.arroba)}</small></div><p>${esc(p.texto)}</p><small class="post-cur">♥ ${compacto(p.curtidas)}</small></div>`).join("") : `<p class="sub">O feed enche depois do primeiro jogo da semana.</p>`;
  const imp = m.imprensa, rotImp = imp >= 70 ? "Queridinho da imprensa" : imp >= 50 ? "Boa relação" : imp >= 30 ? "Relação fria" : "Em guerra com a imprensa";
  return `<div class="tiles">${tile(compacto(c.seguidores), "seguidores")}${tile(`${Math.round(c.engajamento ?? 40)}`, "engajamento")}${tile(`${Math.round(imp)}`, "imprensa")}</div>
    <p class="sub" style="margin:6px 0 10px">${esc(rotImp)}. Colunista que te acompanha: <b>${esc(m.colunista.nome)}</b> (${esc(m.colunista.veiculo)}).</p>
    ${pauta}
    ${m.assunto ? `<p class="assunto">Em alta: <b>${esc(m.assunto)}</b></p>` : ""}
    <p class="rotulo" style="margin-top:12px">O que estão falando de você</p><div class="feed">${feed}</div>
    <p class="rotulo" style="margin-top:16px">Postar · ${MAX_POSTS - usados} de ${MAX_POSTS} nesta semana</p>
    ${usados >= MAX_POSTS ? `<p class="sub">Já postou o bastante nesta semana.</p>` : `<div class="posts">${(Object.keys(POSTS) as TipoPost[]).filter((t) => disp.includes(t)).map((t) => `<button class="post-op" data-post="${t}"><b>${esc(POSTS[t].nome)}</b><small>${esc(POSTS[t].desc)}</small></button>`).join("")}</div>`}`;
}
function celContatos(s: Save): string {
  const c = s.carreira, rr = relacoesDe(c), fam = familiaDe(pacote, s);
  const favs = (rr.favoritos ?? []).map((n) => rr.lista[n]).filter(Boolean) as Relacao[];
  const famFeitas = fam.semana === semanaAbsJogo(c) ? fam.feitas.length : 0;
  const amor = celMatch(s, "familia");
  return `${amor}${favs.length ? `<p class="rotulo" style="margin-top:${amor ? 14 : 0}px">Favoritos</p>${favs.map((x) => linhaRel(s, x, x.companheiro ? ["mensagem", "jantar"] : ["mensagem"])).join("")}` : ""}
    <p class="rotulo" style="margin-top:${favs.length || amor ? 14 : 0}px">Parentes <small>· ${MAX_ACOES_FAMILIA - famFeitas} ${MAX_ACOES_FAMILIA - famFeitas === 1 ? "conversa livre" : "conversas livres"} nesta semana</small></p>
    <p class="sub">Família perto e bem cuidada dá moral. A ajuda mensal (em Jogador › Padrão de vida) aproxima os pais; morar longe e sumir afasta.</p>
    ${fam.membros.map((m) => linhaFam(s, m)).join("")}
    <p class="rotulo" style="margin-top:14px">Amigos do futebol</p>${abaAmigos(s)}`;
}
/** As ex: quem foi, como acabou, como ela te vê hoje, os filhos com ela; dá para conversar, falar dos filhos ou tentar voltar. */
function celEx(s: Save): string {
  const c = s.carreira, n = namoroDe(c), l = exesDe(n, s.jogador.idade), ab = semanaAbsJogo(c);
  if (!l.length) return `<p class="sub">Nenhuma ex por enquanto. Quando um namoro, casamento ou casinho acabar, ela aparece aqui.</p>`;
  const feitas = n.semana === ab ? n.feitas : 0;
  const quando = (e: Ex) => e.fim < 0 ? "" : ` em ${ANO_INICIAL + Math.floor(e.fim / SEMANAS_TEMPORADA)}`;
  const foi = (e: Ex) => e.como === "divorcio" ? "Ex-esposa" : e.como === "esfriou" ? "Ex-casinho" : e.como === "caso" ? "Ex-caso" : "Ex-namorada";
  const humor = (r: number) => r >= 60 ? "Vocês se dão bem" : r >= 40 ? "Educada, sem mágoa" : r >= 20 ? "Ainda magoada" : "Não quer saber de você";
  return `<p class="sub">${MAX_ACOES_NAMORO - feitas} ${MAX_ACOES_NAMORO - feitas === 1 ? "programa livre" : "programas livres"} nesta semana (os mesmos do namoro). Com quem ainda gosta de você dá para tentar voltar.</p>
    ${l.map((e) => {
      const filhos = (n.filhos ?? []).map((f, i) => [f, i] as const).filter(([f]) => f.mae === e.par.nome), cor = corRelFam(e.relacao);
      return `<div class="perfil-app"><span class="avatar-app foto">${fotoDoPerfil(e.par)}</span><div class="perfil-app-txt">
        <button class="nome-hist nome-par" data-mulher="${e.par.id}">${esc(e.par.nome)}</button>
        <small>${foi(e)} · ${esc(TEXTO_FIM[e.como])}${quando(e)}</small>
        ${filhos.length ? `<small>Filhos com ela: ${filhos.map(([f, i]) => `<button class="nome-hist" data-filhoperf="${i}">${esc(f.nome)}</button>`).join(", ")}</small>` : ""}
        <div class="rel-nivel" style="margin-top:6px"><span style="color:${cor}">${humor(e.relacao)} · ${Math.round(e.relacao)}</span><span class="rel-barra"><i style="width:${e.relacao}%;background:${cor}"></i></span></div></div>
        <div class="rel-acoes" style="margin-left:0">${acoesEx(n, e).map((a) => `<button class="chip${a === "voltar" ? " destaque" : a === "apagar" ? " perigo" : ""}" data-ex="${e.par.id}" data-op="${a}">${NOME_ACAO_EX[a]}</button>`).join("")}</div></div>`;
    }).join("")}`;
}
function celBusca(s: Save): string {
  const w = mundo(pacote), rr = relacoesDe(s.carreira);
  const ligas = w.ligas.map((l) => infoLiga(l.id));
  const chipsLiga = `<div class="chips" style="flex-wrap:wrap">${ligas.map((l) => `<button class="chip${buscaLiga === l.id ? " ativo" : ""}" data-bliga="${l.id}">${esc(l.curto)}</button>`).join("")}</div>`;
  if (!buscaLiga || !w.liga[buscaLiga]) return `<p class="sub">Escolha a liga, depois o clube, e ache qualquer jogador.</p>${chipsLiga}`;
  const l = w.liga[buscaLiga];
  const chipsClube = `<div class="busca-clubes">${l.clubes.map((cl) => `<button class="busca-clube${buscaClube === cl.id ? " ativo" : ""}" data-bclube="${cl.id}">${escudo(cl.id)}<span>${esc(cl.nome)}</span></button>`).join("")}</div>`;
  const cl = buscaClube ? w.clube[buscaClube] : undefined;
  const meuClube = cl?.id === s.carreira.clubeId, acoes: AcaoRel[] = meuClube ? ["mensagem", "jantar"] : ["mensagem"];
  const linha = (j: JogadorNPC, extra = "") => linhaRel(s, rr.lista[j.nome] ?? { nome: j.nome, clubeId: cl!.id, nivel: 0, desde: 0 }, acoes, ` · ${NOME_POS[j.posicao] ?? "Goleiro"} · OVR ${j.ovr} · ${j.idade} anos${extra}`, cl!.id);
  const base = cl ? baseDoClube(pacote, cl.id) : [], nb = cl ? nivelDaBase(pacote, cl.id) : undefined;
  const veOlheiro = temOlheiro(s.carreira.agente, paiTreinador(familiaDe(pacote, s)));
  const olheiro = (j: JogadorNPC) => { const r = rotuloPotencial(j, veOlheiro); return r ? ` · ${r === "joia" ? "<b style=\"color:var(--ouro)\">joia</b>" : r}` : ""; };
  // a disputa do próprio garoto na base: quem está na frente na posição
  const disputa = cl && cl.id === s.carreira.clubeId && s.carreira.formacao && !s.carreira.fase && base.length ? (() => {
    const d = disputaNaPosicao(base, s.jogador.posicao, Math.round(ovr(s.jogador)), VAGAS_433[s.jogador.posicao]);
    const linhas = d.mesma.slice(0, 4).map((x) => `<div class="kv"><span>${NOME_POS[x.posicao] ?? ""} · ${x.idade} anos</span><b>${linkJogador(x.nome)} · OVR ${x.ovr}</b></div>`).join("");
    return `<p class="rotulo" style="margin-top:12px">Disputa na sua posição</p>${linhas}<p class="sub" style="margin-top:6px">${d.titular ? "Você está entre os titulares da base." : `${d.acima} garoto(s) acima de você na posição: começa no banco até passar deles.`}</p>`;
  })() : "";
  const abas = cl && base.length ? `<div class="chips" style="margin-top:10px"><button class="chip${buscaBase ? "" : " ativo"}" data-bbase="0">Profissional</button><button class="chip${buscaBase ? " ativo" : ""}" data-bbase="1">Base (${base.length})</button></div>` : "";
  const lista = !cl ? `<p class="sub">Toque num clube para ver o elenco.</p>`
    : buscaBase && base.length ? `<p class="sub" style="margin:8px 0">${esc(ESTRUTURAS[nb!.estrutura])} · ${esc(NOME_CULTURA[nb!.cultura as Cultura])}. ${nb!.cultura >= 4 ? "Sobem vários garotos por temporada." : nb!.cultura <= 2 ? "Garoto só sobe se estiver pronto." : ""}</p>
        ${[["Sub-17", base.filter((j) => j.idade <= 17)], ["Sub-20", base.filter((j) => j.idade >= 18)]].map(([n, l]) => `<p class="rotulo" style="margin-top:10px">${n}</p>${(l as JogadorNPC[]).map((j) => linha(j, olheiro(j))).join("")}`).join("")}`
    : [...cl.elenco].sort((a, b) => b.ovr - a.ovr).map((j) => linha(j)).join("");
  return `${chipsLiga}<p class="rotulo" style="margin-top:12px">${esc(infoLiga(l.id).nome)}</p>${chipsClube}${cl ? `<p class="rotulo" style="margin-top:12px">${buscaBase && base.length ? "Base" : "Elenco"} do ${esc(cl.nome)}</p>` : ""}${abas}${buscaBase ? disputa : ""}${lista}`;
}
function cartaoPar(p: Par | Perfil, botoes: string, extra = ""): string {
  const prof = PROFISSOES[p.profissao];
  return `<div class="perfil-app"><span class="avatar-app foto">${fotoDoPerfil(p)}</span><div class="perfil-app-txt">${"etapa" in p ? `<button class="nome-hist nome-par" data-mulher="${p.id}">${esc(p.nome.split(" ")[0])}, ${p.idade}</button>` : `<b>${esc(p.nome.split(" ")[0])}, ${p.idade}</b>`}<small>${esc(prof.nome)} · ${esc(p.cidade)} · ${esc(p.jeito)}</small>
    <p>“${esc(p.bio)}”</p><small class="efeito-prof">${esc(prof.efeito)}</small>${extra}</div><div class="perfil-app-botoes">${botoes}</div></div>`;
}
let escolhaNam: { id: string; op: string } | undefined;
/** O app (parte "app": perfis e matches novos) ou a vida amorosa e os filhos (parte "familia", na tela Família). */
function celMatch(s: Save, parte: "app" | "familia" = "app"): string {
  if (parte === "app" && s.jogador.idade < IDADE_MINIMA_APP) return `<p class="sub">O app de namoro é só a partir dos ${IDADE_MINIMA_APP} anos.</p>`;
  const c = s.carreira, n = namoroDe(c), par = n.par, ab = semanaAbsJogo(c);
  const feitas = n.semana === ab ? n.feitas : 0;
  const escolha = (p: Par) => escolhaNam?.id === p.id ? (escolhaNam.op === "pedirCasamento"
      ? `<div class="escolha-nam"><p class="rotulo">Como vai ser o pedido?</p>${(Object.keys(NOME_PEDIDO) as (keyof typeof NOME_PEDIDO)[]).map((k) => `<button class="chip" data-nam="${p.id}" data-op="pedirCasamento" data-extra="${k}">${NOME_PEDIDO[k]}</button>`).join("")}</div>`
      : `<div class="escolha-nam"><p class="rotulo">Para onde?</p>${(Object.keys(LUGARES) as Lugar[]).map((k) => `<button class="chip" data-nam="${p.id}" data-op="${escolhaNam!.op}" data-extra="${k}">${LUGARES[k].nome}</button>`).join("")}</div>`) : "";
  const cena = (p: Par) => p.cena ? `<div class="cena"><p class="rotulo">No meio do encontro…</p><p>${esc(p.cena.texto)}</p><div class="ops">${p.cena.opcoes.map((o) => `<button data-cena="${p.id}" data-op="${o.id}"><span>${esc(o.rotulo)}</span><small>›</small></button>`).join("")}</div></div>` : "";
  const chat = (p: Par) => {
    const x = chatDe(pacote, s, p.id);
    if (!x) return "";
    const cv = x.conversa, nome = esc(p.nome.split(" ")[0]);
    const bolhas = cv.hist.map((m) => m.de === "ela" ? `<div class="bolha">${esc(m.texto)}</div>` : `<div class="bolha eu">${esc(m.texto)}${m.delta !== undefined ? `<small class="${m.delta >= 0 ? "pos" : "neg"}">${m.delta >= 0 ? "+" : ""}${m.delta} ❤</small>` : ""}</div>`).join("");
    const ops = x.opcoes.length ? `<div class="chat-respostas">${x.opcoes.map((o) => `<button data-chat="${p.id}" data-estilo="${o.id}"><span>${esc(o.texto)}</span><small>${esc(NOME_TOM[o.tom])}</small></button>`).join("")}</div>`
      : `<p class="sub chat-fim">${cv.total >= 8 ? `${nome} adorou a conversa.` : cv.total >= 0 ? "Conversa boa." : `${nome} esfriou um pouco.`} Ela puxa outro assunto na semana que vem.${cv.convite && p.topouSair !== undefined ? ` <b>Ela topou sair.</b>` : ""}</p>`;
    return `<details class="chat"${x.opcoes.length ? " open" : ""}><summary>💬 Conversa com ${nome}${x.opcoes.length ? " · <b>sua vez</b>" : ""}</summary><div class="chat-hist">${bolhas}</div>${ops}</details>`;
  };
  const PRINCIPAIS = new Set(["conversar", "convidar", "encontro", "jantar", "presente", "viagem", "pedirNamoro", "morarJunto", "pedirCasamento", "conhecerFamilia", "tentarFilho", "encontroEscondido", "assumir", "terminar"]);
  const acoes = (p: Par, caso = false) => {
    const bt = (a: AcaoNamoro) => `<button class="chip${a === "terminar" ? " perigo" : ""}${escolhaNam?.id === p.id && escolhaNam.op === a ? " ativo" : ""}" data-nam="${p.id}" data-op="${a}">${a === "terminar" && !caso && p.etapa === "casados" ? "Pedir o divórcio" : NOME_ACAO_NAMORO[a]}</button>`;
    const l = acoesNamoro(p, ab, caso, estaGravida(n, p.nome)).filter((a) => !(p.etapa === "match" && a === "conversar")), mais = l.filter((a) => !PRINCIPAIS.has(a));
    return l.filter((a) => PRINCIPAIS.has(a)).map(bt).join("") + (mais.length ? `<details class="mais-programas"${mais.some((a) => escolhaNam?.id === p.id && escolhaNam.op === a) ? " open" : ""}><summary class="chip">Mais programas (${mais.length}) ▾</summary><div class="rel-acoes" style="margin:6px 0 0">${mais.map(bt).join("")}</div></details>` : "");
  };
  const sobreEla = (p: Par) => {
    const g = gostosDe(p), q = quimica(p, c.vidaNoturna), r = p.relacao ?? 50;
    const icoQ = q >= 75 ? "🔥" : q >= 50 ? "💞" : q >= 30 ? "🙂" : "🧊", cara = r >= 80 ? "😍" : r >= 60 ? "😊" : r >= 40 ? "🙂" : r >= 20 ? "😕" : "💔";
    const gostos = conheceGostos(p) ? `<div class="gostos">${g.gosta.map((x) => `<span class="gosto sim" title="Gosta de ${esc(NOME_GOSTO[x])}">${ICO_GOSTO[x]}<small>${esc(NOME_GOSTO[x].split(" ")[0])}</small></span>`).join("")}<span class="gosto nao" title="Não curte ${esc(NOME_GOSTO[g.odeia])}">${ICO_GOSTO[g.odeia]}<small>${esc(NOME_GOSTO[g.odeia].split(" ")[0])}</small></span></div>` : `<div class="gostos">${["❔", "❔", "❔"].map((x) => `<span class="gosto oculto">${x}<small>?</small></span>`).join("")}<small class="sub">Converse mais para descobrir</small></div>`;
    return `<div class="sobre-ela">${gostos}<div class="quim"><span class="quim-ico">${icoQ}</span><span class="rel-barra"><i style="width:${q}%;background:linear-gradient(90deg,#E58FB1,#FF5C8A)"></i></span><b>${Math.round(q)}</b></div><div class="pensa-vis"><span>${cara}</span><small>${esc(pensamentoDela(p))}</small></div>${p.famosa ? `<small>⭐ Celebridade: vocês são o casal do momento.</small>` : ""}</div>`; };
  const barra = (p: Par, rot = NOME_ETAPA[p.etapa]) => `<div class="rel-nivel" style="margin-top:6px"><span style="color:${corRelFam(p.relacao)}">${rot} · ${Math.round(p.relacao)}</span><span class="rel-barra"><i style="width:${p.relacao}%;background:${corRelFam(p.relacao)}"></i></span></div>`;
  const parHtml = par ? `<p class="rotulo">${par.etapa === "casados" ? "Sua esposa" : par.etapa === "noivos" ? "Sua noiva" : par.etapa === "morando" ? "Mora com você" : "Sua namorada"}</p>${cartaoPar(par, "", barra(par) + sobreEla(par))}${cena(par)}${chat(par)}<div class="rel-acoes" style="margin-left:0">${acoes(par)}</div>${escolha(par)}` : "";
  const fic = n.ficantes ?? [];
  const ficHtml = fic.length ? `<p class="rotulo" style="margin-top:${par ? 14 : 0}px">Casinhos <small>(${fic.length})</small></p><p class="sub">Sem compromisso: dá para sair com mais de uma pessoa, sem esconder nada. Relacionamento sério é um só: quando você pedir alguém em namoro, os outros casinhos acabam.</p>${fic.map((x) => `${cartaoPar(x, "", barra(x, "Ficando") + sobreEla(x))}${cena(x)}${chat(x)}<div class="rel-acoes" style="margin-left:0">${acoes(x)}</div>${escolha(x)}`).join("")}` : "";
  const casos = n.casos ?? [];
  const casosHtml = casos.length ? `<p class="rotulo" style="margin-top:14px">Casos escondidos <small>(${casos.length})</small></p><p class="sub">Quanto mais casos, encontros e fama, maior o risco de a mídia descobrir.${par ? ` Se descobrir, ${esc(par.nome.split(" ")[0])} fica sabendo.` : ""}</p>${casos.map((x) => `${cartaoPar(x, "", barra(x, x.exposto ? "Caso (já saiu na mídia)" : x.etapa === "namorando" ? "Namoro escondido" : "Caso"))}${cena(x)}${chat(x)}<div class="rel-acoes" style="margin-left:0">${acoes(x, true)}</div>${escolha(x)}`).join("")}` : "";
  const filhos = n.filhos ?? [];
  const ano = ANO_INICIAL + c.temporada;
  const gravidezHtml = gravidasDe(n).map((g) => `<div class="aviso-gravidez">🍼 <b>${esc(g.mae.split(" ")[0])} está grávida.</b> O bebê chega em ${Math.max(1, g.parto - ab)} semanas.${g.caso ? " Ninguém sabe ainda..." : ""}</div>`).join("");
  const filhosHtml = filhos.length ? `<p class="rotulo" style="margin-top:14px">Filhos</p>${filhos.map((f, i) => { const r = Math.round(f.relacao ?? 70); return `<div class="filho"><div class="filho-cab"><span class="filho-foto">${retratoFilho(s, f, i)}</span><div class="filho-info"><p class="filho-puxou">${esc(quemPuxou(s, f, i))}</p></div></div><div class="filho-topo"><button class="nome-hist" data-filhoperf="${i}">${esc(f.nome)}</button><small class="sub">${Math.max(0, ano - f.ano)} ${ano - f.ano === 1 ? "ano" : "anos"} · ${["bebê", "criança", "adolescente", "adulto"][ano - f.ano < 3 ? 0 : ano - f.ano < 12 ? 1 : ano - f.ano < 18 ? 2 : 3]} · mãe: ${esc(f.mae.split(" ")[0])} · ${f.pensao ? "mora com a mãe (pensão)" : ano - f.ano >= 18 && f.adulto ? "mora sozinho" : "mora com você"}${f.futebol ? ` · ⚽ ${{ escolinha: "na escolinha", base: `na base${f.futebol.clubeId ? ` do ${linkClube(f.futebol.clubeId)}` : ""}`, pro: "jogador profissional", parou: "largou o futebol" }[f.futebol.fase]}${f.futebol.fase !== "parou" ? ` · OVR ${f.futebol.ovr}` : ""}` : ""}</small></div>
      <div class="rel-nivel"><span style="color:${corRelFam(r)}">Relação · ${r}</span><span class="rel-barra"><i style="width:${r}%;background:${corRelFam(r)}"></i></span></div>
      ${f.nomear ? `<div class="nomear-filho"><p>👶 <b>${f.menina ? "Ela" : "Ele"} ainda não tem nome.</b> Por enquanto, todo mundo chama de ${esc(f.nome)}. Escolha:</p>
        <div class="chips" style="flex-wrap:wrap">${f.nomear.map((x) => `<button class="chip" data-nomefilho="${i}" data-nome="${esc(x)}">${esc(x)}</button>`).join("")}</div>
        <div class="nomear-livre"><input id="nomeFilho${i}" maxlength="30" placeholder="Ou digite outro nome" aria-label="Nome do bebê"><button class="botao peq" data-nomefilho="${i}" data-livre="1">Dar este nome</button></div></div>` : ""}
      <div class="rel-acoes" style="margin-left:0">${acoesFilho(f, Math.max(0, ano - f.ano)).map((a) => `<button class="chip${a === "gol" ? " destaque" : ""}${a === "gol" && f.promessa === ab ? " ativo" : ""}" data-filho="${i}" data-op="${a}">${a === "gol" ? "⚽ " : ""}${NOME_ACAO_FILHO[a]}</button>`).join("")}</div></div>`; }).join("")}` : "";
  const livres = `<p class="sub" style="margin-top:8px">${MAX_ACOES_NAMORO - feitas} ${MAX_ACOES_NAMORO - feitas === 1 ? "programa livre" : "programas livres"} nesta semana. Com a mesma pessoa, cada programa rende um pouco menos. Sem atenção a relação esfria; vida noturna demais incomoda.</p>`;
  const perfis = perfisDaSemana(pacote, s);
  const deck = perfis.length ? perfis.map((p) => cartaoPar(p, `<button class="botao sec peq" data-curtir="${p.id}" data-sim="0">Passar</button><button class="botao peq" data-curtir="${p.id}" data-sim="1">Curtir</button>`, `<small class="sub">Chance de match: ${Math.round(100 * chanceMatch(p, c.fama))}%</small>`)).join("") : `<p class="sub">Acabaram os perfis desta semana. Novos chegam na próxima.</p>`;
  const matches = n.matches.length ? `<p class="rotulo" style="margin-top:14px">Matches</p>${n.matches.map((m) => `${cartaoPar(m, "", `<small class="sub">${m.conversas} ${m.conversas === 1 ? "conversa" : "conversas"}${m.conversas < 2 ? " · converse mais antes de chamar para sair" : ""}</small>${conheceGostos(m) ? sobreEla(m) : ""}`)}${chat(m)}<div class="rel-acoes" style="margin-left:0">${acoes(m)}</div>${escolha(m)}`).join("")}` : "";
  const aviso = par ? `<p class="sub">Você namora sério: quem você chamar para sair vira caso escondido.</p>` : fic.length ? `<p class="sub">Sem compromisso: quem você chamar para sair vira mais um casinho.</p>` : "";
  if (parte === "familia") {
    const tem = parHtml || ficHtml || casosHtml;
    return `${tem ? `${parHtml}${ficHtml}${casosHtml}${livres}` : ""}${gravidezHtml}${filhosHtml}`;
  }
  const ja = [par && `${esc(par.nome.split(" ")[0])} (${NOME_ETAPA[par.etapa].toLowerCase()})`, fic.length && `${fic.length} ${fic.length === 1 ? "casinho" : "casinhos"}`, casos.length && `${casos.length} ${casos.length === 1 ? "caso" : "casos"}`, filhos.length && `${filhos.length} ${filhos.length === 1 ? "filho" : "filhos"}`].filter(Boolean);
  const naFamilia = ja.length ? `<p class="sub">${ja.join(", ")}: estão na aba <button class="link-inline" data-cel="contatos">Família</button>.</p>` : "";
  return `${naFamilia}${n.matches.length ? livres : ""}<p class="rotulo" style="margin-top:14px">Perfis da semana</p>${aviso}<p class="sub">Fama ajuda no match. A profissão dela mexe no seu jogo.</p>${deck}${matches}`;
}
function abaAmigos(s: Save): string {
  const c = s.carreira, rr = relacoesDe(c), lista = Object.values(rr.lista), est = estrelasDoMundo(pacote);
  const usadas = rr.semana === semanaAbsJogo(c) ? rr.feitas.length : 0;
  const jan = !!janelaAberta(c);
  const comp = lista.filter((x) => x.companheiro).sort((a, b) => b.nivel - a.nivel);
  const exTodos = lista.filter((x) => !x.companheiro && !est.some((e) => e.nome === x.nome)).sort((a, b) => b.nivel - a.nivel);
  const ex = exTodos.filter((x) => !x.aposentado), aposentados = exTodos.filter((x) => x.aposentado);
  const seguidas = lista.filter((x) => !x.companheiro && est.some((e) => e.nome === x.nome)).sort((a, b) => b.nivel - a.nivel);
  const ligaEst = est.filter((e) => !rr.lista[e.nome] && mundo(pacote).info[e.clubeId]?.ligaId === c.ligaId && e.clubeId !== c.clubeId).slice(0, 4);
  const mundoEst = est.filter((e) => !rr.lista[e.nome] && !ligaEst.includes(e)).slice(0, 6);
  const novo = (e: typeof est[number]) => linhaRel(s, { nome: e.nome, clubeId: e.clubeId, nivel: 0, desde: 0 }, ["redes", "mensagem"], ` · ${NOME_POS[e.posicao] ?? "Goleiro"} · ${Math.round(100 * atencao(c.fama, e.fama))}% de atenção`);
  const camisas = lista.filter((x) => x.camisa).length;
  return `<div class="amigos-topo"><div><b>${MAX_ACOES_SEMANA - usadas}</b><span>conversas livres nesta semana</span></div><div><b>${lista.filter((x) => x.nivel >= 40).length}</b><span>amigos</span></div><div><b>${camisas}</b><span>camisas trocadas</span></div></div>
    <p class="sub">Toque no nível de amizade para ver as ações. A convivência no clube cria amizade sozinha; sair com os amigos no tempo livre acelera. Estrelas respondem mais a quem tem fama. Amigo de verdade (Parceiro, 60+) pode te indicar ao clube dele na janela.</p>
    <p class="rotulo" style="margin-top:14px">Companheiros de clube</p>
    ${comp.length ? comp.slice(0, 10).map((x) => linhaRel(s, x, ["mensagem", "jantar"])).join("") : `<p class="sub">Jogue algumas semanas para conhecer o elenco.</p>`}
    ${ex.length ? `<p class="rotulo" style="margin-top:14px">Ex-companheiros</p>${ex.slice(0, 8).map((x) => linhaRel(s, x, x.nivel >= 60 && jan ? ["mensagem", "indicacao"] : ["mensagem"])).join("")}` : ""}
    ${seguidas.length ? `<p class="rotulo" style="margin-top:14px">Estrelas que você conhece</p>${seguidas.map((x) => linhaRel(s, x, x.nivel >= 60 && jan ? ["redes", "mensagem", "indicacao"] : ["redes", "mensagem"])).join("")}` : ""}
    ${ligaEst.length ? `<p class="rotulo" style="margin-top:14px">Estrelas da sua liga</p>${ligaEst.map(novo).join("")}` : ""}
    <p class="rotulo" style="margin-top:14px">Estrelas do mundo</p>${mundoEst.map(novo).join("")}
    ${aposentados.length ? `<details class="dobra" style="margin-top:14px"><summary class="rotulo">Aposentados (${aposentados.length})</summary>${aposentados.slice(0, 20).map((x) => linhaRel(s, x, ["mensagem"])).join("")}</details>` : ""}`;
}

let subJogador: "atributos" | "clube" | "tabela" | "saude" | "negocios" | "imprensa" | "visual" = "atributos";
let msgJog: { ok: boolean; texto: string } | undefined, operarCerteza: string | undefined;

// ------------------------------------------------------------------ saúde e longevidade
function blocoSaude(s: Save): string {
  const c = s.carreira, j = s.jogador, sd = saudeDe(c), ic = idadeDoCorpo(sd, j.idade), prev = previsaoAltoNivel(sd, j.idade, j.personalidade.profissionalismo);
  const cor = sd.desgaste < 20 ? "#74D394" : sd.desgaste < 40 ? "#A9D46F" : sd.desgaste < 60 ? "#E3B341" : sd.desgaste < 80 ? "#F09A5B" : "#EC7D69";
  const diff = Math.round((ic - j.idade) * 10) / 10;
  const previsao = prev <= j.idade ? "Pelos exames, o corpo já está no limite do alto nível. Cada temporada agora é lucro." : `Pelos exames, o corpo aguenta alto nível até uns <b>${prev} anos</b>.`;
  const staff = (Object.keys(STAFF) as Staff[]).map((k) => { const on = !!sd.equipe[k]; return `<div class="staff${on ? " on" : ""}"><div><b>${STAFF[k].nome}</b><small>${esc(STAFF[k].desc)}</small></div><button class="botao ${on ? "sec" : ""} peq" data-staff="${k}" data-on="${on ? 0 : 1}">${on ? "Dispensar" : `Contratar<small>${dinheiro(STAFF[k].custo)}/mês</small>`}</button></div>`; }).join("");
  const cron = sd.cronicas.map((x) => `<div class="cronica n${x.nivel}"><div><b>${NOME_PARTE[x.parte]}</b><small>Dor crônica ${["", "leve", "moderada", "forte"][x.nivel]} · desde ${x.desde}${x.tratando ? " · em tratamento" : ""}</small></div>
    <div class="ferr-botoes"><button class="botao sec peq" data-tratar="${x.parte}">${x.tratando ? "Parar tratamento" : "Tratar"}</button><button class="botao sec peq" data-operar="${x.parte}">${operarCerteza === x.parte ? "Toque de novo: opera" : "Operar"}</button></div></div>`).join("");
  return `<div class="corpo-card"><div class="corpo-topo"><div><p class="rotulo">Corpo</p><h2 style="color:${cor}">${rotuloCorpo(sd.desgaste)}</h2></div><div class="corpo-idade"><b>${ic.toFixed(1).replace(".", ",")}</b><small>idade do corpo</small></div></div>
      <div class="barra-corpo"><i style="width:${Math.max(4, sd.desgaste)}%;background:${cor}"></i></div>
      <p class="sub" style="margin-top:8px">Desgaste ${Math.round(sd.desgaste)}/100. ${diff > 0.5 ? `O corpo está ${diff.toFixed(1).replace(".", ",")} anos mais velho que você.` : diff < -0.5 ? `O corpo está ${Math.abs(diff).toFixed(1).replace(".", ",")} anos mais novo que você.` : "O corpo acompanha a sua idade."} ${previsao}</p></div>
    <p class="sub" style="margin-top:8px">Jogar muito, treino puxado, cansaço alto, noitadas e a idade desgastam. Dias de descanso, boa alimentação (em Dinheiro), casa confortável e a equipe particular seguram. Corpo gasto se machuca mais e cai mais rápido com a idade.</p>
    <p class="rotulo" style="margin-top:16px">Lesões crônicas</p>
    ${cron || `<p class="sub">Nenhuma. Lesão grave às vezes deixa sequela: com fisioterapeuta, a chance é menor.</p>`}
    ${sd.cronicas.length ? `<p class="sub" style="margin-top:6px">Tratar só avança com fisioterapeuta particular. Operar resolve quase sempre, mas tira você de 8 a 15 semanas.</p>` : ""}
    <p class="rotulo" style="margin-top:16px">Equipe particular${custoEquipe(sd) ? ` · ${dinheiro(custoEquipe(sd))}/mês` : ""}</p>${staff}`;
}

// ------------------------------------------------------------------ negócios e investimentos
// ------------------------------------------------------------------ gestão mensal e franquia
function blocoGestao(e: { uid: string; tipo: TipoEmpresa; unidades?: number; decisao?: string; saude: number }, saldo: number): string {
  if (e.tipo === "app") return "";
  const unid = (e.unidades ?? 0) + 1;
  const dec = e.decisao ? DECISOES[e.decisao as keyof typeof DECISOES] : undefined;
  const botoes = (Object.keys(DECISOES) as (keyof typeof DECISOES)[]).map((k) => `<button class="chip${e.decisao === k ? " atual" : ""}" data-decide="${e.uid}" data-dop="${k}" title="${esc(DECISOES[k].desc)}">${esc(DECISOES[k].nome)}</button>`).join("");
  const franquia = FRANQUIAVEIS.includes(e.tipo)
    ? `<div class="emp-franq"><span class="sub">${unid} ${unid === 1 ? "unidade" : "unidades"}${e.unidades ? "" : ""}</span>${unid < MAX_UNIDADES && e.saude >= 60 && saldo >= EMPRESAS[e.tipo].custo * 0.5 * (1 + (e.unidades ?? 0) * 0.5) ? `<button class="chip" data-franq="${e.uid}">Abrir unidade nova (${dinheiro(Math.round(EMPRESAS[e.tipo].custo * 0.5 * (1 + (e.unidades ?? 0) * 0.5)))})</button>` : `<span class="sub">${unid >= MAX_UNIDADES ? "Limite de unidades" : e.saude < 60 ? "Franquia exige saúde acima de 60" : "Sem dinheiro para outra unidade"}</span>`}</div>`
    : "";
  return `<div class="emp-gestao"><p class="sub">Decisão deste mês: <b>${dec ? esc(dec.nome) : "nenhuma (negócio segue como está)"}</b></p><div class="rel-acoes" style="margin-left:0">${botoes}</div>${franquia}</div>`;
}

let telaBolsa: TelaBolsa = { aba: "carteira", filtro: "todos" };
function renderCorretora() {
  if (!save) return;
  $("telaBolsa").innerHTML = corretoraHtml(bolsaDe(save), telaBolsa, save.casa.saldo, semanaAbsB(save.carreira));
  telaBolsa.msg = undefined;
}
function agirCorretora(d: DOMStringMap) {
  if (!save) return;
  const a = d.bolsa!, dlg = $("dlgBolsa") as HTMLDialogElement;
  let mudou = false, topo = false;
  const msg = (r: { ok: boolean; msg: string }) => { telaBolsa.msg = { ok: r.ok, texto: r.msg }; mudou = true; };
  if (a === "abrir") { const b = bolsaDe(save); telaBolsa = { aba: b.rf.length || Object.keys(b.carteira).length ? "carteira" : "bolsa", filtro: "todos" }; salvar(); renderCorretora(); dlg.showModal(); dlg.scrollTop = 0; return; }
  if (a === "fechar") { dlg.close(); const y = window.scrollY; render(); window.scrollTo(0, y); return; }
  if (a.startsWith("aba:")) { telaBolsa = { ...telaBolsa, aba: a.slice(4) as TelaBolsa["aba"], ticker: undefined }; topo = true; }
  else if (a.startsWith("filtro:")) telaBolsa.filtro = a.slice(7) as TelaBolsa["filtro"];
  else if (a.startsWith("ativo:")) { telaBolsa.ticker = a.slice(6); topo = true; }
  else if (a === "voltar") { telaBolsa.ticker = undefined; topo = true; }
  else if (a === "comprar") msg(comprarAtivo(save, d.t!, +d.v!));
  else if (a === "vender") msg(venderAtivo(save, d.t!, +d.f!));
  else if (a === "aplicar") msg(aplicarRendaFixa(save, d.o!, +d.v!));
  else if (a === "resgatar") msg(resgatarRendaFixa(save, d.u!));
  if (mudou) salvar();
  const y = dlg.scrollTop;
  renderCorretora();
  dlg.scrollTop = topo ? 0 : y;
}
function blocoNegocios(s: Save): string {
  const c = s.carreira, n = negociosDe(c), saldo = s.casa.saldo, inv = patrimonioInvestido(n);
  const p = n.proposta;
  const prop = p ? `<section class="painel prop-neg${n.assessor && p.golpe ? " suspeita" : ""}"><p class="rotulo">Proposta · ${esc(p.de)}</p><h2>${esc(p.titulo)}</h2><p class="sub">${esc(p.texto)}</p>
      <div class="kv" style="margin-top:6px"><span>Valor</span><b>${dinheiro(p.valor)}</b><span>Promessa</span><b>${esc(p.promessa)}</b></div>
      ${n.assessor ? `<p class="assessor">${p.golpe ? "🧐 Seu assessor: \"Retorno garantido desse tamanho não existe. Isso tem cara de golpe.\"" : "📊 Seu assessor: \"Negócio de verdade. Tem risco, mas é honesto.\""}</p>` : ""}
      <div class="ferr-botoes"><button class="botao" data-propneg="1">Topar</button><button class="botao sec" data-propneg="0">Recusar</button></div></section>` : "";
  const emp = n.empresas.map((e) => {
    const info = EMPRESAS[e.tipo], cor = e.saude >= 65 ? "#74D394" : e.saude >= 40 ? "#E3B341" : "#EC7D69", ab = semanaAbsJogo(c), feito = e.acao === ab;
    return `<div class="empresa"><div class="emp-topo"><div><b>${esc(e.nome)}</b><small>${esc(info.nome)} · desde ${e.desde}</small></div><div class="emp-valor"><b>${dinheiro(Math.round(e.valor))}</b><small>${e.lucroUlt === undefined ? "primeiro mês" : `${e.lucroUlt >= 0 ? "+" : "−"}${dinheiro(Math.abs(e.lucroUlt))} no mês`}</small></div></div>
      <div class="emp-saude"><span>Saúde do negócio</span><span class="rel-barra"><i style="width:${e.saude}%;background:${cor}"></i></span></div>
      ${e.tipo === "marca" ? marcaBloco(e) : ""}
      ${blocoGestao(e, saldo)}
      <div class="rel-acoes" style="margin-left:0">${feito ? `<span class="sub">Já mexeu nela nesta semana.</span>` : (["cuidar", "divulgar", "investir"] as AcaoEmpresa[]).map((a) => `<button class="chip" data-emp="${e.uid}" data-op="${a}">${{ cuidar: "Cuidar pessoalmente", divulgar: "Divulgar nas redes", investir: `Investir ${dinheiro(Math.round(info.custo * 0.25))}` }[a as "cuidar"]}</button>`).join("")}<button class="chip" data-emp="${e.uid}" data-op="vender">Vender (${dinheiro(Math.round(e.valor * (0.6 + e.saude / 250)))})</button></div></div>`;
  }).join("");
  const abrir = (Object.keys(EMPRESAS) as TipoEmpresa[]).filter((t) => !n.empresas.some((e) => e.tipo === t)).map((t) => {
    const i = EMPRESAS[t], pode = c.fama >= i.famaMin && saldo >= i.custo;
    return `<div class="abrir-emp${pode ? "" : " trava"}"><div><b>${esc(i.nome)}</b><small>${esc(i.desc)}</small>${c.fama < i.famaMin ? `<small class="falta">Precisa de fama ${i.famaMin}</small>` : ""}</div><button class="botao peq${pode ? "" : " sec"}" data-abrir="${t}" ${pode ? "" : "disabled"}>${dinheiro(i.custo)}</button></div>`;
  }).join("");
  const rc = n.bolsa ? resumoCorretora(n.bolsa) : undefined;
  const corretora = `<button class="bl-cartao" data-bolsa="abrir"><div><b>Corretora</b><small>Ações, fundos imobiliários, Tesouro e CDBs de ${BANCOS.length - 1} bancos. Juros e preços mudam toda semana.</small></div>
    ${rc ? `<div class="bl-cartao-num"><span>Bolsa <b class="mono">${dinheiroCurto(rc.bolsa)}</b></span><span>Renda fixa <b class="mono">${dinheiroCurto(rc.rf)}</b></span><span>Ibola <b class="mono" style="color:${rc.v1 >= 0 ? "var(--pos)" : "var(--neg)"}">${rc.v1 >= 0 ? "+" : "−"}${Math.abs(rc.v1 * 100).toFixed(1).replace(".", ",")}%</b> · juros <b class="mono">${String(rc.selic).replace(".", ",")}%</b></span></div>` : `<span class="botao peq">Abrir conta</span>`}</button>`;
  const invs = corretora + (["cripto"] as TipoInvest[]).map((k) => `<div class="invest"><div><b>${INVEST[k].nome}</b><small>${esc(INVEST[k].desc)}</small></div><b class="inv-v">${dinheiro(n.invest[k])}</b>
    <div class="ferr-botoes">${[100_000, 1_000_000].map((v) => `<button class="chip" data-inv="${k}" data-valor="${v}" ${saldo >= v ? "" : "disabled"}>+${dinheiroCurto(v).replace(simboloAtual() + " ", "")}</button>`).join("")}${n.invest[k] > 0 ? `<button class="chip" data-inv="${k}" data-valor="-1e15">Resgatar</button>` : ""}</div></div>`).join("");
  const golpes = n.golpes.map((g) => `<div class="invest"><div><b>${esc(g.nome)}</b><small>O extrato não para de subir.</small></div><b class="inv-v" style="color:#74D394">${dinheiro(g.mostrado)}</b></div>`).join("");
  return `${prop}<div class="tiles">${tile(dinheiroCurto(saldo), "Em conta")}${tile(dinheiroCurto(inv), "Investido")}${tile(dinheiroCurto(saldo + inv), "Patrimônio")}</div>
    ${n.mes ? `<p class="sub" style="margin-top:6px">Último mês: empresas ${n.mes.empresas >= 0 ? "+" : "−"}${dinheiro(Math.abs(n.mes.empresas))} · investimentos ${n.mes.invest >= 0 ? "+" : "−"}${dinheiro(Math.abs(Math.round(n.mes.invest)))}</p>` : ""}
    <p class="rotulo" style="margin-top:16px">Suas empresas</p>
    ${emp || `<p class="sub">Nenhuma ainda. Empresa dá lucro quando vai bem, perde quando vai mal e pode falir. Quem cuida, divulga e tem fama vende mais.</p>`}
    <p class="rotulo" style="margin-top:16px">Investimentos</p>${invs}${golpes}
    <div class="staff${n.assessor ? " on" : ""}" style="margin-top:10px"><div><b>Assessor financeiro</b><small>Desconfia das propostas estranhas e cuida um pouco das empresas.</small></div><button class="botao ${n.assessor ? "sec" : ""} peq" data-assessor="${n.assessor ? 0 : 1}">${n.assessor ? "Dispensar" : `Contratar<small>${dinheiro(CUSTO_ASSESSOR)}/mês</small>`}</button></div>
    <details class="dobra" style="margin-top:16px"${n.empresas.length ? "" : " open"}><summary class="rotulo">Abrir um negócio</summary>${abrir || `<p class="sub">Você já tem um de cada.</p>`}</details>`;
}
/** Jogador › Clube: técnico, vestiário, rival, torcida e contrato. */
/** Troféu de ouro (um por título). */
const TROFEU = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" fill="#E3B341"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5A3.5 3.5 0 0 1 16.5 11" fill="none" stroke="#E3B341" stroke-width="1.6"/><rect x="10.5" y="13" width="3" height="4" fill="#E3B341"/><rect x="7.5" y="17" width="9" height="3" rx="1" fill="#C98F1E"/></svg>`;
/** Perfil do clube: cabeçalho, títulos, o time de todos os tempos num campinho e o elenco atual. */
function clubeHtml(clubeId: string): string {
  const info = infoClube(pacote, clubeId), w = mundo(pacote), cl = w.clube[clubeId];
  if (!info || !cl) return `<p class="sub">Clube não encontrado.</p>`;
  const tit = titulosDoClube(pacote, clubeId);
  // as temporadas do usuário no clube (as já fechadas e a atual) entram nos recordes e no time de todos os tempos
  // na seleção de todos os tempos entram as temporadas do jogador em qualquer clube, pela nacionalidade dele
  const daSelecao = !!save && clubeId.startsWith("NAT-") && idSelecao(save.jogador.nacionalidade) === clubeId;
  const usuario: TemporadaUsuario[] = save ? [
    ...save.carreira.historico.filter((h) => daSelecao || h.clubeId === clubeId).map((h) => ({ nome: save!.jogador.apelido, t: h.ano - ANO_INICIAL, j: h.jogos, g: h.gols, a: h.assist, pos: save!.jogador.posicao, nota: h.nota })),
    ...((daSelecao || save.carreira.clubeId === clubeId) ? [{ nome: save.jogador.apelido, t: save.carreira.temporada, j: save.carreira.stats.jogos, g: save.carreira.stats.gols, a: save.carreira.stats.assist, pos: save.jogador.posicao, nota: save.carreira.stats.notas.length ? save.carreira.stats.notas.reduce((a, b) => a + b, 0) / save.carreira.stats.notas.length : undefined }] : []),
  ] : [];
  const xi = timeDeTodosOsTempos(pacote, clubeId, usuario, rodadasFeitas(save));
  // o elenco do mundo não guarda o jogador do usuário: ele entra no elenco do clube em que joga e na seleção quando convocado
  const elencoMundo = plantelDoClube(pacote, clubeId).slice(0, 25).map((j) => ({ nome: j.nome, apelido: j.nome, posicao: j.posicao, ovr: j.ovr, eu: false }));
  const sv = save, eu = sv ? (() => {
    const c = sv.carreira, j = sv.jogador;
    const noClube = clubeId === c.clubeId && !c.mercado?.semClube && !c.formacao;
    const convocado = clubeId === idSelecao(j.nacionalidade) && Object.keys(c.selecao?.conv ?? {}).some((k) => k.startsWith(`${c.temporada}-`) && c.selecao!.conv[k]);
    return noClube || convocado ? [{ nome: j.nome, apelido: j.apelido, posicao: j.posicao, ovr: Math.round(ovr(j)), eu: true }] : [];
  })() : [];
  const elenco = [...eu, ...elencoMundo].sort((a, b) => b.ovr - a.ovr);
  const rec = recordesHistoricosDoClube(pacote, clubeId, usuario, rodadasFeitas(save));
  const bloco = (titulo: string, lista: RecordeNome[], comAno: boolean) => lista.length ? `<p class="rotulo" style="margin-top:14px">${titulo}</p><table style="table-layout:fixed"><colgroup><col style="width:28px"><col><col style="width:64px"><col style="width:44px"></colgroup><tbody>${lista.map((x, i) => `<tr${x.eu ? ` class="meu"` : ""}><td>${i + 1}</td><td>${x.eu ? `<b style="color:var(--ouro)">${esc(x.nome)}</b> <small class="sub">(você)</small>` : linkJogador(x.nome)}</td><td class="n">${comAno ? ANO_INICIAL + (x.ano ?? 0) : ""}</td><td class="n"><b>${x.valor}</b></td></tr>`).join("")}</tbody></table>` : "";
  const recordes = [bloco("Mais gols em uma temporada", rec.golsTemp, true), bloco("Mais assistências em uma temporada", rec.assistTemp, true), bloco("Maiores artilheiros da história", clubeId.startsWith("NAT-") ? rec.artilheiros : artilheirosDoClube(pacote, save ?? undefined, clubeId).slice(0, 5).map((x) => ({ nome: x.nome, valor: x.valor, ...(x.eu ? { eu: true } : {}) })), false), bloco("Maiores assistentes da história", rec.assistentes, false), bloco("Goleiros com mais jogos sem tomar gol", rec.semGol, false)].join("");
  const tec = tecnicoDoClube(pacote, clubeId), liga = info.ligaId, irmaos = w.liga[liga]?.clubes ?? [];
  const de = (p: string) => xi.filter((x) => (x.vaga ?? x.posicao) === p), tres = de("ZAG").length >= 3;
  const cart = (x: TitularHistorico) => `<div class="sel-j xi-j${x.eu ? " eu" : ""}">${camisaMini(clubeId, numeroDe(x.nome))}${x.eu ? `<b style="color:var(--ouro)">${esc(nomeCurtoSel(x.nome))}</b>` : `<button class="nome-hist" data-hist="${esc(x.nome)}">${esc(nomeCurtoSel(x.nome))}</button>`}${x.vezes ? `<small><b>${ANO_INICIAL + x.melhorAno}</b> · ${x.melhorNota.toFixed(2).replace(".", ",")}</small><small>${x.vezes}× melhor</small>` : `<small>elenco atual</small>`}</div>`;
  // linhas do campinho pela formação: com três zagueiros, os laterais viram alas no meio
  const alas = tres ? de("LAT") : [], laterais = tres ? [] : de("LAT");
  const linhas = [[...de("PON").slice(0, 1), ...de("ATA"), ...de("PON").slice(1)], [...alas.slice(0, 1), ...de("MEI").slice(0, 1), ...de("VOL"), ...de("MEI").slice(1), ...alas.slice(1)], [...laterais.slice(0, 1), ...de("ZAG"), ...laterais.slice(1)], de("GOL")].filter((l) => l.length);
  const trofeus = tit.ligas.length
    ? tit.ligas.map((l) => `<div class="titulo-liga">${TROFEU.repeat(Math.min(l.anos.length, 6))}${l.anos.length > 6 ? `<b>×${l.anos.length}</b>` : ""}<div><b>${esc(l.curto)}</b> <small class="sub">${l.anos.map((a) => ANO_INICIAL + a).join(", ")}</small></div></div>`).join("")
    : `<p class="sub">Ainda sem títulos de liga.</p>`;
  return `<div style="display:flex;gap:12px;align-items:center">${escudo(clubeId)}<div><h2 style="margin:0">${esc(info.nome)}</h2><span class="sub">${esc(info.cidade)} · ${esc(infoLiga(liga).curto)}</span></div></div>
    <div class="kv" style="margin-top:10px"><span>Estádio</span><b>${esc(info.estadio)}${info.capacidade ? ` · ${info.capacidade.toLocaleString("pt-BR")} lugares` : ""}</b><span>Técnico</span><b>${tec ? esc(tec.nome) : "—"}</b></div>
    <div class="perfil-uniforme">${save ? corpoDe(save, "jogo", clubeId) : camisaMini(clubeId, 10)}</div>${info.capacidade ? (() => { const ap = aparenciaDoEstadio(info, mundo(pacote).info); return `<div style="margin:12px 0 0">${svgEstadio(ap.dados).replace("<svg ", '<svg style="width:100%;height:auto;display:block;border-radius:12px" ')}${ap.divideCom.length ? `<p class="sub" style="text-align:center;margin-top:4px">Estádio dividido com ${ap.divideCom.map(esc).join(" e ")}.</p>` : ""}</div>`; })() : ""}${MARCA[CLUBE_DA_MARCA[idClube(clubeId)] ?? ""] ? `<p class="sub" style="text-align:center;margin:6px 0 0">Clube da ${logoSvg(MARCA[CLUBE_DA_MARCA[idClube(clubeId)]], 22)}</p>` : ""}${save ? (() => { const pm = patroClubeJogo(pacote, save, clubeId), l = (["master", "fornecedor", "manga"] as const).filter((k) => pm[k]).map((k) => `${k === "master" ? "Master" : k === "fornecedor" ? "Material" : "Manga"}: <b>${esc(MARCA[pm[k]!.marca]?.nome ?? pm[k]!.marca)}</b>${pm[k]!.ate < 900 ? ` <small>(até ${ANO_INICIAL + pm[k]!.ate})</small>` : ""}`); return l.length ? `<p class="sub" style="text-align:center;margin:6px 0 0;font-size:12.5px">${l.join(" · ")}</p>` : ""; })() : ""}<p class="sub" style="text-align:center;margin:4px 0 0">${info.cores.map((x) => `<span style="display:inline-block;width:12px;height:12px;background:${x};border:1px solid #0003;vertical-align:middle"></span>`).join(" ")}</p>
    <p class="rotulo" style="margin-top:16px">Títulos${tit.total ? ` · ${tit.total}` : ""}</p>
    <div class="titulos">${trofeus}</div>
    <p class="rotulo" style="margin-top:16px">Time de todos os tempos${xi[0]?.formacao ? ` · ${xi[0].formacao}` : ""}</p>
    ${xi.length ? `<div class="campinho campinho-xi">${linhas.map((l) => `<div class="sel-linha">${l.map(cart).join("")}</div>`).join("")}</div>` : `<p class="sub">Ainda sem temporadas suficientes deste clube.</p>`}
    <p class="rotulo" style="margin-top:16px">Recordes do clube</p>
    ${recordes || `<p class="sub">Ainda sem temporadas suficientes deste clube.</p>`}
    <p class="rotulo" style="margin-top:16px">Elenco atual</p>
    <table><tbody>${elenco.map((j) => `<tr${j.eu ? ` class="meu"` : ""}><td>${NOME_POS[j.posicao] ?? j.posicao}</td><td>${j.eu ? `<b style="color:var(--ouro)">${esc(j.apelido)}</b> <small class="sub">(você)</small>` : linkJogador(j.nome)}</td><td class="n">${j.ovr}</td></tr>`).join("")}</tbody></table>
    <p class="rotulo" style="margin-top:16px">Clubes da mesma liga</p>
    <div class="chips" style="flex-wrap:wrap">${irmaos.map((x) => `<button class="chip${x.id === clubeId ? " ativo" : ""}" data-perfil-clube="${x.id}">${esc(x.nome)}</button>`).join("")}</div>
    <div style="text-align:center;margin-top:14px"><button class="botao sec peq" data-fechar-clube="1">Fechar</button></div>`;
}
function abrirPerfilClube(clubeId: string) {
  $("telaClube").innerHTML = clubeHtml(clubeId);
  const d = $("dlgClube") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
/** Botão de perfil do clube no quadro do clube do jogador. */
function blocoClube(s: Save): string {
  const c = s.carreira, semPerfil = c.fase || c.formacao || c.mercado?.semClube;
  return `${semPerfil ? "" : `<p style="margin:0 0 10px"><button class="botao sec peq" data-perfil-clube="${c.clubeId}">Perfil do clube</button></p>`}${blocoClubeCorpo(s)}`;
}
function blocoClubeCorpo(s: Save): string {
  const c = s.carreira, j = s.jogador, info = infoClube(pacote, c.clubeId), sub = (t: string) => `<p class="rotulo" style="margin-top:18px">${t}</p>`;
  if (c.fase || c.formacao || c.mercado?.semClube) return `<p class="sub">${c.mercado?.semClube ? "Sem clube, sem vestiário. Assine um contrato e esta tela ganha vida." : "Na base, o vestiário é outro: técnico, capitania, rival e torcida chegam com o contrato profissional."}</p>${blocoCidade(s, true)}`;
  const v = vestiarioDe(pacote, s), t = c.tecnico;
  const tecnico = t ? `<div class="card-clube"><div class="linha-ico"><span class="ico">📋</span><div><b>${esc(t.nome)}</b><small>${esc(NOME_ESTILO[t.estilo][0])}${t.exJogador ? " · ex-jogador" : ""} · ${t.idade} anos · desde ${ANO_INICIAL + t.desde}</small></div></div>
    <p class="sub">${esc(NOME_ESTILO[t.estilo][1])}</p>
    <p class="sub" style="margin-top:6px"><b style="color:var(--giz)">Joga no ${formacaoDoTecnico(t)}.</b> ${esc(DESC_FORMACAO[formacaoDoTecnico(t)] ?? "")} ${(() => { const n = vagasNaFormacao(t, j.posicao); return n === 0 ? `<b style="color:var(--neg)">Não tem vaga para ${esc((NOME_POS[j.posicao] ?? j.posicao).toLowerCase())}: no máximo banco, até você se adaptar a outra posição.</b>` : `Para ${esc((NOME_POS[j.posicao] ?? j.posicao).toLowerCase())}: ${n} ${n === 1 ? "vaga" : "vagas"} de titular.`; })()}</p>${barra("Relação", c.relTecnico, 100, c.relTecnico < 30 ? "#E5534B" : "#E3B341")}
    ${v.geladeira ? `<p class="aviso-geladeira">🧊 Na geladeira: mais ${v.geladeira} ${v.geladeira === 1 ? "semana" : "semanas"} fora dos relacionados.</p>` : c.relTecnico < 25 ? `<p class="sub" style="color:var(--neg)">Relação ruim: o técnico pode te tirar dos relacionados.</p>` : ""}
    ${(v.exTecnicos ?? []).length ? `<p class="sub" style="margin-top:6px">Ex-técnicos: ${v.exTecnicos!.map((x) => `${esc(x.nome)} <small>(${x.rel >= 65 ? "fã de você" : x.rel >= 40 ? "neutro" : "não gosta"})</small>`).join(" · ")}. Quem gosta de você pode te chamar quando assumir outro clube.</p>` : ""}</div>` : "";
  const prox = v.papel === "capitao" ? "Você usa a braçadeira. Discursa antes das decisões e responde pelo grupo." : v.papel === "vice" ? "Próximo passo: capitão (liderança 74, titular e 20 jogos no clube)." : v.papel === "novato" ? "Ainda é o novato: jogos, tempo de casa e as escolhas no vestiário mudam isso." : "Liderança sobe com tempo de casa, idade, carisma, fama e as escolhas nos momentos do vestiário.";
  const vest = `<div class="card-clube"><div class="linha-ico"><span class="ico">${v.papel === "capitao" ? "🅒" : "👕"}</span><div><b>${NOME_PAPEL_VEST[v.papel]}</b><small>${esc(prox)}</small></div></div>${barra("Liderança", v.lideranca, 100, "#74D394")}
    ${v.comp.length ? `<div class="vest-grupo">${v.comp.map((x) => `<div class="vg-cel" title="${esc(NOME_COMP[x.tipo][1])}"><div class="vg-foto">${fotoNpc(x.nome, c.clubeId, x.tipo === "pupilo" ? 18 : x.tipo === "mentor" ? 33 : 25)}<span class="vg-tipo">${ICO_COMP[x.tipo]}</span><span class="vg-humor">${humor(x.rel)}</span></div><b>${esc(x.nome.split(" ")[0])}</b><small>${esc(NOME_COMP[x.tipo][0])}</small><i class="vg-rel" style="--v:${Math.round(x.rel)}%;--c:${x.rel < 35 ? "#E5534B" : x.rel >= 65 ? "#74D394" : "#6FA8DC"}"></i></div>`).join("")}</div>` : ""}</div>`;
  const r = c.rival;
  const rival = r ? `<div class="card-clube rival"><div class="rival-topo"><div><span class="rv-foto">${foto(s)}</span>${escudo(c.clubeId)}<b>${esc(j.apelido)}</b></div>${r.duelos.length ? `<div class="rival-placar"><span>${r.placar.eu}</span><small>× ${r.placar.empate} ×</small><span>${r.placar.ele}</span></div>` : `<div class="rival-placar"><small>vs</small></div>`}<div><span class="rv-foto ele">${fotoNpc(r.nome, r.clubeId, r.idade)}</span>${escudo(r.clubeId)}<b>${esc(r.nome)}</b></div></div>
    <p class="sub" style="text-align:center">${r.duelos.length ? "Duelos: vitórias suas × empates × vitórias dele · " : ""}rivalidade desde ${r.desde}</p>${barra("Temperatura", r.temp, 100, "#E5534B")}
    ${r.duelos.length ? `<div class="kv">${r.duelos.slice(-5).reverse().map((d) => `<span>${d.ano} · contra o ${esc(d.adv)}</span><b>${d.meu.toFixed(1)} × ${d.dele.toFixed(1)}${d.golsEu || d.golsEle ? ` <small>(gols ${d.golsEu} × ${d.golsEle})</small>` : ""}</b>`).join("")}</div>` : `<p class="sub">Ainda sem duelo: quando os clubes se enfrentarem, a nota de cada um vai para o placar.</p>`}
    ${r.anos.length ? `<p class="sub" style="margin-top:6px">Gols por temporada: ${r.anos.slice(-4).map((x) => `${x.ano}: <b>${x.golsEu} × ${x.golsEle}</b>`).join(" · ")}</p>` : ""}</div>`
    : `<p class="sub">Ainda sem rival. Quando a sua fama crescer (28+ e 10 jogos como profissional), a imprensa escolhe alguém da sua geração para te comparar.</p>`;
  const passados = (c.rivaisPassados ?? []).length ? `<p class="sub">Rivais de antes: ${c.rivaisPassados!.map((x) => `${esc(x.nome)} (${x.duelos.length ? `${x.placar.eu}×${x.placar.ele}, ` : ""}${esc(x.fim?.motivo ?? "")})`).join(" · ")}</p>` : "";
  const tv = c.torcidaViva?.[c.clubeId], torc = c.torcida ?? 50;
  const [tc1, tc2] = cores(c.clubeId), corT = torc >= 70 ? "#74D394" : torc >= 40 ? "#E8D36A" : "#EC7D69";
  const torcida = `<div class="card-clube"><div class="torc-vis"><div class="termo" role="img" aria-label="Reputação ${Math.round(torc)}"><i style="height:${Math.round(torc)}%;background:${corT}"></i><b style="background:${corT}"></b></div>
    <svg class="arquibancada" viewBox="0 0 210 84" role="img" aria-label="Arquibancada">${(() => {
      // quanto mais a torcida gosta, mais gente com a camisa, mais bandeira e mais pulo
      const peles = ["#F0C29E", "#C98C63", "#8A5534", "#E2A77D", "#6B3F24"], out: string[] = [];
      for (let lin = 0; lin < 3; lin++) for (let k = 0; k < 9; k++) {
        const x = 12 + k * 23 + (lin % 2 ? 11 : 0), y = 30 + lin * 20, i = lin * 9 + k, camisa = (i * 37) % 100 < torc ? (i % 3 ? tc1 : tc2) : "#3A3A3A";
        const pula = torc >= 55 && (i * 7) % 3 === 0;
        out.push(`<g class="${pula ? "pula" : ""}" style="animation-delay:${((i * 0.17) % 1).toFixed(2)}s">${torc >= 40 && i % 7 === 3 ? `<path d="M${x + 6} ${y - 4} V${y - 26}" stroke="#DDD" stroke-width="1.4"/><path d="M${x + 6} ${y - 26} q8 -3 16 1 q-8 4 -16 9 Z" fill="${i % 2 ? tc2 : tc1}" stroke="#0006" stroke-width=".6"/>` : ""}
          <path d="M${x - 9} ${y + 16} q0 -11 9 -11 q9 0 9 11 Z" fill="${camisa}" stroke="#0005" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="5.5" fill="${peles[i % 5]}"/>${pula ? `<path d="M${x - 8} ${y + 6} l-4 -10 M${x + 8} ${y + 6} l4 -10" stroke="${peles[i % 5]}" stroke-width="2.4" stroke-linecap="round"/>` : ""}</g>`);
      }
      return out.join("");
    })()}</svg>
    <div class="torc-num"><b style="color:${corT}">${Math.round(torc)}</b><small>${torc >= 80 ? "Ídolo" : torc >= 65 ? "Querido" : torc >= 45 ? "Respeitado" : torc >= 30 ? "Desconfiada" : "Na bronca"}</small></div></div>
    ${tv?.apelido ? `<p class="sub">Apelido da arquibancada: <b>"${esc(tv.apelido)}"</b></p>` : `<p class="sub">Ainda sem apelido: a arquibancada batiza quem conquista ela (reputação 68+).</p>`}
    ${tv?.musica ? `<blockquote class="musica">🎵 ${tv.musica.versos.map(esc).join("<br>")}</blockquote>` : `<p class="sub">Música própria só para ídolo: reputação 80+ e 15 jogos no clube.</p>`}
    ${tv?.faixas.length ? `<div class="faixas">${tv.faixas.slice(-4).reverse().map((f, i) => `<span class="faixa-est" style="background:${i % 2 ? tc2 : tc1};color:${luminancia(i % 2 ? tc2 : tc1) > 0.6 ? "#151515" : "#FFFFFF"}">${esc(f.texto)}</span>`).join("")}</div>` : ""}
    ${tv && (tv.protestos || tv.aeroporto) ? `<p class="sub">${tv.aeroporto ? `${tv.aeroporto} festa${tv.aeroporto > 1 ? "s" : ""} no aeroporto` : ""}${tv.aeroporto && tv.protestos ? " · " : ""}${tv.protestos ? `${tv.protestos} protesto${tv.protestos > 1 ? "s" : ""} no CT` : ""}</p>` : ""}
    ${Object.values(c.torcidaViva ?? {}).filter((x) => x.clubeId !== c.clubeId && (x.apelido || x.musica)).map((x) => `<p class="sub">No ${esc(infoClube(pacote, x.clubeId)?.nome ?? "")}: ${x.apelido ? `"${esc(x.apelido)}"` : ""}${x.musica ? " · tinha música" : ""}</p>`).join("")}</div>`;
  const k = c.contrato;
  const contrato = `<div class="card-clube"><div class="kv"><span>Salário</span><b>${dinheiro(c.salario)}/mês</b><span>Contrato</span><b>${c.anosContrato} ${c.anosContrato === 1 ? "ano" : "anos"}</b>${k ? `<span>Multa rescisória</span><b>${curtoEur(k.multa)}</b>${k.pctVenda ? `<span>Da venda futura</span><b>${k.pctVenda}%</b>` : ""}<span>Bônus por gol</span><b>${k.bonusGol ? dinheiro(k.bonusGol) : "–"}</b><span>Bônus por título</span><b>${k.bonusTitulo ? dinheiro(k.bonusTitulo) : "–"}</b>${k.bonusJogos ? `<span>Bônus por jogos</span><b>${dinheiro(k.bonusJogos)} a cada ${k.bonusJogosCada} jogos</b>` : ""}${k.bonusPremio ? `<span>Bônus por prêmio</span><b>${dinheiro(k.bonusPremio)}</b>` : ""}` : ""}</div>
    ${!k ? `<p class="sub">Contrato antigo, sem cláusulas. A próxima renovação ou transferência traz multa, bônus e % de venda.</p>` : ""}
    <div class="ferr-botoes"><button class="botao sec peq" data-aumento="1" ${k?.pedidoAumento === c.temporada ? "disabled" : ""}>Pedir aumento à diretoria</button></div>
    <p class="sub">Uma vez por temporada. Quem é titular e está em boa fase ganha renovação melhor; quem não está, ouve um não.</p></div>`;
  return `<div style="display:flex;gap:10px;align-items:center">${escudo(c.clubeId)}<div><h2 style="margin:0">${linkClube(c.clubeId, info.nome)}</h2><span class="sub">${esc(info.cidade)} · ${esc(info.estadio)}</span></div></div>
    ${sub("Técnico")}${tecnico}${sub("Vestiário")}${vest}${sub("Rival")}${rival}${passados}${sub("Torcida")}${torcida}${sub("Camisas mais vendidas")}${camisasCard(s)}${sub("Contrato")}${contrato}`;
}
/** Ranking de camisas do elenco na temporada e as suas vendas ano a ano. */
function camisasCard(s: Save): string {
  const cam = camisasDoClube(pacote, s), hist = s.carreira.camisasHist ?? [];
  if (!cam) return "";
  const top = cam.ranking.slice(0, 8), max = top[0]?.n || 1, eu = cam.ranking.find((x) => x.eu);
  const linha = (x: { nome: string; n: number; eu: boolean; pos: string }, i: number) => `<div style="display:flex;align-items:center;gap:8px;padding:4px 0"><b style="width:20px;text-align:right">${i}</b><span style="flex:1">${x.eu ? `<b style="color:var(--ouro)">${esc(x.nome)} (você)</b>` : esc(x.nome)} <small class="sub">${x.pos}</small><i style="display:block;height:6px;border-radius:3px;margin-top:3px;background:linear-gradient(90deg,${x.eu ? "var(--ouro)" : "#74D394"} ${Math.round((x.n / max) * 100)}%,transparent 0)"></i></span><b>${fmtMil(x.n)}</b></div>`;
  return `<div class="card-clube"><p class="sub" style="margin-top:0">${cam.meses ? `${fmtMil(cam.total)} camisas vendidas em ${cam.meses} ${cam.meses === 1 ? "mês" : "meses"} (${fmtMil(cam.semNome)} sem nome). Gol, fama e chegada de reforço fazem a venda subir.` : "A temporada ainda não começou: as vendas aparecem a partir da primeira rodada."}</p>
    ${top.map((x, i) => linha(x, i + 1)).join("")}${eu && cam.posicao > top.length ? linha(eu, cam.posicao) : ""}
    ${hist.length ? `<p class="sub" style="margin-top:8px">Suas camisas por temporada: ${hist.slice(-6).reverse().map((h) => `<b>${h.ano}</b> ${fmtMil(h.n)} (${h.pos}º no ${esc(h.clube)})`).join(" · ")}</p>` : ""}</div>`;
}
/** A cidade onde o jogador mora. */
function blocoCidade(s: Save, curto = false): string {
  const c = s.carreira, info = infoClube(pacote, c.clubeId), nome = c.cidade?.nome ?? info?.cidade ?? "", pais = c.cidade?.pais ?? info?.pais ?? "BRA", p = perfilCidade(nome, pais);
  const lua = (n: number) => n ? "🌙".repeat(n) : "Tranquila";
  const inv = inverno(pais, c.semana);
  return `<div class="card-clube cidade"><h2 style="margin:0 0 4px">${esc(nome)}</h2><p class="sub">${esc(p.descricao)}</p>
    <div class="kv"><span>Clima</span><b>${esc(NOME_CLIMA[p.clima])}${inv && p.clima === "frio" ? " · inverno agora" : ""}</b><span>Custo de vida</span><b>${p.custo >= 1.4 ? "Muito caro" : p.custo >= 1.15 ? "Caro" : p.custo <= 0.85 ? "Barato" : "Na média"} <small>(${p.custo >= 1 ? "+" : "−"}${Math.round(Math.abs(p.custo - 1) * 100)}% nos gastos)</small></b><span>Vida noturna</span><b>${lua(p.noite)}</b><span>Praia</span><b>${p.praia ? "Sim" : "Não"}</b><span>Trânsito</span><b>${p.transito ? "Pesado" : "Tranquilo"}</b><span>Segurança</span><b>${["Tranquila", "Atenção", "Perigosa"][p.perigo]}</b>${p.festa ? `<span>Festa típica</span><b>${esc(p.festa.nome)}</b>` : ""}</div>
    ${curto ? "" : `<p class="sub" style="margin-top:8px">Para conhecer: ${p.pontos.map(esc).join(" · ")}${c.cidade?.conheceu ? " (já conheceu)" : ""}</p>
    <p class="sub">Vida noturna agitada puxa a balada; frio pesa no humor de quem vem de país quente; o custo mexe nos gastos do mês.</p>
    ${(c.cidadesMoradas ?? []).length > 1 ? `<p class="sub">Já morou em: ${c.cidadesMoradas!.map(esc).join(" · ")}</p>` : ""}`}</div>`;
}
/** Clube da camisa guardada (a legenda começa pelo nome do clube): vira o id, que escolhe a fonte. */
function chaveCamisa(legenda: string): string {
  const nome = legenda.split(" · ")[0];
  return Object.values(mundo(pacote).info).find((x) => x.nome === nome)?.id ?? nome;
}
/** Genes do filho: cruzamento dos traços do pai (avatar do jogador) com os da mãe (a foto dela no app). */
function genesDoFilho(s: Save, f: Filho, i: number): GenesFilho {
  const n = namoroDe(s.carreira), maeId = f.maeId ?? [n.par, ...(n.casos ?? []), ...(n.ficantes ?? [])].find((x) => x?.nome === f.mae)?.id ?? f.mae;
  return cruzar(tracosDoPai(s.jogador.aparencia ? apDe(s) : APARENCIA_PADRAO), tracosDaMae(maeId), `${f.mae}|${f.ano}|${i}`);
}
const meninaDe = (f: Filho): boolean => { if (f.menina !== undefined) return f.menina; const n = f.nome.split(" ")[0]; return /(a|e|z)$/i.test(n) && !/^(Davi|Henrique|Felipe|Jorge|Andre|André|Luca|Nicolas|Noah|Jose|José)$/i.test(n); };
function retratoFilho(s: Save, f: Filho, i: number): string {
  const idade = Math.max(0, ANO_INICIAL + s.carreira.temporada - f.ano), [a, b] = cores(s.carreira.clubeId);
  return svgFilho(genesDoFilho(s, f, i), idade, meninaDe(f), `${f.mae}|${f.ano}|${i}`, { cores: [a, b ?? "#FFFFFF"], numero: s.jogador.numero });
}
function quemPuxou(s: Save, f: Filho, i: number): string {
  const g = genesDoFilho(s, f, i), m = f.mae.split(" ")[0], de = (x: "pai" | "mae" | "os dois") => (x === "pai" ? "seu" : x === "mae" ? `da ${m}` : "dos dois");
  const tex = { liso: "liso", ondulado: "ondulado", cacheado: "cacheado", crespo: "crespo" }[g.textura];
  const olhos = ["castanho-escuros", "castanhos", "cor de mel", "verdes", "azuis"][g.olhos] ?? "castanhos";
  return `Cabelo ${tex} ${g.puxou.cabelo === "pai" ? "com a cor do seu" : `com a cor do da ${m}`}, olhos ${olhos} ${g.puxou.olhos === "pai" ? "como os seus" : `como os da ${m}`}, a pele ${g.puxou.pele === "os dois" ? "é uma mistura dos dois" : `puxou mais ${de(g.puxou.pele) === "seu" ? "a sua" : `a ${de(g.puxou.pele)}`}`}${g.sardas ? ". E tem sardinhas" : ""}.`;
}
/** O que a arte da figurinha precisa saber do jogador: retrato de uniforme (ou social, ou do filho), escudos e marcas. */
function ctxFig(): CtxFig {
  const sv = save;
  const ap = (f: Figurinha) => ({ ...APARENCIA_PADRAO, ...(f.ap as Partial<Aparencia>) });
  return {
    nome: sv?.jogador.apelido ?? "",
    escudo: (id) => id.startsWith("sel-") ? bandeiraSvg(id.slice(4)) : id.startsWith("marca-") ? (MARCA[id.slice(6)] ? logoSvg(MARCA[id.slice(6)], 44) : "") : escudo(id),
    bandeira: (cod) => bandeiraSvg(cod),
    retrato: (f) => {
      if (f.tipo === "familia") return svgFoto({ aparencia: ap(f), traje: "social", semFundo: true });
      const m = f.contrato ? MARCA[f.contrato.marca] : undefined, c1 = m ? "#F4F4F2" : f.cores[0], c2 = m ? m.cores[0] : f.cores[1] ?? "#111111";
      return svgFoto({ aparencia: ap(f), camisa: { cor1: c1.toUpperCase() === "#FFFFFF" ? "#F4F4F2" : c1, cor2: c2, estilo: "lisa", fonte: f.clubeId }, numero: f.numero, traje: "jogo", semFundo: true });
    },
    parceira: (f) => { const p = f.parId && sv ? acharPar(namoroDe(sv.carreira), f.parId) : undefined; return p ? fotoDoPerfil(p) : undefined; },
    filho: (f) => { const fl = sv && f.filhoIdx !== undefined ? (namoroDe(sv.carreira).filhos ?? [])[f.filhoIdx] : undefined; return fl && sv ? retratoFilho(sv, fl, f.filhoIdx!) : undefined; },
    marca: (f) => { const m = f.contrato ? MARCA[f.contrato.marca] : undefined; return m ? logoSvg(m, 44) : undefined; },
  };
}
const figurinhaSvg = (f: Figurinha) => figurinhaArte(f, ctxFig());
let albumPag: number | undefined;
const ORDEM_FIG = ["temporada", "selecao", "titulo", "capitao", "estreia", "golaco", "patrocinio", "familia", "filho", "premio"];
/** Capa do álbum na aba do jogador: abre o álbum inteiro numa janela. */
function albumCapaHtml(s: Save): string {
  const album = albumDe(s.carreira);
  if (!album.length) return `<p class="rotulo">Álbum de figurinhas</p><p class="sub">A primeira figurinha sai no fim da primeira temporada como profissional. Momentos grandes (capitão, seleção, título) ganham figurinha especial.</p>`;
  const anos = [...new Set(album.map((f) => f.ano))].sort((a, b) => a - b), ultimas = album.filter((f) => f.ano === anos[anos.length - 1]).slice(0, 3);
  const pend = pacotesPendentes(s);
  const aviso = pend.length ? `<button class="botao peq" data-abrir-pacote="${pend[0]}" style="margin-top:8px">Abrir o pacote de ${pend[0]} (${((n) => `${n} ${n === 1 ? "figurinha" : "figurinhas"}`)(album.filter((f) => f.ano === pend[0]).length)})</button>` : "";
  return `<p class="rotulo">Álbum de figurinhas</p>
    <button class="album-capa" data-abrir-album="1"><span class="album-capa-mini">${ultimas.map((f) => `<span class="fig ${f.raridade}">${figurinhaSvg(f)}</span>`).join("")}</span>
      <span><b>Abrir álbum</b><small>${paginasDoAlbum(s).length} ${paginasDoAlbum(s).length === 1 ? "página" : "páginas"} coladas · ${album.length} ${album.length === 1 ? "figurinha" : "figurinhas"}</small></span></button>${aviso}`;
}
/** Temporadas cujo pacote ainda não foi aberto (as figurinhas chegaram no fim do ano e estão fechadas). */
function pacotesPendentes(s: Save): number[] {
  const abertos = s.carreira.pacotesAbertos ?? [];
  return [...new Set(albumDe(s.carreira).map((f) => f.ano))].filter((a) => !abertos.includes(a)).sort((a, b) => a - b);
}
/** Uma página do álbum: até 6 figurinhas, só de temporadas já coladas. Mais de 6 no ano geram outra página da mesma temporada. */
type PaginaAlbum = { ano: number; parte: number; partes: number; fs: Figurinha[] };
function paginasDoAlbum(s: Save): PaginaAlbum[] {
  const album = albumDe(s.carreira), abertos = s.carreira.pacotesAbertos ?? [];
  const anos = [...new Set(album.map((f) => f.ano))].filter((a) => abertos.includes(a)).sort((a, b) => a - b);
  return anos.flatMap((ano) => {
    const pag = album.filter((f) => f.ano === ano);
    // escudos (clubes e seleção) primeiro: cada página tem pelo menos um
    const escudos = pag.filter((f) => f.tipo === "temporada" || f.tipo === "selecao").sort((x, y) => (x.tipo === "selecao" ? 1 : 0) - (y.tipo === "selecao" ? 1 : 0));
    const momentos = pag.filter((f) => f.tipo !== "temporada" && f.tipo !== "selecao").sort((x, y) => ORDEM_FIG.indexOf(x.tipo) - ORDEM_FIG.indexOf(y.tipo));
    const E = escudos.length, M = momentos.length, total = E + M;
    if (!total) return [];
    // 6 por página (mais de 6 vai para a página seguinte da mesma temporada); cada página recebe escudos quando há
    const partes = Math.ceil(total / 6);
    const pos = (k: number, n: number) => Math.round((k * n) / partes);
    const paginas: PaginaAlbum[] = [];
    let e = 0, m = 0;
    for (let k = 0; k < partes; k++) {
      const alvo = pos(k + 1, total) - pos(k, total);
      const want = E >= partes ? pos(k + 1, E) - pos(k, E) : k < E ? 1 : 0;
      let nE = Math.min(want, E - e, alvo);
      let nM = Math.min(alvo - nE, M - m);
      let falta = alvo - nE - nM;
      const dE = Math.min(falta, E - e - nE); nE += dE; falta -= dE;
      nM += Math.min(falta, M - m - nM);
      const fs = [...escudos.slice(e, e + nE), ...momentos.slice(m, m + nM)];
      e += nE; m += nM;
      paginas.push({ ano, parte: k + 1, partes, fs });
    }
    return paginas;
  });
}
/** Sentido da última virada de página (para a animação): 1 = avança, -1 = volta. */
let direcaoAlbum: 1 | -1 = 1;
/** Capa do álbum: a primeira coisa que aparece ao abrir. */
function capaAlbumHtml(s: Save, paginas: PaginaAlbum[]): string {
  const anos = [...new Set(paginas.map((p) => p.ano))];
  const de = anos.length ? `${anos[0]}–${anos[anos.length - 1]}` : "";
  return `<div class="album-capa-livro">
    <div class="capa-marca">MY<br>CARREIRINHA</div>
    <div class="capa-sub">Álbum de figurinhas</div>
    <div class="capa-nome">${esc(s.jogador.apelido)}</div>
    ${de ? `<div class="capa-anos">${de}</div>` : ""}
    <button class="botao" data-album="0" style="margin-top:14px">Abrir o álbum ›</button>
  </div>`;
}
/** Página do álbum: cabeçalho My Carreirinha e o ano; as figurinhas coladas, sem espaço vazio. */
/** Figurinha ampliada: tela cheia com a figurinha grande. */
function abrirFigAmpliada(i: number, k: number) {
  if (!save) return;
  const f = paginasDoAlbum(save)[i]?.fs[k];
  if (!f) return;
  $("telaFig").innerHTML = `<div class="fig-grande ${f.raridade}">${figurinhaSvg(f)}</div>
    <p class="rotulo" style="text-align:center;margin:12px 0 2px">${esc(NOME_TIPO_FIG[f.tipo])} · ${f.ano}</p>
    <p class="sub" style="text-align:center;margin:0">${esc(f.legenda)}</p>
    <div style="text-align:center;margin-top:12px"><button class="botao sec peq" data-fechar-fig="1">Fechar</button></div>`;
  const d = $("dlgFig") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
function albumPaginaHtml(s: Save): string {
  const paginas = paginasDoAlbum(s), pend = pacotesPendentes(s);
  const fecha = `<div class="album-fecha"><button class="botao sec peq" data-fechar-album="1">Fechar</button></div>`;
  if (albumPag === -1) return fecha + capaAlbumHtml(s, paginas);
  if (!paginas.length) return `${fecha}<div class="album-folha"><p class="sub">${pend.length ? `Você ainda não colou nenhuma página. Abra o pacote de ${pend[0]} no fim da temporada.` : "Ainda sem figurinhas."}</p>
    ${pend.length ? `<button class="botao peq" data-abrir-pacote="${pend[0]}">Abrir o pacote de ${pend[0]}</button>` : ""}</div>`;
  const i = albumPag === undefined || albumPag >= paginas.length ? paginas.length - 1 : albumPag;
  const p = paginas[i];
  const clubes = [...new Set(p.fs.filter((f) => f.tipo === "temporada").map((f) => f.clube))];
  // a página tem sempre o mesmo tamanho; o desenho da grade muda conforme o número de figurinhas (sem espaço vazio)
  const grade = p.fs.map((f, k) => `<button class="fig ${f.raridade} fig-ampliar" data-ampliar-pag="${i}" data-ampliar-k="${k}" title="${esc(NOME_TIPO_FIG[f.tipo])}: ${esc(f.legenda)}" aria-label="Ampliar ${esc(NOME_TIPO_FIG[f.tipo])}">${figurinhaSvg(f)}</button>`).join("");
  return `${fecha}
    <div class="album-folha virar-${direcaoAlbum > 0 ? "dir" : "esq"}" data-pagina="${i}">
      <div class="pag-cab"><span class="pag-marca">MY CARREIRINHA</span><span class="pag-ano">${p.ano}</span></div>
      <div class="pag-sub">${esc(clubes.join(" · ") || "Seleção e momentos")}${p.partes > 1 ? ` · ${p.parte}ª página da temporada` : ""}</div>
      <div class="album-grid l${p.fs.length}">${grade}</div>
      <div class="pag-rodape">
        <button class="album-seta" data-album="${i - 1}" aria-label="Página anterior">‹</button>
        <span class="album-meta">Página ${i + 1} de ${paginas.length} · ${p.fs.length} coladas</span>
        <button class="album-seta" data-album="${i + 1}" ${i === paginas.length - 1 ? "disabled" : ""} aria-label="Próxima página">›</button>
      </div>
      ${pend.length ? `<p class="sub" style="margin-top:10px">Tem pacote de ${pend[0]} esperando para colar.</p><button class="botao peq" data-abrir-pacote="${pend[0]}">Abrir o pacote de ${pend[0]}</button>` : ""}
    </div>`;
}
/** Pacote da temporada: fechado, rasgando ou revelando as figurinhas uma a uma. */
let pacoteAberto: { ano: number; estado: "fechado" | "rasgando" | "revelado" } | undefined;
function pacoteHtml(s: Save, ano: number, estado: "fechado" | "rasgando" | "revelado"): string {
  const fs = albumDe(s.carreira).filter((f) => f.ano === ano);
  if (estado !== "revelado") return `<div class="pacote-cena"><button class="pacote${estado === "rasgando" ? " rasgando" : ""}" data-revelar-pacote="${ano}" ${estado === "rasgando" ? "disabled" : ""}><span>PACOTE</span><b>${ano}</b><small>${fs.length} figurinhas</small></button><p class="sub">${estado === "fechado" ? "Toque para rasgar o pacote." : ""}</p></div>`;
  return `<p class="rotulo">Temporada ${ano}</p><div class="pacote-revela">${fs.map((f, k) => `<div class="fig ${f.raridade}" style="--i:${k}">${figurinhaSvg(f)}</div>`).join("")}</div>
    <div class="ferr-botoes" style="margin-top:14px"><button class="botao peq" data-colar-pacote="${ano}">Colar no álbum</button></div>`;
}
function desenharPacote() { const t = $("telaPacote"); if (t && save && pacoteAberto) t.innerHTML = pacoteHtml(save, pacoteAberto.ano, pacoteAberto.estado); }
/** A capa do álbum: o jogador no centro, os escudos de todos os clubes por onde passou, a bandeira e quem fez parte da vida dele. */
function capaAlbum(s: Save): CapaAlbum {
  const c = s.carreira, [a, b] = cores(c.clubeId), n = namoroDe(c);
  const clubes = [...c.historico.map((h) => h.clubeId ?? ""), c.clubeId].filter((id) => id && !id.startsWith("NAT"));
  const ap = { ...APARENCIA_PADRAO, ...((s.jogador.aparencia as Partial<Aparencia>) ?? {}) };
  const retrato = svgFoto({ aparencia: ap, camisa: { cor1: a.toUpperCase() === "#FFFFFF" ? "#F4F4F2" : a, cor2: b ?? "#111111", estilo: estiloDoClube(c.clubeId), fonte: c.clubeId }, escudo: escudoNoPeito(c.clubeId), numero: s.jogador.numero, traje: "jogo", semFundo: true, pescoco: tatuagemPescoco(visualDe(s.jogador).tatuagens.pescoco) });
  const pessoas: CapaAlbum["pessoas"] = [];
  (n.filhos ?? []).forEach((f, i) => pessoas.push({ svg: retratoFilho(s, f, i), nome: f.nome, papel: meninaDe(f) ? "filha" : "filho" }));
  if (n.par) pessoas.push({ svg: fotoDoPerfil(n.par), nome: n.par.nome, papel: n.par.etapa === "casados" ? "esposa" : "namorada" });
  for (const e of [...(n.exes ?? [])].reverse()) pessoas.push({ svg: fotoDoPerfil(e.par), nome: e.par.nome, papel: "ex" });
  const fundo = /^#(F|E)[0-9A-F](F|E)[0-9A-F](F|E)/i.test(a) && b ? b : a;
  return { retrato, cores: [escurecer(fundo, 0.75), escurecer(fundo, 0.3)], clubes, bandeira: bandeiraSvg(s.jogador.nacionalidade), pessoas };
}
/** O álbum (componente compartilhado com o modo técnico): só as temporadas com o pacote já colado. */
let albumUi: Album | undefined;
function desenharAlbum() {
  const t = $("telaAlbum");
  if (!t || !save) return;
  if (!albumUi) albumUi = new Album(t, {
    figs: () => { const ab = save?.carreira.pacotesAbertos ?? []; return save ? albumDe(save.carreira).filter((f) => ab.includes(f.ano)) : []; },
    ctx: ctxFig, nome: () => save?.jogador.apelido ?? "", capa: () => (save ? capaAlbum(save) : { clubes: [], pessoas: [] }),
    fechar: () => ($("dlgAlbum") as HTMLDialogElement).close(),
    rodape: () => { const pend = save ? pacotesPendentes(save) : []; return pend.length ? `<p class="sub" style="margin-top:10px;color:#E7EFE9">Tem pacote de ${pend[0]} esperando para colar.</p><button class="botao peq" data-abrir-pacote="${pend[0]}">Abrir o pacote de ${pend[0]}</button>` : ""; },
  });
  albumUi.abrir(albumPag === -1 ? -1 : undefined);
}
/** Desenvolvimento: o jeito de crescer do jogador e o projeto para esticar o potencial. */
function blocoDesenvolvimento(s: Save): string {
  const j = s.jogador, c = s.carreira, cv = curvaDoJogador(j, s.semente), sup = superacaoDe(c), pode = podeEsticar(sup, j.idade, cv);
  const meta = metaEtapa(sup.etapas), pct = Math.min(100, Math.round((sup.progresso / meta) * 100));
  const vets = sup.projeto === "mentor" || !sup.mentor ? veteranosMentores(pacote, s) : [];
  const custo = (id: Projeto) => { const p = PROJETOS.find((x) => x.id === id)!, v = p.custoSemana(c.salario); return v ? ` · ${curtoBrl(v)}/sem` : " · grátis"; };
  return `<div class="painel" style="margin-top:10px"><p class="rotulo">Desenvolvimento</p>
    <p style="margin:2px 0"><b>${NOME_CURVA[cv]}</b></p><p class="sub" style="margin:0 0 8px">${TEXTO_CURVA[cv]}</p>
    <p class="rotulo" style="margin-top:6px">Projeto de superação</p>
    ${pode.ok ? `<div style="height:8px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;margin:4px 0"><i style="display:block;height:100%;width:${pct}%;background:var(--ouro, #E3B341)"></i></div><p class="sub" style="font-size:12.5px;margin:0 0 6px">${sup.projeto ? `Etapa ${sup.etapas + 1}: ${pct}%. Cada etapa completa sobe o potencial (+2 até os 21 anos, +1 depois).` : "Nenhum projeto agora. Escolha um:"} Já ganhou +${sup.ganho} de ${LIMITE_GANHO} com trabalho.</p>` : `<p class="sub">${esc(pode.motivo!)}</p>`}
    <div class="chips" style="flex-wrap:wrap">${PROJETOS.filter((p) => p.id !== "mentor" || sup.mentor).map((p) => `<button class="chip${sup.projeto === p.id ? " ativo" : ""}" data-acao="projeto" data-proj="${sup.projeto === p.id ? "" : p.id}" title="${esc(p.texto)}">${esc(p.id === "mentor" && sup.mentor ? `Mentoria com ${sup.mentor.nome}` : p.nome)}${custo(p.id)}</button>`).join("")}</div>
    ${sup.projeto ? `<p class="sub" style="font-size:12.5px;margin-top:6px">${esc(PROJETOS.find((p) => p.id === sup.projeto)!.texto)}</p>` : ""}
    ${!sup.mentor && vets.length ? `<details style="margin-top:8px"><summary class="sub" style="cursor:pointer">Pedir conselho a um veterano do clube (mentoria)</summary>${vets.map((v) => `<div class="not" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>${esc(v.nome)} <small class="sub">${v.posicao} · ${v.idade} anos · ${v.ovr}</small></span>${(sup.recusou ?? []).includes(v.nome) ? `<small class="sub">recusou</small>` : `<button class="botao sec peq" data-acao="mentor" data-nome="${esc(v.nome)}">Pedir</button>`}</div>`).join("")}</details>` : ""}
    <p class="sub" style="font-size:12.5px;margin-top:8px">Temporada com nota média de 7,2 ou mais (15+ jogos) também sobe o potencial.${sup.hist.length ? ` Últimos ganhos: ${sup.hist.slice(0, 3).map((h) => `${h.ano}: ${esc(h.texto)}`).join(" · ")}.` : ""}</p></div>`;
}
function abaJogador(s: Save): string {
  const j = s.jogador, c = s.carreira, st = c.stats;
  const visual = blocoVisual(s);
  const media = st.notas.length ? (st.notas.reduce((a, b) => a + b, 0) / st.notas.length).toFixed(2) : "–";
  const grupos: [string, Grupo][] = [["Físico", "fisico"], ["Técnico", "tecnico"], ["Tático", "tatico"]];
  const sub = `<div class="sub-abas rolar">${([["atributos", "Atributos"], ["clube", "Clube"], ["tabela", "Tabela"], ["saude", "Saúde"], ["negocios", "Negócios"], ["imprensa", "Imprensa"], ["visual", "Visual"]] as const).map(([k, n]) => `<button class="${subJogador === k ? "ativo" : ""}" data-subjog="${k}">${n}</button>`).join("")}</div>`;
  const msg = msgJog ? `<p class="msg-mercado ${msgJog.ok ? "ok" : "nao"}">${esc(msgJog.texto)}</p>` : "";
  msgJog = undefined;
  if (subJogador === "visual") return sub + visual;
  if (subJogador === "clube") return sub + msg + blocoClube(s);
  if (subJogador === "tabela") return sub + abaTabela(s);
  if (subJogador === "saude") return sub + msg + blocoSaude(s);
  if (subJogador === "negocios") return sub + msg + blocoNegocios(s);
  if (subJogador === "imprensa") return sub + abaImprensa(s);
  return `${sub}${msg}${blocoDesenvolvimento(s)}${blocoPosicoes(s)}<p class="rotulo" style="margin-top:16px">Atributos · olheiros veem potencial ${j.faixaPot[0]}–${j.faixaPot[1]}</p>
    ${grupos.map(([n, g]) => `<p class="sub" style="margin:10px 0 6px;font-weight:600">${n}</p><div class="atrs">${ATRIBUTOS.filter((a) => GRUPO[a] === g).map((a) => barra(NOME_AT[a], j.at[a], 99, corAt(j.at[a]), `<span style="color:${corAt(j.at[a])}">${j.at[a].toFixed(0)}</span>`)).join("")}</div>`).join("")}
    ${blocoDetalhados(s)}
    <p class="rotulo" style="margin-top:16px">Temporada</p>
    <div class="kv" style="margin-top:6px"><span>Jogos no profissional</span><b>${st.jogos} (${st.titular} como titular)</b><span>Gols / assistências</span><b>${st.gols} / ${st.assist}</b><span>Nota média</span><b>${media}</b><span>Jogos na base</span><b>${st.base} (${st.baseGols} gols)</b><span>Contrato</span><b>${c.formacao ? "Base" : "Profissional"} · ${c.anosContrato} ${c.anosContrato === 1 ? "ano" : "anos"}</b><span>Salário líquido</span><b>${dinheiro(salarioLiquido(c))}/mês</b></div>
    ${c.historico.length ? `<p class="rotulo" style="margin-top:16px">Carreira</p><table><thead><tr><th>Ano</th><th>Clube</th><th class="n">OVR</th><th class="n">J</th><th class="n">G</th><th class="n">Nota</th></tr></thead><tbody>${c.historico.map((h) => `<tr><td>${h.ano}</td><td>${esc(h.clube)}</td><td class="n">${h.ovr}</td><td class="n">${comCampanhas(h).jogos}</td><td class="n">${comCampanhas(h).gols}</td><td class="n">${h.nota || "–"}</td></tr>`).join("")}</tbody></table>` : ""}`;
}

// ------------------------------------------------------------------ mercado
const milhoes = (euros: number) => `${simboloAtual()} ${(numEur(euros) / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
const NOME_TIPO: Record<PropostaSave["tipo"], string> = { transferencia: "Transferência", livre: "Sem custo", emprestimo: "Empréstimo", renovacao: "Renovação" };
// ------------------------------------------------------------------ janela de transferências do mundo
let vistaMercado: "eu" | "mundo" = "eu", janelaVista: string | undefined, filtroJanela: "todas" | "liga" | "clube" | "base" | "aposentadorias" | "livres" | "tecnicos" | "lesoes" = "todas";
const NOME_NEGOCIO: Record<Negocio["tipo"], string> = { transferencia: "", livre: "Livre", exterior: "", base: "Subiu da base", aposentadoria: "Aposentou" };
function janelaHtml(s: Save): string {
  const c = s.carreira, anos = janelasFeitas(pacote);
  const filtros: [typeof filtroJanela, string][] = [["todas", "Maiores"], ["liga", infoLiga(c.ligaId).curto], ["clube", "Meu clube"], ["base", "Da base"], ["aposentadorias", "Aposentadorias"], ["livres", "Agentes livres"], ["tecnicos", "Técnicos"], ["lesoes", "Lesões"]];
  const chipsFiltro = `<div class="chips" style="flex-wrap:wrap;margin:8px 0">${filtros.map(([k, n]) => `<button class="chip${filtroJanela === k ? " ativo" : ""}" data-fjanela="${k}">${esc(n)}</button>`).join("")}</div>`;
  const clube = (id?: string, fora = "Estava sem clube") => id ? `<span class="neg-clube">${escudo(id)}<span>${linkClube(id)}</span></span>` : `<span class="neg-clube sub">${fora}</span>`;
  if (filtroJanela === "livres") {
    const al = agentesLivres(pacote);
    return `${chipsFiltro}<p class="sub" style="margin-bottom:8px">${al.length ? `${al.length} jogadores sem clube: dispensados, fim de contrato, garotos que não subiram. Contratar um deles não custa taxa.` : "Ninguém sem clube ainda: o banco de agentes livres começa a encher na primeira janela."}</p>
      ${al.slice(0, 40).map((x) => `<div class="negocio"><div class="neg-topo"><button class="nome-hist" data-hist="${esc(x.nome)}"><b>${esc(x.nome)}</b></button><span class="neg-valor">Livre</span></div><small class="sub">${esc(NOME_POS[x.posicao] ?? "Goleiro")} · ${x.idade} anos · OVR ${x.ovr}</small><div class="neg-rota">${clube(x.de)} <span class="sub">· último clube, sem clube desde ${ANO_INICIAL + x.desde}</span></div></div>`).join("")}${al.length > 40 ? `<p class="sub" style="margin-top:6px">E mais ${al.length - 40}.</p>` : ""}`;
  }
  if (filtroJanela === "tecnicos") {
    const w = mundo(pacote), linhas = anos.length ? anos.filter((a) => !a.meio).slice(0, 3).flatMap((a) => trocasDeTecnicoEm(pacote, a.t)) : [];
    const meu = c.tecnico;
    return `${chipsFiltro}${meu ? `<div class="negocio meu"><div class="neg-topo"><b>${esc(meu.nome)}</b><span class="neg-valor">${esc(NOME_ESTILO[meu.estilo][0])}</span></div><small class="sub">Seu técnico no ${linkClube(c.clubeId)} · ${meu.idade} anos · desde ${ANO_INICIAL + meu.desde} · ${esc(NOME_ESTILO[meu.estilo][1])}</small></div>` : ""}
      ${linhas.length ? [...linhas].sort((a, b) => b.t - a.t || (w.clube[b.clubeId]?.forca ?? 0) - (w.clube[a.clubeId]?.forca ?? 0)).slice(0, 40).map((x) => `<div class="negocio"><div class="neg-topo"><span class="neg-clube">${escudo(x.clubeId)}<b>${linkClube(x.clubeId)}</b></span><span class="neg-valor">${ANO_INICIAL + x.t}</span></div><small class="sub">Sai ${esc(x.saiu ?? "–")}${x.motivo === "aposentou" ? " (aposentado)" : x.motivo === "levado" ? " (levado por um clube maior)" : " (demitido)"} · chega ${esc(x.entrou)}${x.de ? ` (do ${linkClube(x.de)})` : ""}</small></div>`).join("") : `<p class="sub">A dança dos técnicos começa na virada da temporada.</p>`}`;
  }
  if (filtroJanela === "lesoes") {
    const rod = c.semana - SEMANAS_PRE, ls = lesoesDaTemporada(pacote).filter((x) => x.fim > rod && x.ini <= rod + 2).sort((a, b) => b.ovr - a.ovr).slice(0, 40);
    return `${chipsFiltro}<p class="sub" style="margin-bottom:8px">Lesões graves no mundo agora (e as que vêm nas próximas rodadas). Quem fica fora não joga, não soma números e perde terreno nos prêmios.</p>
      ${ls.map((x) => `<div class="negocio${x.clubeId === c.clubeId ? " meu" : ""}"><div class="neg-topo"><button class="nome-hist" data-hist="${esc(x.nome)}"><b>${esc(x.nome)}</b></button><span class="neg-valor">${x.fim - Math.max(rod, x.ini)} sem.</span></div><small class="sub">${linkClube(x.clubeId)} · OVR ${x.ovr} · ${esc(x.tipo)} · fora das rodadas ${x.ini + 1} a ${x.fim}</small></div>`).join("") || `<p class="sub">Ninguém machucado agora.</p>`}`;
  }
  if (!anos.length) return `${chipsFiltro}<p class="sub">A primeira janela do mundo abre na virada da temporada: transferências, reforços, garotos que sobem da base e aposentadorias aparecem aqui.</p>`;
  const chave = (x: { t: number; meio: boolean }) => `${x.t}${x.meio ? "m" : ""}`;
  const sel = anos.find((x) => chave(x) === janelaVista) ?? anos[0], t = sel.t;
  const lid = infoLiga(c.ligaId).id, naLiga = (id?: string) => !!id && mundo(pacote).info[id]?.ligaId === lid;
  const todos = janelaDoMundo(pacote, t, sel.meio);
  const lista = todos.filter((x) => filtroJanela === "todas" ? x.tipo === "transferencia" || x.tipo === "exterior"
    : filtroJanela === "liga" ? (naLiga(x.de) || naLiga(x.para)) && x.tipo !== "aposentadoria" && x.tipo !== "base"
    : filtroJanela === "clube" ? x.de === c.clubeId || x.para === c.clubeId
    : filtroJanela === "base" ? x.tipo === "base" : x.tipo === "aposentadoria");
  const ordenada = filtroJanela === "base" || filtroJanela === "aposentadorias" ? [...lista].sort((a, b) => b.ovr - a.ovr) : lista;
  const total = todos.filter((x) => x.taxa > 0).reduce((a, x) => a + x.taxa, 0);
  const linha = (x: Negocio) => `<div class="negocio${x.de === c.clubeId || x.para === c.clubeId ? " meu" : ""}">
      <div class="neg-topo"><button class="nome-hist" data-hist="${esc(x.nome)}"><b>${esc(x.nome)}</b></button><span class="neg-valor">${x.taxa ? dinheiro(x.taxa) : esc(NOME_NEGOCIO[x.tipo])}</span></div>
      <small class="sub">${esc(NOME_POS[x.posicao] ?? "Goleiro")} · ${x.idade} anos · OVR ${x.ovr}</small>
      <div class="neg-rota">${x.tipo === "aposentadoria" ? `${clube(x.de)} <span class="sub">· último clube</span>` : x.tipo === "base" ? `${clube(x.para)} <span class="sub">· sobe para o profissional</span>` : `${clube(x.de)}<span class="seta">→</span>${clube(x.para)}`}</div></div>`;
  return `<div class="chips" style="flex-wrap:wrap">${anos.slice(0, 6).map((a) => `<button class="chip${a === sel ? " ativo" : ""}" data-janela="${chave(a)}">${a.meio ? "Meio de" : "Início de"} ${ANO_INICIAL + a.t}</button>`).join("")}</div>
    <p class="sub" style="margin:8px 0">${todos.filter((x) => x.tipo === "transferencia").length} transferências entre clubes · ${dinheiro(total)} movimentados · ${todos.filter((x) => x.tipo === "aposentadoria").length} aposentadorias</p>
    ${chipsFiltro}
    ${ordenada.length ? ordenada.slice(0, 40).map(linha).join("") : `<p class="sub">Nada nesta janela.</p>`}${ordenada.length > 40 ? `<p class="sub" style="margin-top:6px">E mais ${ordenada.length - 40}.</p>` : ""}`;
}
function abaMercado(s: Save): string {
  const chips = `<div class="sub-abas rolar"><button class="${vistaMercado === "eu" ? "ativo" : ""}" data-vmerc="eu">Minha carreira</button><button class="${vistaMercado === "mundo" ? "ativo" : ""}" data-vmerc="mundo">Janela do mundo</button></div>`;
  return chips + (vistaMercado === "mundo" ? janelaHtml(s) : abaMercadoEu(s));
}
const rotuloDaSemanaAbs = (abs: number) => { const t = Math.floor(abs / SEMANAS_TEMPORADA), sem = abs % SEMANAS_TEMPORADA; return `semana ${sem + 1} de ${ANO_INICIAL + t}`; };
/** Cláusulas da proposta e o que dá para pedir (cada pedido gasta a paciência da diretoria). */
/** Escalação 4-3-3 desenhada: onde você entra no time (titular, rodízio ou banco). */
const XY_POS: Record<string, [number, number][]> = { ZAG: [[38, 76], [62, 76]], LAT: [[14, 70], [86, 70]], VOL: [[50, 58]], MEI: [[32, 48], [68, 48]], PON: [[16, 24], [84, 24]], ATA: [[50, 18]] };
function escalacaoPapel(pos: string, papel: "titular" | "rotacao" | "reserva", cor: string): string {
  const todos: [number, number][] = [[50, 90], [14, 70], [38, 76], [62, 76], [86, 70], [50, 58], [32, 48], [68, 48], [16, 24], [50, 18], [84, 24]];
  const meu = (XY_POS[pos] ?? [[50, 48]])[0], noTime = papel !== "reserva";
  const bolas = todos.map(([x, y]) => (x === meu[0] && y === meu[1] && noTime) ? "" : `<circle cx="${x}" cy="${y * 1.1}" r="4.2" fill="#ffffff55"/>`).join("");
  const eu = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${cor}" stroke="#FFF" stroke-width="1.6"/><text x="${x}" y="${y + 2.6}" text-anchor="middle" font-size="7" font-weight="900" fill="#FFF" paint-order="stroke" stroke="#0008" stroke-width="1.5">EU</text>`;
  const banco = `<rect x="104" y="30" width="22" height="60" rx="4" fill="#00000033" stroke="#ffffff33"/><text x="115" y="26" text-anchor="middle" font-size="6" fill="#ffffffaa">BANCO</text>${[0, 1, 2, 3].map((i) => `<circle cx="115" cy="${40 + i * 13}" r="3.6" fill="#ffffff44"/>`).join("")}`;
  const meuXY: [number, number] = noTime ? [meu[0], meu[1] * 1.1] : [115, 40];
  return `<svg class="esc-papel" viewBox="0 0 130 104" role="img" aria-label="${NOME_PAPEL[papel]}"><rect x="2" y="2" width="96" height="100" rx="4" fill="#2E7D4F"/><g fill="none" stroke="#ffffff66" stroke-width=".8"><rect x="2" y="2" width="96" height="100" rx="4"/><path d="M2 52 H98"/><circle cx="50" cy="52" r="10"/><rect x="30" y="86" width="40" height="16"/><rect x="30" y="2" width="40" height="16"/></g>
    ${bolas}${banco}${papel === "rotacao" ? `<path d="M${meu[0] + 7} ${meu[1] * 1.1} Q 102 ${meu[1] * 1.1} 112 44" fill="none" stroke="#E3B341" stroke-width="1.2" stroke-dasharray="2 2"/>${eu(meuXY[0], meuXY[1])}<circle cx="115" cy="40" r="5" fill="none" stroke="#E3B341" stroke-dasharray="2 1.5"/>` : eu(meuXY[0], meuXY[1])}</svg>`;
}
/** Contrato atual × proposta, linha a linha, com seta de melhor/pior. */
function comparaContrato(linhas: [string, string, number, string, number][]): string {
  return `<div class="compara"><div class="cmp-cab"><span></span><small>Hoje</small><small>Proposta</small></div>${linhas.map(([nome, a, va, b, vb]) => {
    const d = vb - va, cls = Math.abs(d) < 1e-9 ? "igual" : d > 0 ? "pos" : "neg";
    return `<div class="cmp-linha"><span>${esc(nome)}</span><b class="cmp-a">${a}</b><b class="cmp-b ${cls}">${b}<i>${cls === "igual" ? "=" : d > 0 ? "▲" : "▼"}</i></b></div>`;
  }).join("")}</div>`;
}
function clausulasHtml(p: PropostaSave): string {
  if (save) comClausulas(pacote, save, p);
  const pac = p.paciencia ?? 0, pedidos = p.pedidos ?? [];
  const itens = (Object.keys(NOME_ITEM) as (keyof typeof NOME_ITEM)[]).filter((k) => !pedidos.includes(k));
  return `<div class="kv clausulas"><span>Multa rescisória</span><b>${curtoEur(p.multa ?? 0)}</b>${p.pctVenda ? `<span>Da venda futura</span><b>${p.pctVenda}% para você</b>` : ""}<span>Bônus por gol</span><b>${p.bonusGol ? dinheiro(p.bonusGol) : "–"}</b><span>Bônus por título</span><b>${p.bonusTitulo ? dinheiro(p.bonusTitulo) : "–"}</b>${p.bonusJogos ? `<span>Bônus por jogos</span><b>${dinheiro(p.bonusJogos)} a cada ${p.bonusJogosCada} jogos</b>` : ""}${p.bonusPremio ? `<span>Bônus por prêmio</span><b>${dinheiro(p.bonusPremio)}</b>` : ""}</div>
    <details class="dobra negociar"${pedidos.length ? " open" : ""}><summary class="rotulo">Negociar · paciência da diretoria ${"●".repeat(Math.max(0, pac))}${"○".repeat(Math.max(0, 4 - pac))}</summary>
    ${pac > 0 ? `<div class="chips" style="flex-wrap:wrap">${itens.map((k) => `<button class="chip" data-negoc="${p.id}" data-item="${k}" title="${esc(NOME_ITEM[k][1])}">${esc(NOME_ITEM[k][0])}</button>`).join("")}</div><p class="sub">Cada pedido que não colar gasta paciência. Quando acaba, é pegar ou largar${p.tipo === "renovacao" ? "" : ", e o clube pode desistir"}.</p>` : `<p class="sub">A diretoria encerrou a conversa: é pegar ou largar.</p>`}</details>`;
}
function abaMercadoEu(s: Save): string {
  const c = s.carreira, j = s.jogador, m = mercadoDe(c), w = mundo(pacote), meu = w.clube[c.clubeId], jan = janelaAberta(c);
  const ligaNome = infoLiga(c.ligaId).curto, papel = papelNoClube(meu, s);
  const aviso = msgMercado ? `<p class="msg-mercado ${msgMercado.ok ? "ok" : "nao"}">${esc(msgMercado.texto)}</p>` : "";
  msgMercado = undefined;
  const contrato = `<div style="display:flex;gap:10px;align-items:center">${escudo(c.clubeId)}<div><h2 style="margin:0">${esc(meu.nome)}</h2><span class="sub">${esc(ligaNome)} · força ${Math.round(meu.forca)} · você é ${NOME_PAPEL[papel].toLowerCase()}</span></div></div><p class="sub" style="margin-top:8px"><b>${esc(NOME_CULTURA[culturaBase(c.clubeId)])}.</b> ${esc(TEXTO_CULTURA[culturaBase(c.clubeId)])}</p>
    <div class="kv" style="margin-top:8px"><span>Contrato</span><b>${c.formacao ? "Base" : "Profissional"} · ${c.anosContrato} ${c.anosContrato === 1 ? "ano" : "anos"}</b><span>Salário</span><b>${dinheiro(c.salario)}/mês</b>${m.emprestimo ? `<span>Empréstimo</span><b>Volta ao ${linkClube(m.emprestimo.origem)} no fim da temporada</b>` : ""}<span>Mercado</span><b>${jan ? `Janela aberta até a semana ${jan.fim + 1}` : `Fechado · próxima: ${esc(proximaJanela(c))}`}</b></div>
    ${c.fase ? `<p class="sub" style="margin-top:8px">${c.fase === "varzea" ? "Na várzea, o caminho é o olheiro: jogue bem e os convites de peneira aparecem na tela da semana." : c.fase === "academia" ? "Na academia, o clube pode te oferecer contrato homegrown no fim da temporada, a partir dos 15 anos." : c.fase === "colegial" ? "No colégio, as universidades oferecem bolsa no fim do último ano." : "Na universidade, a partir do segundo ano você entra no draft da liga americana no fim da temporada."}</p>`
      : j.idade < 18 ? `<p class="sub" style="margin-top:8px">Na base você ainda não pode ser negociado. O primeiro contrato profissional chega aos 18.</p>`
      : c.formacao ? `<p class="sub" style="margin-top:8px">Na base você não pode ser negociado, mas pode pedir para ser emprestado. Os clubes que se interessarem mandam propostas na janela.</p><div class="ferr-botoes">${m.pedidoEmprestimo ? `<button class="botao sec peq" data-emp-pedido="nao">Tirar o pedido de empréstimo</button>` : `<button class="botao sec peq" data-emp-pedido="sim">Pedir para ser emprestado</button>`}</div>` : m.emprestimo ? "" :
      `<div style="margin-top:10px">${m.listaTransferencia
        ? `<p class="sub">Você pediu para ser negociado${m.destinoSaida && m.destinoSaida !== "qualquer" ? ` (clubes ${esc(ONDE_DESTINO[m.destinoSaida])})` : ""}. O agente procura clubes nas janelas.</p><div class="ferr-botoes"><button class="botao sec peq" data-acao="ficar">Tirar o pedido de saída</button></div>`
        : `<p class="sub" style="margin-bottom:6px"><b>Pedir para ser negociado</b>: pedir um mercado específico faz o agente ir atrás de clubes de lá, mas vaza na imprensa e piora a relação com técnico e torcida.</p>
          <p class="sub" style="margin-bottom:6px"><b>Pedir para ser emprestado</b>: você não escolhe o destino. Os clubes que se interessarem mandam propostas na janela, e você aceita ou recusa.</p>
          <div class="ferr-botoes">${mercadoDe(save!.carreira).pedidoEmprestimo
            ? `<p class="sub">Você pediu para ser emprestado. Espere as propostas da janela.</p><button class="botao sec peq" data-emp-pedido="nao">Tirar o pedido de empréstimo</button>`
            : `<button class="botao sec peq" data-emp-pedido="sim">Pedir para ser emprestado</button>`}</div>
          <div class="chips" style="flex-wrap:wrap">${(Object.keys(NOME_DESTINO) as Destino[]).map((d) => `<button class="chip" data-sair="${d}">${esc(d === "casa" ? `Voltar para casa (${NOME_PAIS[save!.jogador.nacionalidade] ?? "seu país"})` : NOME_DESTINO[d])}</button>`).join("")}</div>`}</div>`}`;
  const card = (p: PropostaSave) => {
    const info = infoClube(pacote, p.clubeId), cl = w.clube[p.clubeId], delta = p.salario - c.salario;
    const botoes = p.travada
      ? `<button class="botao" data-prop="${p.id}" data-op="forcar">Forçar a saída</button><button class="botao sec" data-prop="${p.id}" data-op="recusar">Desistir</button>`
      : `<button class="botao" data-prop="${p.id}" data-op="aceitar">${p.tipo === "renovacao" ? "Renovar" : p.tipo === "emprestimo" ? "Aceitar o empréstimo" : "Aceitar"}</button><button class="botao sec" data-prop="${p.id}" data-op="recusar">Recusar</button>`;
    return `<div class="oferta" style="--c1:${info.cores[0].toUpperCase() === "#FFFFFF" ? info.cores[1] : info.cores[0]}"><div class="faixa"></div><div class="corpo">
      <div style="display:flex;gap:10px;align-items:center">${escudo(p.clubeId)}<div><h2 style="margin:0">${linkClube(p.clubeId, info.nome)}</h2><span class="sub">${esc(infoLiga(p.ligaId).curto)} · ${esc(info.cidade)} · força ${Math.round(cl.forca)} · ${esc(NOME_CULTURA[culturaBase(p.clubeId)].toLowerCase())}</span></div></div>
      ${p.tipo === "emprestimo" ? `<p class="sub" style="margin:6px 0">${p.fracaoSalario && p.fracaoSalario < 1 ? `Divisão de salário: o ${esc(cl.nome)} paga ${Math.round(p.fracaoSalario * 100)}% e o clube atual, o resto.` : `O clube de destino paga o salário integral.`}${p.opcaoCompra ? ` Cláusula de compra: ${curtoEur(p.opcaoCompra)}, que o ${esc(cl.nome)} pode exercer no fim do empréstimo.` : ""}</p>` : ""}
      <div class="prop-vis">${escalacaoPapel(j.posicao, p.papel, info.cores[0].toUpperCase() === "#FFFFFF" ? info.cores[1] : info.cores[0])}<div class="pv-lado"><span class="tag ${p.papel === "titular" ? "titular" : p.papel === "rotacao" ? "banco" : "ruim"}">${NOME_TIPO[p.tipo]}</span><b class="pv-papel">${NOME_PAPEL[p.papel]}</b><small class="sub">${p.papel === "titular" ? "Entra no time de cara" : p.papel === "rotacao" ? "Reveza com o titular" : "Começa no banco"}</small></div></div>
        ${comparaContrato([
          ["Salário/mês", dinheiroCurto(c.salario), c.salario, dinheiroCurto(p.salario), p.salario],
          ["Anos", String(c.anosContrato), c.anosContrato, p.anos ? String(p.anos) : "½", p.anos || 0.5],
          ["Força do time", String(Math.round(meu.forca)), meu.forca, String(Math.round(cl.forca)), cl.forca],
          ["Papel", NOME_PAPEL[papel], ["reserva", "rotacao", "titular"].indexOf(papel), NOME_PAPEL[p.papel], ["reserva", "rotacao", "titular"].indexOf(p.papel)],
        ])}
      ${p.luvas || p.taxa ? `<div class="kv">${p.luvas ? `<span>Luvas</span><b>${dinheiro(p.luvas)}</b>` : ""}${p.taxa ? `<span>Pagam ao ${esc(meu.nome)}</span><b>${milhoes(p.taxa)}</b>` : ""}</div>` : ""}
      ${p.tipo !== "emprestimo" ? clausulasHtml(p) : ""}
      ${p.pagaMulta ? `<p class="sub" style="color:var(--pos)">Eles pagam a sua multa rescisória: o ${esc(meu.nome)} não pode segurar.</p>` : p.travada ? `<p class="sub" style="color:var(--neg)">O ${esc(meu.nome)} não quer vender. Forçar a saída desgasta a relação com o técnico e com a torcida.</p>` : ""}
      <div class="ferr-botoes">${botoes}</div></div></div>`;
  };
  const props = m.propostas.length ? `<div class="ofertas">${m.propostas.map(card).join("")}</div>` : `<p class="sub">${jan ? "Nenhuma proposta por enquanto. Elas chegam ao longo da janela; jogar bem e ter um bom agente ajudam." : "Fora da janela de transferências. Jogue bem: os clubes estão olhando."}</p>`;
  const hist = m.transferencias.length ? `<p class="rotulo" style="margin-top:16px">Transferências</p><div class="kv">${m.transferencias.map((t) => `<span>${2026 + t.temporada}</span><b>${linkClube(t.de)} → ${linkClube(t.para)}${t.tipo === "emprestimo" ? " (empréstimo)" : t.taxa ? ` · ${milhoes(t.taxa)}` : t.tipo === "livre" ? " (de graça)" : ""}</b>`).join("")}</div>` : "";
  const sc = m.semClube;
  const semClube = sc ? `<section class="painel" style="border-color:var(--ouro);margin-bottom:12px"><p class="rotulo" style="color:var(--ouro)">Agente livre</p>
      <p style="margin:4px 0">Você está sem clube desde ${esc(rotuloDaSemanaAbs(sc.desde))}. Último clube: <b>${linkClube(sc.ultimo)}</b>, último salário ${dinheiro(sc.salario)}/mês.</p>
      <p class="sub">Pode assinar a qualquer momento, sem taxa. Quanto mais tempo parado, menos propostas chegam, os salários caem e a moral sofre. Você treina sozinho e não joga.</p>
      ${(sc.oferecendoAte ?? -1) >= semanaAbsJogo(c) ? `<p class="sub" style="color:var(--ouro-claro)">O agente está oferecendo você aos clubes.</p>` : `<button class="botao peq" data-acao="oferecer" style="margin-top:8px">Pedir ao agente para me oferecer</button>`}</section>` : "";
  const resumoContrato = `<details class="resumo-contrato"${m.propostas.length ? "" : " open"}><summary><span><b>${esc(meu.nome)}</b> · ${c.anosContrato} ${c.anosContrato === 1 ? "ano" : "anos"}</span><span class="dinheiro-nw">${dinheiro(c.salario)}/mês</span></summary>${contrato}</details>`;
  return `${aviso}${semClube}
    <p class="rotulo" style="margin-top:0">Propostas${m.propostas.length ? ` <small>(${m.propostas.length})</small>` : ""}</p>${props}
    ${sc ? "" : `<p class="rotulo" style="margin-top:16px">Seu contrato</p>${resumoContrato}`}
    <p class="sub" style="margin-top:16px">Agente e consultores ficam na aba Pessoas.</p>${hist}
    <p class="sub" style="margin-top:12px">Janelas: semanas ${JANELAS.map((x) => `${x.ini + 1}–${x.fim + 1}`).join(" e ")} de cada temporada.</p>`;
}

/** Ícones da barra de menu de baixo (traço na cor do texto: dourado na aba ativa). */
const ic = (d: string) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONE_ABA: Record<string, string> = {
  carreira: ic(`<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0Z"/>`),
  pessoas: ic(`<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.6c2.6 0 5 1.6 5 4.4"/>`),
  vida: ic(`<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>`),
  imprensa: ic(`<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M17 9h3v10a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3"/>`),
  semana: ic(`<circle cx="12" cy="12" r="9"/><path d="m12 7 3.5 2.5-1.3 4h-4.4l-1.3-4Z"/><path d="M12 3v4M20.5 9.5 15.5 9.5M17.5 19.5l-3.3-6M6.5 19.5l3.3-6M3.5 9.5h5"/>`),
  tabela: ic(`<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>`),
  jogador: ic(`<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0Z"/>`),
  mercado: ic(`<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>`),
  amigos: ic(`<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>`),
  noticias: ic(`<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M17 9h3v10a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3"/>`),
  casa: ic(`<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>`),
};
let casualMini: string | undefined;
function imgNoticia(s: Save, n: Noticia, i: number): string {
  const img = n.img;
  if (img?.k === "transferencia" && s.noticias.findIndex((x) => x.img?.k === "transferencia") === i) return `<div class="noticia-img grande">${anuncioDe(s, n)}</div>`;
  const ci = (id: string) => { const c = infoClube(pacote, id); return [c.cores[0], c.cores[1] ?? "#FFFFFF"] as [string, string]; };
  if (img?.k === "placar") return miniNoticia({ k: "placar", casa: ci(img.casa), fora: ci(img.fora), gc: img.gc, gf: img.gf, idCasa: idClube(img.casa), idFora: idClube(img.fora), nomeCasa: infoClube(pacote, img.casa).nome, nomeFora: infoClube(pacote, img.fora).nome });
  if (img?.k === "transferencia") return miniNoticia({ k: "transferencia", cores: ci(img.clube), corpoSvg: corpoDe(s, "jogo", img.clube) });
  if (img?.k === "patrocinio" && MARCA[img.marca]) return miniNoticia({ k: "patrocinio", logoSvg: logoSvg(MARCA[img.marca]), cor: MARCA[img.marca].cores[2] });
  if (img?.k === "trofeu") return miniNoticia({ k: "trofeu" });
  if (img?.k === "capa") return `<div class="noticia-img grande">${capaDe(s, img.edicao, img.clube, !!img.regional)}</div>`;
  if (img?.k === "vida" || img?.k === "tatuagem") return miniNoticia({ k: "vida", corpoSvg: casualMini ??= corpoDe(s, "casual") });
  if (img?.k === "post") return `<div class="noticia-img grande midia-post"><div class="mp-topo"><span class="mp-av">${esc(img.perfil.slice(1, 3).toUpperCase())}</span><b>${esc(img.perfil)}</b></div><div class="mp-foto">${casalArte(s, img.casal)}</div><div class="mp-curtidas">❤ ${img.curtidas.toLocaleString("pt-BR")} curtidas</div>${img.comentarios.map((c) => `<div class="mp-com">${esc(c)}</div>`).join("")}</div>`;
  if (img?.k === "fofoca") return `<div class="noticia-img grande midia-fofoca"><span class="mf-tag">EXCLUSIVO</span><div class="mf-foto">${casalArte(s, img.casal)}</div><div class="mf-veiculo">${esc(img.veiculo)}</div><div class="mf-fonte">Fonte próxima ao casal</div></div>`;
  if (img?.k === "jornal") return `<div class="noticia-img grande midia-jornal"><div class="mj-cab">${esc(img.veiculo)}</div><div class="mj-secao">${esc(img.secao)}</div></div>`;
  const t = n.titulo + " " + n.texto;
  if (/[Rr]ival|[Dd]uelo/.test(t) && s.carreira.rival) return miniNoticia({ k: "rival", cores: ci(s.carreira.clubeId), outro: ci(s.carreira.rival.clubeId) });
  if (/[Tt]orcida|[Ff]aixa|[Mm]úsica|[Aa]pelido|[Pp]rotesto|aeroporto/.test(t)) return miniNoticia({ k: "torcida", cores: ci(s.carreira.clubeId), nivel: s.carreira.torcida ?? 50 });
  if (/[Cc]ampeã|[Tt]aça|[Tt]ítulo/.test(n.titulo) && n.titulo.includes(infoClube(pacote, s.carreira.clubeId).nome)) return miniNoticia({ k: "trofeu" });
  return miniNoticia(n.tipo === "lesao" ? { k: "lesao" } : n.tipo === "dinheiro" ? { k: "dinheiro" } : n.tipo === "polemica" ? { k: "polemica" } : n.tipo === "jogo" ? { k: "trofeu", cor: "#C9CCD1" } : { k: "clube", cores: ci(s.carreira.clubeId) });
}
// ------------------------------------------------------------------ perfil completo (estilo Football Manager)
function radar(at: Record<Atributo, number>): string {
  const eixos: [string, number][] = [["Ritmo", at.VEL], ["Finalização", (at.FIN * 2 + at.CAB) / 3], ["Passe", (at.PAS + at.VIS + at.CRU) / 3], ["Drible", (at.DRI * 2 + at.COM) / 3], ["Defesa", (at.MAR + at.POS) / 2], ["Físico", (at.FOR + at.RES) / 2]];
  const cx = 130, cy = 108, R = 78, pt = (i: number, v: number) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const anel = (k: number) => eixos.map((_, i) => pt(i, k).map((x) => x.toFixed(1)).join(",")).join(" ");
  const dados = eixos.map(([, v], i) => pt(i, Math.max(0.08, v / 99)).map((x) => x.toFixed(1)).join(",")).join(" ");
  return `<svg class="radar" viewBox="0 0 260 220" role="img" aria-label="Radar de atributos">
    ${[0.25, 0.5, 0.75, 1].map((k) => `<polygon points="${anel(k)}" fill="none" stroke="var(--linha)" stroke-width="1"/>`).join("")}
    ${eixos.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--linha)"/>`; }).join("")}
    <polygon points="${dados}" fill="#E3B341" fill-opacity=".32" stroke="#E3B341" stroke-width="2.4" stroke-linejoin="round"/>
    ${eixos.map(([n, v], i) => { const [x, y] = pt(i, 1.22); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--giz-2)">${n} <tspan fill="var(--giz)" font-weight="800">${Math.round(v)}</tspan></text>`; }).join("")}
  </svg>`;
}
const tile = (valor: string, rotulo: string, icone?: string) => `<div class="tile${icone ? " com-ico" : ""}">${icone ? `<i aria-hidden="true">${icone}</i>` : ""}<b>${valor}</b><span>${rotulo}</span></div>`;
/** Barras de gols (dourado) e assistências (verde) por temporada. */
/** Registro pela seleção no perfil: convocações, jogos, gols, assistências, estreia e as copas disputadas (amistosos entram nos números). */
/** Comparativo da seleção do jogador com todos os convocados e as lendas do país. */
function comparativoSeleHtml(s: Save): string {
  const comp = comparativoSelecao(pacote, s), nomes = { gols: "Gols", assist: "Assistências", jogos: "Jogos" } as const;
  const blocos = (Object.keys(nomes) as (keyof typeof nomes)[]).map((k) => `<p class="rotulo" style="margin:12px 0 4px">${nomes[k]}</p><table><tbody>${comp[k].map((x, i) => `<tr${x.eu ? ' style="color:#E3B341;font-weight:700"' : ""}><td>${i + 1}</td><td>${esc(x.nome)}</td><td class="sub">${x.situacao === "lenda" ? "lenda" : "convocado"}</td><td class="n">${x.valor}</td></tr>`).join("")}</tbody></table>`).join("");
  return `<p class="rotulo" style="margin-top:14px">Comparativo da seleção <small>(convocados atuais estimados pelo scout; lendas são recordes do país)</small></p>${blocos}`;
}
function selecaoPerfilHtml(s: Save): string {
  const sl = s.carreira.selecao, nat = idSelecao(s.jogador.nacionalidade), nome = infoClube(pacote, nat)?.nome ?? "";
  const linhas = sl?.copas ?? [];
  return `<p class="rotulo">Seleção${nome ? ` · ${esc(nome)}` : ""}</p>
    <div class="tiles">${tile(String(sl?.convocacoes ?? 0), "Convocações", "📨")}${tile(String(sl?.jogos ?? 0), "Jogos", "🏟️")}${tile(String(sl?.gols ?? 0), "Gols", "⚽")}${tile(String(sl?.assist ?? 0), "Assistências", "👟")}</div>${UNIFORME_SELECAO[nat] ? `<div class="perfil-uniforme">${corpoDe(s, "jogo", nat)}</div><p class="sub" style="text-align:center;margin:4px 0 0">Uniforme da seleção</p>` : ""}
    <p class="sub">${sl?.estreia ? `Estreia em ${sl.estreia}.` : "Ainda sem jogo pela seleção. Convocações e estreia aparecem aqui."}</p>
    ${comparativoSeleHtml(s)}
    ${linhas.length ? `<table><thead><tr><th>Ano</th><th>Competição</th><th class="n">J</th><th class="n">G</th><th class="n">A</th></tr></thead><tbody>${linhas.map((x) => `<tr><td>${x.ano}</td><td>${esc(x.id ? COPAS[x.id].nome : "Seleção")} · ${esc(x.fase)}${x.campeao ? " 🏆" : ""}</td><td class="n">${x.jogos}</td><td class="n">${x.gols}</td><td class="n">${x.assist ?? 0}</td></tr>`).join("")}</tbody></table>` : ""}`;
}
/** Os artilheiros históricos da seleção (nome que aparece no jogo; lendas aposentadas com o nome real). */
function artilheirosHtml(pais: string): string {
  const lista = artilheirosDaSelecao(pais);
  if (!lista.length) return "";
  return `<p class="rotulo" style="margin:14px 0 6px">Artilheiros históricos</p><table><tbody>${lista.map((x, i) => `<tr><td>${i + 1}</td><td><b>${esc(x.jogo)}</b></td><td class="n">${x.gols}</td></tr>`).join("")}</tbody></table>`;
}
function barrasCarreira(hist: { ano: number; jogos: number; gols: number; assist: number; titulo?: boolean }[]): string {
  const h = hist.filter((x) => x.jogos > 0).slice(-14);
  if (h.length < 2) return "";
  const max = Math.max(4, ...h.map((x) => x.gols + x.assist)), W = 340, H = 120, bw = Math.min(26, (W - 10) / h.length - 4);
  const barras = h.map((x, i) => {
    const cx = 6 + i * ((W - 10) / h.length) + ((W - 10) / h.length - bw) / 2, hg = (x.gols / max) * (H - 34), ha = (x.assist / max) * (H - 34), base = H - 18;
    return `<rect x="${cx.toFixed(1)}" y="${(base - hg).toFixed(1)}" width="${bw.toFixed(1)}" height="${hg.toFixed(1)}" rx="3" fill="#E3B341"><title>${x.ano}: ${x.gols} gols</title></rect>
      <rect x="${cx.toFixed(1)}" y="${(base - hg - ha).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0, ha - 1).toFixed(1)}" rx="3" fill="#74D394"><title>${x.ano}: ${x.assist} assistências</title></rect>
      ${hg >= 14 ? `<text x="${(cx + bw / 2).toFixed(1)}" y="${(base - hg + 12).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#1A1A1A">${x.gols}</text>` : ""}${ha >= 14 ? `<text x="${(cx + bw / 2).toFixed(1)}" y="${(base - hg - ha + 12).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#123">${x.assist}</text>` : ""}
      <text x="${(cx + bw / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="9" fill="#A3B6AD">${String(x.ano).slice(2)}</text>`;
  }).join("");
  return `<div class="barras-car"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gols e assistências por temporada">${barras}</svg><small><i style="background:#E3B341"></i>Gols <i style="background:#74D394"></i>Assistências</small></div>`;
}
function perfilHtml(s: Save): string {
  const j = s.jogador, c = s.carreira, info = infoClube(pacote, c.clubeId), w = mundo(pacote);
  const [c1, c2] = info.cores;
  const camp = campanhasAtuais(c), atual: ResumoTemporada | undefined = c.stats.jogos || c.stats.base || camp.copa || camp.estadual || camp.extras?.length ? { ...camp, ano: ANO_INICIAL + c.temporada, idade: j.idade, clube: info.nome, clubeId: c.clubeId, liga: infoLiga(c.ligaId).curto, ovr: Math.round(ovr(j)), jogos: c.stats.jogos, gols: c.stats.gols, assist: c.stats.assist, nota: c.stats.notas.length ? c.stats.notas.reduce((a, b) => a + b, 0) / c.stats.notas.length : 0, posicao: 0, titulo: false, base: c.stats.base, est: estatisticasEstimadas(j.at, j.posicao, `${s.semente}|${c.temporada}`) } : undefined;
  const hist = [...c.historico, ...(atual ? [atual] : [])];
  const t = totaisDaCarreira(hist, c.selecao), clubes = clubesDaCarreira(hist.filter((h) => comCampanhas(h).jogos || h === hist[0]).map(comCampanhas));
  // a seleção entra nos totais da carreira (os amistosos não contam)
  if (c.selecao) { t.jogos += c.selecao.jogos; t.gols += c.selecao.gols; t.assist += c.selecao.assist; }
  const est = t.est ?? estatisticasEstimadas(j.at, j.posicao, `${s.semente}|${c.temporada}`);
  const pers = personalidade({ ...j.personalidade, carisma: j.personalidade.carisma ?? 10 }), estilo = estiloDeJogo(j.at, j.posicao), pf = pontos(j.at, j.posicao);
  const vm = valorMercado(ovr(j), j.idade, c.anosContrato, w.liga[infoLiga(c.ligaId).id].fLiga);
  const torc = c.torcida ?? 50;
  const idClube = (h: { clubeId?: string; clube: string }) => h.clubeId ?? Object.values(w.info).find((x) => x.nome === h.clube)?.id;
  const minGol = t.gols ? Math.round((t.jogos * 78) / t.gols) : 0;
  const arm = armario(hist), aberto = arm.find((x) => x.nome === trofeuAberto);
  // parceiros de vestiário: no clube onde mais jogou, os companheiros de idade parecida
  const casa = [...clubes].sort((a, b) => b.jogos - a.jogos)[0], idCasa = casa ? idClube(casa) : undefined;
  const elenco = idCasa ? w.clube[idCasa]?.elenco ?? [] : [];
  const amigos = [...elenco].filter((x) => !x.nome.startsWith(j.apelido)).sort((a, b) => Math.abs(a.idade - j.idade) - Math.abs(b.idade - j.idade) || b.ovr - a.ovr).slice(0, 2).map((x) => ({ nome: x.nome, clube: casa!.clube }));
  const tmax = c.torcidaMax ?? {}, nomeDe = (id: string) => infoClube(pacote, id)?.nome ?? id;
  const idolo = Object.entries(tmax).filter(([, v]) => v >= 85).sort((a, b) => b[1] - a[1])[0]?.[0], querido = Object.entries(tmax).filter(([, v]) => v >= 70).sort((a, b) => b[1] - a[1])[0]?.[0];
  const pais = PAISES.find((x) => x.id === j.pais);
  const bio = biografia({ nome: j.nome, apelido: j.apelido, pais: pais?.local ?? "no Brasil", posicao: NOME_POS[j.posicao], idade: j.idade, perfil: j.perfilNome, hist, clubeAtual: info.nome, fama: c.fama,
    estilo: estiloDeJogo(j.at, j.posicao).nome, forte: pontos(j.at, j.posicao).fortes[0], traco: j.tracos[0] ? TRACOS[j.tracos[0]]?.nome : undefined,
    idolo: idolo ? nomeDe(idolo) : undefined, querido: querido ? nomeDe(querido) : undefined, amigos: (() => { const reais = melhoresAmigos(pacote, s.carreira); return reais.length ? reais : t.jogos >= 30 ? amigos : []; })(), semente: s.semente });
  return `<div class="perfil-topo" style="--c1:${c1};--c2:${c2 ?? "#FFFFFF"}">
      <button class="fechar" data-acao="fechar-perfil" aria-label="Fechar">✕</button>
      <div class="perfil-foto">${foto(s)}</div>
      <div class="perfil-nome"><small>${esc(NOME_POS[j.posicao])} · ${j.idade} anos · ${esc(NOME_PAIS[j.nacionalidade] ?? j.nacionalidade)}</small><h1>${esc(j.apelido)}</h1><span>${esc(j.nome)}</span>
        <div class="perfil-clube">${escudo(c.clubeId)}<b>${linkClube(c.clubeId, info.nome)}</b><small>${esc(infoLiga(c.ligaId).curto)}</small></div></div>
      <div class="perfil-ovr"><strong>${Math.round(ovr(j))}</strong><span>OVR</span><small>Pot. ${j.faixaPot[0]}–${j.faixaPot[1]}</small></div>
    </div>
    <div class="perfil-corpo">
      <p class="bio">${esc(bio)}</p>
      <div class="kv perfil-info"><span>Altura</span><b>${j.alturaCm ? `${(j.alturaCm / 100).toFixed(2).replace(".", ",")} m` : "–"}</b><span>Pé</span><b>${j.pe === "esquerdo" ? "Esquerdo" : j.pe === "ambidestro" ? "Ambidestro" : "Direito"}</b><span>Valor de mercado</span><b>${vm >= 500000 ? milhoes(vm) : "Ainda sem valor"}</b><span>Salário</span><b>${dinheiro(c.salario)}/mês</b><span>Contrato</span><b>${c.formacao ? "Base" : `${c.anosContrato} ${c.anosContrato === 1 ? "ano" : "anos"}`}</b><span>Seguidores</span><b>${compacto(c.seguidores)}</b></div>

      ${(() => { const metas = proximasMetas({ jogos: t.jogos, gols: t.gols, jogosNoClube: c.jogosPorClube?.[c.clubeId] ?? 0 }); return `<p class="rotulo">Próximas conquistas</p><div class="conq-prog">${metas.map((m) => `<div class="conq-linha"><div class="conq-topo"><b>${esc(m.nome)}</b><small>faltam ${m.meta - m.atual}</small></div><div class="conq-barra"><i style="--v:${Math.round((100 * m.atual) / m.meta)}%"></i></div><small class="sub">${esc(m.dica)}</small></div>`).join("")}</div>`; })()}
      <p class="rotulo">Carreira</p>
      <div class="tiles tiles-perfil">${tile(String(t.jogos), "Jogos", "🏟️")}${tile(String(t.gols), "Gols", "⚽")}${tile(String(t.assist), "Assistências", "👟")}${tile(String(t.gols + t.assist), "G/A (gols + assist.)", "🎯")}${tile(t.nota ? t.nota.toFixed(2) : "–", "Nota média", "⭐")}${tile(String(t.titulos.length), "Títulos", "🏆")}${tile(String(t.premios.length), "Prêmios", "🌟")}</div>
      ${(() => { const soma = (k: "mvp" | "selRodada" | "selMes") => c.historico.reduce((a, h) => a + (h[k] ?? 0), 0) + (c.stats[k] ?? 0); return `<div class="tiles">${tile(String(soma("mvp")), "Melhor em campo", "🥇")}${tile(String(soma("selRodada")), "Seleção da rodada", "📋")}${tile(String(soma("selMes")), "Seleção do mês", "🗓️")}</div>`; })()}
      ${barrasCarreira(hist.map(comCampanhas))}
      ${(() => { const cl = clubes.filter((k) => k.assist > 0).sort((a, b) => b.assist - a.assist); if (!cl.length) return ""; const max = Math.max(...cl.map((k) => k.assist)); return `<p class="rotulo">Assistências por clube</p><div class="barras">${cl.map((k) => barra(esc(k.clube), k.assist, max, "#74D394", `${k.assist} · ${k.jogos} j`)).join("")}</div>`; })()}

      ${selecaoPerfilHtml(s)}

      <p class="rotulo">Estatísticas <small>(média da carreira, estimada pelo scout)</small></p>
      <div class="tiles">${tile(`${est.passe}%`, "Passes certos")}${tile(`${est.chute}%`, "Chutes no gol")}${tile(String(est.drible).replace(".", ","), "Dribles por jogo")}${tile(String(est.desarme).replace(".", ","), "Desarmes por jogo")}${tile(t.jogos ? (t.gols / t.jogos).toFixed(2).replace(".", ",") : "–", "Gols por jogo")}${tile(t.jogos ? ((t.gols + t.assist) / t.jogos).toFixed(2).replace(".", ",") : "–", "G/A por jogo")}${tile(t.jogos ? (t.assist / t.jogos).toFixed(2).replace(".", ",") : "–", "Assistências por jogo")}${tile(minGol ? `${minGol}'` : "–", "Minutos por gol")}</div>

      <p class="rotulo">Atributos</p>
      ${radar(j.at)}

      <p class="rotulo">Relatório do olheiro</p>
      <div class="relatorio">
        <div><small>Estilo de jogo</small><b>${esc(estilo.nome)}</b><span>${esc(estilo.texto)}</span></div>
        <div><small>Personalidade</small><b>${esc(pers.nome)}</b><span>${esc(pers.texto)}</span></div>
      </div>
      <div class="chips-lista">${pf.fortes.map((x) => `<span class="chip-info pos">+ ${esc(x)}</span>`).join("")}${pf.fracos.map((x) => `<span class="chip-info neg">− ${esc(x)}</span>`).join("")}${j.tracos.map((x) => `<span class="chip-info">★ ${esc(TRACOS[x]?.nome ?? x)}</span>`).join("")}</div>

      <p class="rotulo">Reputação</p>
      <div class="barras">${barra(`Torcida · ${rotuloTorcida(torc)}`, torc, 100, "#74D394")}${barra(`Técnico${c.tecnico ? ` ${c.tecnico.nome}` : ""} · ${rotuloTecnico(c.relTecnico)}`, c.relTecnico, 100, "#B9A3E8")}${barra(`Mundo · ${rotuloFama(c.fama)}`, c.fama, 100, "#E3B341")}</div>

      <p class="rotulo">Clubes</p>
      <div class="lista-clubes">${clubes.map((k) => { const id = idClube(k); return `<div class="linha-clube">${id ? escudo(id) : ""}<div><b>${esc(k.clube)}</b><small>${k.de === k.ate ? k.de : `${k.de}–${k.ate}`}</small></div><span>${k.jogos} j · ${k.gols} g · ${k.assist} a${k.titulos ? ` · 🏆 ${k.titulos}` : ""}</span></div>`; }).join("") || `<p class="sub">Ainda na base.</p>`}</div>

      <span id="v-recordes" class="ancora"></span>${recordesHtml(s) || `<p class="rotulo">Recordes</p><p class="sub">Nenhum recorde ainda. Os gols e jogos contam para as listas históricas do clube, da liga e da seleção.</p>`}

      <p class="rotulo" id="v-trofeus">Armário de troféus</p>
      ${arm.length ? `<div class="armario">${arm.map((x) => `<button class="trofeu-cel${trofeuAberto === x.nome ? " ativo" : ""}" data-trofeu="${esc(x.nome)}" aria-expanded="${trofeuAberto === x.nome}"><svg viewBox="-13 -30 26 32" aria-hidden="true">${trofeuSvg(0, 0, x.modelo, x.cores)}</svg><b>${x.vezes.length}×</b><small>${esc(x.nome)}</small></button>`).join("")}</div>
        ${aberto ? `<div class="trofeu-detalhe"><b>${esc(aberto.nome)}</b>${[...aberto.vezes].sort((a, b) => b.ano - a.ano).map((v) => `<div><span>${v.ano}</span>${esc(v.clube)}${v.liga ? ` · <small>${esc(v.liga)}</small>` : ""}</div>`).join("")}</div>` : `<p class="sub">Toque num troféu para ver as temporadas.</p>`}` : `<p class="sub">Nenhum ainda. A estante da casa está esperando.</p>`}

      ${armarioCamisas(s)}
      ${(c.capas ?? []).length ? `<p class="rotulo">Capas de videogame</p><div class="capas">${c.capas!.map((x) => `<div class="capa-cel">${capaDe(s, x.edicao, x.clube, x.regional)}</div>`).join("")}</div>` : ""}
      ${(c.documentarios ?? []).length ? `<p class="rotulo">Documentários</p><div class="capas">${c.documentarios!.map((x) => `<div class="capa-cel">${capaDocumentario({ titulo: x.titulo, jogador: s.jogador.apelido, ano: x.ano, cenario: x.cenario, cores: infoClube(pacote, c.clubeId)?.cores ?? ["#0B7A3B", "#F5C400"], corpoSvg: corpoDe(s, "jogo", c.clubeId) })}</div>`).join("")}</div>` : ""}
      ${(c.patrocinios ?? []).length ? `<p class="rotulo">Patrocinadores</p><div class="patros">${c.patrocinios!.map((k) => `<div class="patro-cel"><b>${esc(MARCA[k.marca]?.nome ?? k.marca)}</b><small>${esc(NOME_CATEGORIA[MARCA[k.marca]?.categoria as keyof typeof NOME_CATEGORIA] ?? "")}</small></div>`).join("")}</div>` : ""}

      ${evolucaoHtml(s)}
      <span id="v-vida" class="ancora"></span>${linhaDaVidaHtml(s)}
      <span id="v-album" class="ancora"></span>${albumCapaHtml(s)}
      <p class="rotulo">Temporada a temporada <small>(toque no ano para ver a retrospectiva)</small></p>
      <table><thead><tr><th>Ano</th><th>Clube</th><th class="n">OVR</th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">Nota</th></tr></thead><tbody>${hist.map((h) => `<tr><td>${c.historico.includes(h) ? `<button class="nome-hist" data-retro="${h.ano}">${h.ano}</button>` : h.ano}</td><td>${esc(h.clube)}${h.titulo ? " 🏆" : ""}${(h as { parcial?: boolean }).parcial ? " <small class=\"sub\">(até a troca)</small>" : ""}</td><td class="n">${h.ovr}</td><td class="n">${comCampanhas(h).jogos}</td><td class="n">${comCampanhas(h).gols}</td><td class="n">${comCampanhas(h).assist}</td><td class="n">${h.nota ? h.nota.toFixed(1) : "–"}</td></tr>`).join("")}</tbody></table>
    </div>`;
}
// ------------------------------------------------------------------ evolução da carreira (gráfico no perfil)
type MetricaEvo = "ovr" | "valor" | "salario" | "fama" | "seguidores";
let metricaEvo: MetricaEvo = "ovr";
const METRICAS: [MetricaEvo, string][] = [["ovr", "OVR"], ["valor", "Valor"], ["salario", "Salário"], ["fama", "Fama"], ["seguidores", "Seguidores"]];
/** Um ponto por ano (a passagem de meia temporada fica de fora; vale a linha do fim do ano) e o "agora". */
function pontosEvolucao(s: Save, m: MetricaEvo): { rot: string; v: number; agora?: boolean }[] {
  const c = s.carreira, j = s.jogador, porAno = new Map<number, ResumoTemporada>();
  for (const h of c.historico) if (!h.parcial) porAno.set(h.ano, h);
  const pts = [...porAno.values()].map((h) => ({ rot: String(h.ano), v: m === "ovr" ? h.ovr : h[m] })).filter((x): x is { rot: string; v: number } => typeof x.v === "number");
  const fl = mundo(pacote).liga[infoLiga(c.ligaId).id]?.fLiga ?? 0.6;
  const agora = { ovr: Math.round(ovr(j)), valor: Math.round(valorMercado(ovr(j), j.idade, Math.max(1, c.anosContrato), fl)), salario: c.salario, fama: Math.round(c.fama), seguidores: c.seguidores }[m];
  return [...pts, { rot: "Agora", v: agora, agora: true }];
}
const fmtEvo = (m: MetricaEvo, v: number) => m === "valor" || m === "salario" ? dinheiroCurto(v) : m === "seguidores" ? compacto(v) : String(Math.round(v));
function dinheiroCurto(v: number): string {
  const x = numBrl(v), a = Math.abs(x), n = a >= 1e9 ? `${(x / 1e9).toFixed(1)} bi` : a >= 1e6 ? `${(x / 1e6).toFixed(a >= 1e7 ? 0 : 1)} mi` : a >= 1e3 ? `${Math.round(x / 1e3)} mil` : String(Math.round(x));
  return `${simboloAtual()} ${n.replace(".", ",")}`;
}
function evolucaoHtml(s: Save): string {
  const pts = pontosEvolucao(s, metricaEvo);
  const chips = `<div class="chips evo-chips">${METRICAS.map(([k, n]) => `<button class="chip${metricaEvo === k ? " ativo" : ""}" data-evo="${k}">${n}</button>`).join("")}</div>`;
  if (pts.length < 2) return `<p class="rotulo">Evolução</p>${chips}<p class="sub">O gráfico começa a aparecer depois da primeira temporada fechada${metricaEvo !== "ovr" ? " (esse número passou a ser guardado agora)" : ""}.</p>`;
  const W = 340, H = 170, e = 40, d = 14, t = 16, b = 26, vs = pts.map((p) => p.v);
  let lo = Math.min(...vs), hi = Math.max(...vs);
  if (metricaEvo === "ovr" || metricaEvo === "fama") { lo = Math.max(0, Math.floor((lo - 3) / 5) * 5); hi = Math.min(100, Math.ceil((hi + 3) / 5) * 5); }
  else { lo = Math.min(0, lo); hi = hi > lo ? hi * 1.08 : lo + 1; }
  const x = (i: number) => e + (i * (W - e - d)) / (pts.length - 1), y = (v: number) => t + (1 - (v - lo) / (hi - lo || 1)) * (H - t - b);
  const linha = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join(" ");
  const area = `${linha} L${x(pts.length - 1).toFixed(1)} ${H - b} L${e} ${H - b} Z`;
  const passo = Math.ceil(pts.length / 6), imax = vs.indexOf(Math.max(...vs));
  const grade = [0, 0.5, 1].map((f) => { const v = lo + f * (hi - lo); return `<line x1="${e}" x2="${W - d}" y1="${y(v)}" y2="${y(v)}" class="evo-grade"/><text x="${e - 6}" y="${y(v) + 4}" text-anchor="end" class="evo-eixo">${esc(fmtEvo(metricaEvo, v))}</text>`; }).join("");
  const rots = pts.map((p, i) => i % passo === 0 || i === pts.length - 1 ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="evo-eixo${p.agora ? " agora" : ""}">${esc(p.agora ? "Agora" : "’" + p.rot.slice(2))}</text>` : "").join("");
  const bolas = pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="${p.agora || i === imax ? 4.5 : 3}" class="${p.agora ? "evo-agora" : i === imax ? "evo-max" : "evo-ponto"}"><title>${esc(p.rot)}: ${esc(fmtEvo(metricaEvo, p.v))}</title></circle>`).join("");
  const pico = pts[imax], ini = pts[0], fim = pts[pts.length - 1], dif = fim.v - ini.v;
  return `<p class="rotulo">Evolução</p>${chips}
    <svg class="evo" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(METRICAS.find((k) => k[0] === metricaEvo)![1])} por temporada">${grade}<path d="${area}" class="evo-area"/><path d="${linha}" class="evo-linha"/>${bolas}${rots}</svg>
    <p class="sub evo-leg">Pico: <b>${esc(fmtEvo(metricaEvo, pico.v))}</b> (${esc(pico.rot)}) · desde ${esc(ini.rot)}: <b class="${dif >= 0 ? "pos" : "neg"}">${dif >= 0 ? "+" : "−"}${esc(fmtEvo(metricaEvo, Math.abs(dif)))}</b></p>`;
}

// ------------------------------------------------------------------ linha da vida (perfil)
type ItemLinha = { ano: number; tipo: TipoMarco | "titulo" | "premio" | "capa" | "nasce" | "fim"; texto: string };
const ICONE_VIDA: Record<ItemLinha["tipo"], string> = { clube: "🏟️", amor: "❤️", filho: "👶", casa: "🏠", recorde: "📈", lesao: "🩹", escandalo: "📰", selecao: "🎽", marco: "⚽", titulo: "🏆", premio: "🌟", capa: "🎮", nasce: "🍼", fim: "👋" };
let vidaAberta = false;
/** Tudo o que marcou a vida do jogador, ano a ano: o que ficou guardado (namoros, casas, transferências...) e o que sai do histórico. */
function itensDaVida(s: Save): ItemLinha[] {
  const c = s.carreira, j = s.jogador, anoAtual = ANO_INICIAL + c.temporada, it: ItemLinha[] = [];
  const pais = PAISES.find((x) => x.id === j.pais);
  it.push({ ano: anoAtual - j.idade, tipo: "nasce", texto: `Nasce ${j.nome.split(" ")[0]}${pais ? `, ${pais.local}` : ""}` });
  const marcos = c.marcos ?? [], temClube = new Set(marcos.filter((m) => m.tipo === "clube").map((m) => m.ano));
  let ant: string | undefined, estreou = false;
  for (const h of c.historico) {
    if (h.clube !== ant && !temClube.has(h.ano)) it.push({ ano: h.ano, tipo: "clube", texto: ant ? `Chega ao ${h.clube}` : `Começa no ${h.clube}${h.fase ? "" : h.base && !h.jogos ? " (base)" : ""}` });
    ant = h.clube;
    if (!estreou && h.jogos > 0 && !h.fase) { estreou = true; it.push({ ano: h.ano, tipo: "marco", texto: "Primeira temporada como profissional" }); }
    for (const p of h.premios ?? []) it.push({ ano: h.ano, tipo: /^Taça|campe/i.test(p) ? "titulo" : "premio", texto: p });
  }
  if (c.selecao?.estreia) it.push({ ano: c.selecao.estreia, tipo: "selecao", texto: "Estreia pela seleção" });
  for (const k of c.capas ?? []) it.push({ ano: k.edicao - 1, tipo: "capa", texto: `Capa do IAFC ${k.edicao}${k.regional ? " (edição regional)" : ""}` });
  for (const f of namoroDe(c).filhos ?? []) it.push({ ano: f.ano, tipo: "filho", texto: `Nasce ${f.nome} · mãe: ${f.mae.split(" ")[0]}` });
  for (const m of marcos) if (!(m.tipo === "filho" && /^Nasceu/.test(m.texto))) it.push(m);
  if (c.encerrada) it.push({ ano: anoAtual, tipo: "fim", texto: "Pendura as chuteiras" });
  const ordem = (t: ItemLinha["tipo"]) => ["nasce", "clube", "marco", "selecao", "amor", "filho", "casa", "lesao", "escandalo", "recorde", "titulo", "premio", "capa", "fim"].indexOf(t);
  return it.sort((a, b) => a.ano - b.ano || ordem(a.tipo) - ordem(b.tipo));
}
function linhaDaVidaHtml(s: Save): string {
  const it = itensDaVida(s), c = s.carreira, anoAtual = ANO_INICIAL + c.temporada;
  const anos = [...new Set(it.map((x) => x.ano))];
  const visiveis = vidaAberta ? anos : anos.slice(-4);
  const clubeDoAno = (a: number) => [...c.historico].reverse().find((h) => h.ano === a)?.clube ?? (a === anoAtual ? infoClube(pacote, c.clubeId).nome : "");
  const bloco = (a: number) => {
    const l = it.filter((x) => x.ano === a), idade = s.jogador.idade - (anoAtual - a), clube = idade >= 14 ? clubeDoAno(a) : "";
    const trof = l.filter((x) => x.tipo === "titulo" || x.tipo === "premio"), outros = l.filter((x) => x.tipo !== "titulo" && x.tipo !== "premio");
    return `<div class="vida-ano"><div class="vida-cab"><b>${a}</b><small>${idade > 0 ? `${idade} anos` : "nascimento"}${clube ? ` · ${esc(clube)}` : ""}</small></div>
      ${outros.map((x) => `<div class="vida-item t-${x.tipo}"><span aria-hidden="true">${ICONE_VIDA[x.tipo]}</span><span>${esc(x.texto)}</span></div>`).join("")}
      ${trof.length ? `<div class="vida-item t-titulo"><span aria-hidden="true">🏆</span><span>${[...trof.filter((x) => x.tipo === "titulo"), ...trof.filter((x) => x.tipo === "premio")].map((x) => esc(x.texto.replace(new RegExp(` ${a}$`), ""))).join(" · ")}</span></div>` : ""}</div>`;
  };
  // fita ilustrada: um ano por coluna, com a cor do clube e os ícones do que aconteceu
  const corDoAno = (a: number) => { const h = [...c.historico].reverse().find((x) => x.ano === a); const id = h?.clubeId ?? (a === anoAtual ? c.clubeId : undefined); return id ? infoClube(pacote, id)?.cores ?? ["#33463D", "#FFFFFF"] : ["#33463D", "#FFFFFF"]; };
  const fita = `<div class="fita-vida" tabindex="0" aria-label="Linha da vida em ícones">${anos.map((a) => {
    const l = it.filter((x) => x.ano === a), [k1, k2] = corDoAno(a), idade = s.jogador.idade - (anoAtual - a);
    const tits = l.filter((x) => x.tipo === "titulo").length, prems = l.filter((x) => x.tipo === "premio").length;
    const icos = [...new Set(l.filter((x) => x.tipo !== "titulo" && x.tipo !== "premio").map((x) => ICONE_VIDA[x.tipo]))];
    return `<div class="fv-ano" title="${esc(l.map((x) => x.texto).join(" · "))}"><div class="fv-icos">${tits ? `<span class="fv-tit">🏆${tits > 1 ? `<b>${tits}</b>` : ""}</span>` : ""}${prems ? `<span class="fv-tit">🌟${prems > 1 ? `<b>${prems}</b>` : ""}</span>` : ""}${icos.map((i) => `<span>${i}</span>`).join("")}</div>
      <div class="fv-faixa" style="background:linear-gradient(90deg,${k1},${k1} 70%,${k2})"></div><b>${String(a).slice(2)}</b><small>${idade > 0 ? idade : "0"}a</small></div>`;
  }).join("")}</div>`;
  return `<p class="rotulo">Linha da vida</p>${fita}<details class="vida-det"><summary>Ver ano a ano</summary><div class="vida">${anos.length > visiveis.length ? `<button class="botao sec peq vida-mais" data-acao="vida-toda">Ver desde o começo (${anos.length - visiveis.length} anos antes)</button>` : ""}${visiveis.map(bloco).join("")}${vidaAberta && anos.length > 4 ? `<button class="botao sec peq vida-mais" data-acao="vida-toda">Mostrar só os últimos anos</button>` : ""}</div></details>`;
}

// ------------------------------------------------------------------ retrospectiva da temporada (abre no fim do ano e pelo perfil)
let retro: { ano: number; passo: number } | undefined;
function abrirRetro(ano: number) {
  if (!save) return;
  retro = { ano, passo: 0 };
  $("telaRetro").innerHTML = retroHtml(save, ano, 0);
  const d = $("dlgRetro") as HTMLDialogElement;
  if (!d.open) d.showModal();
}
function retroHtml(s: Save, ano: number, passo: number): string {
  const c = s.carreira, j = s.jogador, linhas = c.historico.filter((h) => h.ano === ano);
  if (!linhas.length) return `<p class="sub">Sem dados dessa temporada.</p>`;
  const fim = linhas[linhas.length - 1], ant = [...c.historico].reverse().find((h) => h.ano < ano && !h.parcial);
  const soma = (k: "jogos" | "gols" | "assist" | "base" | "mvp" | "selRodada" | "selMes") => linhas.reduce((a, h) => a + (h[k] ?? 0), 0);
  const jogos = soma("jogos"), nota = jogos ? linhas.reduce((a, h) => a + h.nota * h.jogos, 0) / jogos : 0;
  const premios = linhas.flatMap((h) => h.premios ?? []);
  const camp = linhas.flatMap((h) => [h.estadual, h.copa, ...(h.extras ?? [])].filter(Boolean)) as NonNullable<ResumoTemporada["copa"]>[];
  const dlt = (a?: number, b?: number, f: (v: number) => string = (v) => String(Math.round(v))) => a === undefined || b === undefined || Math.round(a) === Math.round(b) ? "" : `<span class="retro-delta ${a - b >= 0 ? "pos" : "neg"}">${a - b >= 0 ? "▲" : "▼"} ${f(Math.abs(a - b))}</span>`;
  const big = (v: string, r: string, extra = "") => `<div class="retro-num"><b>${v}</b><span>${r}</span>${extra}</div>`;
  const clubes = [...new Set(linhas.map((h) => h.clube))];
  // prêmios do mundo e da liga (só os do ano que acabou de fechar ficam guardados inteiros)
  const mundoEu = c.premiosMundo?.ano === ano ? c.premiosMundo.premios.flatMap((p) => { const i = p.ranking.findIndex((x) => x.eu); return i >= 0 ? [`${i + 1}º · ${p.nome}`] : []; }) : [];
  if (c.premiosMundo?.ano === ano && c.premiosMundo.selecao.some((x) => x.eu)) mundoEu.push("Seleção FIFA do Ano");
  const vida = [...new Set(s.noticias.filter((n) => (n.tipo === "vida" || n.tipo === "polemica") && n.semana.includes(String(ano)) && !n.semana.startsWith("Fim") && !n.titulo.startsWith("Relíquia")).map((n) => n.titulo))].slice(0, 5).map((titulo) => ({ titulo }));
  const ultimo = c.historico[c.historico.length - 1]?.ano === ano;
  // os marcos do ano (estreia, primeiro gol, recorde, convocação, capitão...), na ordem em que aconteceram
  const IC_MARCO: Record<TipoMarco, string> = { marco: "⭐", clube: "🏟", selecao: "🎽", amor: "💛", filho: "👶", casa: "🏠", recorde: "🥇", lesao: "🩹", escandalo: "📰" };
  const momentos = (c.marcos ?? []).filter((m) => m.ano === ano).slice(0, 8).map((m) => ({ ic: IC_MARCO[m.tipo] ?? "⭐", texto: m.texto }));
  const slides: [string, string][] = [
    ["Temporada", `<p class="rotulo">Retrospectiva</p><h1 class="retro-ano">${ano}</h1>
      <p class="retro-sub">${esc(j.apelido)} · ${fim.idade} anos · ${clubes.map(esc).join(" → ")}</p>
      ${fim.clubeId ? `<div class="retro-escudo">${escudo(fim.clubeId)}</div>` : ""}
      <p class="retro-destaque">${fim.fase ? "Ano de formação" : fim.titulo ? "🏆 CAMPEÃO" : `${fim.posicao}º lugar · ${esc(fim.liga ?? "")}`}</p>
      <div class="retro-nums">${big(String(fim.ovr), "OVR", dlt(fim.ovr, ant?.ovr))}${big(String(jogos || soma("base")), jogos ? "jogos" : "jogos na base")}</div>`],
    ["Em campo", `<p class="rotulo">Em campo</p><h2>Os números</h2>
      <div class="retro-nums tres">${big(String(soma("gols")), "gols", dlt(soma("gols"), ant?.gols))}${big(String(soma("assist")), "assistências")}${big(nota ? nota.toFixed(2).replace(".", ",") : "–", "nota média")}</div>
      <div class="retro-nums tres">${big(String(soma("mvp")), "melhor em campo")}${big(String(soma("selRodada")), "seleção da rodada")}${big(String(soma("selMes")), "seleção do mês")}</div>
      ${camp.length ? `<div class="retro-lista">${camp.map((k) => `<div><span>${esc(COPAS[k.id]?.curto ?? k.nome)}</span><b class="${k.campeao ? "ouro" : ""}">${esc(k.fase || "–")}</b><small>${k.jogos} j · ${k.gols} g</small></div>`).join("")}</div>` : ""}`],
    ["Conquistas", `<p class="rotulo">Conquistas</p><h2>${premios.length + mundoEu.length ? "Para a estante" : "Sem taça desta vez"}</h2>
      ${premios.length ? `<div class="retro-trofeus">${premios.map((x) => `<div><span>🏆</span>${esc(x)}</div>`).join("")}</div>` : `<p class="sub">Nenhum troféu neste ano. A próxima temporada é a chance de mudar isso.</p>`}
      ${mundoEu.length ? `<p class="rotulo" style="margin-top:14px">No mundo</p><div class="retro-trofeus mundo">${mundoEu.map((x) => `<div><span>🌍</span>${esc(x)}</div>`).join("")}</div>` : ""}`],
    ...(momentos.length ? [["Momentos", `<p class="rotulo">Momentos</p><h2>O ano em ${momentos.length} ${momentos.length === 1 ? "lembrança" : "lembranças"}</h2>
      <div class="retro-momentos">${momentos.map((m) => `<div><span aria-hidden="true">${m.ic}</span><p>${esc(m.texto)}</p></div>`).join("")}</div>`] as [string, string]] : []),
    ["Fora de campo", `<p class="rotulo">Fora de campo</p><h2>O ano em volta da bola</h2>
      <div class="retro-lista">${fim.fama !== undefined ? `<div><span>Fama</span><b>${fim.fama}</b>${dlt(fim.fama, ant?.fama)}</div>` : ""}${fim.seguidores !== undefined ? `<div><span>Seguidores</span><b>${compacto(fim.seguidores)}</b>${dlt(fim.seguidores, ant?.seguidores, compacto)}</div>` : ""}${fim.valor !== undefined ? `<div><span>Valor de mercado</span><b>${dinheiroCurto(fim.valor)}</b>${dlt(fim.valor, ant?.valor, dinheiroCurto)}</div>` : ""}${fim.salario !== undefined ? `<div><span>Salário</span><b>${dinheiroCurto(fim.salario)}/mês</b>${dlt(fim.salario, ant?.salario, dinheiroCurto)}</div>` : ""}${fim.saldo !== undefined ? `<div><span>Saldo</span><b>${dinheiroCurto(fim.saldo)}</b>${dlt(fim.saldo, ant?.saldo, dinheiroCurto)}</div>` : ""}</div>
      ${fim.fama === undefined ? `<p class="sub">Os números fora de campo passam a ser guardados a partir desta versão do jogo.</p>` : ""}
      ${vida.length ? `<p class="rotulo" style="margin-top:14px">Na vida</p><div class="retro-vida">${vida.map((n) => `<div>${esc(n.titulo)}</div>`).join("")}</div>` : ""}`],
    ["O que vem", `<p class="rotulo">${ultimo ? "O que vem" : "Depois disso"}</p><h2>${ultimo ? `Temporada ${ano + 1}` : `Fim de ${ano}`}</h2>
      ${ultimo ? `<p class="retro-sub">Agora você tem ${j.idade} anos${c.encerrada || c.fase ? "" : ` · contrato até ${ANO_INICIAL + c.temporada + Math.max(0, c.anosContrato) - 1}`}.</p><p class="sub">A pré-temporada começa já. Treino, descanso e as escolhas da semana decidem o próximo capítulo.</p>` : `<p class="sub">Toque em outro ano no seu perfil para ver as outras temporadas.</p>`}`],
  ];
  const n = slides.length, p = Math.max(0, Math.min(n - 1, passo));
  return `<div class="retro">
    <div class="retro-topo"><div class="retro-pontos">${slides.map((x, i) => `<button class="${i === p ? "ativo" : i < p ? "visto" : ""}" data-retro-ir="${i}" aria-label="${esc(x[0])}"></button>`).join("")}</div><button class="fechar" data-acao="fechar-retro" aria-label="Fechar">✕</button></div>
    <div class="retro-slide">${slides[p][1]}</div>
    <div class="retro-nav">${p ? `<button class="botao sec" data-retro-ir="${p - 1}">Voltar</button>` : "<span></span>"}${p < n - 1 ? `<button class="botao" data-retro-ir="${p + 1}">${esc(slides[p + 1][0])} →</button>` : `<button class="botao" data-acao="fechar-retro">${ultimo && !c.encerrada ? "Bora pra próxima" : "Fechar"}</button>`}</div>
  </div>`;
}

// ------------------------------------------------------------------ save: baixar e carregar (protege a carreira fora do navegador)
type Downloads = { save: (r: { filename: string; data: string }) => Promise<unknown> };
const claudeRt = (window as unknown as { claude?: { use: (n: string) => Promise<unknown> } }).claude;
const downloadsP: Promise<Downloads | null> = claudeRt ? claudeRt.use("downloads").then((x) => x as Downloads | null).catch(() => null) : Promise.resolve(null);
async function baixarSave() {
  if (!save) return;
  const conteudo = JSON.stringify({ app: "mycarrerinha", v: 1, salvoEm: new Date().toISOString(), save, plano, jogador: ler(CHAVE_JOGADOR) });
  const nome = `mycarrerinha-${save.jogador.apelido.normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "jogador"}-${ANO_INICIAL + save.carreira.temporada}.json`;
  const dl = await Promise.race([downloadsP, new Promise<null>((r) => setTimeout(() => r(null), 800))]);
  if (dl) {
    try { await dl.save({ filename: nome, data: conteudo }); avisoSave("Save baixado. Guarde o arquivo: com ele você continua de onde parou em qualquer aparelho."); return; }
    catch (e) { if ((e as { code?: string }).code === "declined") return; }
  }
  try {
    const url = URL.createObjectURL(new Blob([conteudo], { type: "application/json" })), a = document.createElement("a");
    a.href = url; a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    avisoSave("Se o arquivo não apareceu nos downloads, este visualizador bloqueou o download. A cópia na sua conta continua valendo.");
  } catch { avisoSave("Não deu para baixar o save aqui.", true); }
}
function avisoSave(msg: string, erro = false) {
  const el = document.getElementById("avisoSave");
  if (el) { el.textContent = msg; el.className = `sub aviso-save${erro ? " erro" : ""}`; }
}
function carregarSave(arquivo: File) {
  arquivo.text().then((txt) => {
    let d: { app?: string; save?: Save; plano?: Plano; jogador?: unknown };
    try { d = JSON.parse(txt); } catch { avisoSave("Esse arquivo não é um save do Mycarrerinha.", true); return; }
    if (d.app !== "mycarrerinha" || !d.save?.carreira || !d.save?.jogador) { avisoSave("Esse arquivo não é um save do Mycarrerinha.", true); return; }
    gravar(CHAVE_SAVE, d.save);
    if (d.plano) gravar(CHAVE_PLANO, d.plano);
    if (d.jogador) gravar(CHAVE_JOGADOR, d.jogador);
    location.reload();
  }).catch(() => avisoSave("Não deu para ler o arquivo.", true));
}
let trofeuAberto: string | undefined;
/** Recordes: em cada clube por onde passou e na seleção, o top 5 da história com o jogador dentro (ou quanto falta). */
function recordesHtml(s: Save): string {
  const listas = recordesDoJogador(pacote, s);
  if (!listas.length) return "";
  const linha = (l: ListaRecorde) => {
    const quinto = l.lista[l.lista.length - 1], falta = l.pos ? 0 : quinto.valor - l.valor + 1;
    const resumo = l.chave.startsWith("liga-") ? (l.pos ? `<b style="color:var(--ouro)">seu: ${l.valor}</b>` : `recorde: ${quinto.valor} · seu melhor: ${l.valor}`) : l.pos ? `<b style="color:var(--ouro)">você: ${l.pos}º</b>` : `faltam ${falta} para o top 5`;
    return `<details class="recorde"><summary><span>${esc(l.titulo)}</span><small>${resumo}</small></summary>${l.lista.map((x, i) => `<div class="premio-l${x.eu ? " ouro" : ""}"><span class="rotulo">${l.chave.startsWith("liga-") ? "" : `${i + 1}º`}</span><span>${x.eu ? `<b style="color:var(--ouro)">${esc(s.jogador.apelido)}</b>` : esc(x.nome)}</span><b>${x.valor} ${l.unidade}</b></div>`).join("")}</details>`;
  };
  const c = s.carreira, apos = c.encerrada ? "" : c.aposentadoria
    ? `<p class="sub" style="margin-top:10px">Última temporada: a despedida é no fim do ano.</p><button class="botao sec" data-acao="desistir-aposentadoria">Voltar atrás e continuar jogando</button>`
    : !c.fase && !c.formacao && s.jogador.idade >= (c.mercado?.semClube ? 28 : 30) ? `<button class="botao sec" style="margin-top:10px" data-acao="aposentar">Anunciar a aposentadoria (esta é a última temporada)</button>` : "";
  return `<p class="rotulo">Recordes <small>(a história de cada clube e da seleção)</small></p>${listas.map(linha).join("")}${apos}`;
}
/** Fim da carreira: a despedida, com tudo o que ficou. */
const CHAVE_HALL = "mycarrerinha:hall";
/** Guarda a carreira encerrada no Hall da Fama deste aparelho (uma vez por carreira) e devolve a lista. */
function hallDaFama(s?: Save): EntradaHall[] {
  const l = ler<EntradaHall[]>(CHAVE_HALL) ?? [];
  const e = s ? entradaHall(pacote, s) : undefined;
  if (e) { const i = l.findIndex((x) => x.id === e.id); if (i >= 0) l[i] = e; else l.push(e); gravar(CHAVE_HALL, l); }
  return l.sort((a, b) => b.pontos - a.pontos);
}
const NOME_DIF: Record<string, string> = { lenda: "Lenda", normal: "Normal", realista: "Realista" };
function hallHtml(s?: Save): string {
  const l = hallDaFama(s);
  if (!l.length) return `<p class="rotulo">Hall da Fama</p><p class="sub">Nenhuma carreira encerrada ainda. Quando um jogador pendurar as chuteiras, ele entra aqui.</p>`;
  const meu = s?.semente;
  return `<p class="rotulo">Hall da Fama · suas carreiras</p><div class="hall">${l.slice(0, 20).map((e, i) => { const r = rostoReal(e.rostoReal); return `<div class="hall-linha${e.id === meu ? " eu" : ""}"><span class="hall-pos">${i + 1}º</span>${r ? `<img src="${r.img}" alt="">` : `<span class="hall-sem">${esc(e.apelido.slice(0, 1))}</span>`}<div><b>${esc(e.apelido)}</b><small>${e.inicio}–${e.fim} · ${esc(e.clube)} · ${esc(e.nivel)} · ${NOME_DIF[e.dificuldade] ?? e.dificuldade}</small><small>${e.jogos} jogos · ${e.gols} gols · ${e.titulos} títulos${e.bolas ? ` · ${e.bolas} Bola${e.bolas > 1 ? "s" : ""} de Ouro` : ""}${e.camisa ? " · camisa aposentada" : ""}</small></div><span class="hall-pts">${e.pontos}</span></div>`; }).join("")}</div><p class="sub">A pontuação soma títulos, prêmios, gols, jogos e seleção. Bata o seu próprio recorde.</p>`;
}
function telaDespedida(s: Save): string {
  const d = s.carreira.encerrada!, j = s.jogador, hist = s.carreira.historico, t = totaisDaCarreira(hist), sl = s.carreira.selecao;
  const clubes = clubesDaCarreira(hist.filter((h) => h.jogos));
  const ini = hist.find((h) => h.jogos && !h.fase)?.ano ?? hist[0]?.ano;
  return `<header class="marca"><strong>Mycarrerinha</strong><span>Fim de carreira</span></header>
    <section class="painel despedida">
      <p class="rotulo">${ini ?? ""}–${d.ano} · ${d.idade} anos</p>
      <h1>${esc(j.apelido)} pendura as chuteiras</h1>
      <p class="nivel-lenda">${esc(d.nivel.titulo)}</p>
      <p class="sub">${esc(d.nivel.texto)}</p>
      <p>${esc(d.texto)}</p>
      <div class="tiles">${tile(String(t.jogos), "Jogos")}${tile(String(t.gols), "Gols")}${tile(String(t.assist), "Assistências")}${tile(String(t.titulos.length), "Títulos")}${tile(String(t.premios.length), "Prêmios")}${tile(sl?.jogos ? `${sl.jogos}/${sl.gols}` : "–", "Seleção (j/g)")}</div>
      ${d.casa?.camisa ? `<p class="rotulo">Camisa aposentada</p><div class="linha-clube">${escudo(d.casa.clubeId)}<div><b>${linkClube(d.casa.clubeId)}</b><small>Ninguém mais veste a ${esc(d.casa.camisa)}</small></div><span>${d.casa.jogos} j · ${d.casa.gols} g</span></div>` : ""}
      ${d.recordes.length ? `<p class="rotulo">Recordes que ficam</p>${d.recordes.map((r) => `<div class="premio-l largo ouro"><span class="rotulo">★</span><span>${esc(r)}</span><b></b></div>`).join("")}` : ""}
      <p class="rotulo">Clubes</p>
      <div class="lista-clubes">${clubes.filter((k, i) => !k.clubeId || clubes.findIndex((x) => x.clubeId === k.clubeId) === i).map((k) => { const n = k.clubeId ? numerosNoClube(s, k.clubeId) : k; return `<div class="linha-clube">${k.clubeId ? escudo(k.clubeId) : ""}<div><b>${esc(k.clube)}</b><small>${k.de === k.ate ? k.de : `${k.de}–${k.ate}`}</small></div><span>${n.jogos} j · ${n.gols} g</span></div>`; }).join("")}</div>
      <p class="sub">Todas as competições pelo clube.</p>
      ${t.titulos.length ? `<p class="rotulo">Títulos</p><p class="sub">${t.titulos.map((x) => `${esc(x.nome)} ${x.ano}`).join(" · ")}</p>` : ""}
      ${t.premios.length ? `<p class="rotulo">Prêmios</p><p class="sub">${t.premios.map((x) => `${esc(x.nome)} ${x.ano}`).join(" · ")}</p>` : ""}
      ${hallHtml(s)}
      <button class="botao grande" data-acao="perfil">Ver o perfil completo</button>
      <a class="botao" href="tecnico.html">Começar a carreira de técnico</a>
      <button class="botao sec" data-acao="recomecar">Começar uma nova carreira</button>
    </section>`;
}
/** Armário de camisas: as especiais e as trocadas com craques. */
function armarioCamisas(s: Save): string {
  const minhas = (s.casa.reliquias ?? []).filter((r) => r.tipo === "camisa").sort((a, b) => a.ano - b.ano);
  if (!minhas.length) return `<p class="rotulo">Armário de camisas</p><p class="sub">Nenhuma ainda. A estreia, o primeiro gol e as trocas com craques vêm parar aqui.</p>`;
  const nomeCostas = (r: Reliquia) => (r.chave === "camisa-troca" ? r.nome.replace(/^Camisa d[eoa] /, "") : s.jogador.apelido);
  return `<p class="rotulo">Armário de camisas <small>(${minhas.length})</small></p>
      <div class="armario camisas">${minhas.map((x) => `<button class="camisa-cel" data-camisa="${esc(x.id)}" aria-label="${esc(x.nome)}: ver detalhes">${camisaCostas({ ...kitVisual({ ...x, clubeId: clubeDaCamisa(x) }), numero: x.numero, chave: clubeDaCamisa(x) ?? chaveCamisa(x.legenda) }, nomeCostas(x))}<small>${esc(x.nome.replace(/^Camisa d[aeo] /, ""))}</small></button>`).join("")}</div>
      <p class="sub">Toque numa camisa para ver a história dela.</p>`;
}
/** Camisa do armário: o clube guardado ou, em saves antigos, o que a legenda diz. */
type Camisa = NonNullable<Save["casa"]["reliquias"]>[number];
function clubeDaCamisa(x: Camisa): string | undefined {
  return x.clubeId ?? Object.values(mundo(pacote).info).find((i) => x.legenda.startsWith(i.nome))?.id;
}
/** Pop-up da camisa: de quem é, de que clube, de quando, de qual jogo e o número. */
function camisaDetalheHtml(s: Save, x: Camisa): string {
  const cid = clubeDaCamisa(x), nomeClube = cid ? infoClube(pacote, cid).nome : "–";
  const de = x.chave === "camisa-troca" ? x.nome.replace(/^Camisa d[aeo] /, "") : s.jogador.apelido;
  return `<div class="camisa-det"><div class="camisa-det-svg">${camisaCostas({ ...kitVisual({ ...x, clubeId: cid }), numero: x.numero, chave: cid ?? chaveCamisa(x.legenda) }, de)}</div>
    <b>${esc(x.nome.replace(/^Camisa d[aeo] /, ""))}</b>
    <dl><dt>De</dt><dd>${esc(de)}</dd><dt>Clube</dt><dd>${esc(nomeClube)}</dd><dt>Ano</dt><dd>${x.ano}</dd><dt>Número</dt><dd>${esc(String(x.numero))}</dd><dt>Jogo</dt><dd>${esc(x.legenda)}</dd></dl>
    <p class="sub">É uma relíquia: dá para pendurar na parede na aba Casa.</p>
    <form method="dialog"><button class="botao peq">Fechar</button></form></div>`;
}
function abrirPerfil(secao?: string) {
  if (!save) return;
  $("telaPerfil").innerHTML = perfilHtml(save);
  document.querySelectorAll<HTMLElement>(".fita-vida").forEach((e) => { e.scrollLeft = e.scrollWidth; });
  ($("dlgPerfil") as HTMLDialogElement).showModal();
  $("telaPerfil").scrollTop = 0;
  if (secao) requestAnimationFrame(() => document.getElementById(secao)?.scrollIntoView({ block: "start" }));
}
let filtroNoticia: "todas" | "jogo" | "clube" | "vida" | "dinheiro" | "polemica" = "todas";
function abaNoticias(s: Save): string {
  casualMini = undefined;
  if (!s.noticias.length) return `<p class="sub">Nada por enquanto.</p>`;
  const filtros: [typeof filtroNoticia, string][] = [["todas", "Todas"], ["jogo", "Jogos"], ["clube", "Clube e mundo"], ["vida", "Vida"], ["dinheiro", "Dinheiro"], ["polemica", "Polêmicas e lesões"]];
  const chips = `<div class="filtros-noticia" role="tablist" aria-label="Tipo de notícia">${filtros.map(([k, n]) => `<button class="filtro-n${filtroNoticia === k ? " ativo" : ""}" data-fnot="${k}" role="tab" aria-selected="${filtroNoticia === k}">${n}</button>`).join("")}</div>`;
  const base = filtroNoticia === "todas" ? s.noticias : s.noticias.filter((n) => filtroNoticia === "polemica" ? n.tipo === "polemica" || n.tipo === "lesao" : n.tipo === filtroNoticia);
  if (!base.length) return chips + `<p class="sub">Nenhuma notícia desse tipo por enquanto.</p>`;
  // notícia sem imagem própria e sem arte temática vira uma linha curta com ícone
  const meuClube = infoClube(pacote, s.carreira.clubeId).nome;
  // taça de outro clube não ganha arte grande
  const temArte = (n: Noticia) => (!!n.img && !(n.img.k === "trofeu" && / é campeã/.test(n.titulo) && !n.titulo.includes(meuClube))) || /[Rr]ival|[Dd]uelo|[Tt]orcida|[Ff]aixa|[Mm]úsica|[Aa]pelido|[Pp]rotesto|aeroporto/.test(n.titulo + " " + n.texto) || (/[Cc]ampeã|[Tt]aça|[Tt]ítulo/.test(n.titulo) && n.titulo.includes(infoClube(pacote, s.carreira.clubeId).nome));
  const card = (n: Noticia, i: number) => temArte(n)
    ? `<div class="noticia ${n.tipo}">${imgNoticia(s, n, i)}<div><strong>${esc(n.titulo)}</strong><span class="sub">${esc(n.texto)}</span></div></div>`
    : `<details class="noticia-curta ${n.tipo}"><summary><span class="nc-ico">${catEvento(n.titulo + " " + n.texto).ico !== "•" ? catEvento(n.titulo + " " + n.texto).ico : ICO_TIPO_NOT[n.tipo]}</span><b>${esc(n.titulo)}</b></summary><span class="sub">${esc(n.texto)}</span></details>`;
  // fim de temporada: as conquistas (taças, relíquias, prêmios) viram um card só, que abre a lista
  const lista = base.slice(0, 40), out: string[] = [], semanaDe: string[] = [], feitos = new Set<string>();
  const ehConquista = (n: Noticia) => n.img?.k === "trofeu" && n.semana.startsWith("Fim da temporada");
  for (let i = 0; i < lista.length && out.length < 25; i++) {
    const n = lista[i];
    if (ehConquista(n)) {
      if (feitos.has(n.semana)) continue;
      const grupo = lista.map((x, k) => [x, k] as [Noticia, number]).filter(([x]) => ehConquista(x) && x.semana === n.semana);
      if (grupo.length >= 3) {
        feitos.add(n.semana);
        semanaDe[out.length] = n.semana;
        out.push(`<details class="noticia trofeu grupo-noticias"><summary>${miniNoticia({ k: "trofeu" })}<div><strong>${grupo.length} conquistas e prêmios</strong><span class="sub">${esc(grupo.slice(0, 3).map(([x]) => x.titulo).join(" · "))}${grupo.length > 3 ? "…" : ""} <b style="color:var(--ouro)">Ver tudo</b></span></div></summary><div class="grupo-lista">${grupo.map(([x, k]) => card(x, k)).join("")}</div></details>`);
        continue;
      }
    }
    semanaDe[out.length] = n.semana;
    out.push(card(n, i));
  }
  // agrupa por semana, com cabeçalho
  const semanas: string[] = [], porSemana = new Map<string, string[]>();
  out.forEach((h, k) => { const sem = semanaDe[k]; if (!porSemana.has(sem)) { porSemana.set(sem, []); semanas.push(sem); } porSemana.get(sem)!.push(h); });
  return `${chips}<div class="feed-not">${semanas.map((sem) => `<div class="feed-sem"><p class="feed-cab"><span>${esc(sem)}</span><i>${porSemana.get(sem)!.length}</i></p><div class="feed-lista">${porSemana.get(sem)!.join("")}</div></div>`).join("")}</div>`;
}
const ICO_TIPO_NOT: Record<Noticia["tipo"], string> = { jogo: "⚽", clube: "🏟️", vida: "🌴", dinheiro: "💰", polemica: "🔥", lesao: "🩹" };

// ------------------------------------------------------------------ vida fora de campo (aba Vida)
let subVida: "agenda" | "casa" | "cidade" | "dinheiro" | "garagem" | "rotina" | "fundacao" = "agenda";
let msgVida: { ok: boolean; texto: string } | undefined, afastarCerteza: string | undefined;
/** Cena de cabeçalho de cada tipo de momento: cores do fundo, ícone principal e dois enfeites. */
const CENA_ORIGEM: Record<string, [string, string, string, string, string]> = {
  amor: ["#5A1E3A", "#9B3563", "❤️", "🌹", "✨"], familia: ["#3D2A14", "#7A5428", "🏡", "👵", "🍲"], filho: ["#1E3A5A", "#2F6A9B", "🧒", "⚽", "🎈"],
  parca: ["#3A2A0E", "#7A5A18", "🍖", "🤙", "🎶"], convite: ["#2A1A4A", "#5A3A9B", "🎬", "📸", "✨"], encrenca: ["#3A1414", "#7A2828", "⚖️", "🚨", "📄"],
  exterior: ["#0E2A4A", "#1F5A8A", "✈️", "🗺️", "🧳"], fundacao: ["#4A3A0E", "#9B7A1F", "💛", "🤝", "🏫"], ferias: ["#0E4A4A", "#1F8A8A", "🏝️", "☀️", "🍹"],
  hobby: ["#2A2A3A", "#4A4A6A", "🎲", "🎮", "🎣"], garagem: ["#1E1E1E", "#4A4A4A", "🏎️", "🔑", "💨"], vestiario: ["#123A2A", "#1F6A4A", "👕", "🧴", "🗣️"],
  tecnico: ["#14283A", "#26507A", "📋", "🧠", "⚽"], rival: ["#3A0E14", "#7A1F2A", "⚔️", "😤", "🔥"], torcida: ["#0E3A1E", "#1F7A3E", "📣", "🏟️", "🎉"],
  cidade: ["#1E2A3A", "#3A5A7A", "🏙️", "🗺️", "📍"], contrato: ["#2A2A14", "#5A5A28", "✍️", "📄", "💰"], acontece: ["#2A1E3A", "#5A3A7A", "⚡", "📰", "📱"],
};
function htmlOcasiao(s: Save, o: ReturnType<typeof agendaDe>["pendentes"][number], compacto = false): string {
  const falta = o.expira - semanaAbsJogo(s.carreira);
  const ce = CENA_ORIGEM[o.origem] ?? CENA_ORIGEM.acontece;
  return `<section class="painel ocasiao o-${o.origem}"><div class="oca-cena" style="--c1:${ce[0]};--c2:${ce[1]}"><span class="oc-deco a">${ce[3]}</span><span class="oc-ico">${ce[2]}</span><span class="oc-deco b">${ce[4]}</span><span class="oc-tag">${NOME_ORIGEM[o.origem]}</span><span class="prazo">${falta <= 0 ? "⏳ esta semana" : `⏳ ${falta + 1} semanas`}</span></div><h2>${esc(o.titulo)}</h2><p class="sub">${esc(o.texto)}</p>
    <div class="ops">${o.opcoes.map((x) => `<button data-oca="${o.uid}" data-op="${x.id}"><span>${esc(x.rotulo)}</span>${iconesEfeito(x.ef as unknown as Record<string, unknown>, !!x.risco)}</button>`).join("")}</div>${compacto ? "" : ""}</section>`;
}
function cardAgenda(s: Save): string {
  const a = agendaDe(s.carreira), m = msgVida && aba !== "vida" ? msgVida : undefined;
  if (m) msgVida = undefined;
  const res = m ? `<section class="painel ocasiao feita"><p>${esc(m.texto)}</p></section>` : "";
  if (!a.pendentes.length) return res;
  const o = a.pendentes[0], mais = a.pendentes.length - 1;
  return res + htmlOcasiao(s, o, true) + (mais ? `<button class="painel aviso-mercado" data-aba="vida" data-ir="agenda"><span>📅</span><span><b>Mais ${mais} ${mais === 1 ? "momento" : "momentos"} na agenda</b><small>Responda na aba Vida.</small></span></button>` : "");
}
function abaVida(s: Save): string {
  const a = agendaDe(s.carreira), n = a.pendentes.length;
  const subs: [typeof subVida, string][] = [["agenda", n ? `Agenda (${n})` : "Agenda"], ["casa", "Casa"], ["cidade", "Cidade"], ["dinheiro", "Dinheiro"], ["garagem", "Garagem"], ["rotina", "Rotina"], ["fundacao", "Fundação"]];
  const sub = `<div class="sub-abas rolar">${subs.map(([k, t]) => `<button class="${subVida === k ? "ativo" : ""}" data-subvida="${k}">${t}</button>`).join("")}</div>`;
  const msg = msgVida ? `<p class="msg-mercado ${msgVida.ok ? "ok" : "nao"}">${esc(msgVida.texto)}</p>` : "";
  msgVida = undefined;
  const corpo = subVida === "cidade" ? blocoCidade(s) : subVida === "casa" ? abaCasa(s) : subVida === "dinheiro" ? blocoPatrocinios(s) + blocoVida(s) : subVida === "garagem" ? vidaGaragem(s) : subVida === "rotina" ? vidaRotina(s) : subVida === "fundacao" ? vidaFundacao(s) : vidaAgenda(s);
  return sub + msg + corpo;
}
function vidaAgenda(s: Save): string {
  const a = agendaDe(s.carreira);
  const luto = a.luto ? `<section class="painel luto"><p>🕊️ Tempo de luto. A moral pesa por mais ${a.luto.semanas} ${a.luto.semanas === 1 ? "semana" : "semanas"}.</p></section>` : "";
  return `${luto}${a.pendentes.length ? a.pendentes.map((o) => htmlOcasiao(s, o)).join("") : `<p class="sub">Nada pendente. A vida fora de campo chega aqui: família, filhos, parças, convites, encrencas, a vida no exterior e as férias. Quem não responde a tempo fica com a última opção.</p>`}`;
}
function vidaParcas(s: Save): string {
  const ps = parcasDe(s), c = s.carreira, ab = semanaAbsJogo(c);
  const card = (p: typeof ps[number]) => {
    const cor = p.lealdade >= 70 ? "#74D394" : p.lealdade >= 45 ? "#E3B341" : "#EC7D69";
    return `<div class="parca"><div class="parca-topo"><span class="avatar-fam" style="--c:${cor}">${esc(p.apelido.slice(0, 2).toUpperCase())}</span><div><b>${esc(p.apelido)}</b> <span class="selo">${NOME_PERFIL[p.perfil]}</span><small>${esc(p.nome)} · amigo desde ${p.desde}${p.funcao ? ` · ${FUNCOES[p.funcao].nome.toLowerCase()}` : ""}${p.divida ? ` · te deve ${valorBrl(p.divida)}` : ""}</small></div></div>
      <div class="emp-saude"><span>Lealdade</span><span class="rel-barra"><i style="width:${p.lealdade}%;background:${cor}"></i></span></div>
      <div class="rel-acoes" style="margin-left:0">${(Object.keys(FUNCOES) as FuncaoParca[]).map((f) => `<button class="chip${p.funcao === f ? " ativo" : ""}" data-parca="${p.id}" data-funcao="${p.funcao === f ? "" : f}">${FUNCOES[f].nome}${p.funcao === f ? " ✓" : ""}</button>`).join("")}<button class="chip" data-afastar="${p.id}">${afastarCerteza === p.id ? "Toque de novo para afastar" : "Afastar"}</button></div></div>`;
  };
  return `<p class="sub">Os amigos de sempre. Leais seguram a sua cabeça; festeiros puxam para a noite; interesseiros pedem dinheiro; boca solta conta tudo quando fica chateado. Dar uma função paga salário e deixa o parça mais fiel.</p>
    <div class="ferr-botoes" style="margin:10px 0"><button class="botao${c.churrasco === ab ? " sec" : ""}" data-acao="churrasco" ${c.churrasco === ab ? "disabled" : ""}>🍖 Churrasco com os parças</button></div>
    ${ps.length ? ps.map(card).join("") : `<p class="sub">Ninguém por perto. Quando a fama sobe, aparece gente nova.</p>`}
    <p class="rotulo" style="margin-top:14px">Funções</p>${(Object.keys(FUNCOES) as FuncaoParca[]).map((f) => `<p class="sub" style="margin:2px 0"><b>${FUNCOES[f].nome}</b> (${dinheiro(FUNCOES[f].custo)}/mês): ${esc(FUNCOES[f].desc)}</p>`).join("")}`;
}
function vidaGaragem(s: Save): string {
  const c = s.carreira, l = luxoDe(c), carros = carrosDe(s), saldo = s.casa.saldo;
  const tem = [...carros, ...l].map((i) => { const x = LUXO[i.tipo], d = i.valor - x.preco; return `<div class="luxo"><span class="luxo-ic">${x.emoji}</span><div><b>${esc(x.nome)}</b><small>desde ${i.ano} · pagou ${dinheiro(x.preco)}</small></div><div class="emp-valor"><b>${dinheiro(i.valor)}</b><small class="${d >= 0 ? "pos" : "neg"}">${d >= 0 ? "+" : "−"}${dinheiro(Math.abs(d))}</small></div><button class="chip" data-vender-luxo="${i.uid}">Vender</button></div>`; }).join("");
  const loja = (Object.keys(LUXO) as TipoLuxo[]).map((t) => { const x = LUXO[t], pode = c.fama >= x.famaMin && saldo >= x.preco && (x.cat === "carro" ? podeTerCarro(s.casa).ok : l.length < MAX_LUXO); return `<div class="abrir-emp${pode ? "" : " trava"}"><div><b>${x.emoji} ${esc(x.nome)}</b><small>${x.mes < 0 ? `perde ~${Math.abs(x.mes * 1200).toFixed(0)}% ao ano` : `valoriza ~${(x.mes * 1200).toFixed(0)}% ao ano`}${x.vol ? " (oscila)" : ""}</small>${c.fama < x.famaMin ? `<small class="falta">Precisa de fama ${x.famaMin}</small>` : ""}</div><button class="botao peq${pode ? "" : " sec"}" data-luxo="${t}" ${pode ? "" : "disabled"}>${dinheiro(x.preco)}</button></div>`; }).join("");
  return `<p class="sub">Carro, relógio e arte dão status (a fama sobe um pouco) e alegria nas primeiras semanas. Carro perde valor; relógio e arte podem valorizar. Esportivo na garagem traz multa; relógio em casa sem segurança atrai ladrão.</p>
    <p class="rotulo" style="margin-top:12px">Garagem · ${veiculosDaCasa(s.casa)} de ${vagasGaragem(s.casa)} vagas${vagasGaragem(s.casa) ? "" : " (sua casa não tem garagem)"} · cofre ${l.length}/${MAX_LUXO}</p>${tem || `<p class="sub">Nada ainda.</p>`}
    <details class="dobra" style="margin-top:14px"${l.length ? "" : " open"}><summary class="rotulo">Comprar</summary>${loja}</details>`;
}
function vidaRotina(s: Save): string {
  const c = s.carreira, j = s.jogador, h = hobbiesDe(c), e = estudosDe(c), ad = c.adaptacao, nativa = linguaNativa(j.nacionalidade) as Lingua;
  const hob = (Object.keys(HOBBIES) as Hobby[]).map((k) => { const on = h.ativos.includes(k), nv = Math.round(h.nivel[k] ?? 0); return `<button class="hobby${on ? " on" : ""}" data-hobby="${k}"><span>${HOBBIES[k].emoji}</span><b>${HOBBIES[k].nome}</b><small>${esc(HOBBIES[k].desc)}</small>${nv ? `<i style="width:${nv}%"></i>` : ""}</button>`; }).join("");
  const extra = [h.esports ? `🎮 Time de e-sports: ${dinheiro(h.esports.valor)}${h.esports.titulos ? ` · ${h.esports.titulos} ${h.esports.titulos === 1 ? "título" : "títulos"}` : ""}` : "", h.musica ? `🎤 Música gravada em ${h.musica}` : ""].filter(Boolean);
  const atual = e.atual ? (() => { const i = infoCurso(e.atual!.curso), p = Math.min(100, Math.round(100 * e.atual!.progresso / i.semanas)); return `<div class="curso"><div><b>${esc(i.nome)}</b><small>${Math.round(e.atual!.progresso)} de ${i.semanas} semanas · ${dinheiro(i.custo)}/mês</small></div><span class="rel-barra"><i style="width:${p}%;background:#6FB7E0"></i></span><button class="chip" data-curso="">Trancar</button></div>`; })() : "";
  const disp = e.atual ? "" : cursosDisponiveis(e, nativa).map((k: Curso) => { const i = infoCurso(k); return `<div class="abrir-emp"><div><b>${esc(i.nome)}</b><small>${esc(i.desc)} · ${i.semanas} semanas · ${dinheiro(i.custo)}/mês</small></div><button class="botao peq" data-curso="${k}">Estudar</button></div>`; }).join("");
  const idiomas = (Object.keys(NOME_LINGUA) as Lingua[]).filter((l) => l !== nativa && (e.idiomas[l] ?? 0) > 0).map((l) => `${NOME_LINGUA[l]}: ${NIVEL_LINGUA[e.idiomas[l]!].toLowerCase()}`);
  const adapt = ad ? `<div class="corpo-card" style="margin-bottom:14px"><p class="rotulo">✈️ Vida lá fora · ${esc(NOME_PAIS[ad.pais] ?? ad.pais)}</p><h2 style="margin:2px 0 6px">Adaptação ${Math.round(ad.valor)}%</h2><div class="barra-corpo"><i style="width:${Math.max(4, ad.valor)}%;background:${ad.valor >= 65 ? "#74D394" : ad.valor >= 40 ? "#E3B341" : "#EC7D69"}"></i></div><p class="sub" style="margin-top:8px">Pouca adaptação tira moral toda semana e um pouco do seu jogo. Ajudam: o idioma do país (estude aqui embaixo), a companheira morando junto, um parça com função e trazer a família.</p></div>` : "";
  return `${adapt}<p class="rotulo">Hobbies · até ${MAX_HOBBIES}</p><div class="hobbies">${hob}</div>${extra.length ? `<p class="sub" style="margin-top:6px">${extra.map(esc).join(" · ")}</p>` : ""}
    <p class="rotulo" style="margin-top:16px">Estudos</p>${atual}${disp}
    ${idiomas.length || e.formacoes.length ? `<p class="sub" style="margin-top:8px">${[...idiomas, ...e.formacoes.map((f) => `🎓 ${f}`)].map(esc).join(" · ")}</p>` : ""}
    <p class="sub" style="margin-top:6px">Estudar cansa um pouco por semana. Idioma ajuda a se adaptar fora; as licenças e a faculdade preparam a vida depois da bola.</p>`;
}
function vidaFundacao(s: Save): string {
  const f = s.carreira.fundacao;
  if (!f) return `<p class="sub">Uma fundação na sua cidade natal: escolinha social, cestas, ajuda nas tragédias. Sobe a torcida e a relação com a imprensa, e quem faz a diferença no ano ganha o Prêmio Coração de Ouro.</p><div class="ferr-botoes" style="margin-top:10px"><button class="botao" data-acao="fundacao" ${s.casa.saldo >= CUSTO_FUNDACAO ? "" : "disabled"}>Criar a fundação (${dinheiro(CUSTO_FUNDACAO)})</button></div>`;
  const meta = Math.min(100, Math.round(f.impactoAno / 60 * 100));
  return `<div class="corpo-card"><p class="rotulo">💛 ${esc(f.nome)}</p><h2 style="margin:2px 0">${esc(f.cidade)}</h2><p class="sub">Desde ${f.criada} · ${f.impacto} pontos de impacto no total${f.premios.length ? ` · Coração de Ouro: ${f.premios.join(", ")}` : ""}</p>
      <div class="emp-saude" style="margin-top:10px"><span>Rumo ao Coração de Ouro</span><span class="rel-barra"><i style="width:${meta}%;background:#E58FB1"></i></span></div><p class="sub">${f.impactoAno} de 60 pontos neste ano.</p></div>
    <p class="rotulo" style="margin-top:14px">Doação mensal</p><div class="chips" style="flex-wrap:wrap">${NOME_DOACAO.map((n, i) => `<button class="chip${f.nivel === i ? " ativo" : ""}" data-doacao="${i}">${n}${DOACAO[i] ? ` · ${dinheiro(DOACAO[i])}` : ""}</button>`).join("")}</div>
    <p class="sub" style="margin-top:8px">Quanto mais doação, mais impacto por mês. Tragédias e visitas aparecem na agenda e rendem impacto extra.</p>`;
}
function abaCasa(s: Save): string {
  const m = imovelAtual(s.casa), ef = efeitosDaCasa(s.casa).total;
  const rels = s.casa.reliquias ?? [];
  // mostra o cômodo com mais relíquias, se houver
  const conta = (id: string) => s.casa.objetos.filter((o) => o.comodo === id && o.item.startsWith("rel-")).length;
  const c0 = [...m.comodos].sort((a, b) => conta(b.id) - conta(a.id))[0];
  return `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><p class="rotulo">Onde você mora</p><h2>${esc(nomeImovel(s.casa, m))}</h2></div><div class="ovr"><strong style="font-size:32px">${conforto(s.casa)}</strong><span>Conforto</span></div></div>
    <div class="casa-mini" style="margin-top:10px">${svgComodo(s.casa, c0.id)}</div>
    <p class="sub" style="margin-top:10px">A casa entra na semana: recuperação ${sinal(ef.recuperacao)}, moral ${sinal(ef.moral)}, proteção contra lesão ${sinal(ef.lesao)}%, evolução ${sinal(ef.evolucao)}%, fama ${sinal(ef.fama)}.</p>
    <p class="sub" style="margin-top:6px">${rels.length ? `Coleção: <b>${rels.length}</b> ${rels.length === 1 ? "relíquia" : "relíquias"}. Mais recente: ${esc(rels[rels.length - 1].nome)}.` : "Camisas, bolas e troféus que você conquistar em campo aparecem aqui para enfeitar a casa."}</p>
    <a class="botao" href="casa.html" style="margin-top:12px;width:100%">Entrar em casa</a>`;
}

// ------------------------------------------------------------------ partida narrada
let partida: Partida | undefined;
let resultados: ResultadoDecisao[] = [];
type ItemFila = { min: number; html?: string; cls?: string; jogador?: boolean; decisao?: Decisao; gol?: "casa" | "fora"; meu?: "gol" | "assist"; texto?: string; saida?: boolean; fim?: boolean; acrescimo?: boolean };
let fila: ItemFila[] = [];
let placar = [0, 0], timer = 0, minutoAtual = 0, nDec = 0, amarelos = 0, expulso = false, comemorou = false, posFeito = false, disputaFeita = false, notaMostrada = 0;
/** Disputa de pênaltis em andamento (só no mata-mata empatado no agregado). */
let pen: { d: Disputa; vez: number; cob: { meu: boolean; ok: boolean }[]; bm: number; ba: number; slot: number; bateu?: boolean; converteu?: boolean; venceu?: boolean } | undefined;
const decisoesAbertas: Record<number, Decisao> = {};
/** Relógio da partida: anda minuto a minuto na velocidade escolhida (1x, 2x, 4x, 20x, 40x). */
const MIN_POR_SEG = 0.5;
let velocidade = 1, relogio = 0, relogioTick = 0, pular = false;
let chutesJogo: Chute[] = [];
let eventosJogo: EventoEst[] = [];
/** Os gols da partida na tela (para a linha do tempo). */
let golsLinha: { min: number; lado: number; eu: boolean }[] = [];
document.addEventListener("click", (ev) => {
  const b = (ev.target as Element).closest<HTMLElement>("[data-vel]");
  if (!b) return;
  velocidade = Number(b.dataset.vel) || 1;
  document.querySelectorAll<HTMLElement>("[data-vel]").forEach((x) => x.classList.toggle("ativo", x === b));
});

function htmlGol(p: Partida, lado: "casa" | "fora", meu?: "gol" | "assist", texto?: string) {
  const nome = save!.jogador.apelido, time = lado === "casa" ? p.nomeCasa : p.nomeFora, meuTime = (lado === "casa") === p.souCasa;
  const extra = meu === "gol" ? ` GOL de ${esc(nome)}!` : meu === "assist" ? ` Assistência de ${esc(nome)}.` : "";
  return `<span class="${meuTime ? (meu ? "meu" : "") : "contra"}">Gol do ${esc(time)}!${extra}</span>${texto ? `<br><small class="detalhe">${esc(texto)}</small>` : ""}`;
}

function abrirJogo() {
  if (!save) return;
  // quarta primeiro: jogo da copa continental, se houver
  const jc = jogoCopaDaSemana(pacote, save);
  partida = jc ? prepararPartida(pacote, save, plano, jc) : prepararPartida(pacote, save, plano);
  resultados = [];
  if (jc && partida && (partida.escalacao === "lesionado" || partida.escalacao === "fora" || partida.escalacao === "suspenso" || (partida.escalacao === "banco" && partida.entrada > 90 && partida.lances.length === 0))) {
    concluirJogoDaCopa(pacote, save, plano, partida, []); partida = undefined; salvar(); abrirJogo(); return;
  }
  if (!partida || partida.escalacao === "lesionado" || partida.escalacao === "fora" || partida.escalacao === "suspenso" || (partida.escalacao === "banco" && partida.entrada > 90 && partida.lances.length === 0)) { fecharSemana(); return; }
  const p = partida, nome = save.jogador.apelido;
  placar = [0, 0]; minutoAtual = 0; amarelos = 0; expulso = false; comemorou = false; posFeito = false; disputaFeita = false; pen = undefined; notaMostrada = 0;
  relogio = 0; pular = false; clearInterval(relogioTick); relogioTick = 0; chutesJogo = [...(p.estat?.chutes ?? [])]; eventosJogo = [...(p.estat?.eventos ?? [])]; golsLinha = [];
  fila = [];
  if (p.clima) fila.push({ min: 0, html: esc(p.clima.texto), cls: "clima" });
  fila.push({ min: 0, html: `${esc(p.abertura || "Bola rolando.")}${p.entrada === 0 ? ` ${esc(nome)} começa jogando.` : ` ${esc(nome)} começa no banco.`}` });
  for (const l of p.narracao ?? []) fila.push({ min: l.min, html: esc(l.texto), cls: l.cls, jogador: l.jogador || l.texto.includes(nome) });
  if (p.entrada > 0 && p.entrada <= 90) fila.push({ min: p.entrada, html: `Substituição: ${esc(nome)} entra em campo.` });
  if (p.saida < 90) fila.push({ min: p.saida, saida: true, html: `${esc(nome)} sente o cansaço e é substituído.` });
  fila.push({ min: 45, html: "Intervalo." });
  fila.push({ min: 89, acrescimo: true });
  for (const l of p.lances) fila.push({ min: l.min, gol: l.lado, meu: l.meu, texto: l.texto });
  p.decisoes.forEach((d) => fila.push({ min: d.min, decisao: d }));
  fila.sort((a, b) => a.min - b.min || (a.decisao ? 1 : 0) - (b.decisao ? 1 : 0));
  fila.push({ min: 90, fim: true, html: "Fim de jogo." });
  ($("dlgJogo") as HTMLDialogElement).classList.toggle("jogo-grande", (p.clima?.peso ?? 1) >= 1.25);
  const idComp = p.copa ? p.copa.id : p.tipo === "base" ? "BASE" : infoLiga(save.carreira.ligaId).id, idt = identidade(idComp);
  $("telaJogo").classList.remove("decidindo");
  $("telaJogo").innerHTML = `<div class="placar ident" style="${estiloIdent(idt)}">${p.clima ? `<p class="selo-jogo"><span>${esc(p.clima.tag)}</span></p>` : ""}<p class="comp-linha">${seloSvg(idt, 22)}<span>${p.copa ? `${esc(COPAS[p.copa.id].curto)} · ${esc(p.copa.rotulo)}${p.copa.neutro ? " · campo neutro" : ""}` : p.tipo === "base" ? `${esc(infoLiga(save.carreira.ligaId).curto)} ${categoriaBase(save.jogador.idade).replace("s", "S")}` : `${esc(infoLiga(save.carreira.ligaId).curto)} · ${esc(rotuloSemana(save.carreira))}`}</span></p>
    <div class="linha"><div class="time">${escudo(p.casa)}<span>${esc(p.nomeCasa)}</span></div><div class="gols" id="gols">0 × 0</div><div class="time dir"><span>${esc(p.nomeFora)}</span>${escudo(p.fora)}</div></div>
    <div class="min" id="minuto">0'</div><div class="placar-extra"><span id="agregado"></span><span class="nota-viva" id="notaViva"></span></div>
    ${barraJogo(p)}<div class="linha-tempo" id="linhaTempo" aria-hidden="true"></div></div>
    <div class="vel" aria-label="Velocidade da partida">${[1, 2, 4, 20, 40].map((v) => `<button class="chip${v === velocidade ? " ativo" : ""}" data-vel="${v}">${v}x</button>`).join("")}</div>
    <div class="estat" id="estat"></div>
    <div class="lances" id="lances"></div><div class="rodape" id="rodapeJogo"><button class="botao sec grande" data-acao="acelerar">Pular para o próximo lance</button></div>`;
  ($("dlgJogo") as HTMLDialogElement).showModal();
  atualizarPlacar();
  avancar();
}

/** Nota ao vivo: cresce do 6,0 até a nota do jogo conforme o tempo em campo, mais o que cada decisão rendeu. */
function notaViva(): number | undefined {
  const p = partida;
  if (!p || minutoAtual < p.entrada || p.entrada > 90) return undefined;
  const fim = Math.min(90, p.saida), frac = Math.max(0, Math.min(1, (Math.min(minutoAtual, fim) - p.entrada) / Math.max(1, fim - p.entrada)));
  const dec = resultados.filter((r) => SITUACAO[r.situacao]?.momento !== "pos").reduce((a, r) => a + r.nota, 0);
  return Math.max(3, Math.min(10, 6 + (p.base.nota - 6) * frac + dec));
}
const meuIdx = () => (partida!.souCasa ? 0 : 1);
/** Agregado do mata-mata (gols da ida + deste jogo), na ordem casa/fora deste jogo. */
const agregado = (): [number, number] | undefined => partida?.copa?.ida ? [placar[0] + partida.copa.ida[0], placar[1] + partida.copa.ida[1]] : undefined;

/** Fim de jogo: as estatísticas completas (time, campinho, mapa de calor, passes, desarmes e a tabela do seu time). */
function estatFinal() {
  const p = partida, sv = save;
  if (!p || !sv || document.getElementById("estatFinal")) return;
  const eu: 0 | 1 = p.souCasa ? 0 : 1, meuClube = eu === 0 ? p.casa : p.fora, nome = sv.jogador.apelido, w = mundo(pacote);
  // o seu time: os titulares do clube no mundo (um 4-3-3 com os melhores de cada posição), as substituições, e os
  // gols e passes como a narração contou
  // a mesma conta que vai para a artilharia e para os números da temporada (src/jogo.ts)
  const meuLado = eu === 0 ? "casa" : "fora";
  const escl = escalacaoDaPartida(pacote, sv, p, resultados, notaViva() ?? p.base.nota);
  const meus = escl.jogadores;
  const lado = (c: { lado: 0 | 1 }) => c.lado;
  const chutes: [number, number] = [0, 1].map((l) => chutesJogo.filter((c) => lado(c) === l).length) as [number, number];
  const alvo: [number, number] = [0, 1].map((l) => chutesJogo.filter((c) => lado(c) === l && c.alvo).length) as [number, number];
  const ev = (t: TipoEvento): [number, number] => [0, 1].map((l) => eventosJogo.filter((x) => x.lado === l && x.tipo === t).length) as [number, number];
  const posse = (() => { const f = p.estat?.posseCasa ?? []; return f.length ? Math.round(f.reduce((a, b) => a + b, 0) / f.length) : 50; })();
  const e = gerarEstatCompleta({ semente: `${sv.semente}|${sv.carreira.temporada}|${sv.carreira.semana}|${p.casa}|${p.fora}`, posse, forca: [w.clube[p.casa]?.forca ?? 65, w.clube[p.fora]?.forca ?? 65], placar: [placar[0], placar[1]],
    gols: [...escl.gols.map((g) => ({ ...g, time: eu })), ...p.lances.filter((l) => l.lado !== meuLado).map((l) => ({ time: (1 - eu) as 0 | 1, min: l.min })), ...resultados.filter((r) => r.golContra).map((r) => ({ time: (1 - eu) as 0 | 1, min: r.min }))],
    chutes: [Math.max(chutes[0], placar[0]), Math.max(chutes[1], placar[1])], noAlvo: [Math.max(alvo[0], placar[0]), Math.max(alvo[1], placar[1])],
    cartoes: { amarelos: ev("amarelo"), vermelhos: ev("vermelho") }, escanteios: ev("escanteio"), faltas: ev("falta"), jogadores: meus });
  document.getElementById("estat")?.insertAdjacentHTML("afterend", `<details id="estatFinal" class="ec-det" open><summary class="botao sec" style="display:block;text-align:center;margin:8px 0">Estatísticas completas</summary>${estatCompletaHtml(e, [p.nomeCasa, p.nomeFora], eu, escl.trocas)}</details>`);
}
function botaoFimJogo() {
  try { estatFinal(); } catch (err) { console.error(err); }
  return partida?.copa ? `<button class="botao grande" data-acao="fimcopa">Voltar para a semana</button>` : `<button class="botao grande" data-acao="fimjogo">Ver a semana</button>`;
}
/** Fim do jogo de quarta: fecha a rodada da copa e volta para a semana (o jogo da liga é no domingo). */
function fecharJogoDaCopa() {
  if (!save || !partida?.copa) return;
  const st = pen ? placarDisputa(pen.cob) : undefined;
  const r = concluirJogoDaCopa(pacote, save, plano, partida, resultados, pen && st?.fim ? { venceu: !!st.venceu, bateu: pen.bateu, converteu: pen.converteu, placar: `${Math.max(st.meu, st.adv)} × ${Math.min(st.meu, st.adv)}` } : undefined);
  partida = undefined; resultados = []; pen = undefined;
  salvar();
  ($("dlgJogo") as HTMLDialogElement).close();
  render();
  void r;
  document.querySelector(".jogo-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
}
/** Linha do tempo de 0 a 90': o que já passou fica aceso; gols, cartões e a sua entrada/saída marcados no minuto. */
function renderLinhaTempo() {
  const el = document.getElementById("linhaTempo"), p = partida;
  if (!el || !p) return;
  const m = Math.min(90, minutoAtual), pc = (x: number) => `${(Math.max(0, Math.min(90, x)) / 90 * 100).toFixed(1)}%`;
  const [cc, cf] = coresBarra(p), meu = meuIdx();
  const marca = (x: number, cls: string, txt: string, cor?: string, cima = true) => `<i class="lt-m ${cls}${cima ? "" : " baixo"}" style="left:${pc(x)}${cor ? `;--c:${cor}` : ""}" title="${x}'">${txt}</i>`;
  const gols = golsLinha.filter((g) => g.min <= m).map((g) => marca(g.min, g.eu ? "gol eu" : "gol", "", g.lado === 0 ? cc : cf, g.lado === 0));
  const cart = eventosJogo.filter((x) => x.min <= m && (x.tipo === "amarelo" || x.tipo === "vermelho")).map((x) => marca(x.min, x.tipo, "", undefined, x.lado === 0));
  const voce = [p.entrada > 0 && p.entrada <= m ? marca(p.entrada, "entra", "▲", undefined, meu === 0) : "", p.saida < 90 && p.saida <= m ? marca(p.saida, "sai", "▼", undefined, meu === 0) : ""];
  el.innerHTML = `<div class="lt-trilho"><b style="width:${pc(m)}"></b><s style="left:50%"></s></div>${[...gols, ...cart, ...voce].join("")}`;
}
function atualizarPlacar() {
  renderLinhaTempo();
  $("gols").textContent = `${placar[0]} × ${placar[1]}`; $("minuto").textContent = pen ? "Pênaltis" : `${minutoAtual}'`;
  const ag = agregado(), el = $("agregado");
  el.textContent = ag ? `Agregado ${ag[0]} × ${ag[1]}` : "";
  const n = notaViva(), nv = $("notaViva");
  if (n === undefined) { nv.innerHTML = ""; return; }
  const r = Math.round(n * 10) / 10;
  nv.innerHTML = `Sua nota <b>${r.toFixed(1).replace(".", ",")}</b>`;
  if (notaMostrada && Math.abs(r - notaMostrada) >= 0.15) { nv.classList.remove("sobe", "desce"); void nv.offsetWidth; nv.classList.add(r > notaMostrada ? "sobe" : "desce"); }
  notaMostrada = r;
  renderEstat();
}
/** Estatísticas até o minuto atual: posse média, chutes, chutes no alvo e gol esperado (xG). */
function estatAte(m: number) {
  const base = partida?.estat, ate = chutesJogo.filter((c) => c.min <= m);
  const conta = (lado: 0 | 1, f: (c: Chute) => boolean = () => true) => ate.filter((c) => c.lado === lado && f(c)).length;
  const xg = (lado: 0 | 1) => +ate.filter((c) => c.lado === lado).reduce((a, c) => a + c.xg, 0).toFixed(2);
  const fatias = base ? base.posseCasa.slice(1, m + 1) : [];
  const posseCasa = fatias.length ? Math.round(fatias.reduce((a, b) => a + b, 0) / fatias.length) : 50;
  const ev = (tipo: TipoEvento) => [0, 1].map((l) => eventosJogo.filter((x) => x.min <= m && x.lado === l && x.tipo === tipo).length) as [number, number];
  const cart = [0, 1].map((l) => eventosJogo.filter((x) => x.min <= m && x.lado === l && (x.tipo === "amarelo" || x.tipo === "vermelho")).length) as [number, number];
  return { escanteios: ev("escanteio"), faltas: ev("falta"), cartoes: cart, posseCasa, chutes: [conta(0), conta(1)] as [number, number], alvo: [conta(0, (c) => c.alvo), conta(1, (c) => c.alvo)] as [number, number], xg: [xg(0), xg(1)] as [number, number] };
}
function renderEstat() {
  const el = document.getElementById("estat");
  if (!el || !partida) return;
  const e = estatAte(minutoAtual), eu = partida.souCasa ? 0 : 1, x = (vet: [number, number]) => [vet[eu], vet[1 - eu]] as [number, number];
  const posseMeu = eu === 0 ? e.posseCasa : 100 - e.posseCasa;
  const linha = (rotulo: string, [a, b]: [number, number], dec = 0) => `<div class="est-linha"><b>${a.toFixed(dec).replace(".", ",")}</b><span>${rotulo}</span><b>${b.toFixed(dec).replace(".", ",")}</b></div>`;
  const [cm, cf] = x(e.chutes), [am, af] = x(e.alvo), [gm, gf] = x(e.xg);
  el.innerHTML = `<div class="est-posse"><span>${posseMeu}%</span><i><b style="width:${posseMeu}%"></b></i><span>${100 - posseMeu}%</span></div><p class="est-rot">Posse de bola</p>
    ${linha("Chutes", [cm, cf])}${linha("Chutes no alvo", [am, af])}${linha("Gol esperado (xG)", [gm, gf], 2)}${linha("Escanteios", x(e.escanteios))}${linha("Faltas", x(e.faltas))}${linha("Cartões", x(e.cartoes))}`;
}
function adicionarLance(min: number, html: string, cls = "") {
  const el = document.createElement("div"); el.className = `lance ${cls}`; el.innerHTML = `<span class="m">${min}'</span><span>${html}</span>`;
  $("lances").appendChild(el); el.scrollIntoView({ behavior: "smooth", block: "end" });
}


// ------------------------------------------------------------------ marca própria: nome, logo e peças da coleção
/** Bloco da marca dentro do card da empresa "Marca de roupas": prévia, embaixadores e convites para amigos. */
function marcaBloco(e: { uid: string; marca?: DesignMarca }): string {
  const m = e.marca;
  const embaixadores = m?.embaixadores ?? [];
  const amigos = Object.values(relacoesDe(save!.carreira).lista).filter((x) => x.nivel >= 40 && !x.aposentado && !embaixadores.includes(x.nome));
  return `<div class="marca-bloco">${m ? `<div class="marca-prev">${pecaSvg(m.pecas[0]?.peca ?? "camiseta", m.pecas[0]?.cor ?? "#FFFFFF", m)}</div><p class="sub">${m.pecas.length} peça(s) à venda: ${m.pecas.map((p) => PECAS[p.peca].nome).join(", ") || "nenhuma"}</p>
    <p class="sub">Divulgam a marca: ${embaixadores.length ? embaixadores.map(esc).join(", ") : "ninguém ainda"}</p>
    ${amigos.length ? `<p class="rotulo">Convidar um amigo <small>(um convite por semana; quanto mais amigos, mais fácil)</small></p><div class="ferr-botoes">${amigos.map((x) => `<button class="chip" data-convidar="${esc(x.nome)}" data-uid="${e.uid}">${esc(x.nome)} · ${rotuloNivel(x.nivel)}</button>`).join("")}</div>` : `<p class="sub">Faça amizade com atletas do elenco para eles divulgarem a marca.</p>`}` : `<p class="sub">Sem logo nem peças ainda. Crie a sua coleção.</p>`}
    <button class="botao sec peq" data-marca="${e.uid}">${m ? "Editar a marca" : "Criar a marca"}</button></div>`;
}
let rascunhoMarca: { uid: string; d: DesignMarca; peca: PecaMarca; sugestoes: string[] } | undefined;
function abrirMarca(uid: string) {
  const sv = save!, e = negociosDe(sv.carreira).empresas.find((x) => x.uid === uid);
  if (!e) return;
  const sugestoes = sugerirNomes(new RNG(`${sv.semente}|marca-nomes|${sv.carreira.temporada}`), sv.jogador.apelido, sv.jogador.numero, 6);
  const corClube = cores(sv.carreira.clubeId)[0] ?? "#FFFFFF";
  const base: DesignMarca = e.marca ? JSON.parse(JSON.stringify(e.marca)) : { nome: sugestoes[0], fonte: 0, tamanho: DESIGN_PADRAO.tamanho, cor: "#FFFFFF", inclinacao: 0, posX: 0, posY: 0, pecas: [{ peca: "camiseta", cor: corClube }] };
  // marcas salvas no jeito antigo (tamanho 0 a 2) passam para o tamanho em unidades
  const d: DesignMarca = { ...base, tamanho: base.tamanho <= 2 ? TAMANHOS[base.tamanho].tam : base.tamanho, inclinacao: base.inclinacao ?? 0, posX: base.posX ?? 0, posY: base.posY ?? 0 };
  rascunhoMarca = { uid, d, peca: d.pecas[0]?.peca ?? "camiseta", sugestoes };
  renderMarca();
  ($("dlgMarca") as HTMLDialogElement).showModal();
}
const pecaDaVez = () => rascunhoMarca!.d.pecas.find((p) => p.peca === rascunhoMarca!.peca);
function atualizarPreview() {
  const r = rascunhoMarca!, atual = pecaDaVez();
  const el = document.getElementById("mvPreview");
  if (el) el.innerHTML = atual ? pecaSvg(r.peca, atual.cor, r.d) : `<p class="sub">Escolha uma peça da coleção para ver como fica.</p>`;
  const nome = document.getElementById("mvNome"); if (nome) nome.textContent = r.d.nome;
}
function renderMarca() {
  const r = rascunhoMarca!, d = r.d, atual = pecaDaVez();
  const pronta = d.pecas.length > 0;
  $("telaMarca").innerHTML = `<div class="resumo"><p class="rotulo">Marca de roupas</p><h1 id="mvNome">${esc(d.nome)}</h1>
    <div class="marca-vista" id="mvPreview">${atual ? pecaSvg(r.peca, atual.cor, d) : `<p class="sub">Escolha uma peça da coleção para ver como fica.</p>`}</div>
    <p class="rotulo">Nome</p><div class="ferr-botoes">${r.sugestoes.map((n) => `<button class="chip${n === d.nome ? " ativo" : ""}" data-mnome="${esc(n)}">${esc(n)}</button>`).join("")}</div>
    <p class="rotulo">Logo · fonte</p><div class="ferr-botoes">${FONTES.map((f, i) => `<button class="chip${i === d.fonte ? " ativo" : ""}" data-mfonte="${i}">${f.nome}</button>`).join("")}</div>
    <p class="rotulo">Logo · tamanho <b>${d.tamanho}</b></p><input type="range" min="6" max="24" step="1" value="${d.tamanho}" data-mtamanho>
    <p class="rotulo">Logo · inclinação <b>${d.inclinacao}°</b></p><input type="range" min="-30" max="30" step="1" value="${d.inclinacao}" data-minclina>
    <p class="rotulo">Logo · posição <b>${d.posX}, ${d.posY}</b> <button class="chip" data-mcentro>Centralizar</button></p>
    <input type="range" min="-40" max="40" step="1" value="${d.posX}" data-mposx aria-label="Posição na horizontal">
    <input type="range" min="-40" max="40" step="1" value="${d.posY}" data-mposy aria-label="Posição na vertical">
    <p class="rotulo">Logo · cor</p><div class="ferr-botoes">${CORES_PALETA.map((c) => `<button class="cor-chip${c === d.cor ? " ativo" : ""}" style="background:${c}" data-mlogo="${c}" aria-label="Logo ${c}"></button>`).join("")}<input type="color" value="${d.cor}" data-mlogo-livre aria-label="Outra cor para o logo"></div>
    <p class="rotulo">Peças da coleção <small>(toque para pôr ou tirar; a última tocada aparece acima)</small></p><div class="ferr-botoes">${ORDEM_PECAS.map((p) => { const on = d.pecas.some((x) => x.peca === p); return `<button class="chip${on ? " ativo" : ""}" data-mpeca="${p}">${on ? "✓ " : ""}${PECAS[p].nome}</button>`; }).join("")}</div>
    ${atual ? `<p class="rotulo">Cor de ${PECAS[r.peca].nome}</p><div class="ferr-botoes">${CORES_PALETA.map((c) => `<button class="cor-chip${c === atual.cor ? " ativo" : ""}" style="background:${c}" data-mpcor="${c}" aria-label="Cor ${c}"></button>`).join("")}<input type="color" value="${atual.cor}" data-mpcor-livre aria-label="Outra cor para a peça"></div>` : ""}
    </div><div class="rodape"><button class="botao grande" data-marca-salvar ${pronta ? "" : "disabled"}>${pronta ? "Salvar a marca" : "Escolha pelo menos uma peça"}</button></div>`;
}
// controles que mudam só a prévia (sem redesenhar a tela, para o arrasto não se perder)
document.addEventListener("input", (ev) => {
  const t = ev.target as HTMLInputElement;
  if (!rascunhoMarca || !t.closest("#telaMarca")) return;
  const d = rascunhoMarca.d, v = t.value;
  if (t.dataset.mtamanho !== undefined) d.tamanho = +v;
  else if (t.dataset.minclina !== undefined) d.inclinacao = +v;
  else if (t.dataset.mposx !== undefined) d.posX = +v;
  else if (t.dataset.mposy !== undefined) d.posY = +v;
  else if (t.dataset.mlogoLivre !== undefined) d.cor = v;
  else if (t.dataset.mpcorLivre !== undefined) { const x = pecaDaVez(); if (x) x.cor = v; }
  else return;
  atualizarPreview();
});
document.addEventListener("change", (ev) => {
  const t = ev.target as HTMLInputElement;
  if (rascunhoMarca && t.closest("#telaMarca") && (t.dataset.mlogoLivre !== undefined || t.dataset.mpcorLivre !== undefined)) renderMarca();
});
document.addEventListener("click", (ev) => {
  const t = ev.target as Element;
  const ab = t.closest<HTMLElement>("[data-marca]");
  if (ab && !t.closest("#telaMarca")) { abrirMarca(ab.dataset.marca!); return; }
  const cv = t.closest<HTMLElement>("[data-convidar]");
  if (cv && !t.closest("#telaMarca")) {
    const r = convidarEmbaixadorJogo(pacote, save!, cv.dataset.uid!, cv.dataset.convidar!);
    msgJog = { ok: r.ok, texto: r.msg }; salvar(); render(); return;
  }
  if (!rascunhoMarca || !t.closest("#telaMarca")) return;
  const b = t.closest<HTMLElement>("button");
  if (!b) return;
  const ds = b.dataset, d = rascunhoMarca.d;
  if (ds.mnome !== undefined) d.nome = ds.mnome;
  else if (ds.mfonte !== undefined) d.fonte = +ds.mfonte;
  else if (ds.mcentro !== undefined) { d.posX = 0; d.posY = 0; }
  else if (ds.mlogo !== undefined) d.cor = ds.mlogo;
  else if (ds.mpeca !== undefined) {
    const p = ds.mpeca as PecaMarca, on = d.pecas.some((x) => x.peca === p);
    if (!on) { d.pecas.push({ peca: p, cor: cores(save!.carreira.clubeId)[0] ?? "#FFFFFF" }); rascunhoMarca.peca = p; }
    else if (rascunhoMarca.peca !== p) rascunhoMarca.peca = p;
    else d.pecas = d.pecas.filter((x) => x.peca !== p);
    if (!d.pecas.some((x) => x.peca === rascunhoMarca!.peca) && d.pecas[0]) rascunhoMarca.peca = d.pecas[0].peca;
  } else if (ds.mpcor !== undefined) { const x = pecaDaVez(); if (x) x.cor = ds.mpcor; }
  else if (ds.marcaSalvar !== undefined) {
    if (!d.pecas.length) return;
    const r = salvarMarcaNegocio(pacote, save!, rascunhoMarca.uid, d);
    rascunhoMarca = undefined; ($("dlgMarca") as HTMLDialogElement).close();
    msgJog = { ok: r.ok, texto: r.msg }; salvar(); render();
    return;
  } else return;
  renderMarca();
});

// ------------------------------------------------------------------ campinho: a bola anda conforme o lance
let pressao = 0, passoBola = 0;
/** Cor de cada time na barra: a primeira; se as duas forem iguais, a segunda do visitante. */
function coresBarra(p: Partida): [string, string] {
  const casa = cores(p.casa), fora = cores(p.fora);
  const c1 = casa[0], f1 = fora[0];
  return [c1, f1.toLowerCase() === c1.toLowerCase() ? (fora[1] ?? "#FFFFFF") : f1];
}
/** Barra de ataque: a cor de cada time ocupa o lado dele e cresce conforme a bola vai para o outro lado. */
function barraJogo(p: Partida): string {
  pressao = 0; passoBola = 0;
  const [cc, cf] = coresBarra(p);
  return `<div class="pressao" aria-label="Quem está atacando"><span>${esc(p.nomeCasa)}</span><div class="barra-jogo"><b id="pbCasa" style="background:${cc}"></b><b id="pbFora" style="background:${cf}"></b></div><span>${esc(p.nomeFora)}</span></div>`;
}
const luzCor = (hex: string) => { const n = parseInt(hex.replace("#", "").slice(0, 6), 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
/** Leva a bola para uma faixa do campo (0 = nosso gol, 300 = gol deles) e mexe na barra de pressão. */
function moverBola(_xMin: number, _xMax: number, dPressao: number, voce = false, pos: [number, number] = [150, 55]) {
  passoBola++;
  const [x, y] = pos;
  document.getElementById("bola")?.setAttribute("transform", `translate(${x.toFixed(0)} ${y.toFixed(0)})`);
  const v = document.getElementById("voce");
  const emCampo = !!partida && !expulso && minutoAtual >= partida.entrada && minutoAtual <= Math.min(90, partida.saida);
  if (v) v.style.opacity = emCampo ? "1" : "0";
  if (v) { v.setAttribute("transform", voce ? `translate(${(x - 10).toFixed(0)} ${(y + 6).toFixed(0)})` : `translate(${Math.min(250, Math.max(110, x - 30)).toFixed(0)} ${(y > 60 ? 86 : 30).toFixed(0)})`); v.classList.toggle("ativo", voce); }
  pressao = Math.max(-1, Math.min(1, pressao * 0.8 + dPressao));
  // a barra: o lado de cada time cresce conforme ele está no ataque; gol deixa a barra toda da cor de quem marcou
  const ce = document.getElementById("pbCasa"), fe = document.getElementById("pbFora");
  const w = 50 + (partida?.souCasa ? pressao : -pressao) * 50;
  if (ce && fe) { ce.style.flexGrow = String(Math.max(0.001, w)); fe.style.flexGrow = String(Math.max(0.001, 100 - w)); }
}
/** Onde a bola está no campinho conforme o lance: escanteio no canto, falta, pênalti, gol, área ou meio-campo. */
function zonaDoItem(item: ItemFila): [number, number] {
  if (item.gol) return item.gol === (partida!.souCasa ? "casa" : "fora") ? [282, 60] : [18, 60];
  const t = (item.texto ?? item.html ?? "").toLowerCase();
  if (/escanteio/.test(t)) return [292, 8];
  if (/pênalti|penalti/.test(t)) return [270, 60];
  if (/falta/.test(t)) return [240, 62];
  if (/trave|área|cruz|cabeç|cabeca/.test(t)) return [item.cls === "contra" ? 40 : 250, 46 + ((item.min * 13) % 28)];
  return [item.cls === "contra" ? 90 : 170, 34 + ((item.min * 17) % 46)];
}
/** Gols dele na partida que está na tela, para o "GOL!" avisar a marca redonda da carreira na hora. */
let marcaJogo: { p: unknown; base: number; n: number } | undefined;
function flashGol(meu: boolean, nome: string, euMarquei = false) {
  const t = $("telaJogo"), d = document.createElement("div");
  let extra = "";
  if (euMarquei && save && !save.carreira.formacao && !save.carreira.fase) {
    const mj = marcaJogo?.p === partida && marcaJogo ? marcaJogo : (marcaJogo = { p: partida, base: numerosDaCarreira(save).g, n: 0 });
    mj.n++;
    const total = mj.base + mj.n;
    if (total % 50 === 0) extra = `<em>Gol nº ${total} da carreira</em>`;
  }
  d.className = `flash-gol ${meu ? "meu" : "contra"}${extra ? " marco" : ""}`; d.innerHTML = `<b>GOL!</b><span>${esc(nome)}</span>${extra}`;
  t.appendChild(d); setTimeout(() => d.remove(), extra ? 2600 : 1500);
}
function avancar() {
  clearTimeout(timer); clearInterval(relogioTick); relogioTick = 0; aCaminho = undefined;
  const item = fila.shift();
  if (!partida || !save) return;
  if (!item) { $("rodapeJogo").innerHTML = botaoFimJogo(); return; }
  andarAte(item.min, () => mostrarItem(item));
}
/** O relógio anda até o minuto do próximo lance, na velocidade escolhida (ou pula, se o jogador pediu). */
/** O lance que o relógio está indo mostrar (para "acelerar" chegar nele, e não pular por cima dele). */
let aCaminho: { alvo: number; depois: () => void } | undefined;
function andarAte(alvo: number, depois: () => void) {
  if (pular || relogio >= alvo) { pular = false; aCaminho = undefined; relogio = Math.max(relogio, alvo); minutoAtual = Math.floor(relogio); atualizarPlacar(); depois(); return; }
  let ultimo = performance.now();
  aCaminho = { alvo, depois };
  relogioTick = window.setInterval(() => {
    const agora = performance.now(), dt = (agora - ultimo) / 1000;
    ultimo = agora;
    relogio = Math.min(alvo, relogio + dt * MIN_POR_SEG * velocidade);
    minutoAtual = Math.floor(relogio);
    atualizarPlacar();
    if (relogio >= alvo) { clearInterval(relogioTick); relogioTick = 0; aCaminho = undefined; depois(); }
  }, 80);
}
/** Acelerar: se o relógio está indo para um lance, chega nele agora; senão, passa para o próximo. Nenhum lance some. */
function acelerar() {
  clearTimeout(timer);
  if (relogioTick && aCaminho) { const a = aCaminho; clearInterval(relogioTick); relogioTick = 0; aCaminho = undefined; relogio = Math.max(relogio, a.alvo); minutoAtual = Math.floor(relogio); atualizarPlacar(); a.depois(); return; }
  pular = true; avancar();
}
function pausaDoItem(item: ItemFila) { return Math.max(120, (item.gol ? 900 : 350) / Math.sqrt(velocidade)); }
function mostrarItem(item: ItemFila) {
  if (!partida || !save) return;
  minutoAtual = item.min;
  if (item.decisao) {
    // lance de campo só com o jogador em campo: nada antes de entrar, depois de sair ou de ser expulso
    const momento = SITUACAO[item.decisao.situacao]?.momento ?? (item.decisao.situacao === "comemoracao" ? "comemoracao" : "");
    const deCampo = momento !== "pos" && momento !== "comemoracao";
    if (deCampo && (expulso || item.min < partida.entrada || item.min > Math.min(90, partida.saida))) { avancar(); return; }
    if (deCampo) moverBola(0, 0, 0.2, true, CENAS[cenaDe(item.decisao)].eu);
    mostrarDecisao(item.decisao); atualizarPlacar(); return;
  }
  if (item.acrescimo) {
    const t = textoAcrescimo();
    if (!t) { avancar(); return; }
    item.html = t; item.cls = "tenso";
  }
  replayPendente = item.meu === "gol" ? nReplay + 1 : undefined;
  if (item.gol) golsLinha.push({ min: item.min, lado: item.gol === "casa" ? 0 : 1, eu: item.meu === "gol" });
  if (item.gol) { const lado = item.gol === "casa" ? 0 : 1; if (lado === 0) placar[0]++; else placar[1]++; chutesJogo.push({ min: item.min, lado, xg: xgDoGol(item.min, lado), alvo: true }); }
  atualizarPlacar();
  { // a bola no campinho: onde o lance aconteceu
    const meuLado = partida.souCasa ? "casa" : "fora", zona = zonaDoItem(item);
    if (item.gol) { const meu = item.gol === meuLado; moverBola(0, 0, meu ? 2 : -2, item.meu === "gol", zona); flashGol(meu, item.meu === "gol" ? save.jogador.apelido : meu ? (partida.souCasa ? partida.nomeCasa : partida.nomeFora) : (partida.souCasa ? partida.nomeFora : partida.nomeCasa), item.meu === "gol"); }
    else if (item.jogador) moverBola(0, 0, 0.12, true, zona);
    else if (item.cls === "meu") moverBola(0, 0, 0.18, false, zona);
    else if (item.cls === "contra") moverBola(0, 0, -0.18, false, zona);
    else if (!item.fim && !item.acrescimo && item.min > 0) moverBola(0, 0, 0, false, zona);
  }
  adicionarLance(item.min, (item.html ?? htmlGol(partida, item.gol!, item.meu, item.texto)) + (item.meu === "gol" ? replayGol(item) + cantoDaTorcida() : ""), item.gol ? "gol" : item.cls ?? "");
  if (item.gol && !item.meu) { const re = reacaoGol(item.gol); if (re) adicionarLance(item.min, re, "reacao"); }
  if (item.meu === "gol") abrirComemoracao(item.min);
  if (item.fim && !disputaFeita && precisaDisputa()) { disputaFeita = true; iniciarDisputa(); return; }
  if (item.fim) conferirPlacarFinal();
  if (item.fim && !posFeito) posApito();
  if (!fila.length) { $("rodapeJogo").innerHTML = botaoFimJogo(); return; }
  timer = window.setTimeout(avancar, pausaDoItem(item));
}

/** No apito final, o placar da tela tem que ser o do jogo (o mesmo da entrevista, da tabela e da artilharia): se algum gol
 *  ficou sem aparecer na narração (uma decisão respondida tarde, por exemplo), ele entra aqui, com o minuto dele. */
function conferirPlacarFinal() {
  if (!partida) return;
  const certo = placarDoJogo(partida, resultados);
  for (const lado of [0, 1] as const) while (placar[lado] < certo[lado]) {
    placar[lado]++;
    const nome = lado === 0 ? partida.nomeCasa : partida.nomeFora;
    adicionarLance(90, `Gol do ${esc(nome)} confirmado pela arbitragem no fim.`, "gol");
  }
  if (placar[0] !== certo[0] || placar[1] !== certo[1]) console.warn("placar da tela diferente do jogo", placar, certo);
  placar = [certo[0], certo[1]];
  atualizarPlacar();
}
/** Depois do apito, às vezes ainda tem entrevista, troca de camisa, conversa com o técnico... */
function posApito() {
  posFeito = true;
  const pos = decisaoPosJogo(save!, partida!, resultados);
  if (pos) fila.unshift({ min: 90, decisao: pos });
}

/** Os acréscimos: a frase muda com o placar (e o agregado, no mata-mata). */
function textoAcrescimo(): string | undefined {
  const p = partida!, grande = (p.clima?.peso ?? 1) >= 1.2, i = meuIdx(), dif = placar[i] - placar[1 - i], ag = agregado();
  const mins = 3 + ((p.nomes.estadio?.length ?? 0) + placar[0] * 2 + placar[1]) % 4;
  if (p.copa?.mataMata && (ag ? ag[i] === ag[1 - i] : dif === 0)) return `${mins} minutos de acréscimo. ${ag ? "No agregado está empate" : "Empate"}: se ficar assim, vai para os pênaltis.`;
  if (dif === 0) return grande ? `${mins} minutos de acréscimo. Tudo igual, e quem marcar agora vira herói.` : undefined;
  if (dif === 1) return `${mins} minutos de acréscimo. A torcida assobia pedindo o apito final.`;
  if (dif === -1) return `${mins} minutos de acréscimo. Todo mundo na área: é tudo ou nada.`;
  return undefined;
}
/** A reação do estádio e do banco a cada decisão (só nos lances de campo, e não nos neutros). */
function reacaoDecisao(r: ResultadoDecisao, d: Decisao): string | undefined {
  const p = partida!, mom = SITUACAO[d.situacao]?.momento;
  if (mom === "pos" || mom === "comemoracao" || r.nivel === 2) return;
  const sel = !!p.copa && ehDeSelecao(p.copa.id), tec = sel ? "O técnico da seleção" : save!.carreira.tecnico ? `O técnico ${save!.carreira.tecnico.nome.split(" ").slice(-1)[0]}` : "O técnico";
  const grande = (p.clima?.peso ?? 1) >= 1.25, cap = p.nomes.capitao ?? "capitão", fora = !p.souCasa && !p.copa?.neutro;
  const pools: Record<number, string[]> = {
    0: grande ? ["O estádio inteiro de pé, gritando o seu nome.", `${tec} corre até a beira do campo e vibra com o punho fechado.`, "Arrepio na arquibancada. Isso é jogo grande!"] : fora ? ["Até a torcida rival ficou em silêncio.", `${tec} aplaude na beira do campo.`, "Os companheiros vêm te abraçar."] : ["A torcida canta o seu nome.", `${tec} aplaude na beira do campo.`, "Os companheiros vêm te abraçar."],
    1: ["Aplausos da arquibancada.", `${tec} faz sinal de positivo.`, `O ${cap} bate palmas para você.`],
    3: ["Um murmúrio na arquibancada.", `${tec} cruza os braços na beira do campo.`, `O ${cap} pede calma com as mãos.`],
    4: fora ? [`A torcida do ${p.nomes.adv} faz a festa.`, `${tec} chuta a garrafinha na beira do campo.`, "Você ouve o estádio inteiro rindo."] : ["Vaias da própria torcida.", `${tec} chuta a garrafinha na beira do campo.`, "A torcida perde a paciência com você."],
  };
  const l = pools[r.nivel];
  return l ? `<span class="reacao">${esc(l[(d.min + d.situacao.length + r.nivel) % l.length])}</span>` : undefined;
}
/** Reação a um gol que não é do jogador (o do time, ou o sofrido em jogo grande). */
/** Replay do seu gol: meio campo de ataque, você corre, a bola faz o caminho do lance e estufa a rede. */
let nReplay = 0, replayPendente: number | undefined;
function replayGol(item: ItemFila): string {
  if (!partida) return "";
  const t = (item.texto ?? item.html ?? "").toLowerCase(), k = ++nReplay, h = (item.min * 37 + placar[0] * 11 + placar[1] * 7) % 100;
  const [m1, m2] = cores(partida.souCasa ? partida.casa : partida.fora), [a1] = cores(partida.souCasa ? partida.fora : partida.casa);
  const canto = 50 + (h % 2 ? 12 : -12) + ((h >> 2) % 5) - 2, golY = canto, glY = canto > 60 ? 50 : 70;
  const tipo = /pênalti|penalti/.test(t) ? "pen" : /falta/.test(t) ? "falta" : /escanteio|cabeç|cabeca|cruz/.test(t) ? "cab" : /contra-ataque|cara a cara|sozinho/.test(t) ? "contra" : "chute";
  const ini: [number, number] = tipo === "pen" ? [268, 60] : tipo === "falta" ? [236, 40 + (h % 40)] : tipo === "cab" ? [272, 56] : tipo === "contra" ? [200, 50 + (h % 20)] : [244, 34 + (h % 52)];
  const corrida: [number, number] = tipo === "contra" ? [256, ini[1] + (60 - ini[1]) * 0.6] : tipo === "pen" || tipo === "falta" ? [ini[0] - 6, ini[1] + 2] : ini;
  const chuteDe: [number, number] = tipo === "contra" ? corrida : ini;
  const ctrl = tipo === "falta" ? `${(chuteDe[0] + 296) / 2} ${Math.min(chuteDe[1], golY) - 26}` : `${(chuteDe[0] + 296) / 2} ${(chuteDe[1] + golY) / 2 - 4}`;
  const bolaPath = tipo === "cab" ? `M296 8 Q282 20 ${chuteDe[0]} ${chuteDe[1] - 4} Q${(chuteDe[0] + 296) / 2} ${golY - 2} 296 ${golY}` : `M${chuteDe[0] + 4} ${chuteDe[1]} Q${ctrl} 296 ${golY}`;
  const durCorr = tipo === "contra" ? 0.9 : tipo === "cab" ? 0.7 : 0.5, durBola = tipo === "cab" ? 1.3 : 0.8, ini2 = durCorr;
  const barreira = tipo === "falta" ? [0, 1, 2, 3].map((i) => `<circle cx="${chuteDe[0] + 14}" cy="${chuteDe[1] - 6 + i * 5.5 + (golY > chuteDe[1] ? 6 : -6)}" r="3" fill="${a1}" stroke="#fff" stroke-width=".8"/>`).join("") : "";
  const zag = tipo === "pen" ? "" : `<circle cx="${(chuteDe[0] + 296) / 2 + 4}" cy="${(chuteDe[1] + golY) / 2 + 9}" r="3.4" fill="${a1}" stroke="#fff" stroke-width=".8"/><circle cx="${chuteDe[0] + 12}" cy="${chuteDe[1] - 10}" r="3.4" fill="${a1}" stroke="#fff" stroke-width=".8"/>`;
  const fim = ini2 + durBola;
  return `<span class="replay" data-replay="${k}"><svg viewBox="170 0 134 120" role="img" aria-label="Replay do gol">
    <rect x="170" y="0" width="134" height="120" fill="#1d5c36"/>${[0, 1, 2, 3].map((i) => `<rect x="${178 + i * 30}" y="0" width="15" height="120" fill="#20663c"/>`).join("")}
    <g fill="none" stroke="#ffffff80" stroke-width="1"><rect x="240" y="26" width="60" height="68"/><rect x="282" y="44" width="18" height="32"/><path d="M240 46 Q226 60 240 74"/><line x1="170" y1="0" x2="170" y2="120"/></g>
    <circle cx="268" cy="60" r="1.2" fill="#ffffffaa"/>
    <g class="rede"><rect x="298" y="46" width="6" height="28" fill="#ffffff22" stroke="#fff" stroke-width=".8"/><path d="M298 50 H304 M298 54 H304 M298 58 H304 M298 62 H304 M298 66 H304 M298 70 H304" stroke="#ffffff55" stroke-width=".5"/>
      <animateTransform attributeName="transform" type="translate" values="0 0;2.5 0;0 0" dur=".35s" begin="${fim.toFixed(2)}s" fill="freeze"/></g>
    ${barreira}${zag}
    <circle r="3.6" fill="${a1 === "#FFFFFF" ? "#DDD" : a1}" stroke="#111" stroke-width=".8" cx="288" cy="60"><animate attributeName="cy" values="60;60;${glY}" keyTimes="0;.55;1" dur="${fim.toFixed(2)}s" fill="freeze"/></circle>
    <g><circle r="4.4" fill="${m1}" stroke="${m2 ?? "#fff"}" stroke-width="1.1"/><circle r="6.4" fill="none" stroke="#E3B341" stroke-width="1"/>
      <animateMotion path="M${tipo === "contra" ? ini[0] - 18 : ini[0] - 12} ${ini[1] + 3} L${corrida[0]} ${corrida[1]}" dur="${durCorr}s" fill="freeze"/></g>
    <circle r="2.4" fill="#fff" stroke="#111" stroke-width=".6" cx="0" cy="0" opacity="0"><set attributeName="opacity" to="1" begin="0s"/><animateMotion path="M${tipo === "cab" ? "296 8" : `${ini[0] - 8} ${ini[1] + 3}`} L${tipo === "cab" ? "296 8" : `${chuteDe[0] + 4} ${chuteDe[1]}`}" dur="${durCorr}s" fill="freeze"/><animateMotion path="${bolaPath}" begin="${ini2}s" dur="${durBola}s" fill="freeze" calcMode="spline" keySplines=".2 .6 .4 1" keyTimes="0;1"/></circle>
    <text x="237" y="114" text-anchor="middle" font-size="12" font-weight="900" fill="#E3B341" opacity="0" letter-spacing="1">GOL!<set attributeName="opacity" to="1" begin="${fim.toFixed(2)}s"/></text>
  </svg><button class="rever" data-acao="rever-gol" data-k="${k}">↻ Rever</button></span>`;
}
/** Gol dele: a torcida canta o nome, o apelido que deu a ele ou a música (se já tiver). Fora de casa, só a torcida que viajou. */
function cantoDaTorcida(): string {
  if (!save || !partida || save.carreira.formacao || save.carreira.fase) return "";
  const c = save.carreira, tv = c.torcidaViva?.[c.clubeId], ap = save.jogador.apelido, casa = partida.souCasa;
  const n = (placar[0] + placar[1] + minutoAtual) % 4;
  const linha = tv?.musica && n < 2 ? `A arquibancada canta: "${tv.musica.versos.slice(0, 2).join(", ")}…"`
    : tv?.apelido && n < 3 ? `"${tv.apelido}! ${tv.apelido}!" ${casa ? "ecoa pelo estádio inteiro" : "grita o canto da torcida que viajou"}.`
    : (c.torcida ?? 50) >= 70 ? `${casa ? "O estádio" : "A torcida visitante"} grita: "${ap}! ${ap}!"` : "";
  return linha ? ` <span class="reacao canto">🎶 ${esc(linha)}</span>` : "";
}
function reacaoGol(lado: "casa" | "fora"): string | undefined {
  const p = partida!, meu = (lado === "casa") === p.souCasa, grande = (p.clima?.peso ?? 1) >= 1.25;
  if (!grande) return;
  const l = meu ? ["A arquibancada treme.", "Abraço coletivo perto da bandeirinha.", "O banco inteiro invade o campo para comemorar."] : ["Silêncio no estádio.", "A torcida rival explode.", "Mãos na cabeça por todo lado."];
  return `<span class="reacao">${esc(l[(placar[0] * 3 + placar[1] + minutoAtual) % l.length])}</span>`;
}

// ------------------------------------------------------------------ pênaltis (mata-mata empatado no agregado)
function precisaDisputa(): boolean {
  const p = partida!, i = meuIdx(), ag = agregado() ?? [placar[0], placar[1]];
  return !!p.copa?.mataMata && ag[i] === ag[1 - i];
}
function iniciarDisputa() {
  const p = partida!, d = disputaDePenaltis(save!, p);
  pen = { d, vez: 0, cob: [], bm: 0, ba: 0, slot: 0 };
  atualizarPlacar();
  const apto = !expulso && p.entrada <= 90 && Math.min(90, p.saida) >= 90;
  const el = document.createElement("div"); el.className = "disputa"; el.id = "disputa";
  el.innerHTML = `<p class="rotulo" style="color:var(--ouro)">Disputa de pênaltis</p><h2>${esc(p.nomes.meu)} <span id="penPlacar">0 × 0</span> ${esc(p.nomes.adv)}</h2><div class="pen-bolas" id="penBolas"></div>
    ${apto ? `<p class="sub" style="font-size:15px;color:var(--giz)">O técnico olha para o grupo: quem bate?</p><div class="ops" id="penEscolha"><button data-pen="1"><span>Eu bato o primeiro</span><small>›</small></button><button data-pen="5"><span>Eu bato o quinto, o decisivo</span><small>›</small></button><button data-pen="0"><span>Deixar para os outros</span><small>›</small></button></div>` : `<p class="sub">Você já não está em campo. Só resta assistir.</p>`}`;
  $("lances").appendChild(el); el.scrollIntoView({ behavior: "smooth", block: "end" });
  if (apto) $("rodapeJogo").innerHTML = `<p class="sub" style="text-align:center">Escolha uma opção.</p>`;
  else { $("rodapeJogo").innerHTML = ""; timer = window.setTimeout(proximaCobranca, 900); }
}
function escolherSlot(n: number) {
  if (!pen) return;
  pen.slot = n;
  $("penEscolha").outerHTML = `<p class="sub">${n === 1 ? "Você vai abrir a série." : n === 5 ? "A quinta cobrança é sua." : "Você assiste do meio de campo, abraçado aos companheiros."}</p>`;
  timer = window.setTimeout(proximaCobranca, 700);
}
function bolasDisputa() {
  const c = pen!.cob, l = (meu: boolean) => c.filter((x) => x.meu === meu).map((x) => `<i class="${x.ok ? "ok" : "erro"}"></i>`).join("");
  $("penBolas").innerHTML = `<div><small>${esc(partida!.nomes.meu)}</small>${l(true)}</div><div><small>${esc(partida!.nomes.adv)}</small>${l(false)}</div>`;
  const pl = placarDisputa(c); $("penPlacar").textContent = `${pl.meu} × ${pl.adv}`;
}
function proximaCobranca() {
  if (!pen || !partida) return;
  const p = partida, st = placarDisputa(pen.cob);
  if (st.fim) {
    pen.venceu = st.venceu;
    if (pen.slot && !pen.bateu) adicionarLance(120, "A disputa acabou antes da sua vez.", "reacao");
    adicionarLance(120, `<b>${st.venceu ? `${esc(p.nomes.meu)} vence nos pênaltis, ${st.meu} × ${st.adv}!` : `${esc(p.nomes.adv)} vence nos pênaltis, ${st.adv} × ${st.meu}.`}</b>`, st.venceu ? "gol" : "tenso");
    posApito();
    if (fila.length) timer = window.setTimeout(avancar, 1200); else $("rodapeJogo").innerHTML = botaoFimJogo();
    return;
  }
  const minhaVez = (pen.vez % 2 === 0) === pen.d.meuPrimeiro;
  if (minhaVez && pen.slot && pen.bm + 1 === pen.slot && !pen.bateu) {
    pen.bateu = true;
    mostrarDecisao(decisaoDisputa(save!, p));
    return;
  }
  let ok: boolean, txt: string;
  const fal = ["bate e o {g} defende.", "manda na trave.", "chuta por cima.", "bate fraco e o {g} segura."];
  if (minhaVez) { const nome = pen.d.batMeu[pen.bm % pen.d.batMeu.length]; ok = pen.d.meu[pen.bm]; txt = ok ? `${nome} converte.` : `${nome} ${fal[pen.bm % 4].replace("{g}", p.nomes.gol)}`; pen.bm++; }
  else { const nome = pen.d.batAdv[pen.ba % pen.d.batAdv.length]; ok = pen.d.adv[pen.ba]; txt = ok ? `${nome} converte.` : `${nome} ${fal[(pen.ba + 1) % 4].replace("{g}", p.nomes.goleiro)}`; pen.ba++; }
  pen.cob.push({ meu: minhaVez, ok }); pen.vez++;
  adicionarLance(120, `${ok ? "⚽" : "✖"} ${esc(txt)}`, minhaVez ? (ok ? "" : "contra") : ok ? "contra" : "");
  bolasDisputa();
  timer = window.setTimeout(proximaCobranca, 1000);
}

/** Na primeira vez que o jogador marca no jogo, ele escolhe como comemorar. */
function abrirComemoracao(min: number) {
  if (comemorou || expulso) return;
  comemorou = true;
  fila.unshift({ min, decisao: decisaoComemoracao(save!, partida!, min) });
}

/** Diagrama do lance: você, o goleiro, o zagueiro e o companheiro, com uma seta numerada para cada opção. */
type TipoSeta = "gol" | "passe" | "drible" | "defesa" | "outro";
function tipoDaOpcao(teste: Record<string, number> | undefined, rotulo: string): TipoSeta {
  const t = teste ?? {}, top = Object.entries(t).sort((a, b) => b[1] - a[1])[0]?.[0];
  // primeiro o verbo da opção; só sem verbo conhecido vale o atributo principal do teste
  if (/chut|bat|finaliz|cabece|encher|cobrar|colocad|cavadinha|mergulh|encobr|bicicleta|voleio/i.test(rotulo)) return "gol";
  if (/pass|toc|rol|cruz|lanç|enfi|abr|tabel|escor|ajeit|deix|servir|ger/i.test(rotulo)) return "passe";
  if (/dribl|conduz|arranc|corte|caneta|chapéu|pedalada|avanç|corrida/i.test(rotulo)) return "drible";
  if (/desarm|carrinho|marc|cobertura|antecip|bote|afast/i.test(rotulo)) return "defesa";
  if (top === "FIN" || top === "CAB") return "gol";
  if (top === "PAS" || top === "VIS" || top === "CRU") return "passe";
  if (top === "DRI" || top === "VEL") return "drible";
  if (top === "MAR" || top === "POS") return "defesa";
  return "outro";
}
/** Cenas do campo: onde o jogador está e onde ficam os alvos de cada tipo de opção (ataque para a direita, coords 300x120). */
type Cena = "escanteio" | "falta" | "penalti" | "ponta" | "contra" | "area" | "meio" | "goleiro" | "geral";
interface CenaCampo { rotulo: string; eu: [number, number]; bola?: [number, number]; passe: [number, number]; drible: [number, number]; defesa: [number, number]; adversarios?: [number, number][] }
const CENAS: Record<Cena, CenaCampo> = {
  escanteio: { rotulo: "Escanteio", eu: [292, 10], bola: [292, 8], passe: [238, 42], drible: [262, 26], defesa: [246, 58], adversarios: [[262, 46], [268, 56], [276, 70]] },
  falta: { rotulo: "Falta", eu: [258, 62], bola: [258, 62], passe: [236, 98], drible: [246, 24], defesa: [232, 66], adversarios: [[238, 50], [238, 58], [238, 66], [238, 74]] },
  penalti: { rotulo: "Pênalti", eu: [268, 60], bola: [268, 60], passe: [256, 96], drible: [262, 26], defesa: [246, 62] },
  ponta: { rotulo: "Pela ponta", eu: [236, 14], passe: [256, 44], drible: [258, 18], defesa: [218, 24], adversarios: [[252, 20]] },
  contra: { rotulo: "Contra-ataque", eu: [226, 60], passe: [262, 30], drible: [256, 62], defesa: [206, 66], adversarios: [[262, 50], [262, 72]] },
  area: { rotulo: "Na área", eu: [250, 62], passe: [236, 30], drible: [264, 50], defesa: [226, 62], adversarios: [[262, 50], [262, 74]] },
  meio: { rotulo: "Meio-campo", eu: [160, 62], passe: [212, 96], drible: [186, 24], defesa: [148, 62], adversarios: [[172, 52]] },
  goleiro: { rotulo: "Gol vazio", eu: [210, 60], passe: [250, 36], drible: [236, 80], defesa: [198, 60] },
  geral: { rotulo: "Lance", eu: [165, 62], passe: [222, 98], drible: [248, 30], defesa: [168, 58] },
};
/** A cena do lance sai do título e do texto da situação (e do id, quando ele já diz tudo). */
function cenaDe(d: Decisao): Cena {
  const t = `${d.titulo} ${d.texto}`.toLowerCase(), id = d.situacao;
  if (/escanteio/.test(t)) return "escanteio";
  if (/pênalti|penalti/.test(t)) return "penalti";
  if (/juiz|capitão|torcida|provoca|chuv|chov|encharc|molhad|gramado|bola não para|camisa|dividida|pancada/.test(t) && !/falta frontal/.test(t)) return "meio";
  if (/falta (frontal|na meia|batida|na barreira|a \d+)/.test(t)) return "falta";
  if (id === "goleiroFora" || /goleiro (saiu|adiantado|fora)|gol vazio|fora da meta/.test(t)) return "goleiro";
  if (/contra-ataque|dois contra|cara a cara|sozinho/.test(t) || id === "contraAtaqueDois") return "contra";
  if (/ponta|cruzamento|lateral|subida|linha de fundo/.test(t) || id === "cruzamentoPonta" || id === "lateralSobe") return "ponta";
  if (/área|zagueiro|cabeça|marcação na|subir/.test(t) || id === "zagueiroNaArea") return "area";
  if (/meio|volante|intermediária|roubo|pressão/.test(t) || id === "rouboNoMeio" || id === "volanteSobrecarregado") return "meio";
  return "geral";
}
function diagramaLance(d: Decisao): string {
  const sit = SITUACAO[d.situacao];
  if (!sit || sit.momento) return "";
  const tipos = d.opcoes.map((o) => tipoDaOpcao(sit.opcoes.find((x) => x.id === o.id)?.teste as Record<string, number> | undefined, o.rotulo));
  if (tipos.every((t) => t === "outro")) return "";
  const cena = cenaDe(d), C = CENAS[cena];
  // defender: o campo espelha, e o seu time ataca para a esquerda
  const defesa = tipos.filter((t) => t === "defesa").length > tipos.length / 2 && cena !== "escanteio" && cena !== "falta" && cena !== "penalti";
  const X = (x: number) => (defesa ? 300 - x : x);
  const [m1] = cores(partida!.souCasa ? partida!.casa : partida!.fora), [a1] = cores(partida!.souCasa ? partida!.fora : partida!.casa);
  const eu: [number, number] = [X(C.eu[0]), C.eu[1]], gol: [number, number] = [X(288), 60];
  const seta = (t: TipoSeta, k: number) => {
    const [x, y] = eu, n = k + 1, iguais = tipos.filter((u) => u === t).length, j = tipos.slice(0, k).filter((u) => u === t).length, off = (j - (iguais - 1) / 2) * 16;
    const alvo: [number, number] =
      t === "gol" ? [gol[0], 60 + off] :
      t === "passe" ? [X(C.passe[0]) + off * 0.3, C.passe[1]] :
      t === "drible" ? [X(C.drible[0]), C.drible[1] + off] :
      t === "defesa" ? [X(C.defesa[0]), C.defesa[1] + off] :
      [x + 20 + off, 16];
    const ctrl: [number, number] = t === "drible" ? [(x + alvo[0]) / 2, Math.min(y, alvo[1]) - 24] : t === "passe" ? [(x + alvo[0]) / 2 + 8, (y + alvo[1]) / 2 + 22] : [(x + alvo[0]) / 2, (y + alvo[1]) / 2 - 10];
    const curva = `M${x} ${y} Q${ctrl[0]} ${ctrl[1]} ${alvo[0]} ${alvo[1]}`;
    const tt = 0.7, lx = (1 - tt) ** 2 * x + 2 * (1 - tt) * tt * ctrl[0] + tt * tt * alvo[0], ly = (1 - tt) ** 2 * y + 2 * (1 - tt) * tt * ctrl[1] + tt * tt * alvo[1];
    const cor = ["#E3B341", "#74D394", "#6FA8DC", "#E58FB1"][k % 4];
    return `<defs><marker id="ponta${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${cor}"/></marker></defs><path d="${curva}" stroke="${cor}" stroke-width="2.4" fill="none" stroke-dasharray="${t === "outro" ? "4 4" : "0"}" marker-end="url(#ponta${k})"/>
      <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="7.5" fill="${cor}" stroke="#0008" stroke-width="1"/><text x="${lx.toFixed(1)}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#111">${n}</text>`;
  };
  const jog = (x: number, y: number, cor: string, txt = "") => `<circle cx="${x}" cy="${y}" r="7" fill="${cor}" stroke="#fff" stroke-width="1.4"/>${txt ? `<text x="${x}" y="${y + 3}" text-anchor="middle" font-size="7.5" font-weight="900" fill="${luzCor(cor) > 0.6 ? "#111" : "#fff"}">${txt}</text>` : ""}`;
  // o campo: a área, a pequena área, a marca do pênalti e o gol que está sendo atacado (ou defendido)
  const campo = `<g fill="none" stroke="#ffffff88" stroke-width="1.2"><rect x="${Math.min(X(240), X(300))}" y="28" width="60" height="64"/><rect x="${Math.min(X(282), X(300))}" y="44" width="18" height="32"/>${cena === "escanteio" ? `<path d="M${X(286)} 8 A6 6 0 0 ${defesa ? 1 : 0} ${X(292)} 14"/>` : ""}</g>
    <circle cx="${X(268)}" cy="60" r="1.6" fill="#ffffffaa"/><rect x="${Math.min(X(290), X(294))}" y="49" width="4" height="22" fill="#fff"/>`;
  const adv = (C.adversarios ?? []).map(([x, y]) => jog(X(x), y, a1)).join("");
  return `<svg class="diagrama-lance" viewBox="0 0 300 120" aria-hidden="true"><rect width="300" height="120" rx="8" fill="#2A6E3F"/>${campo}
    <text x="8" y="14" font-size="9" font-weight="800" fill="#ffffffcc">${C.rotulo}</text>
    ${adv}${C.bola ? `<circle cx="${X(C.bola[0])}" cy="${C.bola[1]}" r="3.6" fill="#fff" stroke="#111" stroke-width=".8"/>` : ""}
    ${tipos.map(seta).join("")}${jog(eu[0], eu[1], m1, esc(save!.jogador.numero))}</svg>`;
}
function mostrarDecisao(d: Decisao) {
  const i = nDec++; decisoesAbertas[i] = d;
  const el = document.createElement("div"); el.className = "decisao atual"; el.id = `dec${i}`;
  const pos = SITUACAO[d.situacao]?.momento === "pos";
  const diag = diagramaLance(d);
  el.innerHTML = `<p class="rotulo" style="color:var(--ouro)">${pos ? "Depois do jogo" : `${d.min}' · Sua decisão`}</p><h2>${esc(d.titulo)}</h2>${diag}<p class="sub" style="font-size:15px;color:var(--giz)">${esc(d.texto)}</p>${d.leitura ? `<p class="leitura">🧐 ${esc(d.leitura.texto)}</p>` : ""}${d.grande ? `<p class="lance-grande">Jogo grande: esta decisão pesa mais</p>` : ""}
    <div class="ops">${d.opcoes.map((o, k) => `<button data-decidir="${i}" data-op="${o.id}">${diag ? `<i class="num-op n${k % 4}">${k + 1}</i>` : ""}<span>${esc(o.rotulo)}</span><small>›</small></button>`).join("")}</div>`;
  // na hora de decidir, o campinho ao vivo sai de cena e o placar encolhe: o diagrama do lance é que mostra o campo
  $("telaJogo").classList.add("decidindo");
  $("lances").appendChild(el); requestAnimationFrame(() => el.scrollIntoView({ block: "end" }));
  $("rodapeJogo").innerHTML = `<p class="sub" style="text-align:center">Escolha uma opção.</p>`;
}

function decidir(i: number, op: string) {
  const p = partida!, d = decisoesAbertas[i];
  if (!d) return;
  delete decisoesAbertas[i];
  const r = resolverDecisao(save!, p, d, op);
  const el = $(`dec${i}`);
  if (d.situacao === "disputaPenaltis" && pen) {
    // a sua cobrança: entra nos pênaltis, não no placar do jogo
    const ok = r.nivel <= 1;
    pen.converteu = ok;
    el.querySelector(".ops")!.innerHTML = `<div class="resultado n${ok ? 0 : 4}">${esc(r.texto)}</div>`;
    pen.cob.push({ meu: true, ok }); pen.bm++; pen.vez++;
    bolasDisputa();
    $("rodapeJogo").innerHTML = "";
    timer = window.setTimeout(proximaCobranca, 1400);
    return;
  }
  resultados.push(r);
  const opDef = SITUACAO[d.situacao]?.opcoes.find((x) => x.id === op);
  if (opDef && !r.golPro && tipoDaOpcao(opDef.teste as Record<string, number>, opDef.rotulo) === "gol") chutesJogo.push({ min: d.min, lado: meuIdx(), xg: xgDoChute(r.nivel), alvo: r.nivel <= 2 });
  // as suas decisões também contam: cartão, escanteio que você bate e falta que o adversário comete
  const cena = cenaDe(d);
  if (r.vermelho) eventosJogo.push({ min: d.min, lado: meuIdx(), tipo: "vermelho" });
  else if (r.amarelo) eventosJogo.push({ min: d.min, lado: meuIdx(), tipo: "amarelo" });
  if (cena === "escanteio") eventosJogo.push({ min: d.min, lado: meuIdx(), tipo: "escanteio" });
  if (cena === "falta") eventosJogo.push({ min: d.min, lado: meuIdx() === 0 ? 1 : 0, tipo: "falta" });
  el.querySelector(".ops")!.innerHTML = `<div class="resultado n${r.nivel}">${esc(r.texto)}</div>`;
  const meuLado: "casa" | "fora" = p.souCasa ? "casa" : "fora", outro: "casa" | "fora" = p.souCasa ? "fora" : "casa";
  const novos: ItemFila[] = [];
  if (r.golPro) novos.push({ min: d.min, gol: meuLado, meu: r.meu });
  if (r.golContra) novos.push({ min: d.min, gol: outro });
  if (r.lesao) novos.push({ min: d.min, html: `<span class="contra">${esc(save!.jogador.apelido)} sente uma lesão e pede atendimento.</span>` });
  if (r.amarelo) amarelos++;
  if (r.vermelho || amarelos >= 2) {
    expulso = true;
    novos.push({ min: d.min, html: `<span class="cartao vermelho"></span><span class="contra">${r.vermelho ? "Cartão vermelho direto" : "Segundo amarelo, depois o vermelho"}. ${esc(save!.jogador.apelido)} está expulso.</span>` });
    // fora de campo: some o resto das decisões, a saída por cansaço e o crédito pelos gols que ainda vão sair
    fila = fila.filter((x) => !x.decisao && !x.saida && !x.jogador).map((x) => (x.meu ? { ...x, meu: undefined } : x));
  } else if (r.sai) {
    expulso = true;
    novos.push({ min: d.min, html: `${esc(save!.jogador.apelido)} deixa o campo.` });
    fila = fila.filter((x) => !(x.decisao && SITUACAO[x.decisao.situacao]?.momento !== "pos") && !x.saida && !x.jogador).map((x) => (x.meu ? { ...x, meu: undefined } : x));
  } else if (r.amarelo) novos.push({ min: d.min, html: `<span class="cartao"></span>Cartão amarelo para ${esc(save!.jogador.apelido)}.` });
  const re = reacaoDecisao(r, d);
  if (re && !r.vermelho && !r.sai) novos.push({ min: d.min, html: re, cls: "reacao" });
  fila.unshift(...novos);
  atualizarPlacar();
  // a consequência fica na tela até você continuar: nada de voltar sozinho para o campo
  if (!Object.keys(decisoesAbertas).length) $("rodapeJogo").innerHTML = `<button class="botao grande" data-acao="continuar">Continuar o jogo</button>`;
}

// ------------------------------------------------------------------ fim da semana
let resumoPendente: ResumoSemana | undefined;
function fecharSemana() {
  if (!save) return;
  const r = concluirSemana(pacote, save, plano, partida, resultados);
  partida = undefined; resultados = [];
  if (save.carreira.semana === 0) plano = planoPadrao();
  salvar();
  ($("dlgJogo") as HTMLDialogElement).close();
  // depois do jogo: a tela da rodada (tabela, placares, chave, artilharia); depois o resumo da semana
  if (r.rodada || r.copa) mostrarRodada(r); else mostrarResumo(r);
  render();
}

/** Tela da rodada, logo depois do jogo: placares da rodada, classificação ou chave da copa, artilheiros e assistências. */
function mostrarRodada(r: ResumoSemana) {
  resumoPendente = r;
  const c = save!.carreira, meu = c.clubeId, ligaId = infoLiga(c.ligaId).id;
  const nomeC = (id: string) => infoClube(pacote, id)?.apelido ?? id;
  const linhaJogo = (casa: string, fora: string, a: number, b: number) => `<div class="rr-jogo${casa === meu || fora === meu ? " meu" : ""}"><span>${esc(nomeC(casa))}</span><b>${a} × ${b}</b><span>${esc(nomeC(fora))}</span></div>`;
  const blocos: string[] = [];
  if (r.rodada) {
    blocos.push(`<section class="painel"><p class="rotulo">${esc(infoLiga(c.ligaId).curto)} · Rodada ${r.rodada.rodada + 1}</p>${r.rodada.jogos.map((g) => linhaJogo(g.casa, g.fora, g.a, g.b)).join("")}</section>`);
    // a mesma tabela da aba Tabela: na base, a da categoria do jogador; no profissional, a da liga
    const naBase = c.formacao && !c.fase && c.tabelaBase && c.tabelaBase.t === c.temporada && c.tabelaBase.cat === categoriaBase(save!.jogador.idade) && !c.stats.jogos;
    blocos.push(naBase
      ? `<section class="painel"><p class="rotulo">Classificação · ${esc(infoLiga(c.ligaId).curto)} ${categoriaBase(save!.jogador.idade)}</p>${tabelaCopaHtml(c.tabelaBase!.tabela, meu)}</section>`
      : `<section class="painel"><p class="rotulo">Classificação · ${esc(infoLiga(c.ligaId).curto)}</p>${tabelaCopaHtml(c.tabela, meu)}</section>`);
  }
  if (r.copa) {
    const cid = compPorNome(r.copa.competicao) as CopaId, cp = copasDe(pacote, save!)[cid];
    if (cp) {
      const jogados = cp.jogos.filter((j) => j.gc !== undefined);
      const fase = jogados[jogados.length - 1]?.fase;
      const daFase = jogados.filter((j) => j.fase === fase);
      blocos.push(`<section class="painel"><p class="rotulo">${esc(COPAS[cid].curto)} · ${esc(fase ?? "")}</p>${daFase.map((g) => linhaJogo(g.casa, g.fora, g.gc!, g.gf!)).join("")}</section>`);
      if (Object.values(cp.tabelas).some((t) => t.length)) {
        const grupo = Object.values(cp.tabelas).find((t) => t.some((x) => x.clube === meu)) ?? [];
        blocos.push(`<section class="painel"><p class="rotulo">Classificação · ${esc(COPAS[cid].curto)}</p>${tabelaCopaHtml(grupo, meu)}</section>`);
      } else {
        // mata-mata: a chave, fase por fase, com os jogos já disputados
        const fases = [...new Set(jogados.map((j) => j.fase))];
        blocos.push(`<section class="painel"><p class="rotulo">Chave · ${esc(COPAS[cid].curto)}</p>${fases.map((f) => `<p class="sub" style="margin:8px 0 2px">${esc(f)}</p>${jogados.filter((j) => j.fase === f).map((g) => linhaJogo(g.casa, g.fora, g.gc!, g.gf!)).join("")}`).join("")}</section>`);
      }
    }
  }
  // a mesma artilharia da aba Tabela, com você dentro (em destaque) mesmo fora do top 5
  const artilharia = (tipo: "g" | "a") => rankingComVoce(save!, tipo, 5).map(({ x, pos }) => `<div${x.eu ? ' class="meu"' : ""}><span>${pos}. ${x.eu ? `<b>${esc(x.nome)}</b>` : esc(x.nome)} · ${esc(nomeC(x.clubeId))}</span><b>${x.valor}</b></div>`).join("");
  blocos.unshift(`<section class="painel"><p class="rotulo">Artilheiros</p><div class="rr-lista">${artilharia("g")}</div></section>`, `<section class="painel"><p class="rotulo">Assistências</p><div class="rr-lista">${artilharia("a")}</div></section>`);
  if (r.partida) blocos.unshift(`<section class="painel"><p class="rotulo">Sua atuação</p><div class="rr-lista"><div><span>Nota</span><b>${r.partida.nota.toFixed(1)}</b></div>${r.partida.melhorEmCampo ? `<div><span>Destaque</span><b>★ Melhor em campo</b></div>` : ""}</div></section>`);
  $("telaRodada").innerHTML = `<div class="resumo"><p class="rotulo">${esc(r.rotulo)}</p><h1>Rodada</h1>${blocos.join("")}</div><div class="rodape"><button class="botao grande" data-acao="rodada-ok">Ver o resumo da semana</button></div>`;
  ($("dlgRodada") as HTMLDialogElement).showModal();
}

/** Comemorações em tela inteira: no máximo duas por semana, o resto fica na fila para as próximas. */
let celebradasNaSemana = 0;
function proximaCelebracao(): boolean {
  const f = save?.carreira.celebracoes ?? [];
  if (!save || !f.length || celebradasNaSemana >= 2) return false;
  celebradasNaSemana++;
  $("telaCelebra").innerHTML = celebracaoHtml(f[0], save.jogador.apelido, Math.min(f.length - 1, 2 - celebradasNaSemana));
  const dl = $("dlgCelebra") as HTMLDialogElement; if (!dl.open) dl.showModal();
  return true;
}
function mostrarResumo(r: ResumoSemana) {
  const c = save!.carreira;
  /** Card de partida: escudos e placar, anel da nota, gols e assistências em ícones, minutos em barra. */
  const cardPartida = (p: ResumoPartida, faixa: string) => {
    const jogou = p.minutos > 0;
    return `<section class="painel res-jogo"><p class="rotulo">${faixa}${p.melhorEmCampo ? ` <span class="selo-mvp">★ Melhor em campo</span>` : ""}</p>
      <div class="res-placar">${p.idCasa ? escudo(p.idCasa) : ""}<span class="rp-nome">${esc(p.nomeCasa)}</span><b>${p.golsCasa}<i>×</i>${p.golsFora}</b><span class="rp-nome">${esc(p.nomeFora)}</span>${p.idFora ? escudo(p.idFora) : ""}</div>
      ${p.penaltis ? `<p class="sub" style="text-align:center">${esc(p.penaltis)} venceu nos pênaltis</p>` : ""}
      ${jogou ? `<div class="res-eu">${anelNota(p.nota)}<div class="res-stats"><div class="res-min"><span>⏱ ${p.minutos}'</span><i style="--v:${Math.min(100, (p.minutos / 90) * 100)}%"></i></div>
        <div class="res-ico">${p.gols ? `<span title="gols">${repetir("⚽", p.gols)}</span>` : ""}${p.assist ? `<span title="assistências">${repetir("👟", p.assist)}</span>` : ""}${!p.gols && !p.assist ? `<span class="sub">sem gol nem assistência</span>` : ""}</div></div></div>`
        : `<p class="sub res-nao">🪑 ${p.escalacao && p.escalacao !== "banco" && p.escalacao !== "titular" ? esc(NOME_ESCALACAO[p.escalacao]) : "Não entrou em campo"}</p>`}</section>`;
  };
  const p = r.partida, ligaId = infoLiga(c.ligaId).id;
  const partidaHtml = p ? cardPartida(p, faixaComp(p.competicao ? compPorNome(p.competicao) : p.tipo === "base" ? "BASE" : ligaId, p.tipo === "base" ? "Jogo da base" : esc(p.competicao ?? infoLiga(c.ligaId).curto)))
    : `<section class="painel res-semjogo"><span class="rs-ico">${r.escalacao === "lesionado" ? "🩹" : r.escalacao === "suspenso" ? "🟥" : r.escalacao === "semJogo" ? "🏋️" : "🪑"}</span><div><p class="rotulo">${esc(r.rotulo)}</p><b>${esc(NOME_ESCALACAO[r.escalacao])}</b>${r.escalacao === "semJogo" ? `<small>Semana de treinos</small>` : ""}</div></section>`;
  const q = r.copa, copaHtml = q ? cardPartida(q, faixaComp(compPorNome(q.competicao), `Quarta · ${esc(q.competicao ?? "Copa")}${q.rotulo ? ` · ${esc(q.rotulo)}` : ""}`)) : "";
  const ft = r.fimDeTemporada;
  const fim = ft ? `<section class="painel res-fim"><p class="rotulo">Fim da temporada ${ft.ano}</p><div class="res-fim-topo"><span class="rf-pos">${ft.titulo ? "🏆" : `${ft.posicao}º`}</span><div><h2 style="margin:0">${esc(ft.clube)}</h2><small class="sub">${ft.titulo ? "Campeão!" : `${ft.posicao}º lugar`}</small></div></div>
      <div class="cartas-num">${[["Jogos", ft.jogos, "🏟️"], ["Gols", ft.gols, "⚽"], ["Assist.", ft.assist, "👟"], ["OVR", ft.ovr, "📈"]].map(([n, v, i]) => `<div class="carta-num"><span>${i}</span><b>${v}</b><small>${n}</small></div>`).join("")}</div>
      ${[ft.estadual, ft.copa, ...(ft.extras ?? [])].filter(Boolean).map((k) => `<p class="res-copa">${faixaComp(k!.id, esc(COPAS[k!.id].curto))}<span>${k!.jogos} j · ${k!.gols} g · ${esc(k!.fase ?? "")}</span></p>`).join("")}
      ${ft.premios?.length ? `<div class="res-premios">${ft.premios.map((x) => `<span>🏆 ${esc(x)}</span>`).join("")}</div>` : ""}
      <button class="botao" style="width:100%;margin-top:10px" data-retro="${ft.ano}">Ver a retrospectiva de ${ft.ano}</button></section>` : "";
  const blocos = [
    blocoDelta("❤️", "Moral", r.moral[0], r.moral[1]), blocoDelta("🔋", "Cansaço", r.cansaco[0], r.cansaco[1], undefined, true), blocoDelta("⭐", "Fama", r.fama[0], r.fama[1]),
    ...(r.seguidores ? [blocoDelta("📱", "Seguidores", r.seguidores[0], r.seguidores[1], compacto)] : []),
    ...(r.saldo ? [blocoDelta("💰", "Saldo", r.saldo[0], r.saldo[1], dinheiroCurto)] : []),
    ...(r.relTecnico && !c.fase ? [blocoDelta("📋", "Técnico", r.relTecnico[0], r.relTecnico[1])] : []),
    ...(r.torcida && !c.formacao && !c.fase ? [blocoDelta("📣", "Torcida", r.torcida[0], r.torcida[1])] : []),
    ...(r.posicaoTabela && !ft && c.semana > SEMANAS_PRE ? [`<div class="bloco-delta"><span class="bd-ico">🏟️</span><b>${r.posicaoTabela}º</b><small>Na tabela</small><i>${esc(infoLiga(c.ligaId).curto)}</i></div>`] : []),
  ].join("");
  const maxG = Math.max(0.01, ...r.ganhos.map(([, v]) => Math.abs(v)));
  const evo = `<section class="painel res-evo"><div class="res-ovr"><span class="rotulo">OVR</span><b>${Math.round(r.ovrDepois)}</b><i class="${r.ovrDepois - r.ovrAntes > 0.005 ? "pos" : ""}">${sinal(r.ovrDepois - r.ovrAntes, 2)}</i></div>
    <div class="res-ganhos">${r.ganhos.map(([a, v]) => `<div><span>${NOME_AT[a]}</span><i style="--v:${Math.max(4, (Math.abs(v) / maxG) * 100)}%" class="${v > 0 ? "pos" : v < 0 ? "neg" : ""}"></i><b>${sinal(v, 2)}</b></div>`).join("")}</div></section>`;
  const eventos = r.eventos.filter((e) => !/seguidores nas redes/.test(e));
  $("telaResumo").innerHTML = `<div class="resumo"><p class="rotulo">${esc(r.rotulo)}</p><h1>Resumo da semana</h1>${cartoesEventos(eventos, "premios")}${copaHtml}${partidaHtml}${fim}${ft && c.premiosLiga ? `<section class="painel">${premiosLigaHtml(save!)}</section>` : ""}${ft && c.premiosMundo ? `<section class="painel">${premiosMundoHtml(save!)}</section>` : ""}
    <div class="blocos-delta">${blocos}</div>
    ${r.dinheiro ? `<div class="res-dinheiro"><span>💵 Salário <b class="pos">+${dinheiroCurto(r.dinheiro.salario)}</b></span>${r.dinheiro.aluguel ? `<span>🏠 Aluguel <b class="neg">−${dinheiroCurto(r.dinheiro.aluguel)}</b></span>` : ""}${r.dinheiro.gastos ? `<span>🛒 Gastos <b class="neg">−${dinheiroCurto(r.dinheiro.gastos)}</b></span>` : ""}</div>` : ""}
    ${r.jornais ? `<section class="painel jornais"><p class="rotulo">📰 A imprensa</p>${r.jornais.map((x) => `<div class="jornal-l"><b class="jn ${x.nota >= 7 ? "pos" : x.nota < 5.5 ? "neg" : ""}">${x.nota.toFixed(1).replace(".", ",")}</b><div><span>${esc(x.veiculo)}</span><p>${esc(x.frase)}</p></div></div>`).join("")}</section>` : ""}
    ${r.posts?.length ? `<section class="painel posts-res"><p class="rotulo">📱 Nas redes</p>${r.posts.map((x) => `<div class="post-l"><span>${esc(x.autor)}</span><p>${esc(x.texto)}</p></div>`).join("")}</section>` : ""}
    ${evo}
    ${eventos.length ? cartoesEventos(eventos, "resto") : ""}
    </div><div class="rodape"><button class="botao grande" data-acao="proxima">Próxima semana</button></div>`;
  ($("dlgResumo") as HTMLDialogElement).showModal();
}

// ------------------------------------------------------------------ eventos
document.addEventListener("click", (ev) => {
  const b = (ev.target as Element).closest<HTMLElement>("[data-rvlista],[data-rvano],[data-acao],[data-chat],[data-cena],[data-oca],[data-subvida],[data-parca],[data-afastar],[data-luxo],[data-vender-luxo],[data-hobby],[data-curso],[data-doacao],[data-staff],[data-tratar],[data-operar],[data-emp],[data-decide],[data-franq],[data-emp-pedido],[data-album],[data-ampliar-pag],[data-fechar-fig],[data-abrir-album],[data-fechar-album],[data-abrir-pacote],[data-revelar-pacote],[data-colar-pacote],[data-perfil-clube],[data-fechar-clube],[data-abrir],[data-inv],[data-bolsa],[data-meta],[data-dilema],[data-propneg],[data-assessor],[data-post],[data-pauta],[data-retro],[data-retro-ir],[data-evo],[data-subjog],[data-subimp],[data-filho],[data-nomefilho],[data-subtab],[data-outras],[data-fnot],[data-relabre],[data-assinar],[data-foco],[data-int],[data-dia],[data-aba],[data-decidir],[data-pen],[data-prop],[data-agente],[data-agente-iniciar],[data-agente-resp],[data-ag-abrir],[data-ag-fechar],[data-ag-ord],[data-cons],[data-cons-iniciar],[data-evento],[data-vida],[data-patro],[data-negoc],[data-aumento],[data-vis],[data-ap],[data-abaap],[data-traje],[data-tarea],[data-tat],[data-tat-remover],[data-sair],[data-trofeu],[data-camisa],[data-rel],[data-tpos],[data-pedir-funcao],[data-mudapos],[data-sug],[data-caminho],[data-cidade],[data-convite],[data-num],[data-num-manter],[data-cel],[data-fav],[data-fam],[data-bliga],[data-bclube],[data-curtir],[data-nam],[data-vtab],[data-bbase],[data-hist],[data-irmao],[data-parente],[data-mulher],[data-ex],[data-filhoperf],[data-vmerc],[data-janela],[data-fjanela],[data-vsel],[data-semsub],[data-moeda]");
  if (!b) return;
  const d = b.dataset;
  if (d.agAbrir !== undefined || d.agFechar !== undefined || d.agOrd !== undefined) { agirAgentesDialog(d); return; }
  if (d.bolsa !== undefined) { agirCorretora(d); return; }
  if (d.dilema && save) { decisaoTomada = escolherDilema(pacote, save, d.dilema); salvar(); render(); return; }
  if (d.meta && save) { escolherMeta(pacote, save, d.meta); salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); return; }
  if (d.assinar) {
    const dados = ler<DadosCriacao>(CHAVE_JOGADOR)!;
    dados.aparencia = aparenciaCompat(dados.aparencia);
    dados.caminho = caminhoSel; dados.cidade = caminhoSel === "varzea" ? cidadeSel ?? cidadeDaVarzea(pacote, dados.clube) : undefined;
    const moedaFinal = moedaEscolhida ?? moedaSugerida(caminhoSel);
    definirMoeda(moedaFinal);
    save = novoJogo(pacote, dados, d.assinar); save.moeda = moedaFinal; plano = planoPadrao(); salvar(); render(); window.scrollTo(0, 0);
  } else if (d.moeda) { moedaEscolhida = d.moeda; render(); }
  else if (d.foco) { plano.foco = d.foco as Grupo; salvar(); render(); }
  else if (d.int) { plano.intensidade = d.int as Intensidade; salvar(); render(); }
  else if (d.dia) { plano.acoes[+d.dia] = d.a as Acao; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.oca) { const r = responderOcasiaoJogo(pacote, save!, d.oca, d.op!); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.subvida) { subVida = d.subvida as typeof subVida; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.parca !== undefined && d.funcao !== undefined) { const r = funcaoParcaJogo(save!, d.parca, d.funcao as FuncaoParca | ""); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.afastar) {
    if (afastarCerteza !== d.afastar) afastarCerteza = d.afastar;
    else { afastarCerteza = undefined; const r = afastarParcaJogo(pacote, save!, d.afastar); msgVida = { ok: r.ok, texto: r.msg }; salvar(); }
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.luxo) { const r = comprarLuxoJogo(save!, d.luxo as TipoLuxo); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.venderLuxo) { const r = venderLuxoJogo(save!, d.venderLuxo); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.hobby) { const r = hobbyJogo(save!, d.hobby as Hobby); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.curso !== undefined) { const r = matricularJogo(save!, d.curso as Curso | ""); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.doacao !== undefined) { const r = nivelFundacaoJogo(save!, +d.doacao as 0 | 1 | 2 | 3); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.staff) { const r = equipeJogo(save!, d.staff as Staff, d.on === "1"); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.tratar) { const r = tratarJogo(save!, d.tratar as ParteCorpo); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.operar) {
    if (operarCerteza !== d.operar) operarCerteza = d.operar;
    else { operarCerteza = undefined; const r = operarJogo(save!, d.operar as ParteCorpo); msgJog = { ok: r.ok, texto: r.msg }; salvar(); }
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.decide) { const r = decidirMesJogo(save!, d.decide, d.dop as DecisaoMes); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.franq) { const r = franquiaJogo(pacote, save!, d.franq); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.emp) { const r = agirEmpresaJogo(pacote, save!, d.emp, d.op as AcaoEmpresa); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.abrir) { const r = abrirEmpresaJogo(pacote, save!, d.abrir as TipoEmpresa); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.inv) { const r = aplicarJogo(save!, d.inv as TipoInvest, +d.valor!); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.rvlista) { rvLista = d.rvlista as ListaRevista; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.rvano) { rvAno = d.rvano === "previa" ? "previa" : +d.rvano; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.propneg) { const r = responderPropostaNegocio(pacote, save!, d.propneg === "1"); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.assessor) { const r = assessorJogo(save!, d.assessor === "1"); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.post) { const r = postarJogo(pacote, save!, d.post as TipoPost); msgRel = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.pauta) { const r = responderEntrevistaJogo(pacote, save!, d.pauta); msgRel = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.aba) { aba = d.aba as typeof aba; if (d.aba === "imprensa") { aba = "carreira"; subJogador = "imprensa"; } if (d.ir === "negocios" || d.ir === "saude") subJogador = d.ir; if (d.ir === "redes") subImprensa = "redes"; if (d.ir === "agenda") subVida = "agenda"; render(); window.scrollTo(0, 0); }
  else if (d.negoc && save) { const r = negociarItem(pacote, save, d.negoc, d.item as never); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.aumento && save) { const r = pedirAumento(pacote, save, forma(save.carreira)); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.prop && save) {
    const r = d.op === "aceitar" ? aceitar(pacote, save, d.prop) : d.op === "forcar" ? aceitar(pacote, save, d.prop, true) : d.op === "negociar" ? negociar(pacote, save, d.prop) : recusar(pacote, save, d.prop);
    msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render();
    if (r.ok && (d.op === "aceitar" || d.op === "forcar")) window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (d.agente && save) { ($("dlgAgentes") as HTMLDialogElement).close(); const r = trocarAgente(save, d.agente as TipoAgente); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render(); }
  else if (d.agenteIniciar && save) { ($("dlgAgentes") as HTMLDialogElement).close(); const r = agenteIniciar(save, d.agenteIniciar); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render(); }
  else if (d.agenteResp && save) {
    ($("dlgAgentes") as HTMLDialogElement).close();
    const resp: RespostaAgente = d.agenteResp === "aceitar" ? { tipo: "aceitar" } : d.agenteResp === "recusar" ? { tipo: "recusar" } : { tipo: "contrapor", comissao: +d.com! };
    const r = agenteResponder(save, resp);
    msgMercado = { texto: r.msg, ok: r.status === "fechou" || r.status === "continua" }; salvar(); render();
  }
  else if (d.consIniciar && save) { const r = consultorIniciar(save, d.consIniciar as Especialidade); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render(); }
  else if (d.cons && save) {
    const resp: RespostaConsultor = d.cons === "aceitar" ? { tipo: "aceitar" } : d.cons === "recusar" ? { tipo: "recusar" } : { tipo: "contrapor", oferta: { modelo: d.modelo as Oferta["modelo"], valor: +d.valor! } };
    const r = consultorResponder(save, resp);
    msgMercado = { texto: r.msg, ok: r.status === "fechou" || r.status === "continua" }; salvar(); render();
  }
  else if (d.decidir) decidir(+d.decidir, d.op!);
  else if (d.pen !== undefined) escolherSlot(+d.pen);
  else if (d.patro && save) {
    if (d.patro === "recusar") recusarPatrocinio(save); else { cartazNovo = aceitarPatrocinio(save, d.patro as TipoContrato); if (cartazNovo) figurinhaDePatrocinio(pacote, save, cartazNovo, `pat-${cartazNovo.marca}-${cartazNovo.desde}`); }
    salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.vis && save) {
    const v = visualDe(save.jogador) as unknown as Record<string, unknown>;
    v[d.vis] = d.vis === "corCasual" || d.vis === "corMunhequeira" || d.vis === "corSegundaPele" ? +d.val! : d.vis === "semAcessorioPatro" ? !!d.val : (d.vis === "bonePatro" || d.vis === "blusaoPatro") ? d.val || undefined : d.val;
    // escolher outra roupa do dia a dia tira o blusão de marca
    if (d.vis === "casual") v.blusaoPatro = undefined; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  } else if (d.ap && save) {
    const ap = (save.jogador.aparencia ??= { ...APARENCIA_PADRAO }) as unknown as Record<string, unknown>;
    ap[d.ap] = ["corCabelo", "corAcessorio"].includes(d.ap) ? +d.val! : ["brinco", "brinco2", "corrente"].includes(d.ap) ? d.val === "1" : d.val;
    salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  } else if (d.abaap) { abaAp = d.abaap as typeof abaAp; const y = window.scrollY; render(); window.scrollTo(0, y);
  } else if (d.traje) { trajeVisto = d.traje as "jogo" | "casual"; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.tarea) { areaTat = d.tarea as AreaTatuagem; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if ((d.tat || d.tatRemover) && save) {
    const rv = d.tat ? tatuar(save, areaTat, d.tat) : removerTatuagem(save, d.tatRemover as AreaTatuagem);
    msgVisual = { texto: rv.msg, ok: rv.ok };
    if (rv.ok && d.tat) trajeVisto = tatuagemVisivel(areaTat, visualDe(save.jogador), "jogo") ? "jogo" : "casual";
    salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.camisa && save) { const x = (save.casa.reliquias ?? []).find((r) => r.id === d.camisa); if (x) { $("telaCamisa").innerHTML = camisaDetalheHtml(save, x); ($("dlgCamisa") as HTMLDialogElement).showModal(); } }
  else if (d.trofeu && save) { trofeuAberto = trofeuAberto === d.trofeu ? undefined : d.trofeu; const tela = $("telaPerfil"), y = tela.scrollTop; tela.innerHTML = perfilHtml(save); tela.scrollTop = y; }
  else if ((d.num || d.numManter) && save) {
    const n = d.numManter ? +save.jogador.numero : +d.num!, g = gradeDoClube(pacote, save);
    if (!d.numManter && g[n - 1]?.dono) { numeroVisto = n; const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    const rr = escolherNumero(pacote, save, n); numeroVisto = undefined;
    msgEvento = { titulo: "Camisa", texto: rr.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.caminho) { caminhoSel = d.caminho as Caminho; render(); }
  else if (d.cidade) { cidadeSel = d.cidade; render(); }
  else if (d.convite && save) {
    const rr = d.op === "aceitar" ? aceitarConvite(pacote, save, d.convite) : recusarConvite(pacote, save, d.convite);
    msgConvite = { texto: rr.msg, ok: rr.ok }; salvar(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  else if (d.irmao) abrirIrmao(d.irmao);
  else if (d.parente) abrirParente(d.parente);
  else if (d.mulher) abrirMulher(d.mulher);
  else if (d.ex && save) { const r = agirExJogo(pacote, save, d.ex, d.op as AcaoEx); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.filhoperf !== undefined) abrirFilhoPerfil(Number(d.filhoperf));
  else if (d.hist) abrirHistorico(d.hist);
  else if (d.vsel) { vistaSelecao = d.vsel as typeof vistaSelecao; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.vmerc || d.janela || d.fjanela) {
    if (d.vmerc) vistaMercado = d.vmerc as typeof vistaMercado;
    if (d.janela) janelaVista = d.janela;
    if (d.fjanela) filtroJanela = d.fjanela as typeof filtroJanela;
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.bbase) { buscaBase = d.bbase === "1"; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.retro) abrirRetro(+d.retro);
  else if (d.retroIr !== undefined && retro) { retro.passo = +d.retroIr; $("telaRetro").innerHTML = retroHtml(save!, retro.ano, retro.passo); }
  else if (d.evo) { metricaEvo = d.evo as MetricaEvo; const t = $("telaPerfil"), y = t.scrollTop; t.innerHTML = perfilHtml(save!); t.scrollTop = y; }
  else if (d.subtab || d.outras || d.fnot || d.relabre) {
    if (d.subtab) subTabela = d.subtab as typeof subTabela;
    else if (d.outras) verOutras = !verOutras;
    else if (d.fnot) filtroNoticia = d.fnot as typeof filtroNoticia;
    else relAberto = relAberto === d.relabre ? undefined : d.relabre;
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.semsub) { semanaSub = d.semsub as typeof semanaSub; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.subimp) { subImprensa = d.subimp as typeof subImprensa; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.subjog) { subJogador = d.subjog as typeof subJogador; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.vtab) { vistaTabela = d.vtab as typeof vistaTabela; tabelaEscolhida = true; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.cel) { telaCel = d.cel as typeof telaCel; render(); }
  else if (d.fav && save) { alternarFavorito(relacoesDe(save.carreira), d.fav); salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.fam && save) { const r = agirFamiliaJogo(pacote, save, d.fam, d.op as AcaoFamilia); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.bliga) { buscaLiga = d.bliga; buscaClube = undefined; render(); }
  else if (d.bclube) { buscaClube = d.bclube; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.curtir && save) { const r = curtirPerfil(pacote, save, d.curtir, d.sim === "1"); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.nomefilho !== undefined && save) {
    const i = Number(d.nomefilho), nome = d.livre ? ($(`nomeFilho${i}`) as HTMLInputElement | null)?.value ?? "" : d.nome ?? "";
    const r = nomearFilho(namoroDe(save.carreira), i, nome); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.filho !== undefined && save) { const r = agirFilhoJogo(pacote, save, Number(d.filho), d.op as AcaoFilho); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.nam && save && !d.extra && (d.op === "encontro" || d.op === "convidar" || d.op === "pedirCasamento")) { escolhaNam = escolhaNam?.id === d.nam && escolhaNam.op === d.op ? undefined : { id: d.nam, op: d.op }; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.nam && save) { escolhaNam = undefined; const r = agirNamoroJogo(pacote, save, d.nam, d.op as AcaoNamoro, d.extra); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.chat && save) { const r = responderChatJogo(pacote, save, d.chat, d.estilo!); if (r.msg) msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.cena && save) { const r = responderCenaJogo(save, d.cena, d.op!); msgRel = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.rel && save) {
    const r = agirRelacao(pacote, save, d.rel, d.op as AcaoRel, d.clube); msgRel = { texto: r.msg, ok: r.ok };
    if (d.op === "camisa" && aba !== "pessoas") msgRel = undefined;
    salvar(); const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  else if (d.pedirFuncao && save) { const r = pedirFuncao(save, d.pedirFuncao); msgExtra = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.tpos !== undefined && save) { msgPos = { texto: treinarPosicao(save, (d.tpos || undefined) as never), ok: true }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.mudapos && save) { const r = mudarPosicao(save, d.mudapos as never); msgPos = { texto: r.msg, ok: r.ok }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.sug && save) { msgPos = { texto: responderSugestao(save, d.sug === "sim"), ok: true }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.perfilClube) { abrirPerfilClube(d.perfilClube); }
  else if (d.fecharClube !== undefined) { ($("dlgClube") as HTMLDialogElement).close(); }
  else if (d.ampliarPag !== undefined) { abrirFigAmpliada(+d.ampliarPag, +(d.ampliarK ?? 0)); }
  else if (d.fecharFig !== undefined) { ($("dlgFig") as HTMLDialogElement).close(); }
  else if (d.album !== undefined && save) { const novo = +d.album; direcaoAlbum = albumPag === undefined || albumPag === -1 || novo > albumPag ? 1 : -1; albumPag = novo; desenharAlbum(); }
  else if (d.abrirAlbum !== undefined && save) { albumPag = -1; desenharAlbum(); ($("dlgAlbum") as HTMLDialogElement).showModal(); }
  else if (d.fecharAlbum !== undefined) { ($("dlgAlbum") as HTMLDialogElement).close(); }
  else if (d.abrirPacote !== undefined && save) { pacoteAberto = { ano: +d.abrirPacote, estado: "fechado" }; desenharPacote(); ($("dlgPacote") as HTMLDialogElement).showModal(); }
  else if (d.revelarPacote !== undefined && pacoteAberto && pacoteAberto.estado === "fechado") { pacoteAberto.estado = "rasgando"; desenharPacote(); setTimeout(() => { if (pacoteAberto) { pacoteAberto.estado = "revelado"; desenharPacote(); } }, 750); }
  else if (d.colarPacote !== undefined && save) { const ano = +d.colarPacote; save.carreira.pacotesAbertos = [...(save.carreira.pacotesAbertos ?? []), ano]; salvar(); pacoteAberto = undefined; ($("dlgPacote") as HTMLDialogElement).close(); albumPag = undefined; desenharAlbum(); ($("dlgAlbum") as HTMLDialogElement).showModal(); render(); }
  else if (d.empPedido && save) { const r = pedirEmprestimo(save, d.empPedido === "sim"); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render(); }
  else if (d.sair && save) { const r = pedirParaSair(save, true, d.sair as Destino); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render(); }
  else if (d.evento && save) { msgEvento = resolverEvento(pacote, save, d.evento); salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (d.vida && save) { padraoDe(save.carreira)[d.vida as ItemVida] = +d.nivel!; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else switch (d.acao) {
    case "exemplo": {
      const e: EscolhasCriacao = { nome: "Gabriel Souza", apelido: "Gabi", pais: "BRA", familia: "humilde", formacao: "rua", alturaCm: 176, pe: "esquerdo", posicao: "PON", clubeCoracao: "FLA" };
      gravar(CHAVE_JOGADOR, { resultado: criarJogador(e), aparencia: { ...APARENCIA_PADRAO, cabelo: "cacheado", pele: 4 }, clube: "FLA", perfil: undefined, decisao: null });
      render(); break;
    }
    case "jogar": abrirJogo(); break;
    case "perfil": abrirPerfil(b.dataset.secao); break;
    case "opcoes": verOpcoes = !verOpcoes; render(); window.scrollTo(0, 0); break;
    case "aposentar":
      if (b.dataset.certeza) { const r = anunciarAposentadoria(save!); salvar(); abrirPerfil(); render(); void r; }
      else { b.dataset.certeza = "1"; b.textContent = "Toque de novo para confirmar: é a última temporada"; }
      break;
    case "desistir-aposentadoria": desistirAposentadoria(save!); salvar(); abrirPerfil(); render(); break;
    case "fechar-perfil": ($("dlgPerfil") as HTMLDialogElement).close(); break;
    case "vista-conquista": save!.conquistasNovas = undefined; salvar(); render(); break;
    case "fechar-cadeias": { for (const est of Object.values(save!.carreira.cadeias ?? {})) est.painel = undefined; salvar(); render(); break; }
    case "fechar-cadeia": { const est = save!.carreira.cadeias?.[b.dataset.cad ?? ""]; if (est) est.painel = undefined; salvar(); render(); break; }
    case "vida-toda": { vidaAberta = !vidaAberta; const t = $("telaPerfil"), y = t.scrollTop; t.innerHTML = perfilHtml(save!); t.scrollTop = y; break; }
    case "churrasco": { const r = churrascoJogo(save!); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); break; }
    case "fundacao": { const r = criarFundacaoJogo(pacote, save!); msgVida = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); break; }
    case "fechar-retro": ($("dlgRetro") as HTMLDialogElement).close(); retro = undefined; break;
    case "baixar-save": void baixarSave(); break;
    case "projeto": { const r = escolherProjeto(save!, (b.dataset.proj ?? "") as Projeto | ""); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); break; }
    case "mentor": { const r = pedirMentorJogo(pacote, save!, b.dataset.nome ?? ""); msgJog = { ok: r.ok, texto: r.msg }; salvar(); const y = window.scrollY; render(); window.scrollTo(0, y); break; }
    case "nuvem-carregar": {
      if (save && !b.dataset.certeza && chaveNuvem("car", save.semente) !== b.dataset.chave) { b.dataset.certeza = "1"; b.textContent = "Toque de novo: troca de carreira"; break; }
      b.textContent = "Carregando…";
      void lerDaNuvem(b.dataset.chave ?? "").then((r) => {
        const d = r ? JSON.parse(r.json) as { save?: Save; plano?: Plano; jogador?: unknown } : null;
        if (!d?.save?.carreira) { avisoSave("Não deu para ler esse save da sua conta.", true); return; }
        nuvem.agora();
        gravar(CHAVE_SAVE, d.save); if (d.plano) gravar(CHAVE_PLANO, d.plano); if (d.jogador) gravar(CHAVE_JOGADOR, d.jogador);
        location.reload();
      });
      break;
    }
    case "nuvem-apagar": {
      if (!b.dataset.certeza) { b.dataset.certeza = "1"; b.textContent = "Toque de novo"; break; }
      b.textContent = "Apagando…";
      void apagarDaNuvem(b.dataset.chave ?? "").then((ok) => { avisoSave(ok ? "Carreira apagada da sua conta." : "Não deu para apagar agora.", !ok); preencherListaNuvem(); });
      break;
    }
    case "carregar-save":
      if (save && !b.dataset.certeza) { b.dataset.certeza = "1"; b.textContent = "Toque de novo: substitui a carreira atual"; break; }
      ($("arqSave") as HTMLInputElement).click(); break;
    case "oferecer": if (save) { const r2 = oferecerJogador(save); msgMercado = { texto: r2.msg, ok: r2.ok }; salvar(); render(); } break;
    case "fechar-hist": ($("dlgHist") as HTMLDialogElement).close(); break;
    case "fechar-anuncio": if (save) { save.carreira.anuncioFechado = b.dataset.chave; salvar(); } render(); break;
    case "sair": case "ficar": if (save) { const r = pedirParaSair(save, d.acao === "sair"); msgMercado = { texto: r.msg, ok: r.ok }; salvar(); render(); } break;
    case "pular": if (save) {
      // atalho de teste: o jogo segue no automático (sem mexer no mercado) até abrir a próxima janela com você profissional
      const c = save.carreira;
      let n = 0, saiu = !janelaAberta(c);
      const vida = { familia: 0, filhos: 0, par: 0, outros: 0, amigos: 0 };
      let erro = "";
      while (n < 60) {
        let r: ReturnType<typeof semanaAutomatica>;
        // avisos de família e empresário das semanas que passaram já foram vistos no resumo: fica só o da última
        if (n > 0) for (const est of Object.values(save.carreira.cadeias ?? {})) est.painel = undefined;
        try { r = semanaAutomatica(pacote, save, false); } catch (e) { erro = String((e as Error)?.message ?? e); console.error(e); break; }
        n++;
        for (const k of Object.keys(vida) as (keyof typeof vida)[]) vida[k] += r.vidaAuto?.[k] ?? 0;
        if (save.carreira.encerrada) break;
        const jan = janelaAberta(c);
        if (!jan) saiu = true;
        else if (saiu && save.jogador.idade >= 18 && !c.formacao && (mercadoDe(c).propostas.length || c.semana >= jan.fim)) break;
      }
      plano = planoPadrao(); aba = "mercado"; const feito = [vida.familia && `${vida.familia}× falou com a família`, vida.par && `${vida.par} programas a dois`, vida.filhos && `${vida.filhos}× com os filhos`, vida.outros && `${vida.outros} conversas com casinhos e matches`, vida.amigos && `${vida.amigos} mensagens para amigos`].filter(Boolean);
      msgMercado = erro ? { texto: `A simulação parou depois de ${n} semanas por um erro: ${erro}. Baixe o save (aba Vida) e mande para corrigir.`, ok: false } : { texto: `${n} semanas simuladas.${feito.length ? ` Nesse tempo, você ${feito.join(", ")}.` : ""}`, ok: true }; salvar(); render(); window.scrollTo(0, 0);
    } break;
    case "acelerar": acelerar(); break;
    case "rever-gol": { const r = document.querySelector(`.replay[data-replay="${b.dataset.k}"] svg`); if (r) r.outerHTML = r.outerHTML; break; }
    case "continuar": $("telaJogo").classList.remove("decidindo"); if (replayPendente) { const r = document.querySelector(`.replay[data-replay="${replayPendente}"] svg`); if (r) r.outerHTML = r.outerHTML; replayPendente = undefined; } document.querySelectorAll(".decisao.atual").forEach((x) => x.classList.remove("atual")); $("rodapeJogo").innerHTML = `<button class="botao sec grande" data-acao="acelerar">Pular para o próximo lance</button>`; avancar(); break;
    case "fimjogo": fecharSemana(); break;
    case "fimcopa": fecharJogoDaCopa(); break;
    case "proxima": decisaoTomada = undefined; ($("dlgResumo") as HTMLDialogElement).close(); window.scrollTo(0, 0); celebradasNaSemana = 0; proximaCelebracao(); break;
    case "celebra-ok": {
      if (save && d.id) { celebracaoVista(save, d.id); salvar(); }
      ($("dlgCelebra") as HTMLDialogElement).close();
      if (!proximaCelebracao()) render();
      break;
    }
    case "rodada-ok": { ($("dlgRodada") as HTMLDialogElement).close(); const x = resumoPendente; resumoPendente = undefined; if (x) mostrarResumo(x); break; }
    case "recomecar":
      if (b.dataset.certeza) { if (save) void apagarDaNuvem(chaveNuvem("car", save.semente)); try { localStorage.removeItem(CHAVE_SAVE); localStorage.removeItem(CHAVE_PLANO); } catch { /* ok */ } save = null; render(); }
      else { b.dataset.certeza = "1"; b.textContent = "Toque de novo para apagar tudo"; }
      break;
  }
});
$("dlgJogo").addEventListener("cancel", (ev) => ev.preventDefault());
document.addEventListener("keydown", (ev) => { if ((ev.key === "Enter" || ev.key === " ") && (ev.target as HTMLElement).classList?.contains("card-jogador")) { ev.preventDefault(); abrirPerfil(); } });
$("dlgAgentes").addEventListener("change", (ev) => {
  const t = ev.target as HTMLInputElement | HTMLSelectElement;
  if (t.hasAttribute("data-ag-pais")) agFiltro.pais = t.value;
  else if (t.hasAttribute("data-ag-nivel")) agFiltro.nivelMin = +t.value;
  else if (t.hasAttribute("data-ag-aceita")) agFiltro.soAceitam = (t as HTMLInputElement).checked;
  else return;
  renderAgentesDialog();
});
$("arqSave").addEventListener("change", (ev) => { const i = ev.target as HTMLInputElement, f = i.files?.[0]; if (f) carregarSave(f); i.value = ""; });
void SEMANAS_PRE;
// Se algo quebrar (por exemplo, ao abrir um save antigo), mostra o erro em vez de uma tela vazia ou verde.
const mostrarErro = (e: unknown) => {
  const msg = e instanceof Error ? `${e.message}\n${(e.stack ?? "").split("\n").slice(1, 4).join("\n")}` : String(e);
  let box = document.getElementById("erro-jogo");
  if (!box) { box = document.createElement("div"); box.id = "erro-jogo"; box.style.cssText = "position:fixed;inset:0;z-index:99999;background:#fff;color:#111;padding:18px;overflow:auto;font:13px/1.4 -apple-system,sans-serif"; document.body.appendChild(box); }
  box.innerHTML = `<h3 style="margin:0 0 8px">O jogo parou por um erro</h3><p>Envie este texto para o Leonardo:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:10px;border-radius:8px">${esc(msg)}</pre><p><button onclick="document.getElementById('erro-jogo').remove()">Fechar</button></p>`;
};
window.addEventListener("error", (ev) => mostrarErro(ev.error ?? ev.message));
window.addEventListener("unhandledrejection", (ev) => mostrarErro(ev.reason));
try { render(); } catch (e) { mostrarErro(e); }
// com save: manda uma cópia já na abertura. Carreira da conta só volta quando você escolhe "Carregar" nas opções
// (antes ela voltava sozinha e atropelava uma carreira nova recém-criada).
void (async () => { if (save && (await nuvemDisponivel())) nuvem.agora(); })();

// o "?" abre o Como jogar (na tela inicial, a explicação geral; no jogo, a do modo jogador)
document.addEventListener("click", (ev) => {
  if (!(ev.target as Element).closest("[data-ajuda]")) return;
  if (!save) abrirAjuda("Como jogar", "O básico para começar.", AJUDA_INICIO);
  else abrirAjuda("Como jogar", "A carreira de jogador, semana a semana.", AJUDA_JOGADOR, () => { aba = "semana"; render(); setTimeout(() => tour("jogador", TOUR_JOGADOR), 300); });
});
