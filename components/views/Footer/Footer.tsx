/* Example */
import { COLORS } from "@/lib/design-tokens";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className={`${COLORS.pageBg} border-t border-white/10`}>
      <Container className="py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-white font-medium">AWS Cloud Club • MIT-Manipal</div>
            <div className="text-white/60 mt-1 text-sm">
              Built by students. Reviewed by the club core team.
            </div>
          </div>

          <div className="flex gap-5 text-white/70">
            <a className="hover:text-white" href="#">GitHub</a>
            <a className="hover:text-white" href="#">LinkedIn</a>
            <a className="hover:text-white" href="#">Contact</a>
          </div>
        </div>

        <div className="mt-8 text-white/50 text-sm">
          © {new Date().getFullYear()} AWS Cloud Club. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

// function Footer() {
//     return <></>
// }

export default Footer;