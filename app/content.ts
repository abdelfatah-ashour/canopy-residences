/**
 * All copy and data for the Canopy Residences concept site.
 * Every place, home and figure here is fictional.
 */

// Files in public/ are not prefixed with the basePath automatically.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const site = {
  name: 'Canopy Residences',
  district: 'Tallow Reach',
  city: 'Port Ressa',
  address: '12 Ropewalk Quay, Tallow Reach',
} as const;

export type SiteSection = { id: string; label: string; summary: string };

export const siteSections: SiteSection[] = [
  { id: 'concept', label: 'The building', summary: 'Five terraced storeys under one canopy' },
  { id: 'homes', label: 'Homes', summary: 'Four layouts, each with outdoor space' },
  { id: 'street-level', label: 'Street level', summary: 'Workshops facing the quay' },
  { id: 'neighbourhood', label: 'Neighbourhood', summary: 'Tram, market, park and pier' },
  { id: 'shared-spaces', label: 'Shared spaces', summary: 'Orchard, workshop, roof pool' },
  { id: 'visit', label: 'Book a visit', summary: 'Demo request form' },
];

export type RoomKind = 'living' | 'bedroom' | 'kitchen' | 'bath' | 'terrace' | 'garden' | 'stair';

export type PlanRoom = {
  label: string;
  kind: RoomKind;
  /** CSS grid placement on a 12 × 8 plan grid: [columnStart, columnEnd, rowStart, rowEnd] */
  area: [number, number, number, number];
};

export type HomeLayout = {
  id: string;
  name: string;
  sizeRange: string;
  terrace: string;
  count: number;
  summary: string;
  rooms: PlanRoom[];
};

export const homeLayouts: HomeLayout[] = [
  {
    id: 'one-bedroom',
    name: 'One bedroom',
    sizeRange: '48–62 m²',
    terrace: '9 m² terrace',
    count: 12,
    summary:
      'A compact corner home on the lower floors. The kitchen runs along the window wall, so the table sits in the light and the bedroom stays quiet at the back.',
    rooms: [
      { label: 'Living', kind: 'living', area: [1, 8, 1, 6] },
      { label: 'Kitchen', kind: 'kitchen', area: [8, 13, 1, 4] },
      { label: 'Bath', kind: 'bath', area: [8, 13, 4, 6] },
      { label: 'Bedroom', kind: 'bedroom', area: [1, 8, 6, 9] },
      { label: 'Terrace', kind: 'terrace', area: [8, 13, 6, 9] },
    ],
  },
  {
    id: 'two-bedrooms',
    name: 'Two bedrooms',
    sizeRange: '74–96 m²',
    terrace: '14 m² terrace',
    count: 16,
    summary:
      'Bedrooms at either end and the living room in between, so nobody shares a wall. The terrace is deep enough for a table for six.',
    rooms: [
      { label: 'Bedroom', kind: 'bedroom', area: [1, 5, 1, 5] },
      { label: 'Living', kind: 'living', area: [5, 10, 1, 6] },
      { label: 'Bedroom 2', kind: 'bedroom', area: [10, 13, 1, 5] },
      { label: 'Bath', kind: 'bath', area: [1, 5, 5, 7] },
      { label: 'Kitchen', kind: 'kitchen', area: [10, 13, 5, 7] },
      { label: 'Terrace', kind: 'terrace', area: [1, 13, 7, 9] },
    ],
  },
  {
    id: 'three-bedrooms',
    name: 'Three bedrooms',
    sizeRange: '108–134 m²',
    terrace: '22 m² terrace',
    count: 10,
    summary:
      'A family home that wraps around a corner of the courtyard. A second bathroom and a utility room keep the mornings moving.',
    rooms: [
      { label: 'Bedroom', kind: 'bedroom', area: [1, 5, 1, 4] },
      { label: 'Bedroom 2', kind: 'bedroom', area: [1, 5, 4, 7] },
      { label: 'Living', kind: 'living', area: [5, 10, 1, 7] },
      { label: 'Bedroom 3', kind: 'bedroom', area: [10, 13, 1, 4] },
      { label: 'Bath', kind: 'bath', area: [10, 13, 4, 6] },
      { label: 'Kitchen', kind: 'kitchen', area: [10, 13, 6, 9] },
      { label: 'Terrace', kind: 'terrace', area: [1, 10, 7, 9] },
    ],
  },
  {
    id: 'garden-duplex',
    name: 'Garden duplex',
    sizeRange: '142–171 m²',
    terrace: '60 m² private garden',
    count: 4,
    summary:
      'Two floors at the foot of the building with a walled garden onto the orchard. Living downstairs, three bedrooms upstairs; the plan shows the garden level.',
    rooms: [
      { label: 'Kitchen', kind: 'kitchen', area: [1, 5, 1, 4] },
      { label: 'Living', kind: 'living', area: [5, 11, 1, 5] },
      { label: 'Stair', kind: 'stair', area: [11, 13, 1, 5] },
      { label: 'Bath', kind: 'bath', area: [1, 5, 4, 5] },
      { label: 'Garden', kind: 'garden', area: [1, 13, 5, 9] },
    ],
  },
];

