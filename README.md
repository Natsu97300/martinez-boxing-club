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
- Cours (titre, âges, photo, statut) : un fichier par cours dans `src/content/cours/`
- Animations (GSAP, Lenis) : `src/scripts/motion/` — tout est désactivé avec `prefers-reduced-motion` et le contenu reste visible sans JavaScript
- Couleurs, typographies, espacements, tokens de mouvement : `@theme` dans `src/styles/global.css`
- Domaine de production : `https://martinezboxingclub.fr` (dans `astro.config.mjs`, surchargeable par la variable `SITE_URL`).

## Textes éditoriaux à faire valider par le club

Rédigés à partir du ton défini dans CLAUDE.md, sans aucun fait ajouté :

- Accueil : accroche du hero, manifeste, introductions des sections (cours, infos pratiques, plus qu’un sport, galas, projet, partenaires, appel final)
- Les 4 valeurs (discipline, respect, réussite scolaire, inclusion)
- Résumé d’une ligne de chaque cours (`summary` dans `src/content/cours/*.md`)

## Sections masquées en attendant des données

- « Le club en chiffres » : non affichée tant que les chiffres réels ne sont pas fournis.

## Contenus à compléter par le club

Ne rien inventer : ces éléments restent affichés « [À COMPLÉTER] » tant qu'ils ne sont pas fournis.

- [ ] Horaires distincts par groupe d'âge, s'il y en a
- [ ] Réseaux sociaux (Facebook, Instagram…)
- [ ] Numéro d'affiliation FFBoxe (facultatif)
- [ ] Parcours d'Arnold Martinez (carrière pro, palmarès, années de coaching), photo réelle et citation, validés par lui
- [ ] Chiffres clés (licenciés, années d'existence, galas organisés)
- [ ] Prochains galas (dates, lieux) et partenaires (logos en SVG)
- [ ] Statut réel de chaque activité : déjà proposée ou en projet (handiboxe, aide aux devoirs), affichées « Statut à confirmer »
- [ ] Description détaillée de chaque cours (`src/content/cours/*.md`)
- [ ] Code postal du Complexe sportif Arsène Saïbou à confirmer (97300 supposé)
- [ ] Texte BEA / Amateur à faire valider par le club
- [ ] (Optionnel) Logo en SVG ou PNG haute définition
- [ ] Favicon simplifié (provisoirement : écusson réduit)
- [ ] Hébergement à choisir : GitHub Pages (DNS chez IWS) ou hébergement IWS
