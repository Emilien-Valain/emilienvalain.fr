# emilienvalain.fr

Site vitrine d'Emilien Valain, développeur freelance aux Herbiers. Astro + îlots React (3D react-three-fiber, calculateur, démo), prise de RDV maison (PostgreSQL + emails `.ics`), PostHog sans cookies.

## Développement

```sh
cp .env.example .env          # puis compléter si besoin
docker compose up -d db       # PostgreSQL sur 127.0.0.1:5434
npm install
npm run dev                   # http://localhost:4321
```

Sans `SMTP_HOST`, les emails sont affichés dans la console. La carte du bocage se régénère avec `node scripts/carte.mjs`.

## Production (VPS)

1. Copier le projet sur le VPS, créer `.env` à partir de `.env.example` : `POSTGRES_PASSWORD` fort, SMTP OVH (`ssl0.ovh.net`, port 465), `SITE_URL=https://emilienvalain.fr`, clé PostHog.
2. `docker compose --profile prod up -d --build`
3. Reverse proxy (Caddy ou Nginx) vers `127.0.0.1:4321`, avec HTTPS.
4. Chez OVH, faire pointer l'enregistrement A de `emilienvalain.fr` vers l'IP du VPS.
5. Compléter l'hébergeur dans `src/data/site.ts` (`hebergeur`), obligatoire dans les mentions légales.

## Où modifier le contenu

- Textes, offres, prix, projets, FAQ : `src/data/site.ts`
- Horaires des créneaux : `src/lib/creneaux.ts`
- Témoignages (masqués tant que la liste est vide) : `src/components/Sections.astro`
- Rendez-vous et rappels : tables `rendez_vous` et `rappels` (`db/schema.sql`)
