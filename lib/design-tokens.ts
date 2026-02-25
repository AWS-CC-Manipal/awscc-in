export const TYPO = {
  h1: "text-4xl sm:text-5xl font-semibold tracking-tight",
  h2: "text-2xl sm:text-3xl font-semibold tracking-tight",
  h3: "text-lg sm:text-xl font-medium",
  body: "text-sm sm:text-base text-white/80",
  muted: "text-white/60",
} as const;

export const COLORS = {
  pageBg: "bg-black",
  surface: "bg-white/5",
  border: "border border-white/10",
  borderHover: "hover:border-white/20",
  text: "text-white",
  textMuted: "text-white/70",
} as const;

export const LAYOUT = {
  container: "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
  sectionY: "py-16 sm:py-20",
  stackGap: "gap-8 sm:gap-10",
  card: "rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6",
} as const;