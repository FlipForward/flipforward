import { useEffect, useState } from "react";

/**
 * Gsm: zwevende knop "Vraag een gratis voorbeeld" onderaan. Verschijnt zodra de hero uit beeld is en verdwijnt
 * zolang het contactformulier in beeld is (zoals "Terug naar boven", die rechts ernaast staat). Vanaf sm niet getoond.
 */
const MobileCta = () => {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const visible = pastHero && !atContact;

  useEffect(() => {
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero);
      ios.push(io);
    }
    if (contact) {
      const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting));
      io.observe(contact);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  return (
    <a
      href="#contact"
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : true}
      className={`ff-btn ff-btn-primary fixed left-4 right-20 z-40 h-12 shadow-[0_1px_2px_hsl(240_6%_10%/0.2)] transition-[opacity,transform] duration-300 [transition-timing-function:var(--ease-out)] sm:hidden ${
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      Vraag een gratis voorbeeld
    </a>
  );
};

export default MobileCta;
