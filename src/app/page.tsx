import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Journey from "@/components/Journey";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import StackBand from "@/components/StackBand";
import SurfHero from "@/components/SurfHero";

export default function Home() {
  return (
    <>
      <a
        href="#profil"
        className="sr-only z-[60] rounded-full bg-gold px-5 py-3 font-semibold text-gold-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>
      <Nav />
      <main>
        <SurfHero />
        <About />
        <StackBand />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
