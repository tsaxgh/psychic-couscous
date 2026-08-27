# PRD — Sanjay Sharma Official Campaign Website

## Original Problem Statement
Build a modern, media-heavy, bilingual (English & Hindi) editorial election campaign website for Sanjay Sharma — "The New Yorker meets modern civic digital product design". Sections: sticky blur header with EN/HI switcher, full-bleed 100svh kinetic hero, 4-column identity strip, asymmetric 5:7 About, 4-row numbered priorities accordion (01–04), verified public record timeline/metrics, 3-column masonry gallery with lightbox, dark contact section (#151515) with WhatsApp/mail CTAs, multi-column footer. Palette: #F7F5F0 / #171717 / #ECEAE4 / #151515 + red accent #C42021. Must feel award-worthy, no AI slop; framer-motion + lenis; masked line-by-line hero reveal; one slow editorial marquee; parallax hero.

## User Decisions
- Single-page site with all 9 sections
- Content hardcoded in frontend bilingual i18n file (`/app/frontend/src/i18n/content.js`)
- Stock photos (Unsplash, verified 200) as placeholders; user will upload real campaign photos later
- Contact/volunteer via WhatsApp + mailto links only (no backend form)

## Architecture
- Frontend-only React SPA (no backend dependency; template FastAPI server left untouched)
- Contexts: `LanguageContext` (EN/HI instant switch), `SmoothScrollContext` (Lenis momentum scroll + anchor scrollTo)
- Components: Header, Hero, IdentityStrip, About, Priorities, PublicRecord, Gallery (+lightbox), Marquee, Contact, Footer, Reveal/SectionHeading helpers
- Fonts: Playfair Display (display), Outfit (UI/body), Noto Sans Devanagari (Hindi)
- Motion: framer-motion (masked reveals, scroll reveals, count-up metrics, accordion), Lenis smooth scroll, CSS marquee; respects prefers-reduced-motion via MotionConfig + media queries

## User Personas
- Voters/citizens wanting candidate info in English or Hindi
- Volunteers wanting to join via WhatsApp
- Journalists verifying public record metrics

## Implemented (2026-08-27)
- All 9 sections per spec, fully bilingual EN/HI with instant client-side switcher (header + footer)
- Kinetic hero: masked line-by-line name reveal, 1.12→1.0 image zoom on load, scroll parallax, dual CTAs
- Identity strip (Constituency / Election / Year / Status)
- Asymmetric About with clipped-frame portrait + pull quote
- Priorities accordion 01–04, one-open-at-a-time, media slot + impact metric chips
- Public Record: animated count-up metrics (15,000+ / 1,200+ / 25,000+ / 50+), milestone timeline 2016–2025, 2 NGO alliance cards
- Masonry gallery (9 images) with hover captions + accessible lightbox (ESC/arrows, counter)
- Slow red editorial marquee (bilingual phrases)
- Dark contact section: huge typographic phone/WhatsApp/email links, office address, volunteer WhatsApp CTA, social icons
- Footer: sitemap, connect, language control, WCAG note, copyright + approval line
- data-testid on all interactive elements

## Placeholders (to replace with real data)
- Photos: all Unsplash stock (hero, portrait, gallery, priority media)
- Contact: +91 98100 12345, connect@sanjaysharma.in, wa.me/919810012345, office address
- Identity strip values (New Delhi Region / Legislative Assembly / 2026 / Declared Candidate)
- Social links point to platform homepages

## Backlog
- P0: Swap in real campaign photography + real contact details/social URLs
- P1: AI-generated candidate imagery if no photos available; press/news section
- P2: Volunteer form with backend storage, event calendar, donation integration
