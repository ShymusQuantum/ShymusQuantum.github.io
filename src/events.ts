// Événements / interventions : conférences, séminaires, tables rondes, visites...
// Une ligne par événement. Champs optionnels : place, role, link, note.
// date = 'AAAA-MM'. Les entrées dont la date est future s'affichent « à venir ».
export type EventType = 'conference' | 'seminar' | 'workshop' | 'roundtable' | 'event' | 'visit' | 'dinner';
export type EventRole = 'speaker' | 'panelist' | 'organizer' | 'attendee';

export interface SpaceEvent {
  date: string;
  type: EventType;
  title: string;
  org?: string;
  place?: string;
  role?: EventRole;
  link?: string;
  note?: { fr: string; en: string };
}

export const EVENTS: SpaceEvent[] = [
  { date: '2025-03', type: 'conference', title: 'Conférence sur le chiffrement post-quantique', org: 'Microsoft Security' },
  { date: '2025-06', type: 'conference', title: 'La place du satellite dans la stratégie spatiale européenne', org: 'IRCE' },
  { date: '2025-07', type: 'seminar', title: 'Séminaire sur le renseignement', org: 'IRSEM' },
  { date: '2025-10', type: 'event', title: 'Def in Space : surveillance spatiale européenne', org: 'CDE' },
  { date: '2025-10', type: 'conference', title: 'La gouvernance spatiale européenne', org: 'IRCE' },
  { date: '2025-11', type: 'conference', title: 'Practical Dive into Radio Attacks on Satellite Links', org: 'CYSAT', place: 'Toulouse' },
  { date: '2025-12', type: 'conference', title: "Les enjeux de l'espace pour l'UE", org: 'IRCE' },
  { date: '2026-05', type: 'conference', title: 'Hacking the Final Frontier', org: 'CYSAT', place: 'Paris' },
  { date: '2026-06', type: 'visit', title: 'Visite du nouveau C-SOC de l’ESA', org: 'ESA', place: 'Belgique' },
  { date: '2026-09', type: 'workshop', title: 'Closed-Door Workshop on the Future of Space Governance', org: 'Sciences Po / ESA' },
  { date: '2026-09', type: 'event', title: 'Cercle Souverain : anticiper, réagir pour ne pas subir', org: 'OTAN' },
  { date: '2026-11', type: 'conference', title: 'Space Power in a Changing World', org: 'IRSEM' },
  { date: '2026-11', type: 'roundtable', title: 'Simulation d’une cyberattaque dans les Yvelines', org: 'IHEDN', role: 'speaker' },
  { date: '2027-01', type: 'conference', title: "Surface d'attaque d'un FlatSat", role: 'speaker' },
  { date: '2027-05', type: 'conference', title: 'CYSAT', org: 'CYSAT' },
];

// Noms d'organisateurs qui changent selon la langue
export const ORG_EN: Record<string, string> = { OTAN: 'NATO' };
