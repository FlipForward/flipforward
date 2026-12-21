import { useEffect, useState, type RefObject } from "react";

/**
 * Bolletjes onder een swipe-rij (gsm en tablet): tonen welke kaart in beeld staat en dat er meer is.
 * Een tik scrolt naar die kaart. Verdwijnt zodra de rij niet meer scrolt (desktop-raster).
 */
const SwipeDots = ({ row, labels, className = "" }: { row: RefObject<HTMLElement | null>; labels: string[]; className?: string }) => {
  const [active, setActive] = useState(0);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const items = () => [...el.children] as HTMLElement[];
    const update = () => {
      setScrolls(el.scrollWidth > el.clientWidth + 1);
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      items().forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(best);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [row]);

  if (!scrolls) return null;

  const go = (i: number) => {
    const el = row.current;
    const c = el?.children[i] as HTMLElement | undefined;
    if (!el || !c) return;
    const left = c.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - (el.clientWidth - c.clientWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={`flex justify-center ${className}`}>
      {labels.map((l, i) => (
        <button
          key={l}
          type="button"
          onClick={() => go(i)}
          aria-label={`Toon ${l}`}
          aria-current={i === active ? "true" : undefined}
          className="group flex h-11 w-8 items-center justify-center"
        >
          <span
            className={`block h-2 rounded-full transition-all duration-300 [transition-timing-function:var(--ease-out)] ${
              i === active ? "w-6 bg-foreground" : "w-2 bg-foreground/25 group-hover:bg-foreground/50"
            }`}
          />
        </button>
      ))}
    </div>
  );
};

export default SwipeDots;
