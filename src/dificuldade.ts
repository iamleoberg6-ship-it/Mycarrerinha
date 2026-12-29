// Dificuldade da carreira, escolhida ao criar o jogador. Carreiras de antes (sem o campo) seguem como "lenda",
// que é o jogo como era: tudo mais fácil, para quem quer viver a fantasia.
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
  /** quanto os números dele pesam na votação dos prêmios */
  premios: number;
}
export const DIFICULDADES: Record<Dificuldade, FatoresDificuldade & { nome: string; resumo: string }> = {
  lenda: { nome: "Lenda", resumo: "Como um videogame: gols aos montes, prêmios todo ano. Para viver a fantasia.", gol: 1, assist: 1, expoente: 1.5, evolucao: 1, lesao: 1, puxaTime: 1, premios: 1 },
  normal: { nome: "Normal", resumo: "Craque de verdade brilha, mas título e Bola de Ouro custam. Temporadas ruins acontecem.", gol: 0.9, assist: 0.92, expoente: 1.2, evolucao: 0.93, lesao: 1.15, puxaTime: 0.8, premios: 0.9 },
  realista: { nome: "Realista", resumo: "Como a vida: a maioria nunca ganha a Bola de Ouro. Lesão, banco e fase ruim pesam.", gol: 0.8, assist: 0.85, expoente: 1.05, evolucao: 0.86, lesao: 1.3, puxaTime: 0.65, premios: 0.8 },
};
export const fatoresDe = (d?: Dificuldade): FatoresDificuldade => DIFICULDADES[d ?? "lenda"];
