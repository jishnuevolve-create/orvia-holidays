import { Compass, HeartHandshake, MapPinned, Route, type LucideIcon } from 'lucide-react';
import type { SERVICES } from '../../shared/enquiry.ts';
import type { PhotoKey } from './images.ts';

export const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Compass, title: 'Personalised Travel Experiences', text: 'Travel experiences thoughtfully planned around your preferences and interests.' },
  { icon: HeartHandshake, title: 'Trusted Travel Assistance', text: 'Dedicated support to help make your travel experience smooth and comfortable.' },
  { icon: Route, title: 'Hassle-Free Planning', text: 'Simplified travel planning with attention to every important detail.' },
  { icon: MapPinned, title: 'Memorable Destinations', text: 'Discover incredible destinations and experiences worth remembering.' },
];

export type Destination = {
  name: string; region: string; photo: PhotoKey; short: string; detail: string; highlights: string[]; season: string; span: string;
};

export const destinations: Destination[] = [
  {
    name: 'Maldives', region: 'Indian Ocean', photo: 'maldives', span: 'sm:col-span-2 lg:col-span-7 lg:row-span-2',
    short: 'Lagoon villas, coral reefs and unhurried days by the water.',
    detail: 'More than a thousand coral islands scattered across the Indian Ocean. Most resorts have an island to themselves, reached by speedboat or seaplane.',
    highlights: ['Snorkelling on house reefs', 'Overwater and beach villas', 'Sandbank picnics and sunset cruises'], season: 'November to April is usually driest',
  },
  {
    name: 'Bali', region: 'Indonesia', photo: 'bali', span: 'lg:col-span-5',
    short: 'Lakeside temples, rice terraces and surf at sunset.',
    detail: 'One island with very different sides: the green uplands around Ubud, the beaches of the south, and quiet lakes and temples in the highlands.',
    highlights: ['Temple visits and dance performances', 'Rice terraces around Ubud', 'Day trip to Nusa Penida'], season: 'April to October is usually driest',
  },
  {
    name: 'Switzerland', region: 'Central Europe', photo: 'switzerland', span: 'lg:col-span-5',
    short: 'Alpine villages, waterfalls and railways above the clouds.',
    detail: 'Lakes, peaks and villages linked by one of the easiest rail networks in Europe, which makes it simple to see a lot without driving.',
    highlights: ['Panoramic mountain railways', 'Lauterbrunnen and Interlaken', 'Lake cruises and summer hikes'], season: 'June to September for walking, December to March for snow',
  },
  {
    name: 'Dubai', region: 'United Arab Emirates', photo: 'dubai', span: 'lg:col-span-4',
    short: 'Bold skylines, warm sea and desert evenings.',
    detail: 'Record-setting architecture and beach resorts on one side, old souks and open desert on the other. It suits short breaks and family trips alike.',
    highlights: ['Views from the Burj Khalifa', 'Desert safari and dinner', 'Creek crossings and the old souks'], season: 'November to March is coolest',
  },
  {
    name: 'Thailand', region: 'Southeast Asia', photo: 'thailand', span: 'lg:col-span-4',
    short: 'Longtail boats, limestone bays and lively street food.',
    detail: 'Combine Bangkok’s temples and markets with the beaches of the Andaman coast or the Gulf islands, or head north to the hills of Chiang Mai.',
    highlights: ['Island hopping from Krabi or Phuket', 'Bangkok temples and markets', 'Cooking classes in Chiang Mai'], season: 'November to March for the Andaman coast',
  },
  {
    name: 'Paris', region: 'France', photo: 'paris', span: 'sm:col-span-2 lg:col-span-4',
    short: 'Riverside walks, grand museums and long dinners.',
    detail: 'A city best seen on foot, one neighbourhood at a time, with palaces, gardens and vineyards within easy reach by train.',
    highlights: ['The Louvre and Musée d’Orsay', 'Seine cruise at dusk', 'Day trip to Versailles'], season: 'April to June and September to October',
  },
];

export const services: { title: (typeof SERVICES)[number]; text: string; photo: PhotoKey }[] = [
  { title: 'International Holiday Packages', text: 'Trips abroad with your route, stays and experiences planned together.', photo: 'greekSea' },
  { title: 'Domestic Holiday Packages', text: 'Backwaters, hills, heritage cities and beaches across India.', photo: 'kerala' },
  { title: 'Honeymoon Packages', text: 'Private, unhurried escapes for your first journey as a couple.', photo: 'villa' },
  { title: 'Family Holidays', text: 'Comfortable plans with something for every age, at an easy pace.', photo: 'resortPool' },
  { title: 'Group Tours', text: 'Shared adventures for friends, colleagues and communities.', photo: 'friends' },
  { title: 'Customised Travel Planning', text: 'Start with an idea and we will help shape the whole trip around it.', photo: 'planning' },
];

export const gallery: { photo: PhotoKey; label: string; span: string }[] = [
  { photo: 'cove', label: 'Beautiful beaches', span: 'row-span-2' },
  { photo: 'nightResort', label: 'Luxury resorts', span: 'col-span-2' },
  { photo: 'kyoto', label: 'Cultural experiences', span: 'row-span-2' },
  { photo: 'diver', label: 'Adventure travel', span: '' },
  { photo: 'penida', label: 'Scenic coastlines', span: '' },
  { photo: 'alpineLake', label: 'Mountain destinations', span: 'col-span-2' },
  { photo: 'jetty', label: 'Island escapes', span: '' },
  { photo: 'hiker', label: 'Trails and treks', span: '' },
];

export const steps = [
  { title: 'Share Your Travel Plans', text: 'Tell us your preferred destination, travel dates, and requirements.' },
  { title: 'Get Personalised Assistance', text: 'Our team understands your preferences and travel expectations.' },
  { title: 'Plan Your Perfect Trip', text: 'Explore suitable travel arrangements and finalise your plans.' },
  { title: 'Get Ready to Explore', text: 'Prepare for your journey with assistance from ORVIA.' },
];

/** Dialling codes, India first and then by country name. Any other code can be typed into the number field. */
export const dialCodes: [country: string, code: string][] = [
  ['India', '+91'], ['Australia', '+61'], ['Bahrain', '+973'], ['Bangladesh', '+880'], ['Canada', '+1'], ['China', '+86'],
  ['France', '+33'], ['Germany', '+49'], ['Hong Kong', '+852'], ['Indonesia', '+62'], ['Ireland', '+353'], ['Italy', '+39'],
  ['Japan', '+81'], ['Kenya', '+254'], ['Kuwait', '+965'], ['Malaysia', '+60'], ['Maldives', '+960'], ['Mauritius', '+230'],
  ['Nepal', '+977'], ['Netherlands', '+31'], ['New Zealand', '+64'], ['Oman', '+968'], ['Philippines', '+63'], ['Qatar', '+974'],
  ['Saudi Arabia', '+966'], ['Singapore', '+65'], ['South Africa', '+27'], ['Spain', '+34'], ['Sri Lanka', '+94'],
  ['Switzerland', '+41'], ['Thailand', '+66'], ['UAE', '+971'], ['UK', '+44'], ['USA', '+1'], ['Vietnam', '+84'],
];
