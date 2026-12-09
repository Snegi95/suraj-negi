# Project memory

## Product intent & audience

- Personal promotion/portfolio site for Suraj Negi (freelancer), rebuilt from an earlier Vercel-deployed site (`suraj-negi.vercel.app`).
- Goal: attract client inquiries; owner explicitly wants more detail so clients trust the site and feel it's "real."
- Two equal service focuses: **Web Development** and **Digital Marketing** — both need dedicated, detailed showcase sections.
- Audience: potential clients; key conversion paths are contact form (saves to DB) and WhatsApp chat.

## Brand personality & voice

- Premium, professional, confident — dark theme, credibility-driven (stats, process detail, deliverables).
- Trust-building via concrete deliverables (SEO, mobile responsiveness, campaign tracking, reporting) rather than generic claims.
- Hindi/Hinglish communication with the owner; site content in English.

## Visual design & UX direction

- Dark premium theme, hero with background imagery and messaging focused on trust, visibility, and enquiries.
- Sections: Navbar, Hero (stats like 50+ projects / 3x growth, scrolling client logos), **dedicated Web Development showcase** (deliverables: SEO, responsive, performance), **dedicated Digital Marketing showcase** (campaign tracking, reporting), Services, About (real owner photo), Portfolio (6 projects, hover zoom), detailed Process (discovery → build → optimization steps), Pricing, honest Trust section (replaced generic testimonials: clear scope, direct communication, full ownership), FAQ, Footer.
- Floating WhatsApp button on all pages.
- Contact form includes a privacy reassurance note.
- Polished hover/animation interactions throughout; avoid generic/cookie-cutter presentation.

## Decisions, constraints & rationale

- Tech: Vite + React + JSX + Tailwind; icons only via lucide-react; `@/` path alias (per `.bolt/prompt`).
- Detailed service explanations added because owner wants depth to build client confidence across both service lines.
- Generic testimonials replaced with an honest trust section — owner prefers authenticity over fabricated proof.
- Contact/inquiry form persists to a database table for owner review.
- Real contact details: `snegi4675@gmail.com` / `surajnegi375@gmail.com` (clickable in Contact + Footer), phone/WhatsApp `+91 7503308365`.
- One Services section edit failed to apply earlier due to spacing mismatch; fixed via targeted edit. Build verified working after latest changes.

## Open questions & assumptions

- Primary vs. secondary email usage still unclear (both displayed).
- Owner's real portfolio case studies, pricing tiers, and service specifics still largely inferred/stock — need confirmation.
- Client logos and stats (50+ projects, 3x growth) remain unverified claims.
- Web Development vs. Digital Marketing: does the owner want one emphasized, or truly equal billing?