/* Example */
import { LAYOUT } from "@/lib/design-tokens";
import { H2, H3, Body, Muted } from "@/components/ui/typography/Text";
import { Section } from "@/components/ui/Section";

const UPCOMING = [
  { title: "S3 + CloudFront Static Hosting", date: "Feb 24", mode: "Workshop" },
  { title: "IAM Basics for Real Projects", date: "Feb 28", mode: "Hands-on" },
];

const RECENT = [
  { title: "EC2 Deployments 101", date: "Feb 10", mode: "Workshop" },
  { title: "Lambda + API Gateway Mini Project", date: "Feb 02", mode: "Build" },
];

export function Events() {
  return (
    <Section id="events">
      <div className="flex items-end justify-between gap-6">
        <div>
          <H2>Events</H2>
          <Body className="mt-2">Workshops, build nights, and project reviews.</Body>
        </div>
        <a className="text-white/70 hover:text-white" href="#">
          View all →
        </a>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className={LAYOUT.card}>
          <H3>Upcoming</H3>
          <div className="mt-4 space-y-3">
            {UPCOMING.map((e) => (
              <div key={e.title} className="rounded-xl border border-white/10 bg-black p-4">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{e.title}</span>
                  <span className="text-white/60 text-sm">{e.date}</span>
                </div>
                <Muted className="mt-1">{e.mode}</Muted>
              </div>
            ))}
          </div>
        </div>

        <div className={LAYOUT.card}>
          <H3>Recent</H3>
          <div className="mt-4 space-y-3">
            {RECENT.map((e) => (
              <div key={e.title} className="rounded-xl border border-white/10 bg-black p-4">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{e.title}</span>
                  <span className="text-white/60 text-sm">{e.date}</span>
                </div>
                <Muted className="mt-1">{e.mode}</Muted>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// function Events() {
//     return <></>
// }

export default Events;