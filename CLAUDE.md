# CLAUDE.md — Site vitrine du Martinez Boxing Club (MBC)

> Fichier d'instructions permanent pour Claude Code. À lire intégralement avant toute tâche.
> Langue du site : **français**. Langue du code et des commits : anglais.

---

## 0. À FAIRE EN PREMIER (à chaque session)

1. **Invoke the `frontend-design` skill before writing any frontend code.** Never skip this step.
2. Relire la section 2 (direction artistique) et la section 4 (motion) avant de toucher à l'UI.
3. Travailler par petites étapes : proposer un plan, coder, vérifier (`npm run build` + aperçu), puis commit.

---

## 1. Le projet

- **Client** : Martinez Boxing Club, association de **boxe anglaise** à **Cayenne (Guyane)**.
- **Public du club** : principalement des **enfants et adolescents de 6 à 18 ans**. Le club ne propose **pas de fitness**.
- **Mission** : relancer la boxe en Guyane autour de la jeunesse et des quartiers, avec des valeurs de discipline, de respect, de transmission et d'inclusion (handiboxe, accompagnement scolaire).
- **Cibles du site** :
  1. Les **parents**, qui veulent rassurer, comprendre l'encadrement et inscrire leur enfant.
  2. Les **jeunes**, qui veulent avoir envie et s'identifier.
  3. Les **partenaires** (collectivités, entreprises, financeurs), qui veulent voir le sérieux et l'impact social.
- **Objectifs de conversion** : (1) demande d'inscription ou de séance d'essai, (2) prise de contact partenaire, (3) venue aux galas.
- **Ton éditorial** : chaleureux, digne, direct. Phrases courtes. On parle de **progression, de respect et de transmission**, jamais de violence. Tutoiement pour les jeunes dans les accroches, vouvoiement pour les parents et partenaires dans les blocs d'information.

### 1.1 Informations officielles (source : flyer « Inscriptions & licences »)

> Ces données sont la **source de vérité**. Les reprendre telles quelles, sans les reformuler ni les compléter. Les centraliser dans `src/data/club.ts` pour qu'un seul fichier soit à modifier chaque saison.

| Donnée | Valeur |
|---|---|
| Nom | Martinez Boxing Club (signature : « Team Martinez ») |
| Statut | Association déclarée (loi 1901), Économie sociale et solidaire, créée en 2023 (registre SIRENE : 23/08/2023) |
| N° RNA | **W9C1009218** |
| SIREN / SIRET | 924 015 431 / 924 015 431 00019 |
| Siège social | Bâtiment C, n° 54, Cité Mont-Lucas 1, 97300 Cayenne (**uniquement dans les mentions légales**, ce n'est pas le lieu d'entraînement) |
| Fédération | Club **affilié à la FFBoxe** (Fédération française de boxe) |
| Président | **Moustapha ALADJI** (directeur de la publication du site) |
| Entraîneur | **Arnold Martinez**, ancien boxeur professionnel, coach du club |
| Discipline | Boxe anglaise |
| Licences proposées | **BEA** (Boxe Éducative Assaut) ou **Amateur**, FFBoxe |
| Lieu d'entraînement | **Complexe sportif Arsène Saïbou**, Rénovation Urbaine, **Cayenne** |
| Entraînements | **Mercredi 16 h 00 – 18 h 00** · **Samedi 10 h 00 – 12 h 00** |
| Tarif | **100 € par an** (licence) |
| Règlement | Espèces · Chèque à l'ordre du club · Virement bancaire |
| Inscriptions | Rentrée de septembre |
| Téléphone | **0694 07 63 14** (lien `tel:+594694076314`) |
| E-mail | **contact@martinezboxingclub.fr** (adresse sur le domaine du club depuis le 03/12/2026, redirigée par ImprovMX vers la boîte Gmail du club ; ancienne adresse affichée : martinezboxingclubo8@gmail.com) |
| Formulaires FFBoxe | https://www.ffboxe.com/certificat-medical (renvoyer vers ce lien, **ne pas héberger** les formulaires : ils changent chaque saison) |

