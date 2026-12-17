import { footer, instagramHref, isPlaceholder, contact, nav, site, whatsappHref } from "@/data/site";
import { ArrowUpRight } from "./ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "WhatsApp", href: whatsappHref(), missing: isPlaceholder(contact.whatsappNumber) },
    { label: "Instagram", href: instagramHref(), missing: isPlaceholder(contact.instagramHandle) },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line pt-16 pb-8">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-paper/70 transition-colors duration-300 hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.missing ? "#contact" : s.href}
                    {...(s.missing ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group inline-flex items-center gap-1 text-paper/70 transition-colors duration-300 hover:text-accent"
                  >
                    {s.label}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 self-start rounded-full border border-line px-5 py-3 text-sm transition-colors duration-300 hover:border-accent hover:text-accent md:self-auto"
          >
            Back to top
            <ArrowUpRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          className="mt-16 font-display text-[19vw] leading-[0.8] font-extrabold tracking-[-0.05em] text-paper/[0.06] uppercase select-none lg:text-[16.5vw]"
        >
          {site.shortName}
          <span className="text-accent/60">.</span>
        </p>

        <div className="mt-8 flex flex-col justify-between gap-2 font-mono text-xs text-mute sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
