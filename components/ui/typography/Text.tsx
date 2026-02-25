import { TYPO, COLORS } from "@/lib/design-tokens";

export function H1({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h1 className={`${TYPO.h1} ${COLORS.text} ${className}`}>{children}</h1>
  );
}

export function H2({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2 className={`${TYPO.h2} ${COLORS.text} ${className}`}>{children}</h2>
  );
}

export function H3({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h3 className={`${TYPO.h3} ${COLORS.text} ${className}`}>{children}</h3>
  );
}

export function Body({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <p className={`${TYPO.body} ${className}`}>{children}</p>;
}

export function Muted({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p className={`${TYPO.body} ${TYPO.muted} ${className}`}>{children}</p>
  );
}
