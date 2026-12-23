import { useEffect, useRef, useState } from "react";
import Reveal from "./motion/Reveal";

interface Testimonial {
  quote: string;
  /** Bedrijf of project (Finn 23/12/2026: overal zoals "Bavago, Herentals"). Nooit een volledige persoonsnaam. */
  name: string;
  /** Tweede regel: de gemeente, of wie het zei als het geen bedrijf zelf is. */
  role: string;
  /** Site van dat bedrijf of project, opent in een nieuw tabblad. */
  link: string;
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
      "Wij zijn ontzettend blij met onze nieuwe website! Vanaf het eerste gesprek tot de uiteindelijke lancering was de samenwerking met Flipforward heel aangenaam. Er werd goed geluisterd naar onze wensen, er werd creatief meegedacht en de communicatie verliep altijd vlot. Een echte aanrader als je op zoek bent naar een professionele website en een fijne partner!",
    name: "Bavago",
    role: "Herentals",
    link: "https://bavago.be",
    source: "Mail van Bavago aan Finn (23/12/2026); Finn kondigde aan dat het met \"Bavago, Herentals\" op de site komt",
  },
  {
    quote:
      "Wat een fijne ervaring om mijn website door Finn te laten bouwen! Je merkt meteen dat hij een jonge ondernemer is met veel passie en frisse ideeën. Geen vraag was te veel; hij werkt razendsnel en is ontzettend flexibel als er nog iets aangepast moest worden. Het resultaat mag er echt zijn. Mijn nieuwe site ziet er geweldig uit en ik krijg er nu al veel positieve reacties op!",
    name: "Ground Field",
    role: "Arendonk",
    link: "https://www.ground-field.be",
    source: "Letterlijk van Tim, via Finn (21/12/2026)",
  },
  {
    quote:
      "Uitstekende tool, al geruime tijd in gebruik en telkens opnieuw tot op de komma nauwkeurig. Professioneel, overzichtelijk en bijzonder gebruiksvriendelijk. Een absolute aanrader! Knap werk, Finn.",
    name: "DriverDash",
    role: "Merlijn, driver bij GetDriven",
    link: "https://driverdash.be",
    source: "Reactie op Finns LinkedIn-post over DriverDash",
  },
];

const Pijl = ({ terug = false }: { terug?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-5 w-5 ${terug ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Hoe lang één getuigenis bovenaan blijft liggen voor de stapel vanzelf doorschuift. */
const INTERVAL_MS = 7000;

/**
 * Stapel kaarten: de bovenste is leesbaar, de volgende piepen eronder uit. Schuift vanzelf door,
 * pauzeert onder de muis, bij focus, buiten beeld en bij "minder beweging". Swipen op gsm kan ook.
 */
const Testimonials = () => {
  const n = testimonials.length;
  const [eerste, setEerste] = useState(0);
  const [pauze, setPauze] = useState(false);
  const [inBeeld, setInBeeld] = useState(false);
  const [rustig, setRustig] = useState(false);
  const stapel = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);

  const ga = (richting: 1 | -1) => setEerste((e) => (e + richting + n) % n);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => setRustig(mq.matches);
    zet();
    mq.addEventListener("change", zet);
    return () => mq.removeEventListener("change", zet);
  }, []);

  useEffect(() => {
    const el = stapel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInBeeld(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const loopt = n > 1 && inBeeld && !pauze && !rustig;

  useEffect(() => {
    if (!loopt) return;
    const t = window.setTimeout(() => {
      if (!document.hidden) setEerste((e) => (e + 1) % n);
    }, INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [loopt, eerste, n]);

  if (n === 0) return null;

  return (
    <section id="getuigenissen" aria-labelledby="getuigenissen-title" className="py-16 sm:py-24">
      <div className="wrap">
        <Reveal>
          <h2 id="getuigenissen-title" className="h-section">
            Wat anderen zeggen
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-8 max-w-2xl sm:mt-12">
          <div
            ref={stapel}
            role="region"
            aria-roledescription="carrousel"
            aria-label="Getuigenissen"
            onMouseEnter={() => setPauze(true)}
            onMouseLeave={() => setPauze(false)}
            onFocus={() => setPauze(true)}
            onBlur={() => setPauze(false)}
            onTouchStart={(e) => {
              startX.current = e.touches[0].clientX;
              setPauze(true);
            }}
            onTouchEnd={(e) => {
              const begin = startX.current;
              startX.current = null;
              setPauze(false);
              if (begin === null) return;
              const dx = e.changedTouches[0].clientX - begin;
              if (Math.abs(dx) > 40) ga(dx < 0 ? 1 : -1);
            }}
            className="grid pb-8 sm:pb-10"
          >
            {testimonials.map((t, i) => {
              const plaats = (i - eerste + n) % n;
              const stand =
                plaats === 0
                  ? "z-30 translate-y-0 scale-100 opacity-100"
                  : plaats === 1
                    ? "pointer-events-none z-20 translate-y-4 scale-[0.96] opacity-70 sm:translate-y-5"
                    : "pointer-events-none z-10 translate-y-8 scale-[0.92] opacity-40 sm:translate-y-10";
              return (
                <figure
                  key={t.name}
                  aria-hidden={plaats !== 0}
                  aria-roledescription="dia"
                  aria-label={`${i + 1} van ${n}`}
                  className={`col-start-1 row-start-1 flex flex-col rounded-3xl border border-foreground/10 bg-background p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none sm:p-10 ${stand}`}
                >
                  <blockquote className={`flex-1 text-lg leading-relaxed transition-opacity duration-500 sm:text-xl ${plaats === 0 ? "opacity-100" : "opacity-0"}`}>
                    <span className="text-primary">“</span>
                    {t.quote}
                    <span className="text-primary">”</span>
                  </blockquote>
                  <figcaption className={`mt-6 flex items-center gap-3 transition-opacity duration-500 ${plaats === 0 ? "opacity-100" : "opacity-0"}`}>
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-background">
                      {t.name.charAt(0)}
                    </span>
                    <span className="text-sm leading-snug">
                      <a
                        href={t.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={plaats === 0 ? undefined : -1}
                        className="block underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        {t.name}
                      </a>
                      <span className="block text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {n > 1 && (
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
                  {eerste + 1} / {n}
                </span>
                <span aria-hidden="true" className="relative h-px w-16 overflow-hidden bg-foreground/15 sm:w-24">
                  <span
                    key={`${eerste}-${loopt}`}
                    className="absolute inset-y-0 left-0 bg-foreground"
                    style={loopt ? { animation: `getuig-balk ${INTERVAL_MS}ms linear forwards` } : { width: 0 }}
                  />
                </span>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => ga(-1)} aria-label="Vorige getuigenis" className="grid h-12 w-12 place-items-center rounded-full border border-foreground/20 transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
                  <Pijl terug />
                </button>
                <button type="button" onClick={() => ga(1)} aria-label="Volgende getuigenis" className="grid h-12 w-12 place-items-center rounded-full border border-foreground/20 transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
                  <Pijl />
                </button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
