import { useState } from "react";
import Reveal from "./motion/Reveal";
import Marquee from "./motion/Marquee";

interface Testimonial {
  quote: string;
  /** Voornaam, nooit de volledige naam (Finn, 21/12/2026). */
  name: string;
  /** Rol bij het bedrijf, bv. "bedrijfsleider van Ground Field". */
  role: string;
  /** Eén zin letterlijk uit de quote, groot getoond als kop. */
  highlight: string;
  /** Waar de reactie vandaan komt (enkel voor ons, niet getoond). */
  source: string;
}

/**
 * Alleen ECHTE getuigenissen, letterlijk overgenomen, met akkoord van de persoon.
 * Zolang deze lijst leeg is, wordt de sectie niet getoond.
 */
const testimonials: Testimonial[] = [
  {
    quote:
      "Wat een fijne ervaring om mijn website door Finn te laten bouwen! Je merkt meteen dat hij een jonge ondernemer is met veel passie en frisse ideeën. Geen vraag was te veel; hij werkt razendsnel en is ontzettend flexibel als er nog iets aangepast moest worden. Het resultaat mag er echt zijn. Mijn nieuwe site ziet er geweldig uit en ik krijg er nu al veel positieve reacties op!",
    name: "Tim",
    role: "bedrijfsleider van Ground Field",
    highlight: "Het resultaat mag er echt zijn.",
    source: "Letterlijk van Tim, via Finn (21/12/2026)",
  },
  {
    quote:
      "Uitstekende tool, al geruime tijd in gebruik en telkens opnieuw tot op de komma nauwkeurig. Professioneel, overzichtelijk en bijzonder gebruiksvriendelijk. Een absolute aanrader! Knap werk, Finn.",
    name: "Merlijn",
    role: "driver bij GetDriven",
    highlight: "Een absolute aanrader!",
    source: "Reactie op Finns LinkedIn-post over DriverDash",
  },
];

type Stijl = "briefjes" | "chat" | "wissel" | "band" | "lijst" | "stapel";
/** Tijdelijk: drie voorstellen, Finn kiest er één. */
const STIJL = (import.meta.env.VITE_GETUIG_STIJL as Stijl | undefined) ?? "briefjes";

