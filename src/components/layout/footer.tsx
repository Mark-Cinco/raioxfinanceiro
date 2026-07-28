import { MarkVLogo } from "@/components/ui/markv-logo";

/*
 * Footer compartilhado — marca MARK V + contato. Extraído do rodapé da
 * landing para components/layout (padrão do projeto).
 */
export function Footer() {
  return (
    <footer className="py-8 px-4">
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <MarkVLogo variant="white" withWordmark size={16} />
          <span>Finanças, Controladoria &amp; Conselho</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="mailto:contato@markv.com.br"
            className="hover:text-foreground transition-colors"
          >
            contato@markv.com.br
          </a>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
