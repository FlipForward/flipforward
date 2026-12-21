import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./motion/Reveal";
import groundfieldThumb from "@/assets/portfolio/groundfield-thumb.webp";
import driverdashThumb from "@/assets/portfolio/driverdash-thumb.webp";

interface Testimonial {
  quote: string;
  /** Voornaam, nooit de volledige naam (Finn, 21/12/2026). */
  name: string;
  /** Rol bij het bedrijf, bv. "bedrijfsleider van Ground Field". */
  role: string;
  /** Kort label voor de knop onder de quote. */
  company: string;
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
    company: "Ground Field",
    project: { title: "ground-field.be", url: "https://www.ground-field.be", thumb: groundfieldThumb },
    source: "Letterlijk van Tim, via Finn (21/12/2026)",
  },
  {
    quote:
      "Uitstekende tool, al geruime tijd in gebruik en telkens opnieuw tot op de komma nauwkeurig. Professioneel, overzichtelijk en bijzonder gebruiksvriendelijk. Een absolute aanrader! Knap werk, Finn.",
    name: "Merlijn",
    role: "driver bij GetDriven",
    company: "GetDriven",
    project: { title: "DriverDash", url: "https://driverdash.be", thumb: driverdashThumb },
    source: "Reactie op Finns LinkedIn-post over DriverDash",
  },
];

/** Hoe lang één getuigenis blijft staan voor de volgende komt. */
const DUUR = 9000;

const Testimonials = () => {
  const [actief, setActief] = useState(0);
  const [pauze, setPauze] = useState(false);
  const [beweging, setBeweging] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setBeweging(!mq.matches);
  }, []);

  const loopt = beweging && !pauze && testimonials.length > 1;

  useEffect(() => {
    if (!loopt) return;
    const t = window.setTimeout(() => setActief((i) => (i + 1) % testimonials.length), DUUR);
    return () => window.clearTimeout(t);
  }, [loopt, actief]);

  if (testimonials.length === 0) return null;

  return (
    <section
      id="getuigenissen"
      aria-labelledby="getuigenissen-title"
      className="py-16 sm:py-28"
      onMouseEnter={() => setPauze(true)}
      onMouseLeave={() => setPauze(false)}
      onFocus={() => setPauze(true)}
      onBlur={() => setPauze(false)}
    >
      <div className="wrap">
        <Reveal>
          <h2 id="getuigenissen-title" className="h-section">
            Wat anderen zeggen
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Het project waar de getuigenis over gaat */}
          <div className="grid self-start">
            {testimonials.map((t, i) => (
              <a
                key={t.name}
                href={t.project.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={i === actief ? 0 : -1}
                aria-hidden={i !== actief}
                className={`group relative [grid-area:1/1] block overflow-hidden rounded-2xl bg-muted transition-[opacity,transform] duration-700 [transition-timing-function:var(--ease-out)] ${
                  i === actief ? "opacity-100" : "pointer-events-none scale-[0.97] opacity-0"
                }`}
              >
                <img
                  src={t.project.thumb}
                  alt=""
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-sm backdrop-blur">
                  {t.project.title}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">(opent in een nieuw tabblad)</span>
                </span>
              </a>
            ))}
          </div>

          {/* De woorden zelf: allemaal in de HTML, op dezelfde plek gestapeld, zodat de hoogte niet springt */}
          <div className="flex flex-col">
            <span aria-hidden="true" className="block h-12 text-[5rem] leading-none text-primary sm:h-16 sm:text-[7rem]">
              “
            </span>
            <div className="grid flex-1">
              {testimonials.map((t, i) => (
                <figure
                  key={t.name}
                  aria-hidden={i !== actief}
                  className={`[grid-area:1/1] transition-[opacity,transform] duration-700 [transition-timing-function:var(--ease-out)] ${
                    i === actief ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <blockquote className="text-xl leading-snug tracking-[-0.01em] sm:text-2xl lg:text-[1.75rem]">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-muted-foreground">
                    <span className="text-foreground">{t.name}</span>, {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>

            {testimonials.length > 1 && (
              <div className="mt-10 grid grid-cols-2 gap-4" role="group" aria-label="Kies een getuigenis">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setActief(i)}
                    aria-pressed={i === actief}
                    className="group py-2 text-left"
                  >
                    <span className="relative block h-px w-full overflow-hidden bg-border">
                      <span
                        key={i === actief ? `${actief}-${loopt}` : "uit"}
                        className={`absolute inset-y-0 left-0 bg-foreground ${
                          i === actief ? (loopt ? "testimonial-balk" : "w-full") : "w-0"
                        }`}
                        style={i === actief && loopt ? { animationDuration: `${DUUR}ms` } : undefined}
                      />
                    </span>
                    <span
                      className={`mt-3 block text-sm transition-colors duration-200 ${
                        i === actief ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {t.name} · {t.company}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
