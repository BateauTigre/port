"use client";

/**
 * Contact : bouton aimanté vers le mail, liens qui roulent (site de Gabriel)
 * et formulaire qui prépare un mail (aucun service tiers, rien n'est stocké).
 */

import { useEffect, useRef, useState } from "react";
import { contact, profile } from "@/data/site";
import { lerp, useFinePointer, usePrefersReducedMotion } from "@/lib/motion";

function MagnetButton({ href, children }: { href: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < Math.max(160, r.width * 0.7);
      tx = near ? dx * 0.3 : 0;
      ty = near ? dy * 0.4 : 0;
    };
    const tick = () => {
      x = lerp(x, tx, 0.15);
      y = lerp(y, ty, 0.15);
      el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      el.style.transform = "";
    };
  }, [fine, reduced]);

  return (
    <a
      ref={ref}
      href={href}
      className="inline-flex min-h-14 items-center rounded-full bg-gold px-7 text-[clamp(17px,1.6vw,22px)] font-semibold text-gold-ink transition-colors duration-300 hover:bg-foam"
    >
      {children}
    </a>
  );
}

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function ContactForm() {
  const f = contact.form;
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = f.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = f.errEmail;
    if (message.length < 10) next.message = f.errMessage;
    setErrors(next);
    setDone(false);
    const first = (["name", "email", "message"] as const).find((k) => next[k]);
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`#c-${first}`)?.focus();
      return;
    }
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  const field = (id: "name" | "email" | "message", label: string, type = "text") => {
    const err = errors[id];
    const common = {
      id: `c-${id}`,
      name: id,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `c-${id}-err` : id === "message" ? "c-message-help" : undefined,
      className: `mt-2 w-full rounded-[4px] border bg-deep px-4 py-3 text-[17px] text-foam placeholder:text-sand/60 focus:outline-none focus-visible:border-gold ${
        err ? "border-error" : "border-line"
      }`,
    };
    return (
      <div>
        <label htmlFor={`c-${id}`} className="text-[15px] font-medium text-foam">
          {label}
        </label>
        {id === "message" ? (
          <textarea {...common} rows={5} />
        ) : (
          <input {...common} type={type} autoComplete={id === "email" ? "email" : "name"} />
        )}
        {id === "message" && !err && (
          <p id="c-message-help" className="mt-1 text-[14px] text-sand">
            {f.messageHelp}
          </p>
        )}
        {err && (
          <p id={`c-${id}-err`} className="mt-1 text-[14px] text-error">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} className="grid gap-5">
      {field("name", f.name)}
      {field("email", f.email, "email")}
      {field("message", f.message)}
      <button
        type="submit"
        className="min-h-12 justify-self-start rounded-full border border-line px-6 text-[16px] font-semibold text-foam transition-colors duration-300 hover:border-gold"
      >
        {f.submit}
      </button>
      <p role="status" className="text-[15px] text-sand">
        {done ? f.done : ""}
      </p>
    </form>
  );
}

export default function Contact() {
  const links = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
  ];
  return (
    <section
      id="contact"
      aria-labelledby="t-contact"
      className="mx-auto grid max-w-[1400px] gap-16 px-6 py-28 sm:px-[6vw] lg:grid-cols-12 lg:py-40"
    >
      <div className="lg:col-span-7">
        <h2
          id="t-contact"
          className="whitespace-nowrap font-display text-[clamp(48px,7.4vw,124px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-foam"
        >
          {contact.title}
        </h2>
        <p className="mt-6 max-w-[40ch] text-[19px] text-sand">{contact.lead}</p>
        <div className="mt-10">
          <MagnetButton href={`mailto:${profile.email}`}>{profile.email}</MagnetButton>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center text-[clamp(22px,2.2vw,30px)] font-bold tracking-[-0.03em] text-foam"
              >
                <span className="roll">
                  <span>{l.label}</span>
                </span>
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-5 lg:pt-6">
        <ContactForm />
      </div>
    </section>
  );
}
