import * as React from "react";
import { cn } from "../../lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "filled" | "tonal" | "outlined" | "text";
  size?: "sm" | "md" | "lg";
};

export function Button({
  className,
  variant = "filled",
  size = "md",
  ...props
}: ButtonProps) {
  const base =
    "relative overflow-hidden inline-flex items-center justify-center rounded-lg font-medium tracking-tight transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-primary] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants: Record<string, string> = {
    filled:
      "bg-[--md-primary] text-[--md-on-primary] shadow hover:shadow-md hover:brightness-95",
    tonal:
      "bg-[--md-primary-container] text-[--md-on-primary-container] hover:shadow",
    outlined:
      "border border-[--color-border] text-[--color-primary] hover:bg-[--color-muted]",
    text:
      "bg-transparent text-[--color-primary] hover:bg-[--color-muted]",
  };
  const sizes: Record<string, string> = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4",
    lg: "h-11 px-6 text-base",
  };
  const ref = React.useRef<HTMLButtonElement>(null);
  const onClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    props.onClick?.(e);
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.position = "absolute";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.borderRadius = "9999px";
    ripple.style.background =
      variant === "filled"
        ? "rgba(255,255,255,0.35)"
        : "rgba(21,101,192,0.25)";
    ripple.style.transform = "scale(0)";
    ripple.style.pointerEvents = "none";
    ripple.style.animation = "bv-ripple 600ms ease-out";
    el.appendChild(ripple);
    setTimeout(() => {
      ripple.remove();
    }, 650);
  };
  return (
    <button
      ref={ref}
      onClick={onClick}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
 
