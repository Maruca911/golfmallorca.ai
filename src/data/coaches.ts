export interface Academy {
  name: string;
  location: string;
  specialties: string[];
  priceRange: string;
  description: string;
}

export const academies: Academy[] = [
  {
    name: 'Swiss Golf School',
    location: 'Various Courses',
    specialties: ['Beginners', 'Advanced technique', 'Multilingual coaching (EN/DE/ES)'],
    priceRange: '\u20ac60\u2013\u20ac100/hour',
    description: 'Established Swiss-based golf school offering structured programs in Mallorca, with multilingual instructors and a focus on fundamentals and game improvement.',
  },
  {
    name: 'Mallorca Golf School at Son Antem',
    location: 'Golf Son Antem',
    specialties: ['Beginners', 'Family lessons', 'Resort guests', 'Short game'],
    priceRange: '\u20ac50\u2013\u20ac90/hour',
    description: 'Located within the Marriott Son Antem resort, offering convenient access to two courses and a dedicated practice facility. Ideal for holiday golfers.',
  },
  {
    name: 'Birdgolf at Arabella',
    location: 'Arabella Golf Complex, Palma',
    specialties: ['Performance coaching', 'Video analysis', 'Handicap reduction', 'Tour preparation'],
    priceRange: '\u20ac70\u2013\u20ac100/hour',
    description: 'Premium coaching at the Arabella complex with access to Son Muntaner, Son Vida, and Son Quint. Technology-driven instruction with video and launch monitor analysis.',
  },
  {
    name: 'T Golf Palma Academy',
    location: 'T Golf Calvia',
    specialties: ['All levels', 'Group clinics', 'Junior programs', 'Custom workshops'],
    priceRange: '\u20ac50\u2013\u20ac85/hour',
    description: 'Modern academy at the recently renovated T Golf Calvia course. Offers a range of programs from beginner introductions to advanced workshops and junior camps.',
  },
  {
    name: 'Son Gual Golf Academy (RoydGolf)',
    location: 'Son Gual Golf',
    specialties: ['Elite coaching', 'Course management', 'Mental game', 'Fitness integration'],
    priceRange: '\u20ac80\u2013\u20ac120/hour',
    description: 'Premium instruction at Mallorca\'s top-ranked course. Coaching focuses on holistic game improvement including technique, strategy, mental approach, and physical fitness.',
  },
  {
    name: 'Golf Natural Guidance',
    location: 'Various Courses',
    specialties: ['Natural swing development', 'Beginners', 'Family-friendly', 'Outdoor sessions'],
    priceRange: '\u20ac50\u2013\u20ac80/hour',
    description: 'A relaxed approach to golf coaching that emphasizes natural swing development and enjoyment. Ideal for beginners and families who want to learn in a pressure-free environment.',
  },
  {
    name: 'Golf Academy Alcanada',
    location: 'Club de Golf Alcanada',
    specialties: ['All levels', 'Course play coaching', 'Scenic practice', 'Short game focus'],
    priceRange: '\u20ac60\u2013\u20ac95/hour',
    description: 'Coaching in one of Mallorca\'s most beautiful settings. The academy combines on-range instruction with on-course lessons at the acclaimed Alcanada course.',
  },
  {
    name: 'Son Antem Golf Academy (Under Par)',
    location: 'Golf Son Antem',
    specialties: ['Intensive programs', 'Multi-day courses', 'Beginners to advanced', 'Group packages'],
    priceRange: '\u20ac50\u2013\u20ac90/hour',
    description: 'Offering intensive multi-day coaching programs alongside single lessons. Convenient location near Palma airport makes it accessible for arriving and departing guests.',
  },
];
