import { TOTAL_PAGES } from "./shared";
import { MARKV } from "@/lib/brand/tokens";

export function renderCapa(
  nomeEmpresa: string,
  nomeResponsavel: string,
  dataGeracao: string
): string {
  return `
<div class="page" style="justify-content: center; align-items: center; text-align: center; background: ${MARKV.deckBase};">
  <div style="position: absolute; inset: 0; background: ${MARKV.deckGlow}; pointer-events: none;"></div>
  <div style="margin-bottom: 60px;">
    <div style="font-family: 'Gontserrat', 'Inter', sans-serif; font-size: 15px; font-weight: 200; letter-spacing: 4px; color: ${MARKV.deckFg}; text-transform: uppercase; margin-bottom: 16px;">
      MARK V
    </div>
    <h1 style="font-size: 36px; font-weight: 700; line-height: 1.2; margin-bottom: 8px;">
      Raio-X Financeiro
    </h1>
    <p style="font-size: 16px; color: ${MARKV.deckMuted};">
      Diagnóstico da maturidade financeira
    </p>
  </div>

  <div style="width: 80px; height: 2px; background: ${MARKV.gradient}; margin: 0 auto 60px;"></div>

  <div>
    <p style="font-size: 20px; font-weight: 600; margin-bottom: 8px;">
      ${nomeEmpresa}
    </p>
    <p style="font-size: 14px; color: ${MARKV.deckMuted}; margin-bottom: 4px;">
      Responsável: ${nomeResponsavel}
    </p>
    <p style="font-size: 14px; color: ${MARKV.deckMuted};">
      Gerado em ${dataGeracao}
    </p>
  </div>

  <div style="position: absolute; bottom: 12mm; left: 25mm; right: 25mm; display: flex; justify-content: space-between; font-size: 8px; color: ${MARKV.deckMuted};">
    <span>Raio-X Financeiro MARK V</span>
    <span>Confidencial</span>
    <span>Página 1 de ${TOTAL_PAGES}</span>
  </div>
</div>`;
}
