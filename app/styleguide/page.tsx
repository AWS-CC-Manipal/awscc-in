// Purpose: A single place to preview the shared design tokens (typography, layout, surfaces)
// Note: Keep this page internal (not necessarily linked in the main nav).

import { COLORS, LAYOUT, TYPO } from "@/lib/design-tokens";
import { Container } from "@/components/ui/Container";
import { H1, H2, H3, Body, Muted } from "@/components/ui/typography/Text";
import { Section } from "@/components/ui/Section";

function Swatch({ title, className }: { title: string; className: string }) {
  return (
    <div className={`${LAYOUT.card} flex items-center justify-between gap-6`}>
      <div>
        <div className="text-white font-medium">{title}</div>
        <div className={`${TYPO.body} ${TYPO.muted} mt-1 break-all`}>{className}</div>
      </div>
      <div className={`h-10 w-10 rounded-xl ${className}`} />
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <div className={`${COLORS.pageBg} min-h-screen`}>
      {/* Top bar */}
      <div className="border-b border-white/10">
        <Container className="flex h-14 items-center justify-between">
          <div className="text-white font-medium tracking-tight">AWS CC • Styleguide</div>
          <div className="text-white/60 text-sm">Internal</div>
        </Container>
      </div>

      {/* Intro */}
      <Section id="styleguide" className="pt-10 sm:pt-12">
        <H1>Design Tokens</H1>
        <Body className="mt-3">
          Use these primitives everywhere to keep typography, spacing, and surfaces consistent across sections.
        </Body>
        <Muted className="mt-2">
          Rule: Don’t hardcode random paddings / widths / heading sizes in sections. Use tokens.
        </Muted>
      </Section>

      {/* Typography */}
      <Section id="typography" className="pt-0">
        <H2>Typography</H2>
        <div className="mt-8 space-y-5">
          <div className={LAYOUT.card}>
            <div className="text-white/60 text-sm">H1 (Hero)</div>
            <div className={`${TYPO.h1} ${COLORS.text} mt-2`}>Build cloud skills. Ship real projects.</div>
            <div className={`${TYPO.body} ${TYPO.muted} mt-2`}>{TYPO.h1}</div>
          </div>

          <div className={LAYOUT.card}>
            <div className="text-white/60 text-sm">H2 (Section title)</div>
            <div className={`${TYPO.h2} ${COLORS.text} mt-2`}>Services we teach</div>
            <div className={`${TYPO.body} ${TYPO.muted} mt-2`}>{TYPO.h2}</div>
          </div>

          <div className={LAYOUT.card}>
            <div className="text-white/60 text-sm">H3 (Card title)</div>
            <div className={`${TYPO.h3} ${COLORS.text} mt-2`}>Amazon S3</div>
            <div className={`${TYPO.body} mt-2`}>Object storage for static websites, assets, and backups.</div>
            <div className={`${TYPO.body} ${TYPO.muted} mt-2`}>{TYPO.h3}</div>
          </div>

          <div className={LAYOUT.card}>
            <div className="text-white/60 text-sm">Body + Muted</div>
            <div className={`${TYPO.body} mt-2`}>Body text example. This is the default paragraph style.</div>
            <div className={`${TYPO.body} ${TYPO.muted} mt-2`}>Muted text example for hints, captions, metadata.</div>
            <div className={`${TYPO.body} ${TYPO.muted} mt-2`}>Body: {TYPO.body}</div>
            <div className={`${TYPO.body} ${TYPO.muted} mt-1`}>Muted: {TYPO.muted}</div>
          </div>
        </div>
      </Section>

      {/* Layout */}
      <Section id="layout" className="pt-0">
        <H2>Layout</H2>
        <Body className="mt-2">These keep widths and spacing consistent across all sections.</Body>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className={LAYOUT.card}>
            <H3>Container</H3>
            <Muted className="mt-2">Applied by &lt;Container /&gt; and &lt;Section /&gt; wrappers.</Muted>
            <div className={`${TYPO.body} ${TYPO.muted} mt-3 break-all`}>{LAYOUT.container}</div>
          </div>
          <div className={LAYOUT.card}>
            <H3>Section vertical padding</H3>
            <Muted className="mt-2">Default vertical rhythm for every section.</Muted>
            <div className={`${TYPO.body} ${TYPO.muted} mt-3 break-all`}>{LAYOUT.sectionY}</div>
          </div>
          <div className={LAYOUT.card}>
            <H3>Stack gap</H3>
            <Muted className="mt-2">Use for grids/columns inside a section.</Muted>
            <div className={`${TYPO.body} ${TYPO.muted} mt-3 break-all`}>{LAYOUT.stackGap}</div>
          </div>
          <div className={LAYOUT.card}>
            <H3>Card</H3>
            <Muted className="mt-2">Default surface block for feature cards, panels, tiles.</Muted>
            <div className={`${TYPO.body} ${TYPO.muted} mt-3 break-all`}>{LAYOUT.card}</div>
          </div>
        </div>
      </Section>

      {/* Surfaces & borders */}
      <Section id="surfaces" className="pt-0">
        <H2>Surfaces & Borders</H2>
        <Body className="mt-2">Black/white-only palette using opacity for depth.</Body>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Swatch title="Page background" className={COLORS.pageBg} />
          <Swatch title="Surface" className={COLORS.surface} />
          <Swatch title="Border" className={COLORS.border} />
          <Swatch title="Hover border" className={COLORS.borderHover} />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className={LAYOUT.card}>
            <H3>Example card</H3>
            <Body className="mt-2">This uses the standard surface + border + padding.</Body>
            <Muted className="mt-2">Hover should slightly increase border opacity.</Muted>
            <button className="mt-4 rounded-xl border border-white/10 bg-black px-4 py-2 text-white/80 hover:border-white/20 hover:text-white">
              Button example
            </button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black p-5 sm:p-6">
            <H3>Black surface</H3>
            <Body className="mt-2">Sometimes you want pure black panels inside sections.</Body>
            <Muted className="mt-2">Use bg-black + same border.</Muted>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 hover:border-white/20">
            <H3>Hover panel</H3>
            <Body className="mt-2">Hover effect example (border becomes brighter).</Body>
            <Muted className="mt-2">Use hover:border-white/20.</Muted>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <div className="border-t border-white/10">
        <Container className="py-10">
          <div className="text-white/70 text-sm">
            Tip: Keep this page updated when you adopt new shared components (buttons, inputs, tabs).
          </div>
        </Container>
      </div>
    </div>
  );
}
