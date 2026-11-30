/**
 * Club partners — logos provided by the club (folder « Partenaires », 2026-11-30).
 * Logos are shown as provided, on white tiles, never recoloured or distorted.
 * No website links: none were provided.
 */
import type { ImageMetadata } from 'astro';
import ctg from '../assets/partners/collectivite-territoriale-guyane.jpg';
import prefet from '../assets/partners/prefet-guyane.png';
import cayenne from '../assets/partners/ville-de-cayenne.jpg';
import matoury from '../assets/partners/ville-de-matoury.jpg';
import terHabitat from '../assets/partners/2ter-habitat.png';
import caf from '../assets/partners/caf-guyane.jpg';

export interface Partner {
  name: string;
  logo: ImageMetadata;
}

export const partners: readonly Partner[] = [
  { name: 'Collectivité territoriale de Guyane', logo: ctg },
  { name: 'Préfet de la Guyane', logo: prefet },
  { name: 'Ville de Cayenne', logo: cayenne },
  { name: 'Ville de Matoury', logo: matoury },
  { name: 'Caf de la Guyane', logo: caf },
  { name: '2ter Habitat', logo: terHabitat },
];
