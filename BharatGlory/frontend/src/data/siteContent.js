import gangaAartiImg from '../assets/images/ganga-aarti.png'
import sarnathStupaImg from '../assets/images/sarnath-stupa.png'
import varanasiHeroImg from '../assets/images/varanasi-sunrise-hero.png'

export const BRAND = {
  mark: '◉',
  line1: 'KASHI',
  line2: 'PASSAGE',
  ariaLabel: 'Kashi Passage home',
  tagline: 'Spiritual journeys through the sacred cities of North India.',
}

export const NAV_LINKS = [
  { href: '#experience', label: 'The experience' },
  { href: '#places', label: 'Sacred places' },
  { href: '#journeys', label: 'Journeys' },
  { href: '#enquire', label: 'Contact' },
]

export const CONTACT_DETAILS = {
  email: 'eshankmishra8@gmail.com',
  phone: '+91 99898 35981',
  phoneHref: '+919989835981',
  location: 'Varanasi · Ayodhya · Prayagraj',
  coordinates: '25.3176° N, 82.9739° E',
}

export const HERO_CONTENT = {
  image: varanasiHeroImg,
  imageAlt: 'Sunrise beside the historic ghats of Varanasi',
  kicker: 'NORTH INDIA · SPIRITUAL JOURNEYS',
  intro:
    'A thoughtfully guided passage through Varanasi, Ayodhya and Prayagraj, shaped around the living traditions, sacred architecture and quiet moments that define the region.',
  primaryCta: { label: 'Discover the journey', href: '#experience', icon: '↓' },
  secondaryCta: { label: 'Speak with our team', href: '#enquire', icon: '↗' },
  note: {
    symbol: '✦',
    eyebrow: 'Begin at first light',
    title: 'Ganga, Varanasi',
    caption: 'River visits arranged with care',
  },
  coordinates: '25.3176° N, 82.9739° E',
  scrollCue: { index: '01', label: 'Continue', href: '#experience' },
}

export const EXPERIENCE_CONTENT = {
  sectionNumber: '01',
  sectionLabel: 'THE PASSAGE',
  kicker: 'A MORE CONSIDERED WAY TO GO',
  description:
    'Some places ask you to slow down. This journey brings together Varanasi’s riverfront, Ayodhya’s devotional landmarks and Prayagraj’s confluence, with time to take each one in.',
  cta: { label: 'See the journey styles', href: '#journeys', icon: '↓' },
  services: [
    {
      index: '01',
      title: 'Guided sightseeing',
      description: 'Historic and sacred sites approached with context.',
    },
    {
      index: '02',
      title: 'Comfortable stays',
      description: 'Accommodation selected for a restful journey.',
    },
    {
      index: '03',
      title: 'Meal planning',
      description: 'Breakfast and dinner considered in the travel plan.',
    },
    {
      index: '04',
      title: 'Road transfers',
      description: 'Air-conditioned travel between key places.',
    },
  ],
}

export const RITUAL_CONTENT = {
  kicker: 'VARANASI AFTER DARK',
  description:
    'The Ganga Aarti at Dashashwamedh Ghat turns the riverfront into a gathering of flame, chant and reflection. We build room for this moment into the experience rather than treating it as a quick stop.',
  cta: { label: 'Ask about Ganga Aarti', href: '#enquire', topic: 'Ganga Aarti', icon: '↗' },
  image: gangaAartiImg,
  imageAlt: "Ganga Aarti ceremony on the steps of Varanasi's riverfront",
  caption: 'Dashashwamedh Ghat · Evening observance',
  glyph: 'ॐ',
}

export const PLACES_CONTENT = {
  sectionNumber: '02',
  sectionLabel: 'SACRED PLACES',
  kicker: 'THREE DISTINCT CHAPTERS',
  chapters: [
    {
      code: 'A',
      name: 'Varanasi',
      description:
        'Ganga sunrise, Kashi Vishwanath, Sankat Mochan Temple, Bharat Mata Mandir and the lanes that connect them.',
      tag: 'River city',
    },
    {
      code: 'B',
      name: 'Ayodhya',
      description:
        'Ram Janmabhoomi, Hanuman Garhi and Kanak Bhavan, with time for the devotional character of the city.',
      tag: 'Devotional city',
    },
    {
      code: 'C',
      name: 'Prayagraj',
      description:
        'Triveni Sangam, the view of Allahabad Fort and Anand Bhavan, set around the meeting of three rivers.',
      tag: 'Confluence city',
    },
  ],
  detour: {
    image: sarnathStupaImg,
    imageAlt: 'Dhamek Stupa at Sarnath in morning light',
    kicker: 'AN ESSENTIAL DETOUR',
    title: 'Sarnath',
    description:
      'Near Varanasi, Sarnath offers a quieter historical register. Its monuments and archaeological remains mark the place where Buddha gave his first sermon.',
    meta: 'Archaeology · Buddhist heritage',
  },
}

export const JOURNEYS_CONTENT = {
  kicker: 'SIGNATURE JOURNEYS',
  description:
    'Every enquiry starts with how you wish to experience these places. We then shape the route, stays and sightseeing around that intention.',
  note:
    'Journey options are personalised. Share your preferred dates, group size and interests, then we will discuss the right route with you.',
  cards: [
    {
      id: 'river',
      index: '01',
      title: 'River & ritual',
      description:
        'For travellers drawn to dawn boat rides, evening aarti and the rhythm of the ghats.',
      image: varanasiHeroImg,
    },
    {
      id: 'heritage',
      index: '02',
      title: 'Sacred cities',
      description:
        'A reflective route connecting Varanasi, Ayodhya and Prayagraj with guided local exploration.',
      image: gangaAartiImg,
    },
    {
      id: 'sarnath',
      index: '03',
      title: 'Heritage & stillness',
      description:
        'For those who want to give temple architecture, Sarnath and unhurried observation more room.',
      image: sarnathStupaImg,
    },
  ],
}

export const GROUP_SIZE_OPTIONS = [
  '1–2 travellers',
  '3–5 travellers',
  '6+ travellers',
]
