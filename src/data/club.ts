/**
 * Official club data — single source of truth.
 * Source: flyer « Inscriptions & licences » (see CLAUDE.md §1.1).
 * Update this file once per season. Never invent values: use TO_COMPLETE.
 */

/** Visible placeholder for information the club has not provided yet. */
export const TO_COMPLETE = '[À COMPLÉTER]';

export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface TrainingSlot {
  /** French label shown on the site. */
  dayLabel: string;
  /** schema.org day, used in JSON-LD. */
  day: Weekday;
  /** 24h format, HH:MM. */
  opens: string;
  closes: string;
  /** Human-readable French time range. */
  label: string;
}

export interface FfboxeForm {
  label: string;
  /** Official PDF on ffboxe.com (never hosted by us). Changes every season. */
  url?: string;
}

export interface RegistrationItem {
  id: string;
  title: string;
  detail: string;
  /** Official FFBoxe forms related to this item (hosted by FFBoxe, never by us). */
  forms?: readonly FfboxeForm[];
}

export interface Person {
  name: string;
  role: string;
  description?: string;
}

export interface Address {
  name?: string;
  street: string;
  postalCode: string;
  city: string;
  countryCode: 'GF';
}

export const club = {
  name: 'Martinez Boxing Club',
  shortName: 'MBC',
  signature: 'Team Martinez',
  discipline: 'Boxe anglaise',

  legal: {
    status: 'Association déclarée (loi 1901)',
    sector: 'Économie sociale et solidaire',
    foundedYear: 2023,
    sireneRegistrationDate: '2023-08-23',
    rna: 'W9C1009218',
    siren: '924 015 431',
    siret: '924 015 431 00019',
    /** Legal notice only — this is NOT the training venue. */
    headOffice: {
      street: 'Bâtiment C, n° 54, Cité Mont-Lucas 1',
      postalCode: '97300',
      city: 'Cayenne',
      countryCode: 'GF',
    } satisfies Address,
    /** Hosting provider for the legal notice — to update if the site moves to another host. */
    host: 'GitHub Inc.',
    hostAddress: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
  },

  federation: {
    name: 'Fédération française de boxe',
    shortName: 'FFBoxe',
    affiliation: 'Club affilié à la FFBoxe',
    affiliationNumber: TO_COMPLETE,
  },

  president: {
    name: 'Moustapha ALADJI',
    role: 'Président, directeur de la publication',
  } satisfies Person,

  coach: {
    name: 'Arnold Martinez',
    role: 'Entraîneur',
    description: 'Ancien boxeur professionnel, coach du club',
    /** Career provided by the club (2026-11-30). Do not add details that were not provided. */
    origin: 'Boxeur français d’origine dominicaine, basé en Guyane',
    weightClasses: 'Poids super-légers et légers',
    proCareer: { from: 2012, to: 2024, label: '2012 – 2024' },
    titles: ['Champion de la Caraïbe'],
    /** Quote chosen by the club (2026-11-30), still to be validated by Arnold Martinez himself. */
    quote: 'J’ai grandi entre deux pays. La boxe m’a donné une maison. Je veux que chaque jeune trouve la sienne ici.',
  },

  venue: {
    name: 'Complexe sportif Arsène Saïbou',
    street: 'Rénovation Urbaine',
    /** Postal code to be confirmed by the club (CLAUDE.md §7). */
    postalCode: '97300',
    city: 'Cayenne',
    countryCode: 'GF',
  } satisfies Address,

  /** Map links for the training venue (no embedded map: CLAUDE.md §5). */
  venueMaps: {
    google: 'https://www.google.com/maps/search/?api=1&query=Complexe+sportif+Ars%C3%A8ne+Sa%C3%AFbou+Cayenne',
    osm: 'https://www.openstreetmap.org/search?query=Complexe%20sportif%20Ars%C3%A8ne%20Sa%C3%AFbou%20Cayenne',
  },

  training: [
    { dayLabel: 'Mercredi', day: 'Wednesday', opens: '16:00', closes: '18:00', label: '16 h 00 – 18 h 00' },
    { dayLabel: 'Samedi', day: 'Saturday', opens: '10:00', closes: '12:00', label: '10 h 00 – 12 h 00' },
  ] as const satisfies readonly TrainingSlot[],

  licences: {
    types: [
      { code: 'BEA', label: 'Boxe Éducative Assaut' },
      { code: 'Amateur', label: 'Amateur' },
    ],
    issuer: 'FFBoxe',
  },

  pricing: {
    amount: 100,
    currency: 'EUR',
    period: 'par an',
    label: '100 € par an',
    note: 'Licence',
  },

  paymentMethods: ['Espèces', 'Chèque à l’ordre du club', 'Virement bancaire'] as const,

  registrationPeriod: 'Rentrée de septembre',

  contact: {
    /** International format with the French Guiana code (requested by the club, 2026-11-30). */
    phoneDisplay: '+594 694 07 63 14',
    phoneHref: 'tel:+594694076314',
    phoneE164: '+594694076314',
    /** Same number on WhatsApp (requested by the club, 2026-11-30). */
    whatsappHref: 'https://wa.me/594694076314',
    /**
     * Club address on its own domain (2026-12-03), forwarded by ImprovMX to the club's Gmail.
     * Matches the website domain so nonprofit programs (Google for Nonprofits / Goodstack)
     * can verify affiliation. Previous address: martinezboxingclubo8@gmail.com.
     */
    email: 'contact@martinezboxingclub.fr',
    /** Provided by the club (2026-11-30). TikTok share parameters removed (same page). */
    social: {
      facebook: 'https://www.facebook.com/profile.php?id=61556805683442',
      tiktok: 'https://www.tiktok.com/@martinezboxingclub',
    },
  },

  /** Donations — terms provided by the club (2026-11-30). */
  donation: {
    /** What donations fund, in the club's words. */
    uses:
      'le matériel, les galas et les voyages, pour que les enfants des quartiers défavorisés découvrent d’autres cultures en rencontrant des clubs de pays différents',
    /** Income-tax reduction for individuals (stated by the club; requires general-interest status). */
    taxReductionRate: 66,
    /** HelloAsso donation page. The online option appears on the site only once this link is set. */
    helloassoUrl: undefined as string | undefined,
  },

  ffboxeFormsUrl: 'https://www.ffboxe.com/certificat-medical',

  registrationFile: [
    {
      id: 'certificat-medical',
      title: 'Certificat médical',
      detail:
        'De moins de 3 mois, sur le formulaire officiel FFBoxe de la saison en cours, rempli et tamponné par le médecin.',
      /** FFBoxe forms for season 2026-2027 (links provided by the club, 2026-11-30). Update each season. */
      forms: [
        {
          label: 'BEA – certificat médical',
          url: 'https://www.ffboxe.com/wp-content/uploads/2026/07/ffboxe-bea-certificat-medical-saison-2026-2027.pdf',
        },
        {
          label: 'Amateur – certificat médical',
          url: 'https://www.ffboxe.com/wp-content/uploads/2026/06/FFBoxe_Boxe-Amateur_Certificat-Medecine-Generale_Saison-2026-2027.pdf',
        },
        {
          label: 'Amateur – certificat ophtalmo',
          url: 'https://www.ffboxe.com/wp-content/uploads/2026/06/FFBoxe_Boxe-Amateur_Certificat-Ophtalmologie_Saison-2026-2027.pdf',
        },
      ],
    },
    {
      id: 'pieces-identite',
      title: 'Pièces d’identité',
      detail: 'Photocopie de celle de l’enfant et de celle du parent ou représentant légal.',
    },
    {
      id: 'assurance',
      title: 'Assurance extrascolaire',
      detail: 'Attestation en cours de validité.',
    },
    {
      id: 'carte-vitale',
      title: 'Carte Vitale',
      detail: 'Photocopie.',
    },
    {
      id: 'vaccination',
      title: 'Carnet de vaccination',
      detail: 'Photocopie de la page fièvre jaune.',
    },
    {
      id: 'reglement',
      title: 'Règlement complet',
      detail: 'Montant total de la licence.',
    },
  ] as const satisfies readonly RegistrationItem[],

  importantNotice:
    'Aucun accès au ring ne sera possible sans un dossier complet, pour des raisons d’assurance obligatoire.',

  closing: 'Sportivement, l’équipe du Martinez Boxing Club',

  flyerPdf: '/documents/flyer-inscriptions-mbc.pdf',
} as const;

export type Club = typeof club;