**Dossier d'inscription** (à afficher sous forme de *checklist* interactive, cochable, sans envoi de données) :
1. **Certificat médical** de moins de 3 mois, sur le formulaire officiel FFBoxe de la saison en cours, rempli et tamponné par le médecin. Formulaires : BEA – certificat médical · Amateur – certificat médical · Amateur – certificat ophtalmo.
2. **Pièces d'identité** : photocopie de celle de l'enfant et de celle du parent ou représentant légal.
3. **Assurance extrascolaire** : attestation en cours de validité.
4. **Carte Vitale** : photocopie.
5. **Carnet de vaccination** : photocopie de la page fièvre jaune.
6. **Règlement complet** : montant total de la licence.

**Message obligatoire** (bloc « Important », fond rouge club, texte blanc) : *« Aucun accès au ring ne sera possible sans un dossier complet, pour des raisons d'assurance obligatoire. »*

Formule de signature reprise du flyer : *« Sportivement, l'équipe du Martinez Boxing Club »*.

### 1.2 Identité existante à respecter

- **Logo** : écusson avec boxeur en capuche rouge, drapeaux **France**, **Guyane** et **République dominicaine**, couronne de laurier rouge, étoiles, inscription « MARTINEZ BOXING CLUB – TEAM MARTINEZ ». Le logo ne se redessine pas et ne se déforme pas.
- **Rouge club** : `#C80F2E` (relevé sur le flyer). C'est la couleur d'identité officielle : token `--color-club-red`.
- **Typographie du flyer** : grotesque condensée en capitales pour les titres. Le site garde cet esprit avec `Big Shoulders Display`.
- **Codes graphiques du flyer à réutiliser** : numérotation de sections en rouge (« 01 », « 02 », « 03 »), filets noirs épais, gros chiffre pour le tarif (« 100 € »), bandeau « Important » rouge.

---

## 2. Direction artistique — « Lumière de salle »

**Aesthetic direction (commit to it):** *cinematic chiaroscuro, editorial sport documentary*. Le site doit avoir le même rendu que les photos fournies : fonds presque noirs, **lumière chaude et rasante** de fin d'après-midi tropicale, cuir **bordeaux** des gants, **crème** des bandes de boxe, béton brut, végétation en arrière-plan.

**Mots-clés** : warm low-key lighting · deep blacks · oxblood leather · cream hand wraps · raw concrete · film grain · editorial layout · documentary storytelling · dignity · transmission.

### 2.1 Palette (design tokens, OKLCH)

| Token | Rôle | OKLCH | Hex (réf.) |
|---|---|---|---|
| `--color-ink` | Fond principal | `oklch(14.2% 0.004 50.5)` | `#0B0908` |
| `--color-charcoal` | Fond secondaire, cartes | `oklch(20.4% 0.008 48.3)` | `#1A1614` |
| `--color-concrete` | Bordures, séparateurs | `oklch(32.6% 0.014 62.9)` | `#3A332D` |
| `--color-oxblood` | Couleur signature (gants) | `oklch(36.6% 0.112 19.9)` | `#6E1E25` |
| `--color-oxblood-light` | Survols, aplats | `oklch(44.1% 0.134 20.2)` | `#8E2A32` |
| `--color-club-red` | Rouge officiel du club (logo, flyer, maillots) : numéros de section, CTA principal, bandeau « Important » | `oklch(53% 0.208 22.2)` | `#C80F2E` |
| `--color-cream` | Texte principal, bandes | `oklch(90% 0.026 76.8)` | `#E8DCCB` |
| `--color-gold` | Lumière, accents de texte, focus | `oklch(74.9% 0.107 71.3)` | `#D8A25E` |
| `--color-muted` | Texte secondaire | `oklch(70.7% 0.019 73)` | `#A89F94` |

**Règles de contraste (WCAG AA), vérifiées** :
- Crème sur encre : 14.7:1 ✅ texte courant.
- Muted sur encre : 7.6:1 ✅ texte courant.
- Or sur encre : 8.7:1 ✅ texte courant et accents.
- Rouge club sur encre : 3.4:1, **grands textes uniquement** (≥ 24px, ou ≥ 19px en gras), par exemple les numéros « 01 / 02 / 03 ».
- Texte **blanc** sur rouge club : 5.9:1 ✅ (boutons, bandeau « Important »). Texte crème sur rouge club : 4.4:1, grands textes uniquement.
- Bordeaux sur encre : 2.4:1, **jamais pour du texte**. Le bordeaux sert aux aplats, fonds de boutons (avec texte crème, 8.3:1) et éléments décoratifs.
- Utiliser `color-mix(in oklch, …)` pour les variantes, jamais de couleurs codées en dur hors tokens.

