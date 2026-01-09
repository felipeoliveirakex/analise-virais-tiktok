import { cn } from "@/lib/utils";
import React from "react";

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary" | "accent";
}

export function NeoCard({ children, className, variant = "default", ...props }: NeoCardProps) {
  const variants = {
    default: "bg-white",
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary",
    accent: "bg-accent",
  };

  return (
    <div
      className={cn(
        "border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

export function NeoButton({ children, className, variant = "primary", ...props }: NeoButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90",
    secondary: "bg-secondary text-black hover:bg-secondary/80",
    outline: "bg-white text-black hover:bg-gray-100",
  };

  return (
    <button
      className={cn(
        "font-display font-bold uppercase tracking-wider py-3 px-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function NeoBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block bg-accent text-black font-bold px-3 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-sm uppercase",
        className
      )}
    >
      {children}
    </span>
  );
}
