import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>

export function Card({ className = "", children, ...props }: CardProps) {
  return (
    <div className={`rounded-lg border bg-white shadow-sm ${className}`} {...props}>
      {children}
    </div>
  );
}
