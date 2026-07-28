import { PLANO_90_DIAS } from "@/content/plano-90-dias";
import type { Persona } from "@/types";
import { wrapPage } from "./shared";
import { MARKV } from "@/lib/brand/tokens";

export function renderPlano90Dias(
  persona: Persona,
  nomeEmpresa: string
): string {
  const plano = PLANO_90_DIAS[persona];
  const faseColors = [MARKV.deckHighlight, MARKV.secondary300, MARKV.deckMuted];
  const fases = [
    { label: "Diagnosticar", acoes: plano.fase1 },
    { label: "Estruturar", acoes: plano.fase2 },
    { label: "Consolidar", acoes: plano.fase3 },
  ] as const;

  const fasesHtml = fases.map((fase, faseIdx) => {
    const cor = faseColors[faseIdx] ?? MARKV.deckHighlight;
    const acoesHtml = fase.acoes.map((acao, acaoIdx) => `
      <div style="display: flex; gap: 10px; margin-bottom: 8px;">
        <div style="width: 20px; height: 20px; border-radius: 50%; background: ${cor}15; border: 1px solid ${cor}40; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px;">
          <span style="font-size: 9px; font-weight: 600; color: ${cor};">${faseIdx * 3 + acaoIdx + 1}</span>
        </div>
        <p style="font-size: 10px; color: ${MARKV.deckFg}; line-height: 1.5;">${acao}</p>
      </div>`).join("\n");
    return `
      <div style="margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid ${cor}30;">
          <div style="width: 4px; height: 20px; background: ${cor}; border-radius: 2px;"></div>
          <h3 style="font-size: 13px; font-weight: 600; color: ${cor};">${fase.label}</h3>
        </div>
        ${acoesHtml}
      </div>`;
  }).join("\n");

  const content = `
  <div style="padding-top: 25mm;">
    <div style="margin-bottom: 20px;">
      <p style="font-size: 12px; font-weight: 500; letter-spacing: 2px; color: ${MARKV.deckMuted}; text-transform: uppercase; margin-bottom: 6px;">
        Plano de Ação
      </p>
      <h2 style="font-size: 20px; font-weight: 700; color: ${MARKV.deckFg}; margin-bottom: 6px;">
        Seus próximos 90 dias
      </h2>
      <p style="font-size: 11px; color: ${MARKV.deckMuted};">
        Plano priorizado para converter diagnóstico em execução consistente
      </p>
    </div>

    ${fasesHtml}

    <div style="background: ${MARKV.deckBgDeep}; border: 1px solid ${MARKV.deckHairline}; border-radius: 8px; padding: 16px; margin-top: 8px;">
      <p style="font-size: 10px; color: ${MARKV.deckMuted}; line-height: 1.5;">
        Este plano é um ponto de partida. Para adaptá-lo à realidade específica da sua empresa,
        considere a Sessão Estratégica na página seguinte.
      </p>
    </div>
  </div>`;

  return wrapPage(content, 12, nomeEmpresa);
}
