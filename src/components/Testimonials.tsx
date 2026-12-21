import Reveal from "./motion/Reveal";

interface Testimonial {
  quote: string;
  /** Voornaam + rol bij het bedrijf, nooit de volledige naam (Finn, 21/12/2026), bv. "Tim, bedrijfsleider van Ground Field". */
  name: string;
  /** Waar de reactie oorspronkelijk stond (enkel voor ons, niet getoond). */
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
    name: "Tim, bedrijfsleider van Ground Field",
    source: "Letterlijk van Tim, via Finn (21/12/2026)",
  },
  {
    quote:
      "Uitstekende tool, al geruime tijd in gebruik en telkens opnieuw tot op de komma nauwkeurig. Professioneel, overzichtelijk en bijzonder gebruiksvriendelijk. Een absolute aanrader! Knap werk, Finn.",
    name: "Merlijn, driver bij GetDriven",
    source: "Reactie op Finns LinkedIn-post over DriverDash",
  },
];

const Testimonials = () => {
  if (testimonials.length === 0) return null;

  return (
    <section id="getuigenissen" aria-labelledby="getuigenissen-title" className="py-16 sm:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <h2 id="getuigenissen-title" className="h-section">
            Wat anderen zeggen
          </h2>
        </Reveal>
        <div className="grid gap-10">
          {testimonials.map((t) => (
            <Reveal as="figure" key={t.name} className="border-t border-border pt-6">
              <blockquote className="max-w-[40rem] text-xl leading-snug tracking-[-0.01em] sm:text-2xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 text-muted-foreground">
                <span className="text-foreground">{t.name}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
