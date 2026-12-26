import engadinImg from '../assets/images/engadin.jpg'
import tuscanyImg from '../assets/images/tuscany.jpg'
import kyotoImg from '../assets/images/kyoto.jpg'
import kyotoPathImg from '../assets/images/kyoto2.jpg'
import lofotenImg from '../assets/images/lofoten.jpg'
import dolomitesImg from '../assets/images/dolomites.jpg'
import dolomitesDuskImg from '../assets/images/dolomites2.jpg'
import slowRailImg from '../assets/images/slow-rail.jpg'
import provenceImg from '../assets/images/provence2.jpg'
import provenceFieldImg from '../assets/images/provence.jpg'
import scotlandImg from '../assets/images/scotland.jpg'
import scotlandValleyImg from '../assets/images/scotland2.jpg'
import amalfiImg from '../assets/images/amalfi.jpg'
import icelandImg from '../assets/images/iceland2.jpg'
import icelandHighImg from '../assets/images/iceland.jpg'
import hokkaidoImg from '../assets/images/hokkaido.jpg'
import santoriniImg from '../assets/images/santorini.jpg'
import tromsoImg from '../assets/images/tromso.jpg'
import milfordImg from '../assets/images/milford.jpg'
import patagoniaImg from '../assets/images/patagonia.jpg'
import keralaImg from '../assets/images/kerala.jpg'
import banffImg from '../assets/images/banff.jpg'
import zermattImg from '../assets/images/zermatt.jpg'

export type TourCategory =
  | 'All'
  | 'Meadows & Highlands'
  | 'Coast & Islands'
  | 'Slow Rail'
  | 'Mountain Retreats'

export type WorldRegion =
  | 'All'
  | 'Europe'
  | 'Nordic North'
  | 'Japan'
  | 'South Asia'
  | 'Americas'
  | 'Oceania'

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const

export interface TourPlan {
  id: string
  title: string
  region: string
  country: string
  worldRegion: Exclude<WorldRegion, 'All'>
  category: Exclude<TourCategory, 'All'>
  durationDays: number
  durationLabel: string
  seasonLabel: string
  bestMonths: number[] // 0-indexed (0 = Jan)
  priceUsd: number
  groupSize: string
  distanceKm: number
  flightCo2Kg: number
  triptourCo2Kg: number
  pace: 'Gentle' | 'Moderate' | 'Unhurried'
  paceDetail: string
  stay: string
  landscapeTag: 'meadow' | 'coast' | 'mountain' | 'garden'
  image: string
  accent: string
  summary: string
  mapCoords: { x: number; y: number } // percentage on our minimalist SVG world map
  highlights: { day: string; title: string; detail: string; distanceKm: number }[]
  inclusions: string[]
  packingNotes: string[]
  weatherNote: string
}

export interface JournalEssay {
  id: string
  category: 'Field Notes' | 'Slow Rail' | 'Culture' | 'Craft' | 'Seasonal Food'
  readTime: string
  date: string
  title: string
  excerpt: string
  image: string
  author: string
  featured?: boolean
  paragraphs: string[]
}

export interface LocalHost {
  name: string
  role: string
  place: string
  quote: string
  image: string
  accent: string
}

export const TOUR_CATEGORIES: TourCategory[] = [
  'All',
  'Meadows & Highlands',
  'Coast & Islands',
  'Slow Rail',
  'Mountain Retreats',
]

export const WORLD_REGIONS: WorldRegion[] = [
  'All',
  'Europe',
  'Nordic North',
  'Japan',
  'South Asia',
  'Americas',
  'Oceania',
]

export const SLOW_RAIL_PANORAMA = slowRailImg

