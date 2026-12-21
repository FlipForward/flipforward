import { useRef } from "react";
import Reveal from "./motion/Reveal";
import SwipeDots from "./SwipeDots";
import groundfieldThumb from "@/assets/portfolio/groundfield-thumb.webp";
import driverdashThumb from "@/assets/portfolio/driverdash-thumb.webp";

interface Testimonial {
  quote: string;
  /** Voornaam, nooit de volledige naam (Finn, 21/12/2026). */
  name: string;
  /** Rol bij het bedrijf, bv. "bedrijfsleider van Ground Field". */
  role: string;
  /** Het project waar het over gaat. */
  project: { title: string; url: string; thumb: string };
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
    project: { title: "ground-field.be", url: "https://www.ground-field.be", thumb: groundfieldThumb },
    source: "Letterlijk van Tim, via Finn (21/12/2026)",
  },
  {
    quote:
      "Uitstekende tool, al geruime tijd in gebruik en telkens opnieuw tot op de komma nauwkeurig. Professioneel, overzichtelijk en bijzonder gebruiksvriendelijk. Een absolute aanrader! Knap werk, Finn.",
    name: "Merlijn",
    role: "driver bij GetDriven",
    project: { title: "DriverDash", url: "https://driverdash.be", thumb: driverdashThumb },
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
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t) => (
              <li
                key={t.name}
                className="flex w-[85%] shrink-0 snap-center flex-col rounded-2xl border border-border p-6 sm:w-auto sm:p-8"
              >
                <span aria-hidden="true" className="block h-8 text-5xl leading-none text-primary">
                  “
                </span>
                <figure className="flex flex-1 flex-col">
                  <blockquote className="flex-1 leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                    <a
                      href={t.project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 overflow-hidden rounded-lg bg-muted"
                    >
                      <img
                        src={t.project.thumb}
                        alt={t.project.title}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-14 object-cover object-top"
                      />
                    </a>
                    <span className="text-sm leading-snug">
                      <span className="block">{t.name}</span>
                      <span className="block text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <SwipeDots row={rij} labels={testimonials.map((t) => t.name)} className="mt-3 sm:hidden" />
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
