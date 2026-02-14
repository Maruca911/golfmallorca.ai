export interface HolidayPackage {
  provider: string;
  duration: string;
  highlights: string[];
  priceFrom: string;
  type: 'luxury' | 'mid-range' | 'budget' | 'custom';
}

export const holidays: HolidayPackage[] = [
  {
    provider: 'Golfbreaks Majorca',
    duration: '3\u20137 nights',
    highlights: ['Multiple course access', 'Hotel accommodation', 'Airport transfers available', 'Flexible tee times'],
    priceFrom: '\u20ac350',
    type: 'mid-range',
  },
  {
    provider: 'Carrossa Resort',
    duration: '4\u20135 nights',
    highlights: ['Boutique luxury resort', 'Green fees included', 'Spa and wellness', 'Gourmet dining'],
    priceFrom: '\u20ac500',
    type: 'luxury',
  },
  {
    provider: 'Your Golf Travel',
    duration: 'Custom',
    highlights: ['Tailored itineraries', 'Son Gual and Alcanada access', 'Premium hotel stays', 'Concierge service'],
    priceFrom: '\u20ac400',
    type: 'custom',
  },
  {
    provider: 'Edelweiss Golf',
    duration: 'Weekend+',
    highlights: ['Flights included', 'Multi-course packages', 'Budget to luxury', 'German-speaking guides'],
    priceFrom: '\u20ac300',
    type: 'mid-range',
  },
  {
    provider: 'Simply Mallorca Golf',
    duration: '3\u20137 nights',
    highlights: ['Local expertise', 'Villa or hotel stays', 'Car hire options', 'Family-friendly packages'],
    priceFrom: '\u20ac250',
    type: 'mid-range',
  },
  {
    provider: 'Golf Escapes',
    duration: '4\u20137 nights',
    highlights: ['All-inclusive options', 'Course variety', 'Group discounts', 'Lesson add-ons'],
    priceFrom: '\u20ac350',
    type: 'mid-range',
  },
  {
    provider: 'SeeMallorca Golf',
    duration: '3\u20135 nights',
    highlights: ['Budget-friendly packages', 'Central accommodation', 'Multiple tee times', 'Off-peak deals'],
    priceFrom: '\u20ac200',
    type: 'budget',
  },
  {
    provider: 'The Donna Portals',
    duration: '2\u20137 nights',
    highlights: ['Coastal luxury', 'Boutique hotel', 'Golf concierge', 'Fine dining and spa'],
    priceFrom: '\u20ac600',
    type: 'luxury',
  },
];