export const TOURS: TourPlan[] = [
  {
    id: 'alpe-di-siusi',
    title: 'Golden Meadows of the Dolomites',
    region: 'Alpe di Siusi',
    country: 'Italy',
    worldRegion: 'Europe',
    category: 'Meadows & Highlands',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'Jun – Sep',
    bestMonths: [5, 6, 7, 8],
    priceUsd: 3450,
    groupSize: 'Max 10 guests',
    distanceKm: 34,
    flightCo2Kg: 540,
    triptourCo2Kg: 120,
    pace: 'Gentle',
    paceDetail: '3–4 hrs gentle meadow walks',
    stay: 'Restored timber rifugi & boutique farmhouses',
    landscapeTag: 'meadow',
    image: dolomitesImg,
    accent: '#91a246',
    summary:
      'Drift across Europe’s highest alpine pasture between larch wood huts, wildflower trails, and quiet Ladin kitchens.',
    mapCoords: { x: 51.8, y: 31.5 },
    highlights: [
      {
        day: 'Day 01',
        title: 'Arrival in Val Gardena',
        detail: 'Private transfer from Bolzano station into a sunlit larch chalet with mountain herbal tea on the terrace.',
        distanceKm: 0,
      },
      {
        day: 'Day 02–03',
        title: 'Dawn on Seiser Alm',
        detail: 'Cross wildflower pastures before the valley wakes, stopping at a shepherd’s hut for buckwheat polenta and fresh mountain butter.',
        distanceKm: 14,
      },
      {
        day: 'Day 04–05',
        title: 'Sassolungo Ridge & Woodcarving Studio',
        detail: 'Follow soft south-facing paths beneath limestone spires and spend an afternoon with a third-generation Ladin carver.',
        distanceKm: 12,
      },
      {
        day: 'Day 06–07',
        title: 'Lantern Dinner & Quiet Departure',
        detail: 'Morning orchard stroll and farewell tasting dinner overlooking the rose-lit Dolomite walls before rail onward.',
        distanceKm: 8,
      },
    ],
    inclusions: [
      '6 nights in handpicked boutique mountain stays',
      'Private local naturalist & alpine guide',
      'Daily farm breakfasts and four curated dinners',
      'All valley transfers and cable-car passes',
    ],
    packingNotes: ['Supple trail boots', 'Merino mid-layer', 'Sun hat & linen scarf', 'Light rain shell'],
    weatherNote: 'Crisp mornings (10–14 °C) warming into clear sunlit afternoons (20–24 °C).',
  },
  {
    id: 'val-dorcia',
    title: 'Cypress Lanes & Late Light in Tuscany',
    region: 'Val d’Orcia',
    country: 'Italy',
    worldRegion: 'Europe',
    category: 'Meadows & Highlands',
    durationDays: 6,
    durationLabel: '6 Days · 5 Nights',
    seasonLabel: 'Apr – Jun · Sep – Oct',
    bestMonths: [3, 4, 5, 8, 9],
    priceUsd: 3180,
    groupSize: 'Max 12 guests',
    distanceKm: 26,
    flightCo2Kg: 490,
    triptourCo2Kg: 110,
    pace: 'Unhurried',
    paceDetail: 'Soft hillside strolls & scenic drives',
    stay: '17th-century stone podere & vineyard suite',
    landscapeTag: 'meadow',
    image: tuscanyImg,
    accent: '#f4b8a4',
    summary:
      'Follow winding cypress roads through amber hills, thermal springs, and hillside estates where dusk lingers for hours.',
    mapCoords: { x: 51.4, y: 34.8 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'San Quirico & The Cypress Ridge',
        detail: 'Morning espresso in quiet travertine piazzas followed by golden-hour walks along serpentine olive lanes.',
        distanceKm: 10,
      },
      {
        day: 'Day 03–04',
        title: 'Pienza Cheese & Thermal Waters',
        detail: 'Meet fourth-generation pecorino makers and soak in natural steaming mineral pools beneath the Tuscan twilight.',
        distanceKm: 8,
      },
      {
        day: 'Day 05–06',
        title: 'Harvest Table & Farewell Dusk',
        detail: 'Handmade pici and estate olive oil served at a long linen table laid directly in the meadow as hills turn apricot.',
        distanceKm: 8,
      },
    ],
    inclusions: [
      '5 nights in a private stone estate surrounded by hills',
      'Private cellar tastings & pecorino farm visit',
      'Countryside cooking afternoon with local host',
      'Chauffeured transfers from Florence or Siena',
    ],
    packingNotes: ['Breathable oat linen', 'Soft walking loafers', 'Cashmere evening wrap', 'Wide-brim straw hat'],
    weatherNote: 'Balmy Mediterranean spring and autumn light (18–26 °C), golden dry evenings.',
  },
  {
    id: 'kyoto-moss-gardens',
    title: 'Quiet Moss Gardens of Kyoto',
    region: 'Higashiyama & Ohara',
    country: 'Japan',
    worldRegion: 'Japan',
    category: 'Mountain Retreats',
    durationDays: 8,
    durationLabel: '8 Days · 7 Nights',
    seasonLabel: 'Mar – May · Oct – Nov',
    bestMonths: [2, 3, 4, 9, 10],
    priceUsd: 4290,
    groupSize: 'Max 8 guests',
    distanceKm: 28,
    flightCo2Kg: 1180,
    triptourCo2Kg: 280,
    pace: 'Unhurried',
    paceDetail: 'Contemplative temple & garden walks',
    stay: 'Machiya townhouse & mountain cedar ryokan',
    landscapeTag: 'garden',
    image: kyotoImg,
    accent: '#6d8320',
    summary:
      'Step through temple gates before dawn into sunlit cedar groves, private tea rooms, and quiet rural ryokans.',
    mapCoords: { x: 85.2, y: 39.2 },
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Early-Access Moss Temples',
        detail: 'Walk hushed gravel corridors and sunlit mossy courtyards well before day visitors arrive, guided by a garden historian.',
        distanceKm: 11,
      },
      {
        day: 'Day 04–05',
        title: 'Tea Rituals & Washi Studios',
        detail: 'Unwind with a Kiyomizu ceramicist and a third-generation washi paper maker tucked in the cedar hills of Kurotani.',
        distanceKm: 9,
      },
      {
        day: 'Day 06–08',
        title: 'Ohara Valley Onsen Retreat',
        detail: 'Sleep on tatami above bamboo streams, soak in hinoki wood baths, and enjoy seasonal kaiseki from mountain herbs.',
        distanceKm: 8,
      },
    ],
    inclusions: [
      '7 nights across machiya townhouse and rural ryokan',
      'Private early-morning temple garden entries',
      'Intimate tea ceremony & artisan studio visits',
      'Bilingual cultural host & express rail passes',
    ],
    packingNotes: ['Slip-on walking shoes', 'Socks for temple floors', 'Neutral layered cotton', 'Compact umbrella'],
    weatherNote: 'Gentle blossom springs and amber autumns (13–22 °C) with crisp misty mornings.',
  },
  {
    id: 'lofoten-midnight-sun',
    title: 'Arctic Light & Coastal Meadows',
    region: 'Lofoten Archipelago',
    country: 'Norway',
    worldRegion: 'Nordic North',
    category: 'Coast & Islands',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'May – Aug',
    bestMonths: [4, 5, 6, 7],
    priceUsd: 3960,
    groupSize: 'Max 10 guests',
    distanceKm: 41,
    flightCo2Kg: 620,
    triptourCo2Kg: 145,
    pace: 'Moderate',
    paceDetail: 'Coastal cliffs & calm fjord sails',
    stay: 'Architect-designed sea cabins & restored rorbuer',
    landscapeTag: 'coast',
    image: lofotenImg,
    accent: '#eab848',
    summary:
      'Sail glassy fjords beneath a never-setting peach sun, stopping at grassy sea cliffs and quiet shoreline cabins.',
    mapCoords: { x: 52.2, y: 17.8 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Reinefjord & Midnight Stillness',
        detail: 'Arrive as the low Arctic sun paints granite walls apricot. Paddle calm turquoise inlets surrounded by seabirds.',
        distanceKm: 12,
      },
      {
        day: 'Day 03–04',
        title: 'Grass Cliffs & White-Sand Coves',
        detail: 'Hike soft coastal meadows to hidden beaches before stepping straight into a wood-fired seaside sauna.',
        distanceKm: 18,
      },
      {
        day: 'Day 05–07',
        title: 'Quiet Harbors & Coastal Table',
        detail: 'Dine on line-caught halibut and cloudberries while the horizon glows amber past midnight.',
        distanceKm: 11,
      },
    ],
    inclusions: [
      '6 nights in waterfront Nordic design cabins',
      'Private electric fjord sailing excursion',
      'Floating wood-fired sauna & naturalist guide',
      'Inter-island ferry & boat transfers',
    ],
    packingNotes: ['Windproof coastal parka', 'Wool base layers', 'Sleep mask for midnight sun', 'Waterproof boots'],
    weatherNote: 'Endless peach twilight (11–18 °C) with bracing ocean breeze and crystal clarity.',
  },
  {
    id: 'engadin-highlands',
    title: 'Above the Clouds in the Engadin',
    region: 'Upper Engadin',
    country: 'Switzerland',
    worldRegion: 'Europe',
    category: 'Mountain Retreats',
    durationDays: 6,
    durationLabel: '6 Days · 5 Nights',
    seasonLabel: 'Jun – Oct',
    bestMonths: [5, 6, 7, 8, 9],
    priceUsd: 3890,
    groupSize: 'Max 10 guests',
    distanceKm: 32,
    flightCo2Kg: 480,
    triptourCo2Kg: 75,
    pace: 'Moderate',
    paceDetail: 'High-valley lakes & pine passes',
    stay: 'Historic whitewashed Engadin guesthouses',
    landscapeTag: 'mountain',
    image: engadinImg,
    accent: '#e8a7ae',
    summary:
      'Follow glacial lakes and car-free pine passes into a valley treasured for crisp air and pink high-altitude dusk.',
    mapCoords: { x: 50.6, y: 29.8 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Sils Maria & Lake Walks',
        detail: 'Trace flat mirror-calm paths along Lake Sils, pausing at stone chapels and sunlit larch meadows.',
        distanceKm: 12,
      },
      {
        day: 'Day 03–04',
        title: 'Val Fex Car-Free Silence',
        detail: 'Ascend by horse-drawn carriage or foot into a hushed hanging valley with glaciers gleaming rose.',
        distanceKm: 11,
      },
      {
        day: 'Day 05–06',
        title: 'Cloud-Sea Sunrise & Return Rail',
        detail: 'Greet dawn above a sea of valley clouds with warm chestnut cake, then glide back across stone viaducts.',
        distanceKm: 9,
      },
    ],
    inclusions: [
      '5 nights in heritage sgraffito alpine houses',
      'First-class scenic Swiss rail transfers',
      'Guided high-valley walks & private lake boat',
      'Daily mountain breakfasts & three dinners',
    ],
    packingNotes: ['Warm fleece or down vest', 'Polarized sunglasses', 'Trail shoes', 'Reusable insulated flask'],
    weatherNote: 'Invigorating thin alpine air (8–20 °C), famous for pure luminous daylight.',
  },
  {
    id: 'alpine-slow-rail',
    title: 'The Slow Rail Through the Passes',
    region: 'Graubünden to Valtellina',
    country: 'Switzerland & Italy',
    worldRegion: 'Europe',
    category: 'Slow Rail',
    durationDays: 9,
    durationLabel: '9 Days · 8 Nights',
    seasonLabel: 'May – Oct',
    bestMonths: [4, 5, 6, 7, 8, 9],
    priceUsd: 4120,
    groupSize: 'Max 12 guests',
    distanceKm: 145,
    flightCo2Kg: 590,
    triptourCo2Kg: 64,
    pace: 'Unhurried',
    paceDetail: 'First-class scenic rail & village strolls',
    stay: 'Station-side heritage hotels & vineyard villas',
    landscapeTag: 'mountain',
    image: slowRailImg,
    accent: '#7f9339',
    summary:
      'Leave flights behind aboard vintage panoramic carriages curving across sunlit viaducts, pastures, and vineyards.',
    mapCoords: { x: 50.9, y: 31.2 },
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Chur to St. Moritz via Landwasser',
        detail: 'Wood-paneled panoramic cars climbing through pine gorges, river canyons, and open flower meadows.',
        distanceKm: 62,
      },
      {
        day: 'Day 04–06',
        title: 'Bernina Summit Crossing',
        detail: 'Glide beside turquoise glacial tarns at 2,253 m before spiralling down through chestnut forests into Italy.',
        distanceKm: 48,
      },
      {
        day: 'Day 07–09',
        title: 'Valtellina Terraced Vineyards',
        detail: 'Pause among dry-stone mountain terraces for Nebbiolo tastings and sunlit orchard afternoons.',
        distanceKm: 35,
      },
    ],
    inclusions: [
      'First-class vintage & panoramic rail seats',
      'Door-to-door luggage porterage every day',
      '8 nights in characterful heritage hotels',
      'Curated station picnics & private vineyard lunch',
    ],
    packingNotes: ['Soft weekender bag', 'Light cardigan for carriages', 'Hardcover journal', 'Camera & spare battery'],
    weatherNote: 'Shift smoothly from crisp 12 °C alpine passes to warm 25 °C Italian vineyards.',
  },
  {
    id: 'provence-lavender',
    title: 'Valensole Lavender & Dusk Tables',
    region: 'Valensole & Luberon',
    country: 'France',
    worldRegion: 'Europe',
    category: 'Meadows & Highlands',
    durationDays: 6,
    durationLabel: '6 Days · 5 Nights',
    seasonLabel: 'Jun – Aug',
    bestMonths: [5, 6, 7],
    priceUsd: 3290,
    groupSize: 'Max 10 guests',
    distanceKm: 24,
    flightCo2Kg: 460,
    triptourCo2Kg: 92,
    pace: 'Gentle',
    paceDetail: 'Fragrant plateau walks & market mornings',
    stay: 'Restored limestone bastide & garden pool',
    landscapeTag: 'meadow',
    image: provenceImg,
    accent: '#c88fa9',
    summary:
      'Wake to honeyed lavender rows beneath soft violet skies, lingering between hillside villages and shaded stone courtyards.',
    mapCoords: { x: 48.2, y: 34.4 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'High Plateau at First Light',
        detail: 'Walk fragrant blooming rows before the bees awaken, followed by apricot pastries and raw lavender honey.',
        distanceKm: 9,
      },
      {
        day: 'Day 03–04',
        title: 'Luberon Markets & Distillation',
        detail: 'Visit a family-owned copper still and fill woven baskets at sunlit Saturday markets in Lourmarin.',
        distanceKm: 8,
      },
      {
        day: 'Day 05–06',
        title: 'Olive Grove Supper',
        detail: 'Long chilled-rosé supper under ancient plane trees as soft pink twilight spreads across the plateau.',
        distanceKm: 7,
      },
    ],
    inclusions: [
      '5 nights in a limestone Provençal bastide',
      'Private lavender distillery & honey tasting',
      'Daily market breakfasts & three courtyard dinners',
      'TGV station transfers from Aix-en-Provence',
    ],
    packingNotes: ['Flowy natural cottons', 'Woven sun tote', 'Flat leather sandals', 'Light scarf for breeze'],
    weatherNote: 'Warm luminous summers (24–30 °C) cooling softly beneath starry indigo nights.',
  },
  {
    id: 'scottish-highlands',
    title: 'Misty Glens & Highland Rail',
    region: 'Glencoe & Glenfinnan',
    country: 'Scotland',
    worldRegion: 'Europe',
    category: 'Slow Rail',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'May – Sep',
    bestMonths: [4, 5, 6, 7, 8],
    priceUsd: 3380,
    groupSize: 'Max 10 guests',
    distanceKm: 118,
    flightCo2Kg: 510,
    triptourCo2Kg: 70,
    pace: 'Moderate',
    paceDetail: 'West Highland rail & quiet peat trails',
    stay: 'Whitewashed lochside inns & stone lodges',
    landscapeTag: 'mountain',
    image: scotlandImg,
    accent: '#7c8f42',
    summary:
      'Follow silver rails across heather moors, emerald glens, and quiet loch shores where clouds move like slow ships.',
    mapCoords: { x: 44.8, y: 24.1 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Glasgow to Glencoe',
        detail: 'Glide north along Loch Lomond before stepping into velvet green mountain corridors and roaring peat fireplaces.',
        distanceKm: 44,
      },
      {
        day: 'Day 03–05',
        title: 'Glenfinnan Viaduct & Sea Lochs',
        detail: 'Cross the sweeping arched viaduct toward coastal fishing huts, tasting freshly shucked oysters and warm scones.',
        distanceKm: 52,
      },
      {
        day: 'Day 06–07',
        title: 'Quiet Ridge Walk & Farewell Dram',
        detail: 'Easy morning glen ramble and candlelit hearth supper with small-batch Highland single malt.',
        distanceKm: 22,
      },
    ],
    inclusions: [
      'First-class West Highland scenic rail tickets',
      '6 nights in cozy lochside heritage inns',
      'Private Highland historian & foraging walk',
      'Full Scottish breakfasts & four hearth dinners',
    ],
    packingNotes: ['Waxed or waterproof jacket', 'Chunky wool sweater', 'Broken-in waterproof boots', 'Warm knit beanie'],
    weatherNote: 'Dramatic shifting light (10–18 °C) — misty emerald mornings and clear golden rifts.',
  },
  {
    id: 'amalfi-lemon-paths',
    title: 'Golden Cliffs & Lemon Terraces',
    region: 'Amalfi & Ravello',
    country: 'Italy',
    worldRegion: 'Europe',
    category: 'Coast & Islands',
    durationDays: 6,
    durationLabel: '6 Days · 5 Nights',
    seasonLabel: 'Apr – Jun · Sep – Oct',
    bestMonths: [3, 4, 5, 8, 9],
    priceUsd: 3690,
    groupSize: 'Max 8 guests',
    distanceKm: 22,
    flightCo2Kg: 520,
    triptourCo2Kg: 118,
    pace: 'Gentle',
    paceDetail: 'Quiet hillside stairways & boat swims',
    stay: 'Clifftop villa garden suites above Positano',
    landscapeTag: 'coast',
    image: amalfiImg,
    accent: '#e8a25e',
    summary:
      'Skip the busy coast road for elevated mule paths through fragrant lemon groves, quiet villas, and sunrise sea coves.',
    mapCoords: { x: 52.4, y: 37.2 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Ravello Gardens Above the Sea',
        detail: 'Arrive into quiet stone gardens floating high above the Tyrrhenian horizon with private sunset aperitivo.',
        distanceKm: 6,
      },
      {
        day: 'Day 03–04',
        title: 'Path of the Lemons & Wooden Gozzo',
        detail: 'Stroll shaded pergola terraces between family orchards and board a traditional wooden boat to hidden coves.',
        distanceKm: 10,
      },
      {
        day: 'Day 05–06',
        title: 'Golden Flare Farewell',
        detail: 'Handmade lemon tagliolini beside the cliff edge as the sun drops cleanly behind Capri.',
        distanceKm: 6,
      },
    ],
    inclusions: [
      '5 nights in serene hillside garden suites',
      'Private wooden gozzo coastal day charter',
      'Organic lemon grove tasting & pasta lunch',
      'Private boat & rail station transfers',
    ],
    packingNotes: ['Linen resort shirts', 'Grippy walking sandals', 'Swimwear & Turkish towel', 'Sunglasses'],
    weatherNote: 'Fragrant sunny shoulder seasons (20–26 °C) with calm glittering azure water.',
  },
  {
    id: 'iceland-moss-valleys',
    title: 'Emerald Moss & Quiet Highlands',
    region: 'South Coast & Landmannalaugar',
    country: 'Iceland',
    worldRegion: 'Nordic North',
    category: 'Mountain Retreats',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'Jun – Sep',
    bestMonths: [5, 6, 7, 8],
    priceUsd: 4480,
    groupSize: 'Max 8 guests',
    distanceKm: 46,
    flightCo2Kg: 760,
    triptourCo2Kg: 195,
    pace: 'Moderate',
    paceDetail: 'Highland trails & natural hot springs',
    stay: 'Minimalist glass-walled turf & timber lodges',
    landscapeTag: 'mountain',
    image: icelandImg,
    accent: '#82942c',
    summary:
      'Trace ribbon roads across vast velvet-green lava valleys, steaming geothermal pools, and silent volcanic ridges.',
    mapCoords: { x: 42.1, y: 17.5 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Moss Plains & Quiet Waterfalls',
        detail: 'Swap tour buses for early-dawn entries behind misty cascades and endless chartreuse lava moss.',
        distanceKm: 14,
      },
      {
        day: 'Day 03–05',
        title: 'Highland Trails & Warm Springs',
        detail: 'Venture inland to colorful rhyolite hills and sink straight into natural river-fed geothermal pools.',
        distanceKm: 22,
      },
      {
        day: 'Day 06–07',
        title: 'Black Sand Horizon & Farm Dinner',
        detail: 'Walk windswept black shorelines before celebrating with sourdough baked in volcanic earth.',
        distanceKm: 10,
      },
    ],
    inclusions: [
      '6 nights in design-forward rural glass lodges',
      'Private electric-assisted 4x4 highland guide',
      'Geothermal spring visits & farm-table meals',
      'All domestic transfers & park conservation fees',
    ],
    packingNotes: ['Gore-Tex shell & pants', 'Thermal wool layers', 'Ankle-support hiking boots', 'Swimsuit for hot springs'],
    weatherNote: 'Fresh crisp sub-arctic summer (8–15 °C) with sweeping soft daylight till late evening.',
  },
  {
    id: 'hokkaido-flower-hills',
    title: 'Furano Bloom & Hokkaido Stillness',
    region: 'Biei & Furano',
    country: 'Japan',
    worldRegion: 'Japan',
    category: 'Meadows & Highlands',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'Jun – Aug',
    bestMonths: [5, 6, 7],
    priceUsd: 4050,
    groupSize: 'Max 8 guests',
    distanceKm: 36,
    flightCo2Kg: 1120,
    triptourCo2Kg: 245,
    pace: 'Gentle',
    paceDetail: 'Rolling flower hills & quiet cycling',
    stay: 'Wooden farm villas & forest onsen lodges',
    landscapeTag: 'meadow',
    image: hokkaidoImg,
    accent: '#e2a83c',
    summary:
      'Pedal peacefully across rainbow patchwork flower hills, blue glacial ponds, and open dairy valleys beneath soft summer clouds.',
    mapCoords: { x: 87.8, y: 33.4 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Patchwork Hills by E-Bike',
        detail: 'Coast quietly past golden wheat, white cosmos, and scarlet poppies framed by volcanic ridges.',
        distanceKm: 18,
      },
      {
        day: 'Day 03–04',
        title: 'Melon Farms & Blue Pond Dawn',
        detail: 'Morning visit to sunlit melon greenhouses and tranquil turquoise ponds veiled in pine mist.',
        distanceKm: 10,
      },
      {
        day: 'Day 05–07',
        title: 'Daisetsuzan Forest Onsen',
        detail: 'Soak in mineral steam surrounded by wild ferns before enjoying Hokkaido milk desserts and soba.',
        distanceKm: 8,
      },
    ],
    inclusions: [
      '6 nights in wooden countryside villas & onsen',
      'Assisted e-bike tours & luggage transport',
      'Farm-to-table dinners & artisan dairy visits',
      'Regional rail tickets & Sapporo pickup',
    ],
    packingNotes: ['Light breathable layers', 'Polarized cycling sunglasses', 'Sneakers', 'SPF mist & cotton cap'],
    weatherNote: 'Low-humidity sunlit summers (17–25 °C) ideal for slow cycling and outdoor dining.',
  },
  {
    id: 'aegean-white-light',
    title: 'Whitewash Silence in the Aegean',
    region: 'Santorini & Folegandros',
    country: 'Greece',
    worldRegion: 'Europe',
    category: 'Coast & Islands',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'Apr – Jun · Sep – Oct',
    bestMonths: [3, 4, 5, 8, 9],
    priceUsd: 3590,
    groupSize: 'Max 10 guests',
    distanceKm: 20,
    flightCo2Kg: 580,
    triptourCo2Kg: 135,
    pace: 'Unhurried',
    paceDetail: 'Quiet island lanes & sunset catamarans',
    stay: 'Minimalist lime-plaster cave suites',
    landscapeTag: 'coast',
    image: santoriniImg,
    accent: '#91b4c8',
    summary:
      'Discover the serene shoulder-season Cyclades: luminous white stone, blue domes, silent caldera mornings, and unhurried ferry hops.',
    mapCoords: { x: 56.6, y: 40.5 },
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Quiet Caldera Mornings',
        detail: 'Coffee overlooking glassy sea haze before exploring whitewashed alleyways and volcanic vineyards.',
        distanceKm: 8,
      },
      {
        day: 'Day 04–05',
        title: 'Slow Ferry to Folegandros',
        detail: 'Leave cruise crowds behind for a tiny cliffside island of wild thyme paths and candlelit squares.',
        distanceKm: 7,
      },
      {
        day: 'Day 06–07',
        title: 'Catamaran Sail & Farewell',
        detail: 'Float past sunlit sea caves, swimming in translucent indigo coves until dusk.',
        distanceKm: 5,
      },
    ],
    inclusions: [
      '6 nights in calm minimalist Cycladic suites',
      'Inter-island ferry passes & private transfers',
      'Private sunset caldera sail with local lunch',
      'Volcanic Assyrtiko cellar tasting',
    ],
    packingNotes: ['Crisp white linen', 'Light windbreaker for ferries', 'Soft leather slides', 'Swimwear & sun oil'],
    weatherNote: 'Luminous bright skies (19–25 °C) without summer heat or peak crowds.',
  },
  {
    id: 'zermatt-snow-rail',
    title: 'Silent Snow & Winter Rail in Zermatt',
    region: 'Zermatt & Gornergrat',
    country: 'Switzerland',
    worldRegion: 'Europe',
    category: 'Slow Rail',
    durationDays: 6,
    durationLabel: '6 Days · 5 Nights',
    seasonLabel: 'Dec – Mar',
    bestMonths: [11, 0, 1, 2],
    priceUsd: 4240,
    groupSize: 'Max 10 guests',
    distanceKm: 38,
    flightCo2Kg: 490,
    triptourCo2Kg: 68,
    pace: 'Unhurried',
    paceDetail: 'Cogwheel snow rail & lantern village walks',
    stay: 'Timber fireplace chalets with Matterhorn views',
    landscapeTag: 'mountain',
    image: zermattImg,
    accent: '#c9a68f',
    summary:
      'Glide car-free through frosted larch forests into a candlelit snow village ringed by quiet peaks and wood-smoke warmth.',
    mapCoords: { x: 49.8, y: 30.2 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Glacier Arrival & Hearth Supper',
        detail: 'Arrive directly by alpine electric train as snow settles on wooden roofs. Fondue and alpine herbal broth beside the fire.',
        distanceKm: 6,
      },
      {
        day: 'Day 03–04',
        title: 'Gornergrat Sunrise Ridge',
        detail: 'Board the historic cogwheel train before morning light turns the Matterhorn soft rose.',
        distanceKm: 18,
      },
      {
        day: 'Day 05–06',
        title: 'Snowshoe Pine Trails & Thermal Bath',
        detail: 'Gentle winter paths followed by steaming outdoor mineral pools under crisp Alpine stars.',
        distanceKm: 14,
      },
    ],
    inclusions: [
      '5 nights in luxury car-free timber chalets',
      'First-class winter rail & Gornergrat passes',
      'Guided quiet snowshoe walk & spa access',
      'Daily breakfasts & three hearth dinners',
    ],
    packingNotes: ['Insulated wool coat', 'Waterproof winter boots', 'Cashmere beanie & gloves', 'Sunglasses for snow glare'],
    weatherNote: 'Crisp glittering snow days (-4 to 4 °C) with bright high-altitude winter sun.',
  },
  {
    id: 'tromso-aurora-fjords',
    title: 'Aurora Skies & Quiet Arctic Fjords',
    region: 'Tromsø & Lyngen Alps',
    country: 'Norway',
    worldRegion: 'Nordic North',
    category: 'Coast & Islands',
    durationDays: 6,
    durationLabel: '6 Days · 5 Nights',
    seasonLabel: 'Nov – Feb',
    bestMonths: [10, 11, 0, 1],
    priceUsd: 4320,
    groupSize: 'Max 8 guests',
    distanceKm: 28,
    flightCo2Kg: 640,
    triptourCo2Kg: 140,
    pace: 'Gentle',
    paceDetail: 'Quiet fjord sails & midnight aurora watches',
    stay: 'Glass-roof Nordic cabins by the fjord',
    landscapeTag: 'coast',
    image: tromsoImg,
    accent: '#91b4c8',
    summary:
      'Drift under polar twilight and pastel blue horizons by day, stepping straight outside your cabin to watch green and violet ribbons overhead.',
    mapCoords: { x: 54.0, y: 16.5 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Tromsø Harbor & First Aurora Watch',
        detail: 'Warm cinnamon buns by the quay followed by a hushed coastal night watch far from city glow.',
        distanceKm: 8,
      },
      {
        day: 'Day 03–04',
        title: 'Silent Electric Fjord Cruise',
        detail: 'Glide past snow-draped peaks in the pale Arctic noon, watching sea eagles and calm glassy waters.',
        distanceKm: 12,
      },
      {
        day: 'Day 05–06',
        title: 'Sauna, Snow & Farewell Feast',
        detail: 'Wood-fired sauna overlooking icy fjords before a slow Nordic tasting dinner of Arctic char and berries.',
        distanceKm: 8,
      },
    ],
    inclusions: [
      '5 nights in waterfront aurora viewing cabins',
      'Private electric fjord sailing & aurora guides',
      'Thermal expedition suits & sauna sessions',
      'Local boat & airport transfers',
    ],
    packingNotes: ['Heavy down parka', 'Merino thermal base layers', 'Insulated mittens', 'Headlamp with red mode'],
    weatherNote: 'Magical polar twilight (-8 to 0 °C) — prime clear skies for northern lights.',
  },
  {
    id: 'kerala-backwaters',
    title: 'Golden Palms & Silent Backwaters',
    region: 'Alleppey & Munnar',
    country: 'India',
    worldRegion: 'South Asia',
    category: 'Coast & Islands',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'Nov – Feb',
    bestMonths: [10, 11, 0, 1],
    priceUsd: 2680,
    groupSize: 'Max 10 guests',
    distanceKm: 32,
    flightCo2Kg: 720,
    triptourCo2Kg: 148,
    pace: 'Unhurried',
    paceDetail: 'Wooden houseboat drift & misty tea hill walks',
    stay: 'Restored timber kettuvallam & estate bungalow',
    landscapeTag: 'coast',
    image: keralaImg,
    accent: '#eab848',
    summary:
      'Float along mirror-still palm canals at sunrise before ascending into fragrant emerald tea estates wrapped in winter morning mist.',
    mapCoords: { x: 70.5, y: 46.2 },
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Private Wooden Backwater Cruise',
        detail: 'Glide silently through narrow coconut lagoons listening only to oars and temple bells while fresh curry simmers on deck.',
        distanceKm: 16,
      },
      {
        day: 'Day 04–05',
        title: 'Munnar Tea Terraces',
        detail: 'Walk dawn paths across misty hills with third-generation tea pickers, tasting single-estate white and spiced teas.',
        distanceKm: 10,
      },
      {
        day: 'Day 06–07',
        title: 'Fort Kochi Courtyard Calm',
        detail: 'Wander spice warehouses and lime-washed heritage lanes before a golden harbor sunset.',
        distanceKm: 6,
      },
    ],
    inclusions: [
      '6 nights across private houseboat & heritage estates',
      'Dedicated boat crew, chef & regional naturalist',
      'Private tea tasting & Ayurvedic wellness session',
      'Chauffeured transfers from Kochi',
    ],
    packingNotes: ['Breezy cotton kurtas or linen', 'Sandals & light trainers', 'Wide-brim hat', 'Light shawl for misty mornings'],
    weatherNote: 'Balmy clear winter sunlight (22–29 °C) with cool, crisp mornings in the hills.',
  },
  {
    id: 'patagonia-lakes',
    title: 'Granite Towers & Southern Summer',
    region: 'Torres del Paine',
    country: 'Chile',
    worldRegion: 'Americas',
    category: 'Mountain Retreats',
    durationDays: 8,
    durationLabel: '8 Days · 7 Nights',
    seasonLabel: 'Nov – Mar',
    bestMonths: [10, 11, 0, 1, 2],
    priceUsd: 4890,
    groupSize: 'Max 8 guests',
    distanceKm: 52,
    flightCo2Kg: 1290,
    triptourCo2Kg: 280,
    pace: 'Moderate',
    paceDetail: 'Lakeside trails & windswept estancia paths',
    stay: 'Minimalist glass lodges overlooking Lake Pehoé',
    landscapeTag: 'mountain',
    image: patagoniaImg,
    accent: '#91b4c8',
    summary:
      'Step into Southern Hemisphere summer where endless golden steppe meets turquoise glacial lakes and towering pink granite horns.',
    mapCoords: { x: 29.8, y: 46.8 },
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Quiet Steppe & Estancia Arrival',
        detail: 'Cross wildflower plains where guanacos roam free before arriving at a serene timber lodge facing the Cuernos peaks.',
        distanceKm: 18,
      },
      {
        day: 'Day 04–06',
        title: 'Turquoise Lagoons & Glacier Echoes',
        detail: 'Walk gentle shoreline trails along milky blue waters, returning each evening for Calafate berry cocktails.',
        distanceKm: 24,
      },
      {
        day: 'Day 07–08',
        title: 'Dawn on the Horns & Departure',
        detail: 'Catch the unforgettable crimson sunrise alpenglow over Torres del Paine before departing via Puerto Natales.',
        distanceKm: 10,
      },
    ],
    inclusions: [
      '7 nights in architectural lakeside wilderness lodges',
      'Private bilingual Patagonian naturalist guides',
      'All park passes, boat crossings & meals',
      'Regional transfers from Punta Arenas or Puerto Natales',
    ],
    packingNotes: ['Windproof outer shell', 'Layered fleece & merino', 'Sturdy hiking boots', 'Buff & polarized sunglasses'],
    weatherNote: 'Long crisp Southern summer days (10–20 °C) with sweeping luminous clouds.',
  },
  {
    id: 'banff-winter-peaks',
    title: 'Turquoise Lakes & Canadian Rockies',
    region: 'Banff & Lake Louise',
    country: 'Canada',
    worldRegion: 'Americas',
    category: 'Mountain Retreats',
    durationDays: 7,
    durationLabel: '7 Days · 6 Nights',
    seasonLabel: 'Dec – Feb · Jun – Sep',
    bestMonths: [11, 0, 1, 5, 6, 7, 8],
    priceUsd: 3980,
    groupSize: 'Max 10 guests',
    distanceKm: 36,
    flightCo2Kg: 890,
    triptourCo2Kg: 195,
    pace: 'Gentle',
    paceDetail: 'Quiet lakeside strolls & scenic rail corridor',
    stay: 'Cedar mountain cabins beside glacial water',
    landscapeTag: 'mountain',
    image: banffImg,
    accent: '#8cb3b8',
    summary:
      'Wake to mirror-still pine lakes beneath sunlit limestone walls — glowing turquoise in summer and hushed under deep powder snow in December.',
    mapCoords: { x: 18.0, y: 26.8 },
    highlights: [
      {
        day: 'Day 01–02',
        title: 'Lake Louise Dawn Stillness',
        detail: 'Walk straight from cedar cabins to the quiet shoreline before day visitors arrive, watching sunrise kiss the glacier.',
        distanceKm: 10,
      },
      {
        day: 'Day 03–05',
        title: 'Icefields Parkway & Pine Valleys',
        detail: 'Travel unhurriedly past frosted waterfalls, spruce forests, and steaming natural hot springs tucked in the pass.',
        distanceKm: 18,
      },
      {
        day: 'Day 06–07',
        title: 'Moraine Reflections & Hearth Evening',
        detail: 'Slow lakeside morning, local cedar sauna, and seasonal Rockies dinner beside a stone fireplace.',
        distanceKm: 8,
      },
    ],
    inclusions: [
      '6 nights in secluded log & cedar mountain lodges',
      'Private guided lakeside & valley outings',
      'Park conservation passes & mineral springs entry',
      'All transfers from Calgary',
    ],
    packingNotes: ['Warm insulated parka (winter)', 'Merino layers year-round', 'Waterproof trail boots', 'Swimwear for hot springs'],
    weatherNote: 'Winter wonderland (-10 to -2 °C) or crisp clear mountain summers (16–23 °C).',
  },
  {
    id: 'milford-sound-fjords',
    title: 'Misty Fjords of Milford Sound',
    region: 'Fiordland & Queenstown',
    country: 'New Zealand',
    worldRegion: 'Oceania',
    category: 'Coast & Islands',
    durationDays: 8,
    durationLabel: '8 Days · 7 Nights',
    seasonLabel: 'Nov – Mar',
    bestMonths: [10, 11, 0, 1, 2],
    priceUsd: 4650,
    groupSize: 'Max 8 guests',
    distanceKm: 44,
    flightCo2Kg: 1380,
    triptourCo2Kg: 290,
    pace: 'Unhurried',
    paceDetail: 'Overnight fjord cruises & rainforest walks',
    stay: 'Lakefront architectural villas & fjord cabin boat',
    landscapeTag: 'coast',
    image: milfordImg,
    accent: '#98a6ad',
    summary:
      'Drift deep into rain-washed fjords where sheer granite cliffs plunge into ink-still water beneath soft Southern summer mist.',
    mapCoords: { x: 92.0, y: 48.0 },
    highlights: [
      {
        day: 'Day 01–03',
        title: 'Quiet Wakatipu Shoreline',
        detail: 'Begin outside Queenstown along quiet beech-tree lanes and golden vineyard terraces.',
        distanceKm: 14,
      },
      {
        day: 'Day 04–05',
        title: 'Overnight Sailing on Milford Sound',
        detail: 'Stay on the water after every day boat departs — waking to waterfalls echoing through absolute silence.',
        distanceKm: 18,
      },
      {
        day: 'Day 06–08',
        title: 'Fern Rainforest & Farewell Coast',
        detail: 'Easy mossy trail walks and private Otago cellar lunch before returning rested.',
        distanceKm: 12,
      },
    ],
    inclusions: [
      '7 nights across boutique lake villas & overnight fjord boat',
      'Private naturalist guide & small-boat excursions',
      'Otago vineyard tasting & daily farm breakfasts',
      'All South Island scenic transfers',
    ],
    packingNotes: ['Light waterproof shell', 'Merino knit layer', 'Comfortable trail shoes', 'Insect balm for dusk'],
    weatherNote: 'Luminous mild Southern summer (14–22 °C) with poetic mist and silver rainbows.',
  },
]