### 2.2 Typographie

- **Display** : `Big Shoulders Display` (variable, 100→900). Titres en capitales, serrés, ambiance affiche de gala. Utiliser l'axe de graisse pour les animations (*variable font animation*).
- **Accent éditorial** : `Instrument Serif` *italic*, réservé aux mots chargés d'émotion dans les titres (ex. « la *transmission* », « *ensemble* »), en couleur or.
- **Texte courant** : `Instrument Sans` (variable).
- Auto-hébergement via **Fontsource** (`@fontsource-variable/...`, vérifier le nom exact des paquets), `font-display: swap`, **preload** uniquement de la police display.
- **Fluid type scale with `clamp()`**. Le titre du hero doit être *oversized display typography* (jusqu'à ~14vw sur desktop).
- `text-wrap: balance` sur les titres, `text-wrap: pretty` sur les paragraphes.
- **Interdits** : Inter, Roboto, Arial, polices système en display.

### 2.3 Matière et profondeur

- **Grain overlay** global (SVG `feTurbulence` en `position: fixed`, opacité 4–6 %, `pointer-events: none`).
- **Light shaft** : dégradés radiaux/linéaires chauds (or à faible opacité) qui imitent la lumière de fenêtre des photos, posés en `mix-blend-mode: soft-light` ou `screen`.
- Vignettage léger sur les photos plein cadre (`radial-gradient` vers l'encre).
- Bordures fines en `--color-concrete`, coins **droits ou très peu arrondis** (≤ 4px). Pas de glassmorphism.

### 2.4 À éviter absolument (anti « AI slop »)

- Dégradés violet/bleu, néons, fonds blancs génériques.
- Le schéma « hero centré + 3 cartes de features + témoignages en carrousel ».
- Icônes génériques partout (pas d'icône « poing » ou « éclair » clip-art).
- Emojis dans l'interface.
- Vocabulaire guerrier (« écraser », « détruire », « KO »…).

---

## 3. Stack technique (choix arrêtés)

| Besoin | Outil | Pourquoi |
|---|---|---|
| Framework | **Astro** (dernière version stable) + **TypeScript strict** | Site vitrine statique, ultra-rapide, zéro JS par défaut, *islands* si besoin |
| Styles | **Tailwind CSS v4** (`@tailwindcss/vite`), tokens dans `@theme` | Design tokens natifs en variables CSS |
| Animation | **GSAP** (gratuit, plugins inclus) : **ScrollTrigger**, **SplitText**, **DrawSVG** | Standard du motion design web |
| Smooth scroll | **Lenis**, synchronisé avec ScrollTrigger via `gsap.ticker`, **desktop only** | Fluidité sans casser le scroll natif mobile |
| Transitions de page | **Cross-document View Transitions** (`@view-transition { navigation: auto; }`) + `view-transition-name` | Natif, pas de SPA nécessaire |
| Images | `astro:assets` (`<Picture>`), formats **AVIF + WebP**, `sizes` responsives | Performance |
| Contenu | **Astro Content Collections** (Markdown) pour les cours et les galas | Le club pourra modifier les textes sans toucher au code |
| SEO | `@astrojs/sitemap`, JSON-LD `SportsClub`, balises Open Graph | Référencement local |
| Formulaire | Service de formulaire statique (Web3Forms ou Formspree), à confirmer | Pas de backend |
| Hébergement | **GitHub** + **GitHub Actions** → **GitHub Pages** (action officielle `withastro/action`) | Gratuit, déploiement auto à chaque push sur `main` |

**Pas de Three.js / WebGL lourd.** Une partie des visiteurs naviguera sur mobile en 4G : la priorité, c'est la vitesse. La profondeur vient de la lumière, du grain et du motion, pas de la 3D.

**Privilégier le CSS natif quand il suffit** : *scroll-driven animations* (`animation-timeline: scroll()` / `view()`), `@starting-style`, `interpolate-size: allow-keywords`, `linear()` easing, `:has()`, container queries, `scroll-snap`, Popover API.

---

## 4. Motion design — système et signature

### 4.1 Principes

- *Motion that reinforces the narrative, not decoration.* Chaque animation doit raconter la progression, l'effort ou la transmission.
- *Animate only `transform` and `opacity`* (plus `clip-path` et `filter` avec parcimonie). Objectif : 60 fps.
- Une animation par intention : pas d'effet empilé sur un même élément.

### 4.2 Tokens de mouvement

```css
--ease-jab: cubic-bezier(0.16, 1, 0.3, 1);      /* expo.out : entrée rapide, arrivée douce */
--ease-guard: cubic-bezier(0.65, 0, 0.35, 1);   /* in-out : transitions de section */
--dur-fast: 0.35s;  --dur-base: 0.7s;  --dur-slow: 1.2s;
--stagger: 0.06s;
```
GSAP : `gsap.defaults({ ease: "expo.out", duration: 0.7 })`. Utiliser `ease: "none"` pour les animations en `scrub`.

### 4.3 Effets signatures du club (*proprietary effects*)

1. **« Le jab »** : micro-interaction de base. Entrée nette (`--dur-fast`, `--ease-jab`) puis léger *settle* de 2px. À utiliser sur les boutons, les cartes et l'apparition des titres.
2. **« La bande »** (*hand-wrap wipe*) : une bande crème traverse le titre en diagonale (`clip-path` + `scaleX`), puis se retire pour révéler le texte, comme une bande de boxe qu'on déroule. Réservé aux **titres de section**, une seule fois chacun.
3. **« Lumière de salle »** (*light shaft*) : un faisceau doré très léger qui « respire » (opacité 0.15 → 0.3, 6s, boucle) sur le hero et sur la section galas.

### 4.4 Plan de motion par section (page d'accueil)

| Section | Photo | Effets (termes exacts) |
|---|---|---|
| **Header** | — | *Sticky header that shrinks on scroll* via `animation-timeline: scroll()` ; menu mobile en *fullscreen overlay* avec *staggered links* |
| **Hero** | 1 | Image plein cadre avec *slow Ken Burns scale* (1.08 → 1 au chargement) ; titre « MARTINEZ BOXING CLUB » en *line-by-line masked text reveal* (SplitText, `mask: "lines"`) ; *light shaft* ; au scroll, *parallax* (`yPercent`) + assombrissement *scrubbed*. Le texte se place dans la zone sombre à gauche de la photo |
| **Manifeste** | — | Grand texte centré, *word-by-word opacity reveal on scroll* (mots de 20 % à 100 % d'opacité, *scrubbed*) ; mots-clés en Instrument Serif italic or |
| **Nos cours** | 3, 4, 5, 6, 7 | Desktop : *pinned horizontal scroll section* (5 cartes). Chaque carte : *clip-path reveal* + *image scale on hover*. Mobile : carrousel natif `scroll-snap`, sans pin |
| **Infos pratiques** | — | *Bento grid* en 3 blocs repris du flyer : « 01 Dossier », « 02 Tarif » (gros chiffre « 100 € » en *animated number counter*), « 03 Entraînements » (mercredi / samedi + lieu). Numéros en rouge club, *staggered reveal*. CTA vers `/inscription` |
| **Plus qu'un sport** | 8 | *Sticky scroll storytelling* : texte collant à gauche (4 valeurs : discipline, respect, réussite scolaire, inclusion), visuels qui défilent à droite |
| **Transmission** | 11 | *Clip-path inset reveal* depuis le centre ; citation d'**Arnold Martinez** (coach, ancien boxeur professionnel) [citation À COMPLÉTER] en *character stagger* |
| **L'encadrement** | 10 | *Split layout* éditorial, photo en *mask reveal* vertical. Message clé : les jeunes sont entraînés par **Arnold Martinez, ancien boxeur professionnel**, dans un club **affilié FFBoxe** |
| **Les galas** | 9 | *Spotlight cursor effect* (masque `radial-gradient` qui suit la souris, desktop uniquement) ; liste des prochains galas en *staggered reveal* |
| **Le club en chiffres** | — | *Animated number counters* (count-up au passage dans le viewport) |
| **Le projet de salle** | 12 (fond) | *SVG line drawing* (DrawSVG) d'un conteneur maritime transformé en salle ; texte en *fade-up stagger* |
| **Partenaires** | — | *Infinite logo marquee* (pause au survol, *velocity-reactive* en option) ; CTA *magnetic button* « Devenir partenaire » |
| **Appel final** | 2 | Image plein cadre, titre en effet « La bande », CTA *magnetic button* « Inscrire mon enfant » |
| **Footer** | 13 | *Oversized wordmark* « MBC » révélé au scroll, gants suspendus en visuel |

### 4.5 Interactions globales

- *Magnetic buttons* sur les CTA principaux uniquement (desktop).
- *Custom cursor* discret (petit point crème, *cursor follower* en `lerp`), qui se transforme en pastille « Voir » au survol des cartes. **Desktop uniquement**, désactivé sur les écrans tactiles (`@media (pointer: coarse)`).
- *Text roll hover* sur les liens de navigation.
- *Shared element transition* : la photo d'une carte « cours » devient le hero de la page du cours (`view-transition-name: cours-{slug}`).

### 4.6 Garde-fous motion (obligatoires)

- **`prefers-reduced-motion: reduce`** : désactiver Lenis, scrub, parallax, pin, curseur personnalisé et marquee. Tout le contenu reste visible immédiatement. Garder seulement des fondus courts (≤ 0.2s).
- Aucun contenu ne doit être invisible sans JavaScript (*progressive enhancement*) : les états initiaux masqués sont posés par JS, pas en CSS.
- Nettoyer les animations (`gsap.context()` / `ctx.revert()`) lors des transitions de page.
- `ScrollTrigger.refresh()` après le chargement des polices et des images.

---

## 5. Arborescence du site

| Page | URL | Contenu clé |
|---|---|---|
| Accueil | `/` | Parcours narratif complet (section 4.4) |
| Le club | `/club` | Histoire (association créée en 2023), portrait d'**Arnold Martinez**, ancien boxeur professionnel et coach du club [parcours et palmarès À COMPLÉTER, ne rien inventer], valeurs, affiliation FFBoxe (mention + logo fédéral si le club y est autorisé) |
| Les cours | `/cours` + `/cours/[slug]` | Mini-boxe 6-9 ans · École de boxe 10-13 ans · Adolescents 14-18 ans · Boxe féminine · Handiboxe. ⚠️ Le flyer n'indique que **deux créneaux communs** (mercredi et samedi) : ne pas afficher d'horaires séparés par groupe tant que le club ne les a pas confirmés. Expliquer la différence **BEA / Amateur** (la BEA est la boxe éducative, sans recherche de mise hors de combat) [texte à faire valider par le club] |
| Inscription | `/inscription` | Bloc « Inscriptions & licences » fidèle au flyer : checklist du dossier (1.1), liens vers les formulaires FFBoxe, tarif et modes de règlement, créneaux, lieu, bandeau « Important ». Bouton « Télécharger le flyer (PDF) » |
| Accompagnement | `/accompagnement` | Aide aux devoirs, suivi éducatif |
| Galas | `/galas` | Prochains galas, retours en images |
| Le projet | `/projet` | Salle en conteneurs maritimes, ouverte à tous les enfants, y compris en situation de handicap |
| Soutenir | `/soutenir` | Partenariats, mécénat, dons |
| Contact | `/contact` | Téléphone cliquable, e-mail, formulaire de pré-contact, carte du Complexe sportif Arsène Saïbou (lien Google Maps / OpenStreetMap, pas d'iframe lourde au chargement) |
| Mentions légales | `/mentions-legales` | Martinez Boxing Club, association déclarée loi 1901, RNA W9C1009218, SIREN 924 015 431, siège social (section 1.1), téléphone, e-mail, directeur de la publication : Moustapha ALADJI, président, hébergeur (GitHub Inc.), RGPD, droit à l'image |

---

## 6. Photos fournies → usages

Source : dossier `Photos frontend/`. **Copier** les fichiers dans `src/assets/photos/` en les renommant avec des slugs simples (sans accents ni espaces). Ne jamais modifier les originaux.

| N° | Nouveau nom | Usage | Remarque de cadrage |
|---|---|---|---|
| 1 | `hero-jeune-boxeur.png` | Hero accueil | Zone sombre à gauche : y placer le titre. `object-position: 70% center` |
| 2 | `hero-bandes-coach.png` | Appel final / variante hero | Zone noire à gauche pour le texte |
| 3 | `cours-mini-boxe.png` | Carte « Mini-boxe 6-9 ans » | Ambiance joyeuse |
| 4 | `cours-ecole-de-boxe.png` | Carte « École de boxe 10-13 ans » | |
| 5 | `cours-adolescents.png` | Carte « Adolescents 14-18 ans » | |
| 6 | `cours-boxe-feminine.png` | Carte « Boxe féminine » | Seule photo **portrait** (1122×1402) : prévoir un recadrage `object-fit: cover` avec `object-position: center 30%` |
| 7 | `cours-handiboxe.png` | Carte « Handiboxe » | |
| 8 | `accompagnement-devoirs.png` | Section « Plus qu'un sport » | |
| 9 | `galas.png` | Section galas | Effet spotlight |
| 10 | `encadrement-coach.png` | Section encadrement | |
| 11 | `transmission-gants.png` | Section transmission | Image symbole du site |
| 12 | `texture-coin-ring.png` | Fond de section (projet) | À utiliser assombrie, en fond |
| 13 | `og-gants-bordeaux.png` | Image Open Graph (recadrer en 1200×630) + footer | |

**Logo et documents** (racine du dossier) :

| Fichier | Usage |
|---|---|
| `Logo MBC - fond transparent.png` | **Logo officiel à utiliser** (PNG transparent, 510 × 550 px). Copier dans `src/assets/brand/logo-mbc.png`. Lisible sur l'encre comme sur le crème. Taille d'affichage max ~260 px de large pour rester net sur écran Retina |
| `Logo MBC - provisoire (extrait du flyer).png` | Même logo sur fond blanc : ne pas utiliser sur le site (sert seulement de référence) |
| `Flyer inscriptions Martinez Boxing Club.pdf` | À copier dans `public/documents/flyer-inscriptions-mbc.pdf` pour le bouton de téléchargement |

Usage du logo : *header* = logo réduit (≤ 48px de haut) + « MARTINEZ BOXING CLUB » en texte ; *footer* et page `/club` = écusson complet ; *favicon* = version simplifiée à générer à partir de l'original.

- **Texte alternatif** (`alt`) descriptif et en français pour chaque image ; `alt=""` pour la texture 12.
- Hero : `loading="eager"` + `fetchpriority="high"`. Toutes les autres images : `loading="lazy"`.

---

## 7. Accessibilité, performance, SEO

**Accessibilité (WCAG 2.2 AA)** : HTML sémantique, `lang="fr"`, un seul `h1` par page, *skip link*, focus visible en or (`outline: 2px solid var(--color-gold)`), navigation clavier complète, cibles tactiles ≥ 44px, formulaire avec labels et messages d'erreur explicites.

**Performance (budget)** :
- Lighthouse mobile ≥ 90 sur les 4 axes ; LCP < 2.5s ; CLS < 0.1 ; INP < 200ms.
- JS total < 100 KB gzip. GSAP et Lenis chargés seulement là où ils servent.
- Tester en limitation réseau « 4G lente » dans les DevTools.

**SEO local** :
- Requêtes visées : « club de boxe Cayenne », « boxe enfants Cayenne », « boxe anglaise Guyane », « handiboxe Guyane ».
- Une `title` et une `meta description` uniques par page.
- JSON-LD `SportsClub` avec les données de la section 1.1 : `name`, `sport: "Boxing"`, `telephone: "+594694076314"`, `email`, `address` (Complexe sportif Arsène Saïbou, Rénovation Urbaine, 97300 Cayenne, GF — code postal à vérifier), `openingHoursSpecification` (mercredi 16:00–18:00, samedi 10:00–12:00), `priceRange` (100 € / an), `memberOf` → `SportsOrganization` « Fédération française de boxe », `identifier` → RNA W9C1009218.
- Sitemap, `robots.txt`, URL canonique.

**Légal et données** :
- **Droit à l'image des mineurs** : toute photo réelle d'enfant du club nécessite une autorisation parentale écrite. Prévoir une mention dans les mentions légales.
- Formulaire : collecte minimale, mention RGPD, aucune donnée de santé demandée en ligne.
- Pas de cookies de traçage. Si on ajoute de la mesure d'audience, choisir une solution sans cookies.

---

## 8. Structure du code

```
src/
  assets/photos/            # photos renommées (section 6)
  components/
    layout/                 # Header, Footer, MobileMenu, SkipLink
    sections/               # Hero, Manifesto, CoursesHorizontal, Values, Transmission, Galas, Stats, ProjectGym, Partners, FinalCta
    ui/                     # MagneticButton, Cursor, GrainOverlay, Marquee, Counter, SectionTitle (effet « La bande »)
  data/club.ts              # infos officielles (section 1.1) : lieu, créneaux, tarif, contacts, dossier
  content/
    cours/*.md              # 1 fichier par cours (titre, âges, horaires, tarif, photo)
    galas/*.md
  layouts/BaseLayout.astro
  pages/
  scripts/motion/           # gsap.ts (registerPlugin), lenis.ts, reveals.ts, horizontal.ts, cursor.ts, reduced-motion.ts
  styles/global.css         # @import "tailwindcss"; @theme { tokens } ; @view-transition
public/                     # favicon, robots.txt, og-image.jpg
```

- Composants Astro par défaut, sans framework UI. N'ajouter React que si une interaction l'exige vraiment.
- Une seule source de vérité pour les tokens : `@theme` dans `global.css`.
- Code commenté en anglais, concis.

---

## 9. Contenus à compléter par le club

Ne **jamais inventer** ces informations. Laisser `[À COMPLÉTER]` bien visible tant qu'elles ne sont pas fournies :

- ~~Lieu, créneaux, tarif, licences, téléphone, e-mail, RNA, SIREN, affiliation FFBoxe, coach, président~~ → **fournis** (section 1.1).
- Horaires distincts par groupe d'âge, s'il y en a.
- Réseaux sociaux (Facebook, Instagram…).
- (Optionnel) Logo en SVG ou PNG haute définition, pour un affichage en grand format.
- Numéro d'affiliation FFBoxe (facultatif).
- Parcours d'Arnold Martinez (carrière pro, palmarès, années de coaching), sa photo réelle et une citation, **validés par lui**.
- Chiffres clés (licenciés, années d'existence, galas organisés).
- Prochains galas (dates, lieux) et partenaires (logos fournis en SVG).
- Statut réel de chaque activité : déjà proposée ou **en projet** (handiboxe, aide aux devoirs). L'indiquer clairement sur le site.

---

## 10. Workflow Git et livraison

- Dépôt GitHub, branche `main` protégée et déployée automatiquement.
- Une branche par fonctionnalité (`feat/hero`, `feat/courses`…), *conventional commits* (`feat:`, `fix:`, `style:`, `chore:`).
- Ne jamais committer de secrets (`.env` dans `.gitignore`).
- Avant chaque commit : `npm run build` sans erreur, vérification visuelle desktop + mobile (375px), test avec `prefers-reduced-motion` activé.

### Ordre de construction recommandé

1. **Socle** : `npm create astro@latest`, `npx astro add tailwind sitemap`, `npm i gsap lenis`, polices, tokens, `BaseLayout`, grain, header/footer.
2. **Design system** : page `/styleguide` (couleurs, typos, boutons, titres « La bande », cartes) à valider avant la suite.
3. **Accueil statique** : toutes les sections, sans animation, responsive.
4. **Motion** : Lenis + ScrollTrigger, puis section par section (4.4), puis reduced-motion.
5. **Pages secondaires** + content collections + view transitions.
6. **QA** : Lighthouse, accessibilité clavier, test réseau lent, relecture des textes.
7. **Déploiement** : GitHub Actions → GitHub Pages, domaine personnalisé si disponible.

### Définition de « terminé »

- [ ] Rendu fidèle à la direction artistique « Lumière de salle ».
- [ ] Aucun texte sous le seuil de contraste AA.
- [ ] Tout fonctionne sans JS et avec `prefers-reduced-motion`.
- [ ] Lighthouse mobile ≥ 90 partout.
- [ ] Aucune information inventée, tous les `[À COMPLÉTER]` listés dans le README.

---

## 11. Prompt de démarrage (première session)

```
Lis CLAUDE.md en entier, puis invoke the frontend-design skill.
Étape 1 uniquement : initialise le projet Astro + Tailwind v4 + GSAP + Lenis,
copie et renomme les photos selon la section 6, crée les design tokens (section 2)
et une page /styleguide. Montre-moi le plan avant de coder, puis arrête-toi
après l'étape 1 pour validation.
```
