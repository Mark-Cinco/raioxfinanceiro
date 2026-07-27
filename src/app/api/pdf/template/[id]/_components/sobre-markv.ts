import { wrapPage } from "./shared";
import { MARKV } from "@/lib/brand/tokens";

export function renderSobreMarkV(nomeEmpresa: string): string {
  const content = `
  <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
    <div style="max-width: 400px;">
      <div style="font-size: 13px; font-weight: 600; letter-spacing: 3px; color: ${MARKV.deckHighlight}; text-transform: uppercase; margin-bottom: 24px;">
        MARK V
      </div>

      <h2 style="font-size: 22px; font-weight: 700; color: ${MARKV.deckFg}; margin-bottom: 8px;">
        Quem somos
      </h2>
      <p style="font-size: 11px; color: ${MARKV.deckMuted}; margin-bottom: 32px;">
        Finanças, Controladoria &amp; Conselho para PMEs
      </p>

      <div style="background: ${MARKV.deckBgDeep}; border: 1px dashed ${MARKV.deckHairline}; border-radius: 8px; padding: 32px; margin-bottom: 32px;">
        <p style="font-size: 12px; color: ${MARKV.deckMuted}; font-style: italic;">
          A PRODUZIR &mdash; Bio de Lucas Minucci e descrição da MARK V
        </p>
      </div>

      <div style="text-align: center;">
        <p style="font-size: 12px; font-weight: 500; color: ${MARKV.deckMuted}; margin-bottom: 12px;">
          Contato
        </p>
        <p style="font-size: 11px; color: ${MARKV.deckFg}; margin-bottom: 6px;">
          contato@markv.com.br
        </p>
        <p style="font-size: 11px; color: ${MARKV.deckMuted}; font-style: italic;">
          Redes sociais &mdash; A PRODUZIR
        </p>
      </div>

      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid ${MARKV.deckHairline};">
        <p style="font-size: 9px; color: ${MARKV.deckMuted};">
          Este relatório é confidencial e de uso exclusivo do destinatário.
        </p>
        <p style="font-size: 9px; color: ${MARKV.deckMuted}; margin-top: 4px;">
          &copy; 2026 MARK V. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </div>`;

  return wrapPage(content, 14, nomeEmpresa);
}
