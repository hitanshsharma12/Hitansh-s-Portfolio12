"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience, experienceSection, type ExperienceItem } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";
import PlaceholderText from "./ui/PlaceholderText";
import { ArrowUpRight } from "./ui/Icons";

/** Moves a soft spotlight to follow the cursor inside a card. */
function trackSpotlight(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <Reveal as="li" delay={0.05} className="relative pl-10 sm:pl-16">
      {/* Timeline dot */}
      <span
        aria-hidden
        className="absolute top-10 left-[3px] size-3 rounded-full border-2 border-accent bg-ink sm:left-[19px]"
      />

      <article
        onPointerMove={trackSpotlight}
        className="group relative overflow-hidden rounded-3xl border border-line bg-ink-soft/40 p-7 transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-paper/25 sm:p-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(255 77 31 / 0.12), transparent 65%)",
          }}
        />

        <div className="relative grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">
              <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <PlaceholderText text={item.period} />
              </span>
            </p>
            <h3 className="mt-5 font-display text-[clamp(2rem,5vw,3.25rem)] leading-[0.95] font-extrabold tracking-[-0.03em] transition-colors duration-500 group-hover:text-accent">
              {item.role}
            </h3>
            <p className="mt-3 text-lg text-paper/70">{item.company}</p>

            {item.link && (
              <a
                href={item.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-6 inline-flex items-center gap-2 border-b border-paper/30 pb-1 text-sm font-medium transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {item.link.label}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:rotate-45" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-paper/80">{item.description}</p>
            <ul className="mt-6 space-y-3">
              {item.highlights.map((point) => (
                <li key={point} className="flex gap-3 text-paper/60">
                  <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);

  // The timeline line fills with the accent colour as you scroll through
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.3 });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-line py-28 sm:py-36 lg:py-44"
    >
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel index="02">{experienceSection.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="experience-heading"
              className="mt-6 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
            >
              {experienceSection.heading}
            </h2>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative mt-16 space-y-6 sm:mt-20">
          {/* Timeline track */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[8px] w-px bg-line sm:left-[24px]" />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute top-0 bottom-0 left-[8px] w-px origin-top bg-accent sm:left-[24px]"
          />
          {experience.map((item, i) => (
            <ExperienceCard key={item.role} item={item} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
