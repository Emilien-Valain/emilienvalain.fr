# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro with React islands (react-three-fiber for the 3D hero, the playable demo, the commission calculator and the booking module). `@astrojs/node` adapter, self-hosted on a VPS with Docker and PostgreSQL on the same VPS. Never Vercel. PostHog in cookieless mode (no consent banner), tracking booked calls, callback requests and calculator usage.

## Users

- **Primary: local TPE owners in Vendée** (Les Herbiers, Puy du Fou / Vendée Bocage area): gîte and chambre d'hôtes hosts, shops, artisans, small industrial companies. Not technical. Often running the business alone, evaluating on a phone in the evening. Their job: find someone trustworthy and nearby who can build the tool their business needs, at a price they can justify, without being locked into a subscription.
- Secondary: anyone landing from GitHub or a referral who wants to judge Emilien's skill level.

## Product Purpose

Showcase and lead-generation site for Emilien Valain, freelance developer (micro-entrepreneur, alongside a salaried job). Success = a visitor books a 30-minute discovery call or leaves a number for a callback.

## Positioning

A local developer who builds custom business tools (booking, e-commerce, back-office) that replace SaaS subscriptions and platform commissions, at fixed prices, with the client owning their code. Proof: he runs his own SaaS (DirectLoc) and shipped real client platforms. One-line pitch direction: « Je construis les outils qui font tourner votre activité, pas juste une vitrine. »

## Operating Context

- Contact paths: (a) custom booking module for a 30-min call: Saturday 9:00–12:00, weekdays 18:15–20:00, phone or Jitsi video, confirmation email with an `.ics` attachment, no Cal.com, no calendar sync; (b) « Laissez votre numéro, je vous rappelle sous 24 h, garanti », emphasised on mobile.
- Process (« Mon fonctionnement »): appel 30 min gratuit → devis prix fixe sous 48 h → démo chaque semaine sur URL de test → mise en ligne + 30 jours de corrections offerts → maintenance optionnelle. Payment 30/40/30. Client owns the code.
- Delivery times in calendar weeks: site vitrine 2–3, réservation 4–6, e-commerce 6–10.

## Capabilities and Constraints

- Offers, labelled « Tarifs de lancement »: Site vitrine dès 600 € (1 to 3 pages, client-provided copy); Outil de réservation ou RDV dès 1 500 €; E-commerce (B2B incl.) dès 3 000 €; Maintenance + hébergement 30 €/mois (50 €/mois e-commerce).
- Price arguments allowed: SaaS like elloha costs 24–59 €/mois (≈ 860–2 100 € over 3 years) without ownership; at ~17 % OTA commission on a 666 € average basket, 1 500 € ≈ 13 direct bookings.
- Secondary « Aussi » block, sur devis: automatisations, cloud privé (Nextcloud / Immich / Jellyfin, from his own homeserver), visibilité locale.
- Pages: `/`, `/projets/[slug]` (directloc, taran, stigey), `/rdv`, `/mentions-legales`, `/confidentialite`. No blog at launch. French only.
- Conversion levers: OTA commission calculator, playable demo of a real tool, sticky mobile CTA, availability line (« 1 projet en janvier », only when true), testimonials section built but hidden until real ones exist.
- Legal: Emilien Valain, entrepreneur individuel, SIRET 89887505900039, 2 rue de la Bachellerie, Saint-Laurent-sur-Sèvre. TVA non applicable, art. 293 B du CGI. Contact: contact@emilienvalain.fr.

## Brand Commitments

- Name: Emilien Valain (personal name, no brand). Domain emilienvalain.fr.
- Binding visual asks from the user: editorial premium, very polished, impressive enough to prove skill; one 3D feature (hero showing real project screens, lazy-loaded, static fallback, respects reduced motion).
- Tone: direct, warm, concrete, in plain French for non-technical owners. No jargon without translation.

## Evidence on Hand

- **DirectLoc** (`../MaResa`, https://directloc.app): his own white-label direct-booking SaaS for gîtes/chambres d'hôtes/small hotels. Multi-tenant by domain, Stripe Connect payments, availability engine, pricing rules, back-office. Next.js 16, Drizzle, PostgreSQL.
- **Taran Industrie** (`../TaranMedusa`): B2B e-commerce on Medusa 2 + Next.js. Pro/Particulier HT/TTC display, SIRET validation via INSEE Sirene, -20 % pro price list, Colissimo weight-based shipping.
- **Stigey** (`../Stigey`): head spa practitioner. Custom zero-subscription booking engine (Next.js) + Shopify shop for scalp-care products.
- Side projects (« Lab »): MarchyBar, omarchy-t2-fan-control, SyncPotes, comme-tu-veux.
- Club Terrier (tattoo studio site): not live yet, do not show.
- **Absent, never fabricate**: testimonials, client logos beyond the three named, revenue/traffic figures for clients, a portrait photo (placeholder slot).

## Product Principles

1. Prove by showing: every claim is backed by a working demo or a real project.
2. Speak the owner's language: money saved, time saved, ownership, nearby human.
3. Honest pricing up front: ranges visible, what's included explicit.
4. Contact must be effortless on a phone in the evening.
5. The site itself is the portfolio piece: fast, accessible, flawless.

## Accessibility & Inclusion

WCAG 2.2 AA. Readable by older, non-technical owners: generous type size, strong contrast, no meaning carried by motion alone, `prefers-reduced-motion` respected (3D falls back to a static image).
