import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/*
 * Badge MARK V — modelado no Badge do compass_mk2. As variantes de status
 * consomem a camada soft dos tokens (bg suave + tinta + borda), que resolve
 * os valores do bloco dark automaticamente via [data-theme="dark"].
 */
const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-markv-surface-200 text-markv-text-700",
        primary:
          "bg-markv-primary-soft text-markv-primary-soft-fg border border-markv-primary-soft-border",
        success:
          "bg-markv-success-soft text-markv-success-soft-fg border border-markv-success-soft-border",
        warning:
          "bg-markv-warning-soft text-markv-warning-soft-fg border border-markv-warning-soft-border",
        danger:
          "bg-markv-danger-soft text-markv-danger-soft-fg border border-markv-danger-soft-border",
        secondary:
          "bg-markv-secondary-soft text-markv-secondary-soft-fg border border-markv-secondary-soft-border",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
