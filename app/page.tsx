import Header from "@/components/views/Header/Header";
import Hero from "@/components/views/Hero/Hero";
import Services from "@/components/views/Services/Services";
import Board from "@/components/views/Board/Board";
import Events from "@/components/views/Events/Events";
import Footer from "@/components/views/Footer/Footer";

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Board />
        <Events />
      </main>
      <Footer />
    </div>
  );
}