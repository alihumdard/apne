import type { ReactNode } from "react";

type SectionTitleProps = {
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
  eyebrow?: string;
};

export function SectionTitle({
  children,
  className = "",
  align = "left",
  eyebrow,
}: SectionTitleProps) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#F28C18]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold tracking-tight text-[#064D25] sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}
