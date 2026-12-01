import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[90rem] px-4 sm:px-5 lg:px-7 ${className}`}>
      {children}
    </div>
  );
}
