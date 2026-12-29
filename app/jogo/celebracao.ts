// Tela inteira de comemoração: recorde, título, prêmio, convocação, marca redonda, música da torcida, braçadeira.
// Uma por vez, logo depois do resumo da semana, com o objeto desenhado (taça, bola, placa, braçadeira...).
import type { Celebracao, IconeCelebracao } from "../../src/jogo";

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const OURO = `<defs><linearGradient id="celOuro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".45" stop-color="#E3B341"/><stop offset="1" stop-color="#8A6414"/></linearGradient>
  <linearGradient id="celPrata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#C9CED6"/><stop offset="1" stop-color="#7C8591"/></linearGradient></defs>`;
const TINTA = `stroke="#241C17" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;

export function objetoCelebracao(ic: IconeCelebracao, c1: string, c2: string): string {
  const svg = (corpo: string) => `<svg viewBox="0 0 160 160" class="celb-svg" aria-hidden="true">${OURO}${corpo}</svg>`;
  switch (ic) {
    case "taca": return svg(`<path d="M50 30h60v22c0 22-13 38-30 40-17-2-30-18-30-40z" fill="url(#celOuro)" ${TINTA}/>
      <path d="M50 38H34c0 18 8 28 20 30M110 38h16c0 18-8 28-20 30" fill="none" ${TINTA}/>
      <path d="M72 92h16l4 20H68z" fill="url(#celOuro)" ${TINTA}/><rect x="56" y="112" width="48" height="18" rx="3" fill="${c1}" ${TINTA}/>
      <rect x="62" y="117" width="36" height="8" rx="2" fill="url(#celOuro)"/><path d="M62 40c2 16 8 28 16 34" stroke="#FFF7D6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`);
    case "bola": return svg(`<circle cx="80" cy="80" r="48" fill="url(#celOuro)" ${TINTA}/>
      <path d="M80 56l20 14-8 24H68l-8-24z" fill="#3A2A10" opacity=".75"/><path d="M80 56V34M100 70l20-8M92 94l12 18M68 94l-12 18M60 70l-20-8" ${TINTA} fill="none"/>
      <path d="M58 52c8-10 22-14 34-10" stroke="#FFF7D6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`);
    case "placa": return svg(`<path d="M30 34h100v76L80 134 30 110z" fill="${c1}" ${TINTA}/><path d="M40 44h80v60L80 122 40 104z" fill="url(#celOuro)" ${TINTA}/>
      <path d="M58 70h44M62 82h36M66 94h28" stroke="#5A3F0C" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="56" r="7" fill="${c2}" ${TINTA}/>`);
    case "selecao": return svg(`<path d="M80 24l46 16v36c0 30-20 50-46 60-26-10-46-30-46-60V40z" fill="${c1}" ${TINTA}/>
      <path d="M80 38l32 11v27c0 22-14 37-32 45-18-8-32-23-32-45V49z" fill="${c2}"/><path d="M80 58l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="url(#celOuro)" ${TINTA}/>`);
    case "musica": return svg(`<path d="M62 112V44l58-14v66" fill="none" ${TINTA} stroke-width="5"/><path d="M62 44l58-14v14L62 58z" fill="url(#celOuro)" ${TINTA}/>
      <ellipse cx="50" cy="112" rx="16" ry="12" fill="url(#celOuro)" ${TINTA}/><ellipse cx="108" cy="98" rx="16" ry="12" fill="url(#celOuro)" ${TINTA}/>
      <path d="M26 60c-6 8-6 18 0 26M134 116c6-6 8-14 6-22" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
    case "bracadeira": return svg(`<path d="M30 58c30-10 70-10 100 0v44c-30-10-70-10-100 0z" fill="${c1}" ${TINTA}/><path d="M30 64c30-10 70-10 100 0M30 96c30-10 70-10 100 0" stroke="url(#celOuro)" stroke-width="4" fill="none"/>
      <circle cx="80" cy="80" r="20" fill="url(#celOuro)" ${TINTA}/><path d="M88 72a10 10 0 1 0 0 16" fill="none" stroke="#3A2A10" stroke-width="6" stroke-linecap="round"/>`);
    case "estrela": return svg(`<path d="M80 22l16 36 38 4-29 26 9 38-34-20-34 20 9-38-29-26 38-4z" fill="url(#celOuro)" ${TINTA}/><path d="M80 44l8 20" stroke="#FFF7D6" stroke-width="5" stroke-linecap="round" opacity=".85"/>`);
    case "chuteira": return svg(`<path d="M28 96c18 0 30-10 40-28l14 6c8 14 28 18 46 20 8 1 12 8 10 16H32c-6 0-8-8-4-14z" fill="url(#celOuro)" ${TINTA}/>
      <path d="M66 74l10 6M60 82l10 6M54 90l10 4" stroke="#3A2A10" stroke-width="3" stroke-linecap="round"/><path d="M40 110v10M62 110v10M86 110v10M110 110v10" ${TINTA}/>
      <path d="M70 66c4-8 6-16 6-26" stroke="${c1}" stroke-width="6" stroke-linecap="round" fill="none"/>`);
  }
}

export function celebracaoHtml(x: Celebracao, apelido: string, faltam: number): string {
  const [c1, c2] = x.cores ?? ["#E3B341", "#FFFFFF"];
  const itens = x.itens?.length ? `<ul class="celb-itens">${x.itens.slice(0, 4).map((i) => `<li>🏆 ${esc(i)}</li>`).join("")}${x.itens.length > 4 ? `<li class="mais">e mais ${x.itens.length - 4}</li>` : ""}</ul>` : "";
  const versos = x.versos?.length ? `<blockquote class="celb-versos">${x.versos.map((v) => `<span>${esc(v)}</span>`).join("")}</blockquote>` : "";
  const confete = Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 6) * 0.25}s;--r:${(i * 53) % 360}deg;--c:${i % 3 === 0 ? c1 : i % 3 === 1 ? "#E3B341" : c2}"></i>`).join("");
  return `<div class="celb" style="--c1:${c1};--c2:${c2}">
    <div class="celb-raios"></div><div class="celb-confete">${confete}</div>
    <p class="celb-selo">${esc(x.selo)}</p>
    <div class="celb-obj">${objetoCelebracao(x.icone, c1, c2)}</div>
    <h1 class="celb-titulo">${esc(x.titulo)}</h1>
    <p class="celb-texto">${esc(x.texto)}</p>${versos}${itens}
    <p class="celb-ano">${esc(apelido)} · ${x.ano}</p>
    <button class="botao grande celb-ok" data-acao="celebra-ok" data-id="${esc(x.id)}">${faltam > 0 ? "Continuar" : "Seguir em frente"}</button>
  </div>`;
}