const Initiaal = ({ naam, className = "" }: { naam: string; className?: string }) => (
  <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${className}`}>
    {naam.charAt(0)}
  </span>
);

/** Voorstel A: twee briefjes die een beetje scheef liggen en rechttrekken onder de muis. */
const Briefjes = () => (
  <ul className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
    {testimonials.map((t, i) => (
      <li
        key={t.name}
        className={`rounded-2xl border border-foreground/10 bg-[hsl(42_45%_96%)] p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none sm:p-8 ${
          i % 2 === 0 ? "-rotate-[1.5deg] md:mt-0" : "rotate-[1.2deg] md:mt-10"
        }`}
      >
        <figure className="flex h-full flex-col">
          <span aria-hidden="true" className="text-5xl leading-none text-primary">“</span>
          <blockquote className="mt-2 flex-1 text-lg leading-relaxed">{t.quote}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-dashed border-foreground/20 pt-5">
            <Initiaal naam={t.name} className="bg-foreground text-background" />
            <span className="text-sm leading-snug">
              <span className="block">{t.name}</span>
              <span className="block text-muted-foreground">{t.role}</span>
            </span>
          </figcaption>
        </figure>
      </li>
    ))}
  </ul>
);

/** Voorstel B: als berichtjes in een gesprek, afwisselend links en rechts. */
const Chat = () => (
  <ul className="mx-auto flex max-w-3xl flex-col gap-8">
    {testimonials.map((t, i) => {
      const rechts = i % 2 === 1;
      return (
        <li key={t.name} className={`flex items-end gap-3 ${rechts ? "flex-row-reverse" : ""}`}>
          <Initiaal naam={t.name} className="bg-foreground text-background" />
          <figure className={`max-w-[85%] ${rechts ? "text-right" : ""}`}>
            <figcaption className="mb-2 text-sm">
              {t.name} <span className="text-muted-foreground">· {t.role}</span>
            </figcaption>
            <blockquote
              className={`rounded-3xl px-5 py-4 text-left leading-relaxed sm:px-6 sm:py-5 ${
                rechts
                  ? "rounded-br-md bg-primary text-primary-foreground"
                  : "rounded-bl-md bg-foreground/[0.06]"
              }`}
            >
              {t.quote}
            </blockquote>
          </figure>
        </li>
      );
    })}
  </ul>
);

/** Voorstel C: één donker vlak, één getuigenis tegelijk, wisselen met de namen. */
const Wissel = () => {
  const [nu, setNu] = useState(0);
  const t = testimonials[nu];
  return (
    <div className="on-ink rounded-3xl p-6 sm:p-10 lg:p-12">
      <div role="tablist" aria-label="Kies een getuigenis" className="flex flex-wrap gap-2">
        {testimonials.map((x, i) => (
          <button
            key={x.name}
            role="tab"
            type="button"
            aria-selected={i === nu}
            onClick={() => setNu(i)}
            className={`flex min-h-11 items-center gap-2 rounded-full border px-2 pr-4 text-sm transition-colors ${
              i === nu
                ? "border-[hsl(var(--ink-foreground))] bg-[hsl(var(--ink-foreground))] text-[hsl(var(--ink))]"
                : "line hover:border-[hsl(var(--ink-foreground))]"
            }`}
          >
            <Initiaal
              naam={x.name}
              className={`h-7 w-7 text-xs ${i === nu ? "bg-[hsl(var(--ink))] text-[hsl(var(--ink-foreground))]" : "bg-[hsl(var(--ink-foreground)/0.12)]"}`}
            />
            {x.name}
          </button>
        ))}
      </div>
      <figure key={t.name} role="tabpanel" className="mt-8 animate-in fade-in duration-500 motion-reduce:animate-none">
        <blockquote className="max-w-[46ch] text-xl leading-snug tracking-[-0.01em] sm:text-2xl">
          <span className="text-primary">“</span>
          {t.quote}
          <span className="text-primary">”</span>
        </blockquote>
        <figcaption className="soft mt-6 text-sm">
          {t.name}, {t.role}
        </figcaption>
      </figure>
    </div>
  );
};


/** Voorstel D: de kernzinnen rollen als een band, de volledige quotes eronder. */
const Band = () => (
  <div>
    <Marquee speed={2} className="-mx-4 border-y border-foreground py-4 sm:mx-0 sm:py-6">
      {testimonials.map((t) => (
        <span key={t.name} className="flex items-center text-3xl tracking-[-0.02em] sm:text-5xl">
          <span className="px-6">
            <span className="text-primary">“</span>
            {t.highlight}
            <span className="text-primary">”</span>
          </span>
          <span className="text-base text-muted-foreground sm:text-lg">{t.name}</span>
          <span aria-hidden="true" className="px-6 text-primary">✦</span>
        </span>
      ))}
    </Marquee>
    <ul className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
      {testimonials.map((t) => (
        <li key={t.name}>
          <figure>
            <blockquote className="leading-relaxed text-muted-foreground">{t.quote}</blockquote>
            <figcaption className="mt-3 text-sm">
              {t.name}, <span className="text-muted-foreground">{t.role}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </div>
);

/** Voorstel E: een lijst zoals een aftiteling, naam groot links en de quote rechts. */
const Lijst = () => (
  <ul className="border-b border-foreground">
    {testimonials.map((t, i) => (
      <li key={t.name} className="border-t border-foreground py-8 sm:py-10">
        <figure className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <figcaption className="flex items-baseline gap-4 md:block">
            <span className="text-sm text-muted-foreground md:block">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-3xl tracking-[-0.02em] sm:text-5xl md:mt-2 md:block">{t.name}</span>
            <span className="text-sm text-muted-foreground md:mt-2 md:block">{t.role}</span>
          </figcaption>
          <blockquote className="text-lg leading-relaxed sm:text-xl">
            <span className="text-primary">“</span>
            {t.quote}
            <span className="text-primary">”</span>
          </blockquote>
        </figure>
      </li>
    ))}
  </ul>
);

/** Voorstel F: een stapeltje kaarten; tik en de bovenste gaat achteraan. */
const Stapel = () => {
  const [eerste, setEerste] = useState(0);
  const n = testimonials.length;
  return (
    <div className="mx-auto max-w-2xl">
      <div className="relative">
        {testimonials.map((t, i) => {
          const plaats = (i - eerste + n) % n;
          return (
            <figure
              key={t.name}
              aria-hidden={plaats !== 0}
              className={`rounded-3xl border border-foreground/10 bg-background p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] transition-all duration-500 ease-out motion-reduce:transition-none sm:p-10 ${
                plaats === 0 ? "relative z-10" : "absolute inset-0 z-0 translate-y-4 scale-[0.96] opacity-60 sm:translate-y-6"
              }`}
            >
              <blockquote className="text-lg leading-relaxed sm:text-xl">
                <span className="text-primary">“</span>
                {t.quote}
                <span className="text-primary">”</span>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Initiaal naam={t.name} className="bg-foreground text-background" />
                <span className="text-sm leading-snug">
                  <span className="block">{t.name}</span>
                  <span className="block text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="mt-10 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          {eerste + 1} / {n}
        </span>
        <button type="button" onClick={() => setEerste((eerste + 1) % n)} className="ff-btn ff-btn-line min-h-11">
          Volgende
        </button>
      </div>
    </div>
  );
};

const Testimonials = () => {
  if (testimonials.length === 0) return null;
  return (
    <section id="getuigenissen" aria-labelledby="getuigenissen-title" className="py-16 sm:py-24">
      <div className="wrap">
        <Reveal>
          <h2 id="getuigenissen-title" className="h-section">
            Wat anderen zeggen
          </h2>
        </Reveal>
        <Reveal className="mt-8 sm:mt-12">
          {STIJL === "chat" ? <Chat /> : STIJL === "wissel" ? <Wissel /> : STIJL === "band" ? <Band /> : STIJL === "lijst" ? <Lijst /> : STIJL === "stapel" ? <Stapel /> : <Briefjes />}
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
