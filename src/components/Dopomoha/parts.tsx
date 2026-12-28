import type { JSX, ReactNode } from 'react';

export function Ui({ children, solid = false }: { children: ReactNode; solid?: boolean }): JSX.Element {
  return (
    <span
      className={
        solid
          ? 'inline-block whitespace-nowrap rounded-md bg-primary px-2 text-sm font-medium text-primary-foreground'
          : 'inline-block whitespace-nowrap rounded-md border border-border bg-secondary px-2 text-sm font-medium text-secondary-foreground'
      }
    >
      {children}
    </span>
  );
}

export function Note({ children, warn = false }: { children: ReactNode; warn?: boolean }): JSX.Element {
  return (
    <p className={warn ? 'rounded-lg bg-accent p-4 text-sm' : 'rounded-lg bg-muted p-4 text-sm'}>
      {children}
    </p>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }): JSX.Element {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }): JSX.Element {
  return (
    <ol className="flex list-decimal flex-col gap-2 pl-6 marker:font-semibold marker:text-primary">
      {children}
    </ol>
  );
}

export function Bullets({ children }: { children: ReactNode }): JSX.Element {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-muted-foreground">{children}</ul>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <section id={id} className="flex scroll-mt-4 flex-col gap-4">
      <h2 className="border-b-2 border-primary pb-2 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export function Faq({ question, children }: { question: string; children: ReactNode }): JSX.Element {
  return (
    <details className="rounded-lg border border-border bg-card">
      <summary className="cursor-pointer px-4 py-3 font-medium">{question}</summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  );
}
