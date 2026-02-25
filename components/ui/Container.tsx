import { LAYOUT } from "@/lib/design-tokens";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${LAYOUT.container} ${className}`}
    >
      {children}
    </div>
  );
}
