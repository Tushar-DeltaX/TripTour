import engadinImg from '../assets/images/engadin.jpg'
import tuscanyImg from '../assets/images/tuscany.jpg'
import kyotoImg from '../assets/images/kyoto.jpg'
import kyotoPathImg from '../assets/images/kyoto2.jpg'
import lofotenImg from '../assets/images/lofoten.jpg'
import dolomitesImg from '../assets/images/dolomites.jpg'
import dolomitesDuskImg from '../assets/images/dolomites2.jpg'
import slowRailImg from '../assets/images/slow-rail.jpg'

export type JourneyCategory =
  | 'All'
  | 'Meadows & Highlands'
  | 'Coast & Islands'
  | 'Slow Rail'
  | 'Mountain Retreats'

export interface Journey {
  id: string
  title: string
  region: string
  country: string
  category: Exclude<JourneyCategory, 'All'>
  duration: string
  season: string
  price: string
  groupSize: string
  image: string
  accent: string
  summary: string
  stay: string
  pace: string
  highlights: { day: string; title: string; detail: string }[]
  inclusions: string[]
}

export interface RailStop {
  id: string
  code: string
  name: string
  elevation: string
  duration: string
  note: string
  highlight: string
}

export interface ExperienceItem {
  number: string
  title: string
  subtitle: string
  description: string
  destinations: string
  typicalStay: string
  accent: string
}

export interface JournalArticle {
  id: string
  category: string
  readTime: string
  date: string
  title: string
  excerpt: string
  image: string
  author: string
  paragraphs: string[]
}

export interface Testimonial {
  quote: string
  author: string
  journey: string
  year: string
}

export const CATEGORIES: JourneyCategory[] = [
  'All',
  'Meadows & Highlands',
  'Coast & Islands',
  'Slow Rail',
  'Mountain Retreats',
]

export const SLOW_RAIL_HERO_IMAGE = slowRailImg

