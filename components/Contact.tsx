import { contact, instagramHref, isPlaceholder, whatsappHref } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";
import PlaceholderText from "./ui/PlaceholderText";
import ContactForm from "./ContactForm";
import { ArrowUpRight, InstagramIcon, MailIcon, WhatsAppIcon } from "./ui/Icons";

const channels = [
  {
    label: "WhatsApp",
    value: contact.whatsappNumber,
    display: isPlaceholder(contact.whatsappNumber) ? contact.whatsappNumber : `+${contact.whatsappNumber}`,
    href: whatsappHref(),
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "Instagram",
    value: contact.instagramHandle,
    display: isPlaceholder(contact.instagramHandle) ? contact.instagramHandle : `@${contact.instagramHandle}`,
    href: instagramHref(),
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "Email",
    value: contact.email,
    display: contact.email,
    href: `mailto:${contact.email}`,
    icon: MailIcon,
    external: false,
  },
];

export default function Contact() {
  const [lead, ...rest] = contact.heading.split(" ");
  const last = rest.pop();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grain relative overflow-hidden border-t border-line py-28 sm:py-36 lg:py-44"
    >
      <div
        aria-hidden
        className="absolute -bottom-40 left-1/2 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="container-x">
        <Reveal>
          <SectionLabel index="03">{contact.label}</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id="contact-heading"
            className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,9vw,7.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
          >
            {lead} {rest.join(" ")} <span className="text-accent">{last}</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Direct channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-paper/70">{contact.intro}</p>
            </Reveal>
            <ul className="mt-10 space-y-3">
              {channels.map(({ label, value, display, href, icon: Icon, external }, i) => {
                const missing = isPlaceholder(value);
                return (
                  <Reveal as="li" key={label} delay={i * 0.06}>
                    <a
                      href={missing ? "#contact" : href}
                      {...(external && !missing ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      aria-disabled={missing || undefined}
                      className="group flex items-center gap-5 rounded-2xl border border-line p-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent hover:bg-accent hover:text-ink"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper/5 text-paper transition-colors duration-500 group-hover:bg-ink group-hover:text-accent">
                        <Icon />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mute transition-colors duration-500 group-hover:text-ink/70">
                          {label}
                        </span>
                        <span className="mt-1 block truncate font-medium">
                          <PlaceholderText text={display} />
                        </span>
                      </span>
                      <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                      {external && !missing && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          {/* Form */}
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
