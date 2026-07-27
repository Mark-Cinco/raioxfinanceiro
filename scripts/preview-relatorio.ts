/**
 * Preview do relatório PDF e do e-mail com dados mock, sem Supabase.
 * Uso (dev-only): pnpm exec tsx scripts/preview-relatorio.ts [dir-saida]
 * Gera preview-relatorio.html e preview-email.html para inspeção visual.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { gerarHtmlCompleto } from "../src/app/api/pdf/template/[id]/_components";
import { gerarHtmlEmail } from "../src/lib/email/enviar-relatorio";
import { PERGUNTAS } from "../src/content/perguntas";
import type { Resposta } from "../src/types";

const outDir = process.argv[2] ?? ".";
mkdirSync(outDir, { recursive: true });

const respostas: Resposta[] = PERGUNTAS.map((p, i) => ({
  pergunta_id: p.id,
  alternativa_id: p.alternativas[i % 4].id,
  pontos: p.alternativas[i % 4].pontos,
}));

const html = gerarHtmlCompleto({
  nomeEmpresa: "Empresa Exemplo Ltda",
  nomeResponsavel: "Maria Silva",
  dataGeracao: "27 de julho de 2026",
  scoreGeral: 43,
  scoresPorArea: {
    gestao_financeira: 38,
    precificacao_receita: 41,
    vendas_previsibilidade: 52,
    operacao_margem: 47,
    governanca_decisao: 36,
  },
  persona: "improviso",
  respostas,
});

writeFileSync(join(outDir, "preview-relatorio.html"), html);
writeFileSync(
  join(outDir, "preview-email.html"),
  gerarHtmlEmail("http://localhost:3000/relatorio/exemplo")
);
console.log(`ok: ${join(outDir, "preview-relatorio.html")} + preview-email.html`);
