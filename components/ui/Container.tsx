import { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-editorial px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
