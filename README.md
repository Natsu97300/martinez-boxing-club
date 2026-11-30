# Martinez Boxing Club — site vitrine

Site statique du Martinez Boxing Club (boxe anglaise, Cayenne). Instructions complètes : [CLAUDE.md](CLAUDE.md).

## Stack

Astro 7 (TypeScript strict) · Tailwind CSS v4 (`@tailwindcss/vite`) · GSAP · Lenis · Fontsource
(Big Shoulders Display, Instrument Serif, Instrument Sans) · `@astrojs/sitemap`.

## Commandes

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # génère dist/
npx astro check   # vérification TypeScript
```

Le design system est visible sur `/styleguide` (page non indexée).

## Où modifier quoi

- Informations officielles du club (lieu, créneaux, tarif, contacts, dossier) : `src/data/club.ts`
- Couleurs, typographies, espacements, tokens de mouvement : `@theme` dans `src/styles/global.css`
- Variable d'environnement `SITE_URL` : à définir pour activer l'URL canonique, les URL absolues Open Graph et le sitemap.

## Contenus à compléter par le club

Ne rien inventer : ces éléments restent affichés « [À COMPLÉTER] » tant qu'ils ne sont pas fournis.

- [ ] Horaires distincts par groupe d'âge, s'il y en a
- [ ] Réseaux sociaux (Facebook, Instagram…)
- [ ] Numéro d'affiliation FFBoxe (facultatif)
- [ ] Parcours d'Arnold Martinez (carrière pro, palmarès, années de coaching), photo réelle et citation, validés par lui
- [ ] Chiffres clés (licenciés, années d'existence, galas organisés)
- [ ] Prochains galas (dates, lieux) et partenaires (logos en SVG)
- [ ] Statut réel de chaque activité : déjà proposée ou en projet (handiboxe, aide aux devoirs)
- [ ] Code postal du Complexe sportif Arsène Saïbou à confirmer (97300 supposé)
- [ ] Texte BEA / Amateur à faire valider par le club
- [ ] (Optionnel) Logo en SVG ou PNG haute définition
- [ ] Favicon simplifié (provisoirement : écusson réduit)
- [ ] Nom de domaine final (pour `SITE_URL`)