export type Drawing = { src: string; title: string; alt: string };

export const drawings: Drawing[] = [
  {
    src: `${basePath}/drawings/courtyard-section.svg`,
    title: 'Section through the courtyard',
    alt: 'Cross-section drawing: terraced floors step back from the quay towards a courtyard, all under a slatted canopy.',
  },
  {
    src: `${basePath}/drawings/street-elevation.svg`,
    title: 'Street elevation, Ropewalk Quay',
    alt: 'Elevation drawing of the quay frontage with a row of arched workshop doors at ground level and terraces above.',
  },
  {
    src: `${basePath}/drawings/site-plan.svg`,
    title: 'Site plan with the orchard',
    alt: 'Plan drawing of the U-shaped building wrapped around an orchard courtyard, with the quay along the bottom edge.',
  },
  {
    src: `${basePath}/drawings/canopy-detail.svg`,
    title: 'Canopy slat detail',
    alt: 'Detail drawing of timber canopy slats angled to block high summer sun and let low winter sun through.',
  },
  {
    src: `${basePath}/drawings/terrace-view.svg`,
    title: 'A third-floor terrace',
    alt: 'Illustration of a terrace with planters, a small table and the canopy shadow striping the floor.',
  },
];

export type Place = {
  id: string;
  name: string;
  travel: string;
  description: string;
  /** Position on the map, in percent of its width and height */
  x: number;
  y: number;
};

export const places: Place[] = [
  {
    id: 'tram',
    name: 'Ropewalk tram stop',
    travel: '2 min walk',
    description:
      'Line 4 runs along the quay every six minutes and reaches the centre of Port Ressa in twelve. Late services run on Fridays and Saturdays.',
    x: 46,
    y: 62,
  },
  {
    id: 'kiln-market',
    name: 'Kiln Market',
    travel: '5 min walk',
    description:
      'A covered food market inside the restored brickworks, with bakers, grocers and a fish counter that opens at seven.',
    x: 72,
    y: 34,
  },
  {
    id: 'lantern-street-school',
    name: 'Lantern Street School',
    travel: '4 min walk',
    description:
      'A primary school and public library sharing one courtyard. After-school clubs run until six on weekdays.',
    x: 24,
    y: 28,
  },
  {
    id: 'saltmarsh-park',
    name: 'Saltmarsh Park',
    travel: '7 min walk',
    description:
      'Boardwalks cross the reed beds where the river meets the bay. A swimming jetty is open from June to September.',
    x: 18,
    y: 80,
  },
  {
    id: 'ferry-pier',
    name: 'Ressa ferry pier',
    travel: '10 min by bike',
    description:
      'Hourly crossings to the island villages, with covered bicycle racks next to the ticket hall.',
    x: 86,
    y: 84,
  },
];

export type SharedSpace = { name: string; description: string };

export const sharedSpaces: SharedSpace[] = [
  {
    name: 'Orchard courtyard',
    description:
      'Pear, quince and medlar trees on a gravel floor, with long tables residents can book for dinners.',
  },
  {
    name: 'Residents’ workshop',
    description:
      'Benches, a tool library and a kiln, open from eight until ten. Bring a project, borrow the drill.',
  },
  {
    name: 'Roof bathing pool',
    description:
      'A twenty-metre pool on the top terrace, shaded by the last bay of the canopy.',
  },
  {
    name: 'Bicycle hall',
    description:
      'Two hundred spaces at street level, cargo-bike bays and a repair stand with a pump that works.',
  },
];

export const streetLevelUnits = [
  { name: 'Workshop units', detail: 'Eight units from 40 to 110 m²' },
  { name: 'Ceiling height', detail: '4.2 m, with mezzanine option' },
  { name: 'Frontage', detail: 'Arched doors that fold open to the quay' },
];

export const interestOptions = ['A home', 'A workshop unit', 'Both'] as const;
