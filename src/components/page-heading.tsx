import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageHeading({ title, description, children }: PageHeadingProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </header>
  );
}
