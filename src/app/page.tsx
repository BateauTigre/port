import Link from "next/link";
import SurfHero from "@/components/SurfHero";

export default function Home() {
  return (
    <main>
      <SurfHero />
      {/* Les sections suivantes du portfolio viendront ici */}
      <footer className="flex justify-center py-10 text-sm text-white/40">
        <Link href="/mentions-legales/" className="hover:text-white">
          Mentions légales
        </Link>
      </footer>
    </main>
  );
}
