export interface GolfEvent {
  name: string;
  dateRange: string;
  location: string;
  description: string;
  type: 'tournament' | 'championship' | 'social' | 'charity';
  year: number;
}

export const events: GolfEvent[] = [
  {
    name: 'Green Swing Mallorca',
    dateRange: 'January 2026',
    location: 'Various Courses',
    description: 'A multi-course tournament kicking off the golf season in Mallorca, attracting players from across Europe for competitive play in the mild winter sunshine.',
    type: 'tournament',
    year: 2026,
  },
  {
    name: 'Circuito Hexagonal Series',
    dateRange: 'March \u2013 September 2026',
    location: 'Rotating Courses',
    description: 'A popular amateur circuit held across multiple Mallorca courses throughout the season. Events are open to visiting golfers and offer a great way to experience different courses.',
    type: 'tournament',
    year: 2026,
  },
  {
    name: 'Balearic Golf Federation Absolute Championship',
    dateRange: 'June 2026',
    location: 'T Golf Palma',
    description: 'The premier regional championship organized by the Balearic Golf Federation. A prestigious event attracting top amateur players from across the Balearic Islands.',
    type: 'championship',
    year: 2026,
  },
  {
    name: 'Son Gual Summer Tournament',
    dateRange: 'July 2026',
    location: 'Son Gual Golf',
    description: 'Son Gual\'s flagship summer event combining competitive golf with social events and celebrations at one of Europe\'s finest courses.',
    type: 'social',
    year: 2026,
  },
  {
    name: 'Mallorca Senior Open 2026',
    dateRange: 'September 2026',
    location: 'TBC',
    description: 'Part of the senior golf circuit, this event brings experienced professional players to Mallorca for competitive play in front of local and international galleries.',
    type: 'championship',
    year: 2026,
  },
  {
    name: 'Rolex Grand Final \u2013 Challenge Tour',
    dateRange: 'October \u2013 November 2026',
    location: 'Club de Golf Alcanada',
    description: 'The season-ending finale of the Challenge Tour held at the stunning Alcanada course. One of the most prestigious events in European golf development, featuring the season\'s top 45 players.',
    type: 'championship',
    year: 2026,
  },
];
