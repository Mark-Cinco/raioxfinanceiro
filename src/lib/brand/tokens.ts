/**
 * MARK V — cores RESOLVIDAS para superfícies renderizadas FORA do app
 * (PDF via Playwright headless e HTML de e-mail), que não têm acesso ao
 * CSS/tokens do app.
 *
 * Valores copiados 1:1 de src/styles/tokens.css (fonte canônica, espelho de
 * compass_mk2/src/styles/tokens.css). Não editar sem sincronizar com o CSS.
 *
 * Regra do projeto: zero hex fora daqui e de src/styles/tokens.css.
 */
export const MARKV = {
  // Identidade — escala primary (não inverte entre temas)
  primary400: "#5da678",
  primary500: "#43925e",
  primary700: "#176e54",
  primary900: "#1e403e",
  inkLight: "#ffffff",
  // text-50 do dark: tinta sobre CTA verde/danger
  inkOnStrong: "#eafff2",
  gradient: "linear-gradient(135deg, #43925e 0%, #176e54 52%, #1e403e 100%)",

  // Deck — relatórios/decks = superfície ESCURA (regra do brand book)
  deckBg: "#2a2733",
  deckBgDeep: "#16151c",
  deckFg: "#f3f4f3",
  deckMuted: "#a7a6b3",
  deckHighlight: "#4aa873",
  deckPanel: "rgba(31, 138, 91, 0.1)",
  deckPanelBorder: "rgba(122, 186, 150, 0.22)",
  deckGlow:
    "radial-gradient(60% 80% at 100% 50%, rgba(31, 138, 91, 0.35) 0%, rgba(31, 138, 91, 0) 60%)",
  deckBase: "linear-gradient(160deg, #2f2b3a 0%, #232029 55%, #16151c 100%)",
  // Hairline de tabela/divisor sobre o deck (branco fraco, padrão brand book)
  deckHairline: "rgba(255, 255, 255, 0.08)",

  // Indicadores do bloco dark de tokens.css (faixas em superfície escura)
  danger500Dark: "#d66b63",
  warning500Dark: "#d9920f",
  secondary300: "#dfc07e",
  secondary400: "#d2a957",
} as const;

/** Chaves canônicas — mesmas strings usadas em src/content/faixas.ts */
export type FaixaCor = "vermelho" | "laranja" | "amarelo" | "verde";

/**
 * Cor resolvida por faixa de score sobre superfície escura (deck/PDF).
 * Mapeamento: vermelho→danger, laranja→warning, amarelo→secondary (sand),
 * verde→primary. Nenhuma cor fora das escalas do brand book.
 */
export const FAIXA_HEX: Record<FaixaCor, string> = {
  vermelho: MARKV.danger500Dark,
  laranja: MARKV.warning500Dark,
  amarelo: MARKV.secondary300,
  verde: MARKV.primary400,
};

export function getFaixaCor(score: number): FaixaCor {
  if (score <= 25) return "vermelho";
  if (score <= 50) return "laranja";
  if (score <= 75) return "amarelo";
  return "verde";
}

export function getFaixaHex(score: number): string {
  return FAIXA_HEX[getFaixaCor(score)];
}
