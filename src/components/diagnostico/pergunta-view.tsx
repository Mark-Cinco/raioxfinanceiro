"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { salvarRespostaAction } from "@/lib/diagnostico/actions";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import type { Pergunta } from "@/content/perguntas";
import type { Resposta } from "@/types";

interface PerguntaViewProps {
  diagnosticoId: string;
  pergunta: Pergunta;
  numeroPergunta: number;
  totalPerguntas: number;
  areaNome: string;
  areaNumero: number;
  respostaAtual?: Resposta;
}

export function PerguntaView({
  diagnosticoId,
  pergunta,
  numeroPergunta,
  totalPerguntas,
  areaNome,
  areaNumero,
  respostaAtual,
}: PerguntaViewProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const progresso = (numeroPergunta / totalPerguntas) * 100;

  function handleSelect(alternativaId: string, pontos: number) {
    startTransition(async () => {
      await salvarRespostaAction(
        diagnosticoId,
        pergunta.id,
        alternativaId,
        pontos,
        numeroPergunta
      );
    });
  }

  function handleVoltar() {
    if (numeroPergunta > 1) {
      router.push(`/diagnostico/${diagnosticoId}/${numeroPergunta - 1}`);
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      <Progress value={progresso} />

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">

          {/* Meta */}
          <div className="flex items-center justify-between mb-8">
            <span className="text-xs font-medium text-markv-primary-400 tracking-wider uppercase">
              Área {areaNumero} — {areaNome}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {numeroPergunta} <span className="text-markv-text-400">/ {totalPerguntas}</span>
            </span>
          </div>

          {/* Question */}
          <h2 className="text-xl font-bold text-foreground leading-relaxed mb-8">
            {pergunta.enunciado}
          </h2>

          {/* Alternatives */}
          <div className="space-y-2.5" role="radiogroup" aria-label="Selecione uma alternativa">
            {pergunta.alternativas.map((alt, index) => {
              const isSelected = respostaAtual?.alternativa_id === alt.id;
              const letra = String.fromCharCode(65 + index);

              return (
                <button
                  key={alt.id}
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(alt.id, alt.pontos)}
                  disabled={isPending}
                  className={cn(
                    "group w-full text-left rounded-lg border px-4 py-4",
                    "transition-all duration-150 cursor-pointer",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    "disabled:opacity-60 disabled:cursor-not-allowed",
                    isSelected
                      ? "border-markv-primary-400 bg-markv-primary-700/10"
                      : "border-border bg-card hover:border-markv-surface-400 hover:bg-markv-surface-100"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {/* Radio indicator */}
                    <div
                      className={cn(
                        "mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150",
                        isSelected
                          ? "border-markv-primary-400 bg-markv-primary-400"
                          : "border-markv-surface-400 group-hover:border-markv-surface-600"
                      )}
                    >
                      {isSelected && <div className="w-2 h-2 rounded-full bg-markv-text-100" />}
                    </div>

                    {/* Letter */}
                    <span
                      className={cn(
                        "flex-shrink-0 mt-0.5 text-xs font-semibold w-4",
                        isSelected ? "text-markv-primary-400" : "text-markv-text-400 group-hover:text-markv-text-500"
                      )}
                    >
                      {letra}
                    </span>

                    {/* Text */}
                    <span
                      className={cn(
                        "text-sm leading-relaxed transition-colors",
                        isSelected
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      {alt.texto}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer nav */}
          <div className="mt-8 flex items-center justify-between">
            {numeroPergunta > 1 ? (
              <button
                onClick={handleVoltar}
                disabled={isPending}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer disabled:opacity-50"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                Voltar
              </button>
            ) : (
              <div />
            )}

            {isPending && (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border-2 border-markv-primary-400 border-t-transparent animate-spin" />
                <span className="text-xs text-muted-foreground">Salvando...</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
