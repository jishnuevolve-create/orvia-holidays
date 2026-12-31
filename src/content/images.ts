/** Unsplash photo ids. The CDN serves AVIF or WebP at the size each screen needs. */
export const photos = {
  hero: { id: '1505881502353-a1986add3762', alt: 'Wooden jetty leading across clear water to a small palm-covered island' },
  clouds: { id: '1500835556837-99ac94a94552', alt: 'Sunlight breaking through clouds, seen from the air' },
  freedom: { id: '1490730141103-6cac27aaab94', alt: 'Person standing with arms outstretched before a still sea at dusk' },
  boat: { id: '1476514525535-07fb3b4ae5f1', alt: 'View from the bow of a wooden boat on a mountain lake' },
  maldives: { id: '1590523277543-a94d2e4eb00b', alt: 'Thatched water villas over a bright lagoon in the Maldives' },
  bali: { id: '1537996194471-e657df975ab4', alt: 'Tiered lakeside temple at Ulun Danu Beratan, Bali' },
  switzerland: { id: '1530122037265-a5f1f91d3b99', alt: 'Alpine village beneath the cliffs of Lauterbrunnen, Switzerland' },
  dubai: { id: '1518684079-3c830dcef090', alt: 'Burj Al Arab rising from the sea in Dubai' },
  thailand: { id: '1552465011-b4e21bf6e79a', alt: 'Longtail boats on a beach beside limestone cliffs in Thailand' },
  paris: { id: '1502602898657-3e91760cbb34', alt: 'Eiffel Tower and the Seine at dusk, Paris' },
  greekSea: { id: '1533105079780-92b9be482077', alt: 'Blue sea framed by white walls and flowers in Greece' },
  kerala: { id: '1593693397690-362cb9666fc2', alt: 'Houseboat on the palm-lined backwaters of Kerala' },
  villa: { id: '1602002418082-a4443e081dd1', alt: 'Villa interior opening onto a private deck and the sea' },
  resortPool: { id: '1520250497591-112f2f40a3f4', alt: 'Resort pool surrounded by palms and green hills' },
  friends: { id: '1539635278303-d4002c07eae3', alt: 'Group of friends laughing together in the mountains' },
  planning: { id: '1488646953014-85cb44e25828', alt: 'Camera, notebook and map laid out for trip planning' },
  cove: { id: '1506929562872-bb421503ef21', alt: 'Small boats moored off a white beach, seen from above' },
  nightResort: { id: '1571896349842-33c89424de2d', alt: 'Luxury resort terrace reflected in a pool at dusk' },
  alpineLake: { id: '1501785888041-af3ef285b470', alt: 'Rowing boat on an emerald lake ringed by mountains' },
  kyoto: { id: '1493976040374-85c8e12f0c0e', alt: 'Two people in kimono walking a lantern-lit street in Kyoto' },
  diver: { id: '1544551763-46a013bb70d5', alt: 'Scuba diver beside a shoal of yellow fish' },
  hiker: { id: '1551632811-561732d1e306', alt: 'Hiker on a trail towards snow-covered peaks' },
  penida: { id: '1573790387438-4da905039392', alt: 'Dramatic sea cliffs and a hidden beach on Nusa Penida' },
  jetty: { id: '1544550581-5f7ceaf7f992', alt: 'Wooden jetty leading to villas over clear water' },
} as const;

export type PhotoKey = keyof typeof photos;

/** Photos arrive in greyscale; `.photo` in index.css then turns black into the logo blue and leaves white as it is. */
const SHADE = 'sat=-100&con=25&gam=-15';

export function photoUrl(key: PhotoKey, width: number, quality = 70) {
  return `https://images.unsplash.com/photo-${photos[key].id}?auto=format&fit=crop&w=${width}&q=${quality}&${SHADE}`;
}