export const LOCAL_HOSTS: LocalHost[] = [
  {
    name: 'Matteo & Lucia Bellini',
    role: 'Artisan Cheesemakers',
    place: 'Pienza, Val d’Orcia',
    quote: 'Good pasture tastes of morning dew and wild fennel. You cannot rush cheese, and you should never rush Tuscany.',
    image: tuscanyImg,
    accent: '#f4b8a4',
  },
  {
    name: 'Haruka Sato',
    role: 'Ryokan Keeper & Tea Host',
    place: 'Ohara Valley, Kyoto',
    quote: 'Listening to rain slide off cedar eaves is the quietest hospitality we know how to offer.',
    image: kyotoPathImg,
    accent: '#6d8320',
  },
  {
    name: 'Lukas Caviezel',
    role: 'Alpine Botanist & Guide',
    place: 'Sils Maria, Engadin',
    quote: 'In half a mile of sunlit meadow there are forty stories — most travelers simply walk past too fast to hear them.',
    image: engadinImg,
    accent: '#e8a7ae',
  },
  {
    name: 'Ingrid Halvorsen',
    role: 'Fjord Skipper & Baker',
    place: 'Reine, Lofoten',
    quote: 'Midnight light changes everything. People stop checking their phones and just watch the water turn peach.',
    image: lofotenImg,
    accent: '#eab848',
  },
]

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    id: 'art-of-lingering',
    category: 'Field Notes',
    readTime: '4 min read',
    date: 'September 2026',
    title: 'Notes from the meadow: why we design itineraries with half the stops',
    excerpt:
      'Most trips measure value in checklists. We discovered the opposite — staying three nights longer turns a postcard into a place you remember by scent and sound.',
    image: dolomitesDuskImg,
    author: 'Elena Moreau, Co-founder',
    featured: true,
    paragraphs: [
      'When we started TripTour, every travel brochure promised more: five cities in seven days, sunrise viewpoints stacked directly into sunset transfers, and hours lost waiting in hotel lobbies with zipped suitcases.',
      'We wondered what would happen if we took a soft pencil and gently crossed out half the stops. Instead of rushing across an entire region, what if you learned the exact angle of morning light hitting a single stone wall, or walked the same valley path twice — once at dawn, once after rain?',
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
      'Rather than following busy loops through the center, our journeys move outward along mossy stepping stones where monks sweep fallen petals without hurrying.',
      'When the rest of the world finally opens its doors at nine, our travelers are already seated at a sunlit garden bench with hojicha tea, feeling like they have already lived an entire quiet day.',
    ],
  },
  {
    id: 'highland-rail-window',
    category: 'Slow Rail',
    readTime: '6 min read',
    date: 'July 2026',
    title: 'What you notice from a train window that you miss from thirty thousand feet',
    excerpt:
      'Watching stone walls turn from slate grey to warm ochre over six unhurried hours reshapes your sense of distance completely.',
    image: scotlandValleyImg,
    author: 'Arthur MacLeod, Rail Specialist',
    paragraphs: [
      'Airports erase geography. You step through fluorescent corridors and emerge in a climate your body has not had time to meet.',
      'A slow rail passage restores the seam between places. You watch larch needles thin into heather, hear dialects soften from station to station, and taste the exact border where mountain butter gives way to olive oil.',
      'By the time you step onto your final platform, your mind has already arrived — unhurried, observant, and wide open.',
    ],
  },
  {
    id: 'packing-for-light',
    category: 'Craft',
    readTime: '3 min read',
    date: 'June 2026',
    title: 'Traveling light for golden hour: our quiet seasonal packing ritual',
    excerpt:
      'Natural linen, brushed wool layers, worn walking shoes, and always leaving one third of your bag empty for honey, stoneware, and handwritten maps.',
    image: provenceFieldImg,
    author: 'Hannah Okafor, Trip Designer',
    paragraphs: [
      'The way you pack shapes the way you move. Rolling a single soft weekender through a sunlit station platform invites ease; hauling oversized hard-shells breaks the spell immediately.',
      'We build packing palettes that belong to the landscape itself: soft oat linen for midday sun, lightweight merino for high-altitude twilight, and supple boots broken in for ridge trails.',
      'Leave room for the quiet objects you meet along the way — a hand-thrown cup from Kyoto, dried chamomile from Poschiavo, or cold-pressed oil from Val d’Orcia.',
    ],
  },
  {
    id: 'volcanic-tables',
    category: 'Seasonal Food',
    readTime: '4 min read',
    date: 'May 2026',
    title: 'Geothermal bread & wild mountain butter: simple tables worth crossing oceans for',
    excerpt:
      'From rye baked underground in Iceland to buckwheat polenta stirred beside a Dolomite hut, the finest meals rarely wear tablecloths.',
    image: icelandHighImg,
    author: 'Soren Lind, Culinary Lead',
    paragraphs: [
      'Every place leaves a quiet fingerprint in its pantry. High above the treeline, hay-fed dairy turns deeply golden; along volcanic coasts, bread steams slowly beneath warm earth for twenty-four hours.',
      'When we design a TripTour route, we map meals before hotels. One afternoon spent beside a wood-fired oven with a fourth-generation baker tells you more about a region than a dozen museums.',
    ],
  },
]

