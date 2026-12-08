import Link from "next/link";
import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-10 text-[15px] text-sand sm:px-[6vw]">
      <p>
        {profile.name}, {profile.city}, {new Date().getFullYear()}
      </p>
      <p className="flex flex-wrap gap-x-6 gap-y-2">
        <span>Photos : Unsplash</span>
        <Link href="/mentions-legales/" className="text-foam underline-offset-4 hover:text-gold hover:underline">
          Mentions légales et crédits
        </Link>
      </p>
    </footer>
  );
}
