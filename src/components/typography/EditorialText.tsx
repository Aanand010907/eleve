import type { ReactNode } from "react";

interface EditorialTextProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Eyebrow({ children, className = "", id }: EditorialTextProps) {
  return (
    <p
      id={id}
      className={`font-sans text-[11px] font-medium uppercase tracking-[0.28em] ${className}`}
    >
      {children}
    </p>
  );
}

export function DisplayHeading({
  children,
  className = "",
  id,
}: EditorialTextProps) {
  return (
    <h1
      id={id}
      className={`font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] font-normal leading-[1.03] tracking-[-0.02em] ${className}`}
    >
      {children}
    </h1>
  );
}

export function SectionHeading({
  children,
  className = "",
  id,
}: EditorialTextProps) {
  return (
    <h2
      id={id}
      className={`font-serif text-[clamp(2rem,4.2vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.015em] ${className}`}
    >
      {children}
    </h2>
  );
}

export function LeadCopy({ children, className = "" }: EditorialTextProps) {
  return (
    <p
      className={`font-sans text-[15px] leading-[1.7] tracking-[0.01em] sm:text-base ${className}`}
    >
      {children}
    </p>
  );
}
