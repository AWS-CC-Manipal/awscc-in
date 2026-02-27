import { Section } from "@/components/ui/Section";
import { H2, Body } from "@/components/ui/typography/Text";

type EventItem = {
  title: string;
  description: string;
  status: "Upcoming" | "Past";
};

const EVENTS: EventItem[] = [
  {
    title: "AWS Hackathon 2026",
    description:
      "Build innovative cloud solutions and compete with top developers.",
    status: "Upcoming",
  },
  {
    title: "Cloud Workshop",
    description:
      "Hands-on AWS workshop covering deployment and architecture.",
    status: "Past",
  },
  {
    title: "Recruitment Drive",
    description:
      "Join AWS Cloud Club and become part of the next generation.",
    status: "Upcoming",
  },
  {
    title: "Cloud Bootcamp",
    description:
      "Beginner-friendly introduction to AWS and cloud fundamentals.",
    status: "Upcoming",
  },
];

export function Events() {
  return (
    <Section id="events">

      {/* Title */}
      <div className="text-center mb-16">
        <H2>Our Events</H2>
        <Body className="mt-3">
          Explore our workshops, hackathons, and recruitment events.
        </Body>
      </div>

      {/* Sharp Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/10">

        {EVENTS.map((event, index) => (
          <div
            key={index}
            className="border border-white/10 p-6 hover:bg-white/[0.02] transition"
          >
            <h3 className="text-white font-medium mb-3">
              {event.title}
            </h3>

            <p className="text-white/70 text-sm mb-6">
              {event.description}
            </p>

            <span
              className={`text-xs px-3 py-1 border ${
                event.status === "Upcoming"
                  ? "border-green-500 text-green-400"
                  : "border-white/20 text-white/60"
              }`}
            >
              {event.status}
            </span>

          </div>
        ))}

      </div>

    </Section>
  );
}

export default Events;