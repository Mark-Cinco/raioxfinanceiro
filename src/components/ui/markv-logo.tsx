import Image from "next/image";
import { cn } from "@/lib/utils";

/*
 * MARK V — marca. Renderiza o símbolo (monograma V) e, opcionalmente, o
 * wordmark "MARK V" no estilo canônico (.markv-wordmark: Gontserrat 200 +
 * tracking largo). Assets reais em public/brand/ (espelho do compass_mk2).
 *
 * Variantes do símbolo:
 *   - gradient: lockup em gradiente verde (fundos claros).
 *   - white: símbolo branco (fundos escuros / superfícies de marca).
 *   - black: símbolo flat preto (uso monocromático).
 */

export type MarkVLogoVariant = "gradient" | "white" | "black";

const SYMBOL_SRC: Record<MarkVLogoVariant, string> = {
  gradient: "/brand/markv-symbol-gradient.png",
  white: "/brand/markv-symbol-white.png",
  black: "/brand/markv-symbol-black.png",
};

export type MarkVLogoProps = {
  variant?: MarkVLogoVariant;
  /** Mostra o wordmark "MARK V" ao lado do símbolo. */
  withWordmark?: boolean;
  /** Altura do símbolo em px (largura = altura; o símbolo é quadrado). */
  size?: number;
  /** Texto alternativo do símbolo. Vazio + aria-hidden quando há wordmark. */
  alt?: string;
  className?: string;
  wordmarkClassName?: string;
};

export function MarkVLogo({
  variant = "white",
  withWordmark = false,
  size = 28,
  alt = "Mark V",
  className,
  wordmarkClassName,
}: MarkVLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src={SYMBOL_SRC[variant]}
        width={size}
        height={size}
        alt={withWordmark ? "" : alt}
        aria-hidden={withWordmark || undefined}
        priority
      />
      {withWordmark && (
        <span className={cn("markv-wordmark text-sm", wordmarkClassName)}>
          MARK V
        </span>
      )}
    </span>
  );
}
