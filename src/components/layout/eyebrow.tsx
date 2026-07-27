import { cn } from "@/lib/utils";

/*
 * Eyebrow do produto — etiqueta "Raio-X Financeiro" usada no topo das
 * páginas do funil (diagnóstico, checkout, relatório). Fonte única do
 * padrão que antes era repetido à mão em cada página.
 */
export function Eyebrow({
  children = "Raio-X Financeiro",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-sm font-medium text-markv-primary-400 tracking-wider uppercase",
        className
      )}
    >
      {children}
    </p>
  );
}
