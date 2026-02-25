/* Example */
import { LAYOUT } from "@/lib/design-tokens";
import { Section } from "@/components/ui/Section";
import { H1, Body, Muted } from "@/components/ui/typography/Text";

function Hero() {
  return (
    <Section id="hero" className="pt-20 sm:pt-28">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <H1>Build cloud skills. Ship real projects.</H1>
          <Body className="mt-4">
            AWS Cloud Club MIT-Manipal helps students learn AWS services by building production-style projects,
            documenting them, and deploying end-to-end.
          </Body>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="rounded-xl bg-white text-black px-5 py-3 font-medium" href="#events">
              Join the next workshop
            </a>
            <a className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-white hover:border-white/20" href="#services">
              Explore what we teach
            </a>
          </div>
          <Muted className="mt-4">Beginner-friendly. Project-first. Mentor-led reviews.</Muted>
        </div>

        // Visual placeholder (your game/interactive block can go here)
        <div className={LAYOUT.card + " min-h-[260px] sm:min-h-[320px]"}>
          <div className="text-white/60">Interactive hero visual placeholder</div>
        </div>
      </div>
    </Section>
  );
}


// function Hero() {
//     return <></>
// }

export default Hero;   