export const SLOW_VS_RUSHED = [
  {
    day: 'Day 01',
    rushed: 'Red-eye flight → check bag → sprint to 4 landmarks → jetlag dinner',
    slow: 'Arrive gently by rail → herbal tea on terrace → quiet sunset meadow stroll',
  },
  {
    day: 'Day 02',
    rushed: '6:30 AM tour bus → crowded viewpoints → souvenir strip → repack',
    slow: 'Dawn walk before crowds → shepherd’s hut lunch → unhurried afternoon read',
  },
  {
    day: 'Day 03',
    rushed: 'Change hotels → 4-hour highway drive → hurried museum loop',
    slow: 'Stay put a third night → artisan studio visit → lantern-lit local dinner',
  },
  {
    day: 'Day 04–05',
    rushed: 'Two new cities in 48 hours → missed lunches → dozens of rushed photos',
    slow: 'Move once along scenic corridor → thermal spring soak → handwritten notes',
  },
  {
    day: 'Day 06–07',
    rushed: 'Last-minute gift sprint → airport security queue → return exhausted',
    slow: 'Slow market morning → long linen farewell table → depart rested & clear',
  },
]

export const DAY_MOMENTS = [
  {
    hour: '06:00',
    phase: 'Dawn Mist',
    title: 'First light across the grass',
    note: 'Step outside before the valley wakes. Dew sparkles on wild clover while warm coffee waits on a pale oak table.',
    sky: 'linear-gradient(135deg, #fce7df 0%, #f9cfd2 55%, #fffaf6 100%)',
    ink: '#2d2422',
  },
  {
    hour: '09:30',
    phase: 'Morning Walk',
    title: 'Unhurried footpath rhythm',
    note: 'Follow a botanist or local trail map at conversation pace — stopping freely whenever a ridge view or wildflower catches your eye.',
    sky: 'linear-gradient(135deg, #f5f9e8 0%, #e7f0cb 55%, #ffffff 100%)',
    ink: '#202614',
  },
  {
    hour: '13:00',
    phase: 'Midday Table',
    title: 'Long shaded lunch',
    note: 'Artisan cheese, sourdough, orchard fruit, and chilled local wine under plane trees or timber rifugio eaves. No watches allowed.',
    sky: 'linear-gradient(135deg, #fff6df 0%, #f8e5b8 55%, #ffffff 100%)',
    ink: '#2a2415',
  },
  {
    hour: '16:30',
    phase: 'Quiet Hours',
    title: 'White space for nothing at all',
    note: 'Nap in crisp linen, sketch the mountain silhouette, soak in a cedar hot spring, or wander a tiny harbor lane completely solo.',
    sky: 'linear-gradient(135deg, #fdf3ea 0%, #f6dcc7 55%, #ffffff 100%)',
    ink: '#2b221a',
  },
  {
    hour: '19:30',
    phase: 'Golden Dusk',
    title: 'Pastel horizon & clinking glasses',
    note: 'The sky fades peach and rose above the meadow. Return for a small seasonal supper cooked strictly from today’s harvest.',
    sky: 'linear-gradient(135deg, #f8d4c8 0%, #f2b4b8 52%, #fbe8c8 100%)',
    ink: '#2b1e1f',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'How does luggage transfer work on slow rail journeys?',
    a: 'Leave your bag outside your door each morning before breakfast. Our private porters deliver it seamlessly to your next hotel room before you step off the train — leaving you only a light daypack.',
  },
  {
    q: 'Can I travel solo or request a completely private departure?',
    a: 'Yes to both. Roughly a third of our guests travel solo inside small groups of 8–12, and any itinerary in our atlas can be re-composed privately for two travelers or a family gathering.',
  },
  {
    q: 'How do you calculate and balance carbon emissions?',
    a: 'Every journey prioritizes scenic rail and electric boats wherever routes allow. Remaining transit and stay emissions are balanced 100% through verified European meadow restoration and Japanese cedar reforestation.',
  },
  {
    q: 'What happens if my dates or plans need to shift?',
    a: 'Every confirmed reservation includes complimentary date changes up to 45 days before departure, plus direct support from your assigned Zurich, Kyoto, or Lisbon designer.',
  },
  {
    q: 'Are dietary preferences accommodated at small farm tables?',
    a: 'Always. We share preferences directly with every kitchen weeks ahead — vegetarian, vegan, gluten-free, and allergy-safe seasonal menus are prepared with equal care.',
  },
  {
    q: 'Do you assist with visas and rail seat reservations?',
    a: 'Yes — all first-class panoramic rail reservations, ferry tickets, early-access temple permits, and visa documentation letters are handled completely by our atelier.',
  },
]
