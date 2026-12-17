import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import { contact, experience, education, instagramHref, isPlaceholder, site, whatsappHref } from "@/data/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s | ${site.name}`,
  },
  description: site.seo.description,
  keywords: site.seo.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    firstName: "Hitansh",
    lastName: "Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

/* Structured data so search engines understand who this site is about */
const sameAs = [
  "https://hi-techx.online",
  ...(isPlaceholder(contact.instagramHandle) ? [] : [instagramHref()]),
  ...(isPlaceholder(contact.whatsappNumber) ? [] : [whatsappHref()]),
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: new URL(site.photo.src, site.url).toString(),
  jobTitle: site.role,
  description: site.seo.description,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  worksFor: {
    "@type": "Organization",
    name: experience[0].company,
    url: experience[0].link?.href,
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: ["Web development", "Next.js", "TypeScript", "Selling websites", "Mentoring"],
  sameAs,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
