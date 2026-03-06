import * as React from "react";
import { cn } from "../../lib/cn";

type Elevation = 0 | 1 | 2 | 3;

export function Card({
  className,
  elevation = 1,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { elevation?: Elevation }) {
  const shadow =
    elevation === 3
      ? "shadow-[var(--elevation-3)]"
      : elevation === 2
      ? "shadow-[var(--elevation-2)]"
      : elevation === 1
      ? "shadow-[var(--elevation-1)]"
      : "";
  return (
    <div
      className={cn(
        "rounded-xl border bg-white ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900",
        shadow,
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "p-5 border-b bg-[--color-muted] dark:border-zinc-800 dark:bg-zinc-950/50",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold leading-tight tracking-tight",
        className,
      )}
      {...props}
    />
  );
}
