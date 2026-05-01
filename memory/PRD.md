# Dent Square — Product Requirements Document

## Original Problem Statement
Build a professional landing page for **Dent Square / डेंट स्क्वायर**, a women-owned dental clinic in Gomti Nagar, Lucknow. 5.0★ rating, 77 Google reviews. Phone: 070075 21904. Address: 1/353, Viram Khand, Viram Khand 1, Gomti Nagar, Lucknow, Uttar Pradesh 226010. Open · Closes 9 pm.

User choices:
- Site type: Landing page where users can contact and see services
- Vibe: Professional
- Integrations: None
- Real listing details (rating, reviews, address, phone, hours): Yes

## Architecture
- **Backend:** FastAPI + MongoDB (motor). Endpoints under `/api`:
  - `GET /api/clinic` — public clinic info
  - `POST /api/contact` — store contact message (name, phone, email?, service?, message)
  - `GET /api/contact` — list contact messages (admin-style; no auth yet)
  - `GET/POST /api/status` — template endpoints (kept)
- **Frontend:** React 19 + Tailwind + shadcn/ui + lucide-react. Single page at `/`.
- **Fonts:** Cabinet Grotesk (display), Manrope (body), Noto Sans Devanagari.
- **Theme:** Light, organic & earthy — Bone White `#FAFAF9`, Sage Green `#3A564A`, Terracotta `#E08570`.

## Personas
- **Prospective patient (primary):** Lucknow resident searching for a trusted dentist; wants to confirm credibility (reviews, rating), see services, get directions, and call/message quickly.
- **Existing patient:** Wants quick access to phone number, hours, and location.
- **Clinic staff (later):** Reviews submitted contact messages.

## Core Requirements (static)
- Display real Google listing data: name, Hindi name, 5.0★ / 77 reviews, address, phone, hours.
- Showcase services: General, Painless, Ortho, Extraction, RCT, Cosmetic, Cleaning, Pediatric.
- Team intro: Dr. Anita, Dr. Mohit, Dr. Uday Sharma.
- Reviews section with real Google review snippets (Sumit Kumar, Aparajita Pandey, Firdous Mansoori, etc.).
- Contact form storing leads in MongoDB.
- Click-to-call CTAs throughout (tel:+917007521904).
- Embedded Google Maps + directions link.
- Mobile-first, accessible, every interactive element has `data-testid`.

## Implemented (2026-05-01)
- Backend `/api/clinic`, `/api/contact` (POST/GET) — tested 100% pass.
- Single-page landing with sections: Header (sticky glass), Hero (asymmetric + floating Google review card), About (women-owned + team), Services (bento grid), WhyUs (stats + reasons), Reviews (animated marquee), Visit (map + hours), Contact (form + sonner toasts), Footer, FloatingCall (mobile).
- Contact form persists to MongoDB `contact_messages` and shows success state.
- All sections include kebab-case `data-testid` attributes.
- Backend + frontend test suite green (iteration_1.json — 100% pass on both).

## Backlog (P0/P1/P2)
- **P1:** Admin dashboard to view/export submitted contact messages.
- **P1:** Online appointment booking with date/time slots + email confirmation (Resend / SendGrid).
- **P1:** WhatsApp Business deep-link CTA + auto-prefilled enquiry text.
- **P2:** Multilingual toggle (English / हिंदी).
- **P2:** SEO: structured data (LocalBusiness JSON-LD), sitemap, OG image, favicon polish.
- **P2:** Before/after smile gallery with lightbox.
- **P2:** Treatment-specific landing pages (Braces, RCT, Whitening) for paid ads.
- **P2:** Patient education blog.
- **P3:** Auth + role-based admin (clinic staff vs. owner).

## Next Tasks
1. Confirm with clinic the exact daily hours and update `CLINIC.hoursDetailed` if different.
2. Replace stock images of doctors with real photos when available.
3. Add SEO meta tags + LocalBusiness JSON-LD for Google rich results.
4. (Optional) Implement appointment booking flow if the clinic wants to capture intent → action.
