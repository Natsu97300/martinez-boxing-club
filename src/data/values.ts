/**
 * The club's four values — shown on the homepage (« Plus qu'un sport ») and on /club.
 * Editorial texts to be validated by the club. School support and handiboxe confirmed (2026-11-30).
 */
import { url } from '../lib/url';

export interface ClubValue {
  title: string;
  text: string;
  /** Optional call to action under the text. */
  cta?: { label: string; href: string };
}

export const values: readonly ClubValue[] = [
  {
    title: 'Discipline',
    text: 'Arriver à l’heure, bander ses mains, écouter le coach. La rigueur apprise au gymnase devient une habitude pour la vie.',
  },
  {
    title: 'Respect',
    text: 'On salue son partenaire, on respecte l’arbitre et le matériel. Sur le ring comme en dehors, on prend soin des autres.',
  },
  {
    title: 'Réussite scolaire',
    text: 'Le club accompagne les jeunes à l’école comme à l’entraînement, avec de l’aide aux devoirs et un suivi éducatif. Il recherche des enseignants bénévoles pour renforcer cet accompagnement.',
    cta: { label: 'Vous êtes enseignant ? Proposez votre aide', href: url('/accompagnement#benevoles') },
  },
  {
    title: 'Inclusion',
    text: 'Filles et garçons, de tous les quartiers. La handiboxe ouvre aussi le ring aux enfants en situation de handicap.',
  },
];
