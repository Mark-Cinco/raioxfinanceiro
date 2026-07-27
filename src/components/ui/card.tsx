import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Card MARK V — extrai o padrão de superfície repetido no app
 * (rounded-lg + hairline + bg-card). Cores vêm dos aliases semânticos
 * do @theme (globals.css), alimentados pelos tokens markv-*.
 */
function Card({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("rounded-lg border border-border bg-card p-4", className)}
      {...props}
    />
  );
}

export { Card };
