import { hero } from "@/data/site";

/** Scrolling band of keywords between the hero and About. Pauses on hover. */
export default function Marquee() {
  // The list is doubled so the loop is seamless
  const items = [...hero.marquee, ...hero.marquee];

  return (
    <div className="relative z-10 -rotate-2 scale-105 border-y-2 border-ink bg-accent py-4 text-ink sm:py-5">
      <p className="sr-only">{hero.marquee.join(", ")}</p>
      <div aria-hidden className="group overflow-hidden">
        <ul className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused]">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-6 pr-6 font-display text-2xl font-extrabold whitespace-nowrap uppercase tracking-tight sm:gap-8 sm:pr-8 sm:text-4xl"
            >
              {item}
              <svg viewBox="0 0 24 24" className="size-5 sm:size-7" fill="currentColor">
                <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
