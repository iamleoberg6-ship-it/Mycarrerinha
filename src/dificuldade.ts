// Régua dos números da carreira. Toda carreira nova é "realista": gols, prêmios e títulos de acordo com o nível (OVR) do
// jogador, sem escolha de dificuldade. Carreiras de antes (sem o campo) seguem como "lenda", o jogo como era.
export type Dificuldade = "lenda" | "normal" | "realista";
export interface FatoresDificuldade {
  /** chance de gol e de passe para gol (multiplicador) e o peso dos atributos de finalização e passe (expoente) */
  gol: number; assist: number; expoente: number;
  /** quanto o jogador melhora no treino e nos jogos */
  evolucao: number;
  /** chance de lesão (multiplicador) */
  lesao: number;
  /** quanto um craque puxa o time para cima (força a mais no jogo) */
  puxaTime: number;
  /** quanto as jogadas decididas na partida ficam mais difíceis (pontos de habilidade a menos) */
  lance: number;
}
export const DIFICULDADES: Record<Dificuldade, FatoresDificuldade & { nome: string; resumo: string }> = {
  lenda: { nome: "Lenda", resumo: "Como um videogame: gols aos montes, prêmios todo ano. Para viver a fantasia.", gol: 1, assist: 1, expoente: 1.5, evolucao: 1, lesao: 1, puxaTime: 1, lance: 0 },
  normal: { nome: "Normal", resumo: "Craque de verdade brilha, mas título e Bola de Ouro custam. Temporadas ruins acontecem.", gol: 0.68, assist: 0.78, expoente: 1.1, evolucao: 0.92, lesao: 1.15, puxaTime: 0.6, lance: 7 },
  realista: { nome: "Realista", resumo: "Como a vida: a maioria nunca ganha a Bola de Ouro. Lesão, banco e fase ruim pesam.", gol: 0.64, assist: 0.72, expoente: 1.35, evolucao: 0.9, lesao: 1.25, puxaTime: 0.55, lance: 9 },
};
export const fatoresDe = (d?: Dificuldade): FatoresDificuldade => DIFICULDADES[d ?? "lenda"];