export const JOURNEYS: Journey[] = [
  {
    id: 'alpe-di-siusi',
    title: 'Golden Meadows of the Dolomites',
    region: 'Alpe di Siusi',
    country: 'Italy',
    category: 'Meadows & Highlands',
    duration: '7 Days · 6 Nights',
    season: 'Jun – Sep',
    price: '$3,450',
    groupSize: 'Max 10 guests',
    image: dolomitesImg,
    accent: '#91a246',
    summary:
      'Drift across Europe’s highest alpine pasture between timber huts, wildflower trails, and quiet Ladin kitchens.',
    stay: 'Restored timber rifugi & boutique farmhouses',
    pace: 'Gentle walks (3–4 hrs/day)',
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Arrival in Val Gardena & First Meadow Walk',
        detail:
          'Settle into a family-run larch wood chalet beneath the Sassolungo massif, followed by a late-afternoon footpath through orchid meadows.',
      },
      {
        day: 'Day 03–04',
        title: 'Dawn on Seiser Alm & Alpine Table',
        detail:
          'Watch sunrise spill across the limestone towers before the valley wakes. Lunch beside a shepherd’s hut with mountain butter, buckwheat polenta, and elderflower.',
      },
      {
        day: 'Day 05–07',
        title: 'Quiet Ridge Trails & Departure',
        detail:
          'Unwind along rolling south-facing paths, visit a Ladin woodcarving workshop, and close with a lantern-lit tasting dinner over the darkening ridge.',
      },
    ],
    inclusions: [
      '6 nights in handpicked boutique mountain stays',
      'Private local naturalist & alpine guide',
      'Daily farm breakfasts and four curated dinners',
      'All valley transfers and cable-car passes',
    ],
  },
  {
    id: 'val-dorcia',
    title: 'Cypress Lanes & Late Light in Tuscany',
    region: 'Val d’Orcia',
    country: 'Italy',
    category: 'Meadows & Highlands',
    duration: '6 Days · 5 Nights',
    season: 'Apr – Jun · Sep – Oct',
    price: '$3,180',
    groupSize: 'Max 12 guests',
    image: tuscanyImg,
    accent: '#f4b8a4',
    summary:
      'Follow winding stone roads through amber hills, thermal springs, and hillside estates where dusk lingers for hours.',
    stay: '17th-century stone podere & vineyard suite',
    pace: 'Unhurried countryside drives & strolls',
    highlights: [
      {
        day: 'Day 01–02',
        title: 'San Quirico & The Cypress Ridge',
        detail:
          'Morning espresso in quiet travertine piazzas, then a slow golden-hour walk along the iconic serpentine lanes between olive groves.',
      },
      {
        day: 'Day 03–04',
        title: 'Artisan Cellars & Thermal Springs',
        detail:
          'Meet fourth-generation pecorino makers in Pienza and soak in steamy natural mineral pools beneath the Tuscan twilight.',
      },
      {
        day: 'Day 05–06',
        title: 'Harvest Kitchen & Farewell Dusk',
        detail:
          'A long linen table laid directly in the meadow with handmade pici, estate olive oil, and Sangiovese poured as the hills turn rose.',
      },
    ],
    inclusions: [
      '5 nights in a private stone estate surrounded by hills',
      'Private estate wine tastings & cheese-making visit',
      'Slow countryside cooking afternoon with nonna',
      'Chauffeured transfers from Florence or Siena',
    ],
  },
  {
    id: 'kyoto-moss-gardens',
    title: 'Quiet Moss Gardens of Kyoto',
    region: 'Higashiyama & Ohara',
    country: 'Japan',
    category: 'Mountain Retreats',
    duration: '8 Days · 7 Nights',
    season: 'Mar – May · Oct – Nov',
    price: '$4,290',
    groupSize: 'Max 8 guests',
    image: kyotoImg,
    accent: '#6d8320',
    summary:
      'Step through temple gates before dawn into sunlit cedar groves, private tea rooms, and rural valley ryokans.',
    stay: 'Machiya townhouse & mountain cedar ryokan',
    pace: 'Unhurried & contemplative',
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Early Access Moss Temples',
        detail:
          'Walk hushed gravel corridors and sunlit mossy courtyards well before day visitors arrive, guided by a local garden historian.',
      },
      {
        day: 'Day 04–05',
        title: 'Tea Rituals & Craft Studios',
        detail:
          'Spend quiet afternoons with a ceramicist in Kiyomizu and a third-generation washi paper maker in the cedar hills of Kurotani.',
      },
      {
        day: 'Day 06–08',
        title: 'Ohara Valley Retreat',
        detail:
          'Sleep on tatami above bamboo streams, bathe in hinoki wood hot springs, and savor seasonal kaiseki crafted from mountain herbs.',
      },
    ],
    inclusions: [
      '7 nights across machiya townhouse and rural ryokan',
      'Private early-morning temple garden entries',
      'Intimate tea ceremony & artisan studio visits',
      'Dedicated bilingual cultural host & rail passes',
    ],
  },
  {
    id: 'lofoten-midnight-sun',
    title: 'Arctic Light & Coastal Meadows',
    region: 'Lofoten Archipelago',
    country: 'Norway',
    category: 'Coast & Islands',
    duration: '7 Days · 6 Nights',
    season: 'May – Aug',
    price: '$3,960',
    groupSize: 'Max 10 guests',
    image: lofotenImg,
    accent: '#eab848',
    summary:
      'Sail glassy fjords beneath a never-setting peach sun, stopping at sea-cliff pastures and minimalist shoreline cabins.',
    stay: 'Architect-designed sea cabins & restored rorbuer',
    pace: 'Coastal walks & calm fjord cruises',
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Reinefjord & Midnight Stillness',
        detail:
          'Arrive as the low Arctic sun paints granite walls apricot. Paddle calm turquoise inlets surrounded by seabirds and sheer cliffs.',
      },
      {
        day: 'Day 03–04',
        title: 'Grass Cliffs & White-Sand Coves',
        detail:
          'Hike soft coastal meadows to hidden beaches where sheep graze above gentle waves, followed by wood-fired seaside sauna.',
      },
      {
        day: 'Day 05–07',
        title: 'Quiet Harbors & Local Catch',
        detail:
          'Dine on line-caught halibut and cloudberries at tiny harbor bistros while the horizon glows amber well past midnight.',
      },
    ],
    inclusions: [
      '6 nights in waterfront Nordic design cabins',
      'Private electric fjord sailing excursion',
      'Wood-fired floating sauna & coastal naturalist guide',
      'Local boat & ferry transfers across the islands',
    ],
  },
  {
    id: 'engadin-highlands',
    title: 'Above the Clouds in the Engadin',
    region: 'Upper Engadin',
    country: 'Switzerland',
    category: 'Mountain Retreats',
    duration: '6 Days · 5 Nights',
    season: 'Jun – Oct',
    price: '$3,890',
    groupSize: 'Max 10 guests',
    image: engadinImg,
    accent: '#e8a7ae',
    summary:
      'Follow glacial lakes and quiet pine passes into a valley prized for clear morning air and soft pink twilight.',
    stay: 'Historic whitewashed Engadin guesthouses',
    pace: 'Moderate scenic trails & leisure',
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Sils Maria & Lake Walks',
        detail:
          'Trace flat, mirror-calm paths along Lake Sils where philosophers once walked, pausing at stone chapels and larch meadows.',
      },
      {
        day: 'Day 03–04',
        title: 'Val Fex & Car-Free Silence',
        detail:
          'Ascend by horse-drawn carriage or foot into a hushed hanging valley with glaciers gleaming rose in the late afternoon sun.',
      },
      {
        day: 'Day 05–06',
        title: 'Panorama Ridge & Return Rail',
        detail:
          'Greet the sunrise above a sea of valley clouds with warm chestnut cake, then glide back across stone viaducts by train.',
      },
    ],
    inclusions: [
      '5 nights in heritage sgraffito alpine houses',
      'First-class scenic Swiss rail transfers',
      'Guided high-valley walks & private lake boat ride',
      'Daily mountain breakfasts & three regional dinners',
    ],
  },
  {
    id: 'alpine-slow-rail',
    title: 'The Slow Rail Through the Passes',
    region: 'Graubünden to Valtellina',
    country: 'Switzerland & Italy',
    category: 'Slow Rail',
    duration: '9 Days · 8 Nights',
    season: 'May – Oct',
    price: '$4,120',
    groupSize: 'Max 12 guests',
    image: slowRailImg,
    accent: '#7f9339',
    summary:
      'Leave flights behind aboard vintage panoramic carriages curving across sunlit viaducts, meadows, and border vineyards.',
    stay: 'Station-side heritage hotels & vineyard villas',
    pace: 'Effortless rail travel & gentle strolls',
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Chur to St. Moritz via Landwasser',
        detail:
          'Settle into wood-paneled panoramic cars with chilled alpine water as the line climbs through pine gorges and flower pastures.',
      },
      {
        day: 'Day 04–06',
        title: 'Crossing the Bernina Summit',
        detail:
          'Glide past turquoise glacial tarns at 2,253 meters before spiralling smoothly down through chestnut woods into Italy.',
      },
      {
        day: 'Day 07–09',
        title: 'Valtellina Terraces & Slow Finish',
        detail:
          'Pause among dry-stone mountain vineyards for Nebbiolo tastings and sunlit orchard walks before concluding by Lake Como.',
      },
    ],
    inclusions: [
      'First-class vintage & panoramic rail reservations',
      'Luggage-free station-to-hotel porterage every day',
      '8 nights in characterful heritage properties',
      'Curated station picnics & private vineyard lunch',
    ],
  },
]

