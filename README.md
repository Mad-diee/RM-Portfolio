# Rohini Portfolio

A modern, premium personal portfolio website built with Next.js 15, showcasing the intersection of technology and business.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app                    # Next.js App Router pages
  layout.tsx            # Root layout with metadata & providers
  page.tsx              # Home page (all sections)
  loading.tsx           # Loading screen
  not-found.tsx         # Custom 404 page

/components             # React components
  navbar.tsx            # Sticky navigation
  hero.tsx              # Hero section
  about.tsx             # About section
  experience.tsx        # Experience timeline
  education.tsx         # Education timeline
  skills.tsx            # Skills grid
  certifications.tsx    # Certification cards
  projects.tsx          # Projects with filtering
  achievements.tsx      # Animated statistics
  contact.tsx           # Contact form & footer
  scroll-utils.tsx      # Scroll progress & back-to-top
  theme-provider.tsx    # Dark/light mode
  page-transition.tsx   # Page transitions
  /ui                   # Reusable UI primitives
    button.tsx
    card.tsx
    badge.tsx
    section.tsx

/lib                    # Utilities & data
  data.ts               # Site content & configuration
  utils.ts              # Helper functions

/styles
  globals.css           # Global styles & Tailwind

/public                 # Static assets
  favicon.ico
  og-image.png
  resume.pdf
```

## Customization

1. Update personal info in `lib/data.ts`
2. Replace profile photo placeholder in `components/hero.tsx`
3. Add your resume to `public/resume.pdf`
4. Update social links in `lib/data.ts`
5. Wire contact form to a service (Formspree, Resend, etc.)

## Deploy on Vercel

```bash
npm run build
```

Push to GitHub and import the repository on [Vercel](https://vercel.com).

## License

MIT
