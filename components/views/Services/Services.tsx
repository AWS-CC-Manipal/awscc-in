/* Example */
import { LAYOUT } from "@/lib/design-tokens";
import { H2, H3, Body, Muted } from "@/components/ui/typography/Text";
import { Section } from "@/components/ui/Section";

const SERVICES = [
  { name: "Amazon S3", desc: "Static hosting, assets, backups, and object storage." },
  { name: "Amazon EC2", desc: "Compute for servers, APIs, and full-stack deployments." },
  { name: "AWS Lambda", desc: "Serverless functions for event-driven workloads." },
  { name: "Amazon RDS", desc: "Relational database for real projects (Postgres/MySQL)." },
];

function Services() {
  return (
    <Section id="services">
      <div className="flex items-end justify-between gap-6">
        <div>
          <H2>Services we teach</H2>
          <Body className="mt-2">Hands-on workshops + mini-projects aligned with real deployment patterns.</Body>
        </div>
        <Muted className="hidden sm:block">Updated each semester</Muted>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s) => (
          <div key={s.name} className={LAYOUT.card}>
            <H3>{s.name}</H3>
            <Body className="mt-2">{s.desc}</Body>
          </div>
        ))}
      </div>
    </Section>
  );
}


// function Services() {
//     return <></>
// }

export default Services;