export const RAIL_STOPS: RailStop[] = [
  {
    id: 'st-moritz',
    code: '01',
    name: 'St. Moritz',
    elevation: '1,775 m',
    duration: '2 nights',
    highlight: 'Morning light across high alpine lakes and crisp pine air.',
    note: 'Board early from the quiet timber platform as mist lifts off Lake St. Moritz. Enjoy warm croissants in the salon car before crossing the open plateau.',
  },
  {
    id: 'poschiavo',
    code: '02',
    name: 'Val Poschiavo',
    elevation: '1,014 m',
    duration: '2 nights',
    highlight: 'Italian-speaking Swiss valley framed by herb meadows and stone barns.',
    note: 'Step off directly into a cobbled square lined with pastel townhouses. Spend the afternoon walking organic chamomile fields and herbal tea terraces.',
  },
  {
    id: 'tirano',
    code: '03',
    name: 'Tirano',
    elevation: '441 m',
    duration: '1 night',
    highlight: 'Spiral viaduct descent into warm cypress and orchard country.',
    note: 'Feel the air soften from alpine crisp to Mediterranean warmth as the locomotive curves smoothly across the famous stone spiral into Lombardy.',
  },
  {
    id: 'valtellina',
    code: '04',
    name: 'Valtellina',
    elevation: '620 m',
    duration: '3 nights',
    highlight: 'Sun-drenched terraced vineyards and long evening tables.',
    note: 'Conclude among ancient dry-stone terraces with private tastings of alpine Nebbiolo, handmade buckwheat pasta, and lingering golden sunsets.',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    title: 'Private Meadow Walks',
    subtitle: 'Unguided serenity, or led by local botanists',
    description:
      'Custom footpath routes mapped to follow sunrise light, wildflowers, and quiet ridge views — complete with linen-wrapped picnic baskets and seamless bag transfers ahead to your next stay.',
    destinations: 'Dolomites · Engadin · Cotswolds · Hokkaido',
    typicalStay: '5 – 8 nights',
    accent: '#91a246',
  },
  {
    number: '02',
    title: 'Slow Rail Passages',
    subtitle: 'Crossing borders at the rhythm of daylight',
    description:
      'Vintage carriages, sleeper suites, and scenic branch lines woven into effortless door-to-door itineraries where the journey itself holds equal weight to the destination.',
    destinations: 'Switzerland · Northern Italy · Kyoto · Scottish Highlands',
    typicalStay: '7 – 12 nights',
    accent: '#f4b8a4',
  },
  {
    number: '03',
    title: 'Farmhouse & Ryokan Stays',
    subtitle: 'Small places deeply rooted in their landscape',
    description:
      'We partner directly with owner-run properties of fewer than twenty rooms — places built from local cedar, stone, and lime plaster that honor regional light and quiet hospitality.',
    destinations: 'Kyoto · Tuscany · Provence · Lofoten',
    typicalStay: '4 – 10 nights',
    accent: '#eab848',
  },
  {
    number: '04',
    title: 'Seasonal Table Gatherings',
    subtitle: 'Meals harvested from the field outside',
    description:
      'Open-air lunches set between olive trees, mountain cheesemakers’ cellars, and intimate kitchen tables led by cooks who follow the exact calendar of rain and bloom.',
    destinations: 'Val d’Orcia · Piedmont · Basque Country · Naoshima',
    typicalStay: '6 – 9 nights',
    accent: '#e8a7ae',
  },
  {
    number: '05',
    title: 'Tailor-Made Escapes',
    subtitle: 'Written from a blank page around your pace',
    description:
      'Whether planning an unhurried honeymoon, a multi-generational retreat, or a restorative solo week, our travel designers compose every detail around how you want to feel.',
    destinations: 'Worldwide · 18 curated regions',
    typicalStay: 'Flexible duration',
    accent: '#6d8320',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Every morning felt like stepping straight into a painted horizon — never rushed, never crowded, and filled with small details we still talk about a year later.',
    author: 'Clara & Thomas Lindholm',
    journey: 'Golden Meadows of the Dolomites',
    year: '2026',
  },
  {
    quote:
      'TripTour understands the rare art of leaving white space in an itinerary. Sitting by the window as the train climbed past sunlit pastures was pure magic.',
    author: 'Meera Subramanian',
    journey: 'The Slow Rail Through the Passes',
    year: '2026',
  },
  {
    quote:
      'We saw Kyoto in complete stillness before the city woke, drank tea overlooking wet moss, and never once checked our watches for eight whole days.',
    author: 'Daniel & Sophie Mercer',
    journey: 'Quiet Moss Gardens of Kyoto',
    year: '2025',
  },
]

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-of-lingering',
    category: 'Field Notes',
    readTime: '4 min read',
    date: 'September 2026',
    title: 'Notes from the meadow: why we design itineraries with half the stops',
    excerpt:
      'Most trips measure value in checklists. We discovered the opposite — that staying three nights longer turns a postcard into a place you remember by scent and sound.',
    image: dolomitesDuskImg,
    author: 'Elena Moreau, Co-founder',
    paragraphs: [
      'When we started TripTour, every travel brochure we saw promised more: five cities in seven days, sunrise viewpoints stacked directly into sunset transfers, and hours lost waiting in hotel lobbies with zipped suitcases.',
      'We wondered what would happen if we took a red pencil and gently crossed out half the stops. Instead of rushing across an entire region, what if you learned the exact angle of morning light hitting a single stone wall, or walked the same valley path twice — once at dawn, once after rain?',
      'Today, every TripTour journey is built around unhurried chapters. We favor three-night minimum stays, direct relationships with small family-run houses, and open afternoons reserved intentionally for nothing at all.',
    ],
  },
  {
    id: 'walking-paths-kyoto',
    category: 'Culture',
    readTime: '5 min read',
    date: 'August 2026',
    title: 'Stepping stones before sunrise in Kyoto’s hidden moss gardens',
    excerpt:
      'Between the quiet clang of temple shutters and the first warm breeze through maple leaves, rural Kyoto offers a pace rarely found in modern travel.',
    image: kyotoPathImg,
    author: 'Kenji Takahashi, Kyoto Curator',
    paragraphs: [
      'Six in the morning is Kyoto’s truest hour. The stone lanes in Ohara still glisten with cool mountain dew, and the scent of cedar smoke drifts faintly from wooden bathhouses.',
      'Rather than following busy loops through the center, our journeys move outward along mossy stepping stones where monks sweep fallen petals without hurrying. You hear water before you see it, trickling quietly into bamboo basins.',
      'When the rest of the world finally opens its doors at nine, our travelers are already seated at a sunlit garden bench with hojicha tea, feeling like they have already lived an entire quiet day.',
    ],
  },
  {
    id: 'packing-for-light',
    category: 'Craft',
    readTime: '3 min read',
    date: 'July 2026',
    title: 'Traveling light for golden hour: our quiet seasonal packing list',
    excerpt:
      'Natural linen, brushed wool layers, a worn pair of walking shoes, and room in your bag for local honey, ceramics, and handwritten maps.',
    image: tuscanyImg,
    author: 'Hannah Okafor, Trip Designer',
    paragraphs: [
      'The way you pack shapes the way you move. Rolling a single soft weekender through a sunlit station platform invites ease; hauling oversized hard-shells breaks the spell of slow travel immediately.',
      'We build our packing notes around palettes that belong to the landscape itself: soft oat linen for midday sun, lightweight merino for high-altitude twilight, and supple leather boots comfortable for three hours on a dirt ridge trail.',
      'Always leave one third of your bag empty. The best souvenirs — a hand-thrown stoneware cup from Kyoto, dried mountain chamomile from Poschiavo, or cold-pressed Tuscan oil — deserve to travel home beside you.',
    ],
  },
]
