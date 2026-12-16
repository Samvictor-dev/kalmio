import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const cardClassName = "rounded-2xl border border-border bg-card shadow-sm";

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export function Card({ className, children, ...props }: CardProps) {
  return (
    <section className={cn(cardClassName, className)} {...props}>
      {children}
    </section>
  );
}

type CardHeaderProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div className={cn("border-b border-border px-5 py-4", className)} {...props}>
      {children}
    </div>
  );
}
