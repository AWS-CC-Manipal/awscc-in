/* Example */
import { LAYOUT } from "@/lib/design-tokens";
import { H2, Body, Muted } from "@/components/ui/typography/Text";
import { Section } from "@/components/ui/Section";

const TRACKS = ["React", "Next.js", "Full Stack", "UI/UX"] as const;

export function Board() {
  return (
    <Section id="board">
      <H2>Learning board</H2>
      <Body className="mt-2">
        Track-based learning: pick a path, complete tasks, and ship a section into the club website.
      </Body>

      // Tabs placeholder 
      <div className="mt-6 flex flex-wrap gap-2">
        {TRACKS.map((t) => (
          <button
            key={t}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white/80 hover:border-white/20 hover:text-white"
          >
            {t}
          </button>
        ))}
      </div>

      // Interactive diagram area
      <div className={`${LAYOUT.card} mt-8 min-h-[280px]`}>
        <Muted>Interactive diagram placeholder (service flow / architecture animation)</Muted>
      </div>
    </Section>
  );
}

// function Board() {
//     return <></>
// }

export default Board;