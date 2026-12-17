"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { hero, site } from "@/data/site";
import MagneticLink from "./ui/MagneticLink";
import { ArrowDown, ArrowUpRight } from "./ui/Icons";

const ease = [0.16, 1, 0.3, 1] as const;

/* Each letter of the name rises out of a mask, one after another */
const nameLine: Variants = {
  hidden: {},
  show: (delay: number) => ({
    transition: { staggerChildren: 0.05, delayChildren: delay },
  }),
};

const letter: Variants = {
  hidden: { y: "110%", rotate: 8 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease },
  }),
};

function AnimatedWord({
  word,
  delay,
  className = "",
}: {
  word: string;
  delay: number;
  className?: string;
}) {
  return (
    <motion.span
      variants={nameLine}
      custom={delay}
      aria-hidden
      className={`flex overflow-hidden pb-[0.06em] ${className}`}
    >
      {word.split("").map((char, i) => (
        <motion.span key={i} variants={letter} className="inline-block origin-bottom-left">
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Light parallax as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Gentle 3D tilt that follows the mouse over the photo
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });

  const onPhotoMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const resetTilt = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      initial={reduce ? false : "hidden"}
      animate="show"
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 lg:pt-32"
    >
      {/* Background: grid lines and a soft accent glow */}
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <motion.div
        aria-hidden
        variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { duration: 2, delay: 0.6, ease } } }}
        className="absolute top-1/3 right-[-10%] -z-10 size-[28rem] rounded-full bg-accent/20 blur-[120px] lg:right-[5%] lg:size-[36rem]"
      />

      <div className="container-x grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
        {/* Eyebrow and name */}
        <motion.div style={{ y: nameY, opacity: fade }} className="relative z-10 lg:col-span-7 lg:row-start-1 lg:self-end">
          <motion.p
            variants={fadeUp}
            custom={0.9}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-line bg-ink-soft/80 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-mute sm:text-[0.7rem] sm:tracking-[0.2em] backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {hero.availability}
          </motion.p>

          <h1 className="font-display leading-[0.86] font-extrabold tracking-[-0.04em] uppercase">
            <span className="sr-only">{site.name}</span>
            <AnimatedWord
              word={hero.firstName}
              delay={0.25}
              className="text-[clamp(3.6rem,19vw,7.5rem)] lg:text-[clamp(6rem,10vw,10.5rem)]"
            />
            <span className="flex items-end">
              <AnimatedWord
                word={hero.lastName}
                delay={0.5}
                className="text-outline text-[clamp(3.6rem,19vw,7.5rem)] lg:text-[clamp(6rem,10vw,10.5rem)]"
              />
              <motion.span
                aria-hidden
                variants={{
                  hidden: { scale: 0 },
                  show: { scale: 1, transition: { type: "spring", stiffness: 300, damping: 14, delay: 1.05 } },
                }}
                className="mb-[0.18em] ml-2 inline-block size-[clamp(0.9rem,3.5vw,1.6rem)] rounded-full bg-accent"
              />
            </span>
          </h1>
        </motion.div>

        {/* Photo */}
        <motion.div
          style={{ y: photoY }}
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none"
        >
          <motion.div
            onPointerMove={onPhotoMove}
            onPointerLeave={resetTilt}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative"
          >
            {/* The photo is revealed from the bottom, behind an accent curtain */}
            <motion.div
              variants={{
                hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)" },
                show: {
                  clipPath: "inset(0% 0% 0% 0% round 28px)",
                  transition: { duration: 1.3, delay: 0.55, ease },
                },
              }}
              className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-soft lg:aspect-[3/4]"
            >
              <motion.div
                variants={{
                  hidden: { scale: 1.35 },
                  show: { scale: 1, transition: { duration: 1.9, delay: 0.55, ease } },
                }}
                className="absolute inset-0"
              >
                <Image
                  src={site.photo.src}
                  alt={site.photo.alt}
                  width={site.photo.width}
                  height={site.photo.height}
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 26rem, 22rem"
                  className="size-full object-cover object-[50%_20%] grayscale"
                />
              </motion.div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/40" />
              <p className="absolute top-5 right-5 left-5 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-paper/80">
                <span>{site.name}</span>
                <span>{site.location}</span>
              </p>
            </motion.div>

            {/* Accent curtain that sweeps across the photo on load */}
            {!reduce && (
              <motion.div
                aria-hidden
                variants={{
                  hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)" },
                  show: {
                    clipPath: [
                      "inset(100% 0% 0% 0% round 28px)",
                      "inset(0% 0% 0% 0% round 28px)",
                      "inset(0% 0% 100% 0% round 28px)",
                    ],
                    transition: { duration: 1.5, delay: 0.1, times: [0, 0.45, 1], ease: "easeInOut" },
                  },
                }}
                className="pointer-events-none absolute inset-0 rounded-[28px] bg-accent"
              />
            )}

            {/* Spinning badge that links down to the About section */}
            <motion.a
              href="#about"
              aria-label="Scroll to About"
              variants={{
                hidden: { scale: 0, rotate: -90 },
                show: { scale: 1, rotate: 0, transition: { duration: 1, delay: 1.35, ease } },
              }}
              className="group absolute -bottom-8 -left-3 grid size-28 place-items-center rounded-full border border-line bg-ink sm:-left-10 sm:size-32"
            >
              <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full p-1.5" aria-hidden>
                <defs>
                  <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-paper font-mono text-[8.5px] uppercase">
                  <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">
                    Web Developer • Founder • Mentor •
                  </textPath>
                </text>
              </svg>
              <span className="grid size-11 place-items-center rounded-full bg-accent text-ink transition-transform duration-500 group-hover:rotate-[-45deg] sm:size-12">
                <ArrowDown className="size-5" />
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Intro and buttons */}
        <div className="relative z-10 pt-6 lg:col-span-6 lg:row-start-2 lg:pt-0">
          <motion.p
            variants={fadeUp}
            custom={1.05}
            className="max-w-xl text-lg leading-relaxed text-paper/75 sm:text-xl"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={1.2}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticLink href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
            </MagneticLink>
            <MagneticLink href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
              <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            </MagneticLink>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
