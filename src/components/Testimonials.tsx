import { useRef } from "react";
import Reveal from "./motion/Reveal";
import SwipeDots from "./SwipeDots";

interface Testimonial {
  quote: string;
  /** Voornaam, nooit de volledige naam (Finn, 21/12/2026). */
  name: string;
  /** Rol bij het bedrijf, bv. "bedrijfsleider van Ground Field". */
  role: string;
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
    source: "Mail van Bavago aan Finn (23/12/2026); Finn kondigde aan dat het met \"Bavago, Herentals\" op de site komt",
  },
  {
    quote:
      "Wat een fijne ervaring om mijn website door Finn te laten bouwen! Je merkt meteen dat hij een jonge ondernemer is met veel passie en frisse ideeën. Geen vraag was te veel; hij werkt razendsnel en is ontzettend flexibel als er nog iets aangepast moest worden. Het resultaat mag er echt zijn. Mijn nieuwe site ziet er geweldig uit en ik krijg er nu al veel positieve reacties op!",
    name: "Tim",
    role: "bedrijfsleider van Ground Field",
    source: "Letterlijk van Tim, via Finn (21/12/2026)",
  },
  {
    quote:
      "Uitstekende tool, al geruime tijd in gebruik en telkens opnieuw tot op de komma nauwkeurig. Professioneel, overzichtelijk en bijzonder gebruiksvriendelijk. Een absolute aanrader! Knap werk, Finn.",
    name: "Merlijn",
    role: "driver bij GetDriven",
    source: "Reactie op Finns LinkedIn-post over DriverDash",
  },
];

const Pijl = ({ terug = false }: { terug?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-5 w-5 ${terug ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Carrousel van kaarten: swipen op gsm, pijlen en bolletjes overal. De volgende kaart piept rechts uit. */
const Testimonials = () => {
  const rij = useRef<HTMLUListElement>(null);
  if (testimonials.length === 0) return null;

  const schuif = (richting: 1 | -1) => {
    const el = rij.current;
    const kaart = el?.firstElementChild as HTMLElement | null;
    if (!el || !kaart) return;
    const stap = kaart.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const eind = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    if (richting === 1 && eind) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (richting === -1 && el.scrollLeft <= 2) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: richting * stap, behavior: "smooth" });
  };

  return (
    <section id="getuigenissen" aria-labelledby="getuigenissen-title" className="py-16 sm:py-24">
      <div className="wrap">
        <Reveal className="flex items-end justify-between gap-6">
          <h2 id="getuigenissen-title" className="h-section">
            Wat anderen zeggen
          </h2>
          {testimonials.length > 1 && (
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button type="button" onClick={() => schuif(-1)} aria-label="Vorige getuigenis" className="grid h-12 w-12 place-items-center rounded-full border border-foreground/20 transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
                <Pijl terug />
              </button>
              <button type="button" onClick={() => schuif(1)} aria-label="Volgende getuigenis" className="grid h-12 w-12 place-items-center rounded-full border border-foreground/20 transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
                <Pijl />
              </button>
            </div>
          )}
        </Reveal>

        <Reveal className="mt-8 sm:mt-12">
          <ul
            ref={rij}
            aria-label="Getuigenissen"
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scroll-px-4 px-4 sm:scroll-px-0 pb-10 pt-2 [scrollbar-width:none] sm:mx-0 sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t) => (
              <li key={t.name} className="w-[88%] shrink-0 snap-start sm:w-[75%] lg:w-[58%]">
                <figure className="flex h-full flex-col rounded-3xl border border-foreground/10 bg-background p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] sm:p-10">
                  <blockquote className="flex-1 text-lg leading-relaxed sm:text-xl">
                    <span className="text-primary">“</span>
                    {t.quote}
                    <span className="text-primary">”</span>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-background">
                      {t.name.charAt(0)}
                    </span>
                    <span className="text-sm leading-snug">
                      <span className="block">{t.name}</span>
                      <span className="block text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <SwipeDots row={rij} labels={testimonials.map((t) => t.name)} className="-mt-4" />
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
