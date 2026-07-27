/**
 * MARK V — classes Tailwind por faixa de score para o app web (dark).
 *
 * Fonte única do mapeamento faixa→cor no cliente. As classes markv-* são
 * geradas pelo tailwind.config.ts a partir dos tokens de src/styles/tokens.css:
 * vermelho→danger, laranja→warning, amarelo→secondary (sand), verde→primary.
 *
 * Para superfícies fora do app (PDF/e-mail), usar FAIXA_HEX de ./tokens.
 */
import { getFaixaCor, type FaixaCor } from "./tokens";

export { getFaixaCor };
export type { FaixaCor };

interface FaixaClasses {
  /** Texto/ícone de status solto na página (accent clareia no dark) */
  text: string;
  /** Barra/indicador preenchido */
  bar: string;
  /** Chip/badge: fundo suave + tinta + borda (trio soft) */
  badge: string;
}

export const FAIXA_CLASSES: Record<FaixaCor, FaixaClasses> = {
  vermelho: {
    text: "text-markv-danger-accent",
    bar: "bg-markv-danger-500",
    badge:
      "bg-markv-danger-soft text-markv-danger-soft-fg border border-markv-danger-soft-border",
  },
  laranja: {
    text: "text-markv-warning-accent",
    bar: "bg-markv-warning-500",
    badge:
      "bg-markv-warning-soft text-markv-warning-soft-fg border border-markv-warning-soft-border",
  },
  amarelo: {
    text: "text-markv-secondary-accent",
    bar: "bg-markv-secondary-400",
    badge:
      "bg-markv-secondary-soft text-markv-secondary-soft-fg border border-markv-secondary-soft-border",
  },
  verde: {
    text: "text-markv-success-accent",
    bar: "bg-markv-primary-500",
    badge:
      "bg-markv-success-soft text-markv-success-soft-fg border border-markv-success-soft-border",
  },
};

export function getScoreTextClass(score: number): string {
  return FAIXA_CLASSES[getFaixaCor(score)].text;
}

export function getScoreBarClass(score: number): string {
  return FAIXA_CLASSES[getFaixaCor(score)].bar;
}

export function getScoreBadgeClass(score: number): string {
  return FAIXA_CLASSES[getFaixaCor(score)].badge;
}
