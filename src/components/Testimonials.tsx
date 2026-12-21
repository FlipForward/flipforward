import { useRef } from "react";
import Reveal from "./motion/Reveal";
import SwipeDots from "./SwipeDots";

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

const Testimonials = () => {
  const rij = useRef<HTMLUListElement>(null);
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
          <ul
            ref={rij}
            className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-12 md:overflow-visible md:px-0 lg:gap-16 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t) => (
              <li key={t.name} className="w-[85%] shrink-0 snap-center border-t border-foreground pt-6 md:w-auto">
                <figure className="flex h-full flex-col">
                  <p aria-hidden="true" className="text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">
                    <span className="text-primary">“</span>
                    {t.highlight}
                    <span className="text-primary">”</span>
                  </p>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-muted-foreground">{t.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-background"
                    >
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
          <SwipeDots row={rij} labels={testimonials.map((t) => t.name)} className="mt-4 md:hidden" />
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
