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
- Liens vers les certificats médicaux FFBoxe (saison 2026-2027) : `registrationFile` dans `src/data/club.ts`, à remplacer à chaque nouvelle saison
- Cours (titre, âges, photo, statut, description) : un fichier par cours dans `src/content/cours/`
- Galas : un fichier par gala dans `src/content/galas/` (copier `_exemple.md`, le renommer sans « _ » et remplir date, lieu, titre). Tant qu'aucun gala n'est annoncé, le site affiche « Dates et lieux des prochains galas : à venir » (le build signale alors que la collection est vide, c'est normal)
- Les quatre valeurs (accueil et page « Le club ») : `src/data/values.ts`
- Partenaires : `src/data/partners.ts` (logos dans `src/assets/partners/`)
- Formulaire de contact : masqué tant qu'aucune clé n'est fournie. Le club crée une clé gratuite sur web3forms.com avec son adresse e-mail, puis on la renseigne dans la variable `PUBLIC_WEB3FORMS_KEY` (fichier `.env` en local, variable du déploiement en ligne). Cette clé est publique par nature
- Animations (GSAP, Lenis) : `src/scripts/motion/` — tout est désactivé avec `prefers-reduced-motion` et le contenu reste visible sans JavaScript
- Couleurs, typographies, espacements, tokens de mouvement : `@theme` dans `src/styles/global.css`
- Domaine de production : `https://martinezboxingclub.fr` (dans `astro.config.mjs`, surchargeable par la variable `SITE_URL`).

## Mise en ligne (GitHub Pages)

Dépôt : https://github.com/Natsu97300/martinez-boxing-club

Chaque envoi sur la branche `main` du dépôt GitHub reconstruit et publie le site automatiquement
(`.github/workflows/deploy.yml`, onglet « Actions » du dépôt, 2 à 3 minutes).

Réglages à faire une seule fois :

1. **GitHub**, dans le dépôt : Settings › Pages › Source : « GitHub Actions ». Puis Custom domain : `martinezboxingclub.fr`, et cocher « Enforce HTTPS » dès que GitHub le propose.
2. **Gandi** (admin.gandi.net › Noms de domaine › `martinezboxingclub.fr` › Enregistrements DNS) : supprimer les anciens enregistrements A / AAAA / CNAME de la racine et de `www` (page de parking et redirection web Gandi), puis ajouter :

| Type | Nom | Valeur |
|---|---|---|
| A | @ (racine) | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | `natsu97300.github.io.` |

La propagation DNS prend de quelques minutes à quelques heures.

Enregistrements de vérification et de sécurité, ajoutés le 01/12/2026. **Ne pas les supprimer.**

| Type | Nom | Valeur | Rôle |
|---|---|---|---|
| TXT | @ | `google-site-verification=20Gfxueco_z6LW62mXUN7-YQ1_ADwtrKmzLQ3OgalSI` | Propriété du domaine dans Google Search Console (voir `docs/referencement-google.md`) |
| TXT | `_github-pages-challenge-Natsu97300` | `930b4d91286694f7733832eece8ad2` | Domaine vérifié sur le compte GitHub (Settings › Pages › Verified domains) : personne d’autre ne peut l’utiliser pour un site GitHub Pages |
| CAA | @ | `0 issue "letsencrypt.org"` | Seul Let’s Encrypt (utilisé par GitHub Pages) peut délivrer un certificat pour le domaine |

Les enregistrements mail de Gandi (MX, SPF, DMARC, DKIM, SRV, webmail) sont conservés tels quels.

**DNSSEC** est activé chez Gandi (LiveDNS gère les clés automatiquement). ⚠️ Avant de changer un jour de serveurs DNS ou de bureau d’enregistrement, **désactiver DNSSEC d’abord**, sinon le domaine devient inaccessible.

### Sécurité

- **HTTPS forcé** (Settings › Pages › « Enforce HTTPS »), certificat Let’s Encrypt renouvelé automatiquement par GitHub.
- **Politique de sécurité du contenu (CSP)** dans chaque page (`security.csp` dans `astro.config.mjs`) : seuls les scripts du site et l’envoi du formulaire vers Web3Forms sont autorisés. Tout nouveau service externe (vidéo, carte, statistiques…) doit y être ajouté, sinon le navigateur le bloque.
- **Alertes Dependabot** et protection contre l’envoi de secrets activées sur le dépôt (Settings › Advanced Security).
- À vérifier par les responsables des comptes : double authentification sur GitHub, Gandi et Google ; renouvellement automatique et verrou de transfert du domaine chez Gandi ; jeton GitHub limité au dépôt, avec date d’expiration.

Formulaire de contact : une fois la clé Web3Forms obtenue, l’ajouter dans le dépôt (Settings › Secrets and variables › Actions › onglet Variables) sous le nom `PUBLIC_WEB3FORMS_KEY`, puis relancer le déploiement.

## Outil d'appariement des galas

La page **Outils** du site (<https://martinezboxingclub.fr/outils/>, lien « Outils pour les galas » en pied de page) présente l'outil et propose deux téléchargements : l'outil (fichier HTML) et le modèle Excel d'inscription (`/outils/modele-inscriptions-gala.xlsx`).

Deux versions identiques de l'outil, pour les organisateurs :

- **Fichier hors ligne** pour ordinateur : `outils/Appariements FFBoxe.html`. S'ouvre d'un double-clic dans Chrome, Edge, Firefox ou Safari, **sans connexion internet**. Peut être envoyé par clé USB, e-mail ou WhatsApp.
- **Version en ligne** pour iPhone et iPad : <https://martinezboxingclub.fr/outils/appariements/>, à ouvrir dans Safari. L'aperçu de l'iPhone (Fichiers, WhatsApp, Mail) ne fait pas tourner le fichier hors ligne, et Safari n'ouvre plus les fichiers HTML enregistrés sur le téléphone. La page de l'outil lui-même est exclue de Google (`noindex`) ; la page Outils, elle, est référencée.

Dans les deux cas, l'outil tourne entièrement sur l'appareil : sa politique de sécurité interdit toute connexion réseau (`connect-src 'none'`), la liste des boxeurs ne peut pas être envoyée.

- Import d'un fichier Excel (.xlsx) ou CSV. Le bouton « Télécharger le modèle Excel » donne les bonnes colonnes. Une feuille de réunion exportée peut être réimportée (feuille « Boxeurs »).
- Forme les combats selon le code sportif de la boxe amateur FFBoxe **2026-2027** et le code BEA **2025-2026** (à mettre à jour avec le code BEA 2026-2027). Liste des règles dans l'outil, rubrique « Règles appliquées ». Le délégué de réunion a toujours le dernier mot.
- Données personnelles de mineurs : la liste reste dans le navigateur de l'appareil utilisé. Bouton « Effacer les données » après le gala.

Modifier l'outil : éditer `outils/appariements/source.html` (règles, textes), `classeur.js` (mise en forme Excel et modèle d'inscription, partagés par l'outil et le modèle publié) ou `exemple.json` (données fictives), puis régénérer les fichiers (c'est aussi fait automatiquement avant chaque `npm run build`, donc à chaque déploiement) :

```bash
npm run build:appariements
```

Le script intègre les polices, le logo et la bibliothèque ExcelJS 4.4.0 (licence MIT, copie dans `outils/appariements/vendor/`) dans un seul fichier HTML (environ 1,1 Mo), et produit le modèle Excel avec le même code que le bouton de l'outil. Les fichiers générés (`outils/Appariements FFBoxe.html`, `public/outils/`) ne sont pas versionnés.

## Contrôle qualité (30/11/2026)

Lighthouse mobile (4G lente simulée), version de production :

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil | 95 | 97 | 100 | 100 |
| Les cours | 96 | 100 | 100 | 100 |
| Le club | 96 | 100 | 100 | 100 |
| Inscription | 98 | 100 | 100 | 100 |
| Contact | 99 | 100 | 100 | 100 |
| Soutenir | 99 | 100 | 100 | 100 |

- CLS 0 partout, temps de blocage < 200 ms. LCP 1,7 à 2,9 s selon les pages (photos plein cadre).
- Accueil, accessibilité 97 : seul le manifeste est signalé, car ses mots partent de 20 % d’opacité et s’éclairent au défilement (effet voulu). Le texte complet est lu par les lecteurs d’écran et s’affiche en entier sans JavaScript ou avec les animations réduites.
- Navigation au clavier vérifiée : lien d’évitement, contour or sur chaque élément, cartes de cours et liste du dossier accessibles.
- Attention : le projet est sur le Bureau synchronisé avec iCloud, qui crée parfois des copies « fichier 2.astro ». Astro publierait ces copies comme des pages (`/club 2/`). Mieux vaut déplacer le projet hors d’iCloud (par exemple dans un dossier `~/Developer`).

## Textes éditoriaux à faire valider par le club

Rédigés à partir du ton défini dans CLAUDE.md, sans aucun fait ajouté :

- Accueil : accroche du hero, manifeste, introductions des sections (cours, infos pratiques, plus qu’un sport, galas, partenaires, appel final)
- Les 4 valeurs (discipline, respect, réussite scolaire, inclusion)
- Résumé d’une ligne de chaque cours (`summary` dans `src/content/cours/*.md`)
- Pages secondaires : présentation du club, accompagnement scolaire, galas, soutenir (partenariat, mécénat), textes d’introduction de chaque page
- Mentions légales : la phrase sur l’autorisation parentale écrite pour les photos de mineurs doit correspondre à la réalité 

## Sections masquées en attendant des données

- « Le club en chiffres » : non affichée tant que les chiffres réels ne sont pas fournis.

## Contenus à compléter par le club

Ne rien inventer : ces éléments restent affichés « [À COMPLÉTER] » tant qu'ils ne sont pas fournis.

- [ ] Horaires distincts par groupe d'âge, s'il y en a
- [x] Réseaux sociaux : Facebook et TikTok (footer et données structurées)
- [ ] Numéro d'affiliation FFBoxe (facultatif)
- [x] Parcours d'Arnold Martinez : fourni (français d’origine dominicaine, basé en Guyane, pro 2012 – 2024, super-légers et légers, champion de la Caraïbe)
- [ ] Photo réelle d'Arnold Martinez
- [ ] Citation d'Arnold Martinez à faire valider par lui (texte proposé, en ligne sur l'accueil, section « La transmission »)
- [ ] Chiffres clés (licenciés, années d'existence, galas organisés)
- [ ] Prochains galas (dates, lieux)
- [x] Logos des partenaires : fournis (CTG, Préfet de la Guyane, Ville de Cayenne, Ville de Matoury, 2ter Habitat) — liens vers leurs sites [À COMPLÉTER] si souhaités
- [x] Handiboxe et aide aux devoirs : confirmées (le club recherche des enseignants bénévoles)
- [x] Description détaillée de chaque cours : fournie pour les cinq cours (`src/content/cours/*.md`)
- [ ] Code postal du Complexe sportif Arsène Saïbou à confirmer (97300 supposé)
- [x] Texte BEA / Amateur : validé par le club
- [x] Modalités de don : fournies (chèque, espèces, virement sur demande, en nature, bénévolat ; réduction d'impôt de 66 %)
- [ ] Reçus fiscaux : confirmer que le club est bien d'intérêt général (sinon retirer la mention des 66 % de la page « Soutenir »)
- [ ] (Optionnel) Lien HelloAsso : à renseigner dans `donation.helloassoUrl` (`src/data/club.ts`), le bouton « Faire un don en ligne » apparaît alors
- [ ] Clé Web3Forms pour activer le formulaire de contact
- [ ] Page « Le projet » (salle en conteneurs) : retirée du menu, à recréer si le club le souhaite
- [ ] (Optionnel) Logo en SVG ou PNG haute définition
- [ ] Favicon simplifié (provisoirement : écusson réduit)
- [x] Hébergement : GitHub Pages, nom de domaine chez Gandi (voir « Mise en ligne »)
