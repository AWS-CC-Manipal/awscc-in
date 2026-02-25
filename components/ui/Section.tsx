import { LAYOUT } from "@/lib/design-tokens";
import { Container } from "./Container";

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${LAYOUT.sectionY} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
