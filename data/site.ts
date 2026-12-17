/**
 * ─────────────────────────────────────────────────────────────
 *  ALL TEXT AND LINKS FOR THE SITE LIVE IN THIS FILE.
 * ─────────────────────────────────────────────────────────────
 *
 *  Anything wrapped in [square brackets] is a PLACEHOLDER.
 *  Search this file for "[" and replace each one with your real details:
 *
 *   1. site.url                → your live domain
 *   2. contact.email           → your public email
 *   3. contact.whatsappNumber  → your number with country code, digits only
 *   4. contact.instagramHandle → your Instagram username
 *   5. experience[].period     → start years for each role
 *   6. education.grade         → optional, delete if you don't want it
 *
 *  Placeholders render with a dashed outline in the browser, so you can
 *  spot any you missed.
 */

export const site = {
  name: "Hitansh Sharma",
  shortName: "Hitansh",
  initials: "HS",
  role: "Web Developer, Founder & Mentor",
  location: "India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com",
  locale: "en_IN",

  seo: {
    title: "Hitansh Sharma | Web Developer, Founder & Mentor",
    description:
      "Hitansh Sharma is a freelance web developer, content creator and mentor from India, and the founder of HiTech Services. He builds websites and teaches people how to sell websites to clients.",
    keywords: [
      "Hitansh Sharma",
      "HiTech Services",
      "freelance web developer India",
      "Next.js developer",
      "website development",
      "sell websites to clients",
      "web development mentor",
    ],
  },

  photo: {
    src: "/images/hitansh-sharma.jpg",
    alt: "Black and white portrait of Hitansh Sharma wearing dark rectangular sunglasses and a black puffer jacket, smiling and tilting his head",
    width: 1080,
    height: 1620,
  },
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "Web Developer · Founder · Mentor",
  firstName: "Hitansh",
  lastName: "Sharma",
  intro:
    "I build websites that win clients, and I teach people how to sell websites of their own.",
  availability: "Based in India · Open to new projects",
  primaryCta: { label: "Work with me", href: "#contact" },
  secondaryCta: { label: "See my experience", href: "#experience" },
  marquee: [
    "Web Development",
    "Founder of HiTech Services",
    "Content Creation",
    "Mentoring",
    "Selling Websites",
    "Next.js",
  ],
};

export const about = {
  label: "About",
  heading: "Code, clients and the people I teach.",
  story: [
    "I'm Hitansh, a web developer from India. I studied Computer Science at Himachal Pradesh University and started freelancing alongside my studies, building websites for real clients.",
    "That work grew into HiTech Services, where I build websites for businesses. Along the way I realised the hardest part for most developers isn't the code, it's finding clients and selling the work.",
    "So now I do both. I build websites, and through mentoring and content I teach people how to sell websites to clients and turn their skills into income.",
  ],
  skillsHeading: "What I work with",
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Responsive design",
    "Selling websites to clients",
    "Mentoring",
    "Content creation",
  ],
};

export const education = {
  degree: "B.E. Computer Science",
  school: "Himachal Pradesh University",
  year: "2024",
  grade: "[Optional: add your grade or a highlight, or delete this line]",
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  link?: { label: string; href: string };
};

export const experienceSection = {
  label: "Experience",
  heading: "What I've been building.",
};

export const experience: ExperienceItem[] = [
  {
    role: "Founder",
    company: "HiTech Services",
    period: "[Start year] – Present",
    description:
      "I run HiTech Services, a web services business that designs and builds websites for clients.",
    highlights: [
      "Lead every project from first call to launch",
      "Design and develop fast, mobile-first websites",
      "Handle client communication, pricing and delivery",
    ],
    link: { label: "hi-techx.online", href: "https://hi-techx.online" },
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    period: "3+ years",
    description:
      "For more than three years I've built websites for clients as a freelancer, from first draft to live site.",
    highlights: [
      "Build custom websites with modern tools",
      "Turn client goals into clear, working pages",
      "Manage projects directly with clients",
    ],
  },
  {
    role: "Mentor",
    company: "Scaler Academy",
    period: "[Start year] – [End year or Present]",
    description:
      "I mentor learners at Scaler Academy, helping them grow as developers.",
    highlights: [
      "Guide learners through web development",
      "Share practical advice from real client work",
    ],
  },
];

export const contact = {
  label: "Contact",
  heading: "Let's build something together.",
  intro:
    "Tell me about your project, or what you want to learn. I'll get back to you as soon as I can.",
  email: "[your@email.com]",
  /** Digits only, with country code. Example format: 91XXXXXXXXXX */
  whatsappNumber: "[91XXXXXXXXXX]",
  whatsappMessage: "Hi Hitansh, I found your website and would like to talk.",
  /** Username only, without the @ */
  instagramHandle: "[your_instagram_handle]",
  /**
   * Optional: paste a form endpoint (for example from Formspree) to receive
   * messages directly. Leave empty and the form opens the visitor's email app
   * with the message filled in, addressed to `email` above.
   */
  formEndpoint: "",
  form: {
    nameLabel: "Your name",
    emailLabel: "Your email",
    messageLabel: "Your message",
    submit: "Send message",
    sending: "Sending…",
    success: "Thanks! Your message is on its way.",
    mailtoSuccess: "Your email app should open with your message ready to send.",
    error: "Something went wrong. Please try WhatsApp or Instagram instead.",
  },
};

export const footer = {
  note: "Designed and built by Hitansh Sharma with Next.js.",
};

/** True if a value still contains a [placeholder]. */
export const isPlaceholder = (value: string) => /\[[^\]]+\]/.test(value);

/** Builds the WhatsApp click-to-chat link. */
export const whatsappHref = () =>
  `https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    contact.whatsappMessage,
  )}`;

/** Builds the Instagram profile link. */
export const instagramHref = () =>
  `https://instagram.com/${contact.instagramHandle.replace(/^@/, "")}`;
