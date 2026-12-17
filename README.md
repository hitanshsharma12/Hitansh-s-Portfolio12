# Hitansh Sharma: Personal Portfolio

A personal brand site built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**.

## Folder structure

```
.
├── app/
│   ├── layout.tsx            # Fonts, SEO metadata, JSON-LD structured data
│   ├── page.tsx              # Puts the sections together
│   ├── globals.css           # Tailwind, colour tokens, utilities, reduced-motion rules
│   ├── icon.svg              # Favicon
│   ├── apple-icon.tsx        # iPhone/iPad home-screen icon (generated)
│   ├── opengraph-image.tsx   # Social share preview image (generated)
│   ├── robots.ts             # robots.txt
│   └── sitemap.ts            # sitemap.xml
├── components/
│   ├── Navbar.tsx            # Sticky navbar, active-section highlight, mobile menu
│   ├── Hero.tsx              # Photo, name, intro, buttons, page-load animation
│   ├── Marquee.tsx           # Scrolling accent band
│   ├── About.tsx             # Story, skills, education
│   ├── Experience.tsx        # Timeline of roles
│   ├── Contact.tsx           # Contact section: WhatsApp, Instagram, email
│   ├── ContactForm.tsx       # Form with validation
│   ├── Footer.tsx
│   ├── Providers.tsx         # Framer Motion: respects reduced-motion settings
│   ├── ScrollProgress.tsx    # Accent progress bar at the top
│   └── ui/
│       ├── Icons.tsx
│       ├── MagneticLink.tsx  # Buttons that follow the cursor slightly
│       ├── PlaceholderText.tsx
│       ├── Reveal.tsx        # Fade-up on scroll
│       └── SectionLabel.tsx
├── data/
│   └── site.ts               # ALL text and links live here
├── public/
│   └── images/
│       └── hitansh-sharma.jpg
├── .env.example
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Before you go live: fill in the placeholders

Open `data/site.ts` and replace every value in `[square brackets]`:

| Field | What to put |
| --- | --- |
| `contact.whatsappNumber` | Your number with country code, digits only, e.g. `91` + your 10 digits |
| `contact.instagramHandle` | Your Instagram username, without `@` |
| `contact.email` | The email address you want messages sent to |
| `experience[].period` | Start years for HiTech Services and Scaler Academy |
| `education.grade` | Optional. Add a grade or highlight, or set it to `""` to hide it |

Also set your live domain in `.env.local` (see the commands below), or edit `site.url`.

Placeholders show with a **dashed orange outline** on the page, so any you miss are easy to spot.

### How the contact form sends messages

- **Default:** the form opens the visitor's email app with their message filled in, addressed to `contact.email`.
- **Optional:** to receive messages directly without the visitor's email app, create a free form at [formspree.io](https://formspree.io), copy its endpoint URL (looks like `https://formspree.io/f/abcdwxyz`) and paste it into `contact.formEndpoint`.

## Commands: setup to deploy

### 1. Install Node.js
Install Node.js 20.9 or newer from <https://nodejs.org>, then check it:

```bash
node -v
```

### 2. Get the code and install dependencies

```bash
git clone https://github.com/hitanshsharma12/Hitansh-s-Portfolio12.git
```

```bash
cd Hitansh-s-Portfolio12
```

```bash
npm install
```

> Starting a project like this from scratch, the equivalent commands would be:
> `npx create-next-app@latest my-portfolio --ts --tailwind --app --no-src-dir --import-alias "@/*"`, then `npm install framer-motion`.

### 3. Set your site URL

```bash
cp .env.example .env.local
```

Then edit `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real domain.

### 4. Run it locally

```bash
npm run dev
```

Open <http://localhost:3000>.

### 5. Check for errors and build for production

```bash
npm run typecheck
```

```bash
npm run build
```

```bash
npm run start
```

### 6. Deploy to Vercel

```bash
npm install -g vercel
```

```bash
vercel login
```

```bash
vercel
```

```bash
vercel --prod
```

In the Vercel dashboard, under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your domain, then redeploy. Under **Settings → Domains** you can connect a custom domain.

You can also deploy without the CLI: push this repository to GitHub, then import it at <https://vercel.com/new>.

## Customising

- **Accent colour:** change `--color-accent` in `app/globals.css`.
- **Photo:** replace `public/images/hitansh-sharma.jpg`, then update `photo.width`, `photo.height` and `photo.alt` in `data/site.ts`.
- **Motion:** all animations switch off automatically when a visitor has "reduce motion" turned on in their system settings.
