import { notFound, redirect } from "next/navigation";
import { buscarDiagnosticoPorId } from "@/lib/supabase/queries";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const maxDuration = 60;

interface PageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Checkout — Raio-X Financeiro MARK V",
};

export default async function CheckoutPage({ params }: PageProps) {
  const { id } = await params;

  const diagnostico = await buscarDiagnosticoPorId(id);
  if (!diagnostico) {
    notFound();
  }

  if (diagnostico.status === "pago" || diagnostico.status === "relatorio_enviado") {
    redirect(`/relatorio/${id}`);
  }

  if (diagnostico.status === "em_andamento") {
    redirect(`/diagnostico/${id}/1`);
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-12 bg-background overflow-hidden">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Eyebrow className="mb-2" />
          <h1 className="text-2xl font-bold text-foreground">
            Relatório Completo
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Desbloqueie a análise detalhada da maturidade financeira da{" "}
            <span className="text-foreground font-medium">
              {diagnostico.nome_empresa}
            </span>
          </p>
        </div>

        {/* Price */}
        <Card className="p-5 mb-6">
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-sm text-muted-foreground">
              Relatório PDF — 14 páginas
            </span>
            <span className="text-xl font-bold text-foreground">R$ 29,90</span>
          </div>

          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-markv-primary-400" strokeWidth={1.75} />
              Análise detalhada das 5 áreas com recomendações específicas
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-markv-primary-400" strokeWidth={1.75} />
              Plano de ação priorizado por impacto e urgência
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-markv-primary-400" strokeWidth={1.75} />
              Benchmark contra empresas do mesmo porte
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-markv-primary-400" strokeWidth={1.75} />
              Indicadores financeiros que você deveria acompanhar
            </li>
          </ul>
        </Card>

        <CheckoutForm diagnosticoId={id} />

        <p className="mt-4 text-xs text-center text-muted-foreground">
          Pagamento processado com segurança via Asaas.
          Você receberá o relatório imediatamente após a confirmação.
        </p>
      </div>
    </main>
  );
}
