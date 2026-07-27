import Link from "next/link";
import { MarkVLogo } from "@/components/ui/markv-logo";
import { Button } from "@/components/ui/button";

/*
 * Header da landing — marca MARK V (símbolo + wordmark) e CTA para o
 * diagnóstico. Minimalista, sem nav: a landing é uma página única.
 */
export function Header() {
  return (
    <header className="px-4 py-5">
      <div className="mx-auto max-w-4xl flex items-center justify-between">
        <Link href="/" aria-label="MARK V — início">
          <MarkVLogo variant="white" withWordmark size={24} />
        </Link>
        <Button asChild variant="outline" size="sm">
          <Link href="/diagnostico">Fazer diagnóstico</Link>
        </Button>
      </div>
    </header>
  );
}
