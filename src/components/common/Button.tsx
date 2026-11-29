import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "white";
};

const variants = {
  primary:
    "bg-[#087333] text-white hover:bg-[#064D25] focus-visible:ring-[#087333]",
  secondary:
    "bg-[#F28C18] text-white hover:bg-[#d97912] focus-visible:ring-[#F28C18]",
  outline:
    "border border-[#087333] text-[#087333] hover:bg-[#087333] hover:text-white focus-visible:ring-[#087333]",
  white:
    "bg-white text-[#087333] hover:bg-gray-100 focus-visible:ring-white",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
