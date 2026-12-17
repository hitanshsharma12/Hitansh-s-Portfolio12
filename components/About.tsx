import { about, education } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";
import PlaceholderText from "./ui/PlaceholderText";
import { GraduationIcon } from "./ui/Icons";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-28 sm:py-36 lg:py-44">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Heading column (sticks while the story scrolls on desktop) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionLabel index="01">{about.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="about-heading"
                className="mt-6 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
              >
                {about.heading}
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Story, skills, education */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="space-y-6">
            {about.story.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p
                  className={
                    i === 0
                      ? "text-xl leading-relaxed text-paper sm:text-2xl"
                      : "text-lg leading-relaxed text-paper/65"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-mute">{about.skillsHeading}</h3>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {about.skills.map((skill) => (
                <li
                  key={skill}
                  className="cursor-default rounded-full border border-line px-4 py-2 text-sm text-paper/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-16">
            <article className="group relative overflow-hidden rounded-3xl border border-line bg-ink-soft p-7 transition-colors duration-500 hover:border-paper/30 sm:p-9">
              <span
                aria-hidden
                className="text-outline pointer-events-none absolute -right-3 -bottom-10 font-display text-[7rem] leading-none font-extrabold opacity-25 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 sm:text-[10rem]"
              >
                {education.year}
              </span>
              <div className="relative pb-16 sm:pb-20">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  <GraduationIcon className="size-4" />
                  Education
                </p>
                <h3 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {education.degree}
                </h3>
                <p className="mt-2 text-lg text-paper/70">
                  {education.school} · Class of {education.year}
                </p>
                {education.grade && (
                  <p className="mt-4 text-sm text-mute">
                    <PlaceholderText text={education.grade} />
                  </p>
                )}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
