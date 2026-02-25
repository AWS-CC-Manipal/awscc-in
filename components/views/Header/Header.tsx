/*Example*/

import { Container } from "@/components/ui/Container"
import { COLORS } from "@/lib/design-tokens";

function Header() {
  return (
    <header className={`${COLORS.pageBg} sticky top-0 z-50 border-b border-white/10`}>
      <Container className="flex h-16 items-center justify-between">
        // Logo + Name
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-white/5 border border-white/10" />
          <span className="text-white font-medium tracking-tight">AWS Cloud Club</span>
        </div>

        // Nav 
        <nav className="hidden md:flex items-center gap-6 text-white/70">
          <a className="hover:text-white" href="#hero">Home</a>
          <a className="hover:text-white" href="#services">Services</a>
          <a className="hover:text-white" href="#board">Board</a>
          <a className="hover:text-white" href="#events">Events</a>
        </nav>

        // Theme Toggle placeholder
        <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white/80 hover:text-white hover:border-white/20">
          Toggle
        </button>
      </Container>
    </header>
  );
}

// function Header() {
//   return <></>;
// }

export default Header;
