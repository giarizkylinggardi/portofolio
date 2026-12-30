import type { ReactNode } from "react";

interface SweepTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SweepText({
  children,
  className = "",
  delay = 0,
}: SweepTextProps) {
  return (
    <span
      className={`sweep-text ${className}`}
      style={{ "--sweep-delay": `${delay}ms` } as React.CSSProperties}
    >
      <span className="sweep-text__inner">{children}</span>
    </span>
  );
}