import assiGhatBoatsImg from '../assets/images/assi-ghat-boats.jpg'
import ayodhyaTempleImg from '../assets/images/ayodhya-temple.jpg'
import gangaAartiImg from '../assets/images/ganga-aarti.png'
import prayagrajSangamImg from '../assets/images/prayagraj-sangam.jpg'
import sarnathStupaImg from '../assets/images/sarnath-stupa.png'
import varanasiHeroImg from '../assets/images/varanasi-sunrise-hero.png'
import plan1Img from '../assets/images/plans/plan-1.png'
import plan2Img from '../assets/images/plans/plan-2.jpg'
import plan3Img from '../assets/images/plans/plan-3.png'
import plan4Img from '../assets/images/plans/plan-4.jpg'
import visitor1Img from '../assets/images/visitors/visitor-1.jpg'
import visitor2Img from '../assets/images/visitors/visitor-2.jpg'
import visitor3Img from '../assets/images/visitors/visitor-3.jpg'
import visitor4Img from '../assets/images/visitors/visitor-4.jpg'
import visitor5Img from '../assets/images/visitors/visitor-5.jpg'
import visitor6Img from '../assets/images/visitors/visitor-6.jpg'
import visitor7Img from '../assets/images/visitors/visitor-7.jpg'
import visitor8Img from '../assets/images/visitors/visitor-8.jpg'


export const BRAND = {
  mark: 'ॐ',
  name: 'BharatGlory',
  subline: 'Kashi Passage',
  ariaLabel: 'BharatGlory home',
  tagline:
    'Thoughtfully curated spiritual and heritage journeys connecting Varanasi, Ayodhya, Prayagraj and Sarnath — with round-trip coordination from Hyderabad.',
}

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#explore', label: 'Explore' },
  { href: '#destinations', label: 'Destinations' },
  { href: '#packages', label: 'Packages' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
]

export const CONTACT_DETAILS = {
  email: 'eshankmishra8@gmail.com',
  phone: '+91 99898 35981',
  phoneHref: '+919989835981',
  phones: [
    { display: '+91 99898 35981', href: '+919989835981' },
    { display: '+91 70132 84847', href: '+917013284847' },
    { display: '+91 76800 44380', href: '+917680044380' },
  ],
  location: 'Varanasi · Ayodhya · Prayagraj · Sarnath',
  departureCity: 'Round trip from Hyderabad',
  coordinates: '25.3176° N, 82.9739° E',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/bharatglory_travels/', kind: 'instagram' },
    // { label: 'YouTube', href: '#contact', kind: 'youtube' },
    { label: 'Website', href: '#home', kind: 'globe' },
  ],
}

export const HERO_CONTENT = {
  image: varanasiHeroImg,
  imageAlt: 'Golden sunrise over the historic riverfront ghats of Varanasi',
  eyebrow: 'NORTH INDIA · SPIRITUAL & HERITAGE JOURNEYS',
  intro:
    'Experience the sacred ghats of Varanasi, the devotion of Ayodhya, the confluence at Prayagraj, and the quiet heritage of Sarnath — thoughtfully planned from Hyderabad to Hyderabad.',
  primaryCta: { label: 'Explore Destinations', href: '#explore' },
  secondaryCta: { label: 'Plan Your Trip', href: '#contact' },
  featureCard: {
    label: 'Signature Departure',
    title: 'Varanasi, Ayodhya & Prayagraj',
    subtitle: '4 Nights / 5 Days · Round trip from Hyderabad',
  },
  stats: [
    { value: '4N / 5D', label: 'Flagship spiritual circuit' },
    { value: '3+1', label: 'Sacred cities & Sarnath' },
    { value: '3-Star Stays', label: 'Breakfast & dinner included' },
    { value: 'Hyderabad', label: 'Round-trip departure' },
  ],
}

export const DESTINATIONS = [
  {
    id: 'varanasi',
    name: 'Varanasi',
    location: 'Uttar Pradesh · Ganges Riverfront',
    badge: 'River City',
    image: assiGhatBoatsImg,
    imageAlt: 'Traditional wooden rowboats moored along Assi Ghat at dawn in Varanasi',
    description:
      'Wake to sunrise boat rides on the Ganges, wander ancient temple lanes, and gather at Dashashwamedh Ghat for the evening Ganga Aarti.',
    highlights: ['Sunrise Ganga boat ride', 'Dashashwamedh Ghat Aarti', 'Kashi Vishwanath & Sankat Mochan'],
  },
  {
    id: 'ayodhya',
    name: 'Ayodhya',
    location: 'Uttar Pradesh · Banks of Saryu',
    badge: 'Devotional City',
    image: ayodhyaTempleImg,
    imageAlt: 'Grand carved sandstone temple spires in Ayodhya at golden sunrise',
    description:
      'Step into the revered birthplace of Lord Rama, exploring temple courtyards, devotional landmarks, and serene evening lamps along the Saryu.',
    highlights: ['Ram Janmabhoomi Temple', 'Hanuman Garhi', 'Kanak Bhavan Temple'],
  },
  {
    id: 'prayagraj',
    name: 'Prayagraj',
    location: 'Uttar Pradesh · Triveni Confluence',
    badge: 'Confluence City',
    image: prayagrajSangamImg,
    imageAlt: 'Triveni Sangam river confluence in Prayagraj in morning golden light',
    description:
      'Witness the historic meeting of three sacred rivers at Triveni Sangam, alongside views of Allahabad Fort and the heritage grounds of Anand Bhavan.',
    highlights: ['Triveni Sangam', 'Allahabad Fort (exterior view)', 'Anand Bhavan'],
  },
  {
    id: 'sarnath',
    name: 'Sarnath',
    location: 'Near Varanasi · Buddhist Heritage',
    badge: 'Essential Detour',
    image: sarnathStupaImg,
    imageAlt: 'Dhamek Stupa surrounded by sunlit gardens in Sarnath',
    description:
      'A peaceful archaeological sanctuary just outside Varanasi marking the place where Buddha delivered his first sermon.',
    highlights: ['Dhamek Stupa', 'Archaeological remains', 'Calm garden walks'],
  },
]

export const VISITOR_EXPERIENCES = [
  {
    id: 'visitor-1',
    label: 'Visitor 1',
    destination: 'Varanasi · Sunrise Ghats',
    tripTag: 'Sample reflection · River & Ritual',
    image: visitor1Img,
    imageAlt: 'Travellers sitting quietly on the stone steps of Varanasi at sunrise',
    reflection:
      '“Watching the first morning light touch the river steps in silence made the entire journey feel unhurried and deeply grounding.”',
  },
  {
    id: 'visitor-2',
    label: 'Visitor 2',
    destination: 'Ayodhya · Temple Courtyard',
    tripTag: 'Sample reflection · Devotional Day',
    image: visitor4Img,
    imageAlt: 'Carved sandstone temple in Ayodhya at sunrise',
    reflection:
      '“Having our early departure and guided temple walk organised ahead of time let our family focus completely on the atmosphere at Ayodhya.”',
  },
  {
    id: 'visitor-3',
    label: 'Visitor 3',
    destination: 'Varanasi · Assi Ghat',
    tripTag: 'Sample reflection · Dawn Boat Ride',
    image: visitor5Img,
    imageAlt: 'Wooden boats moored along Assi Ghat at dawn',
    reflection:
      '“The misty dawn boat ride from the ghats showed us a quieter, timeless side of Varanasi before the city woke up.”',
  },
  {
    id: 'visitor-4',
    label: 'Visitor 4',
    destination: 'Dashashwamedh Ghat · Aarti',
    tripTag: 'Sample reflection · Evening Ceremony',
    image: visitor2Img,
    imageAlt: 'Ganga Aarti ceremony lit with warm flames in Varanasi',
    reflection:
      '“Setting aside proper time for the evening Ganga Aarti instead of rushing through it turned it into the highlight of Day 1.”',
  },
  {
    id: 'visitor-5',
    label: 'Visitor 5',
    destination: 'Sarnath · Dhamek Stupa',
    tripTag: 'Sample reflection · Heritage & Stillness',
    image: visitor6Img,
    imageAlt: 'Dhamek Stupa in morning light at Sarnath',
    reflection:
      '“Pairing bustling Kashi with the quiet lawns and historic monuments of Sarnath gave the itinerary a wonderful balance.”',
  },
  {
    id: 'visitor-6',
    label: 'Visitor 6',
    destination: 'Prayagraj · Triveni Sangam',
    tripTag: 'Sample reflection · Sacred Confluence',
    image: visitor7Img,
    imageAlt: 'Triveni Sangam confluence in Prayagraj with wooden boats',
    reflection:
      '“Seeing the two distinct currents meet from the water at Triveni Sangam—followed by Anand Bhavan—made the day trip memorable.”',
  },
  {
    id: 'visitor-7',
    label: 'Visitor 7',
    destination: 'Old Varanasi · Heritage Lanes',
    tripTag: 'Sample reflection · Walking Discovery',
    image: visitor3Img,
    imageAlt: 'Traveller walking through a sunlit narrow heritage lane in old Varanasi',
    reflection:
      '“Exploring the sunlit heritage lanes, brass lanterns and local shops on our final morning felt authentic from start to finish.”',
  },
  {
    id: 'visitor-8',
    label: 'Visitor 8',
    destination: 'Ayodhya · Saryu Dusk',
    tripTag: 'Sample reflection · Evening Diya',
    image: visitor8Img,
    imageAlt: 'Traveller releasing a glowing diya leaf boat onto the Saryu River at dusk',
    reflection:
      '“A gentle leaf lamp drifting across the dusk water captured the warmth and calm we hoped to bring home from this trip.”',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Dawn on the Ganges',
    region: 'Varanasi',
    caption: 'Golden light over the centuries-old riverfront steps.',
    image: varanasiHeroImg,
    size: 'wide tall',
  },
  {
    id: 'gal-2',
    title: 'Ganga Aarti',
    region: 'Dashashwamedh Ghat',
    caption: 'Evening lamps, chants and glowing reflections along the river.',
    image: gangaAartiImg,
    size: 'tall',
  },
  {
    id: 'gal-3',
    title: 'Ayodhya Temple',
    region: 'Ayodhya',
    caption: 'Carved pink sandstone spires catching the first light.',
    image: ayodhyaTempleImg,
    size: '',
  },
  {
    id: 'gal-4',
    title: 'Triveni Sangam',
    region: 'Prayagraj',
    caption: 'Meeting of sacred waters viewed from traditional wooden boats.',
    image: prayagrajSangamImg,
    size: '',
  },
  {
    id: 'gal-5',
    title: 'Dhamek Stupa',
    region: 'Sarnath',
    caption: 'Buddhist heritage monument surrounded by peaceful lawns.',
    image: sarnathStupaImg,
    size: '',
  },
  {
    id: 'gal-6',
    title: 'Assi Ghat Morning',
    region: 'Varanasi',
    caption: 'Weathered wooden rowboats ready for the morning crossing.',
    image: assiGhatBoatsImg,
    size: '',
  }
  // {
  //   id: 'gal-7',
  //   title: 'Quiet Reflections',
  //   region: 'Varanasi Ghats',
  //   caption: 'Unrushed moments taking in the living rhythm of the river.',
  //   image: visitor1Img,
  //   size: 'wide',
  // },
  // {
  //   id: 'gal-8',
  //   title: 'Heritage Lanes',
  //   region: 'Old Kashi',
  //   caption: 'Carved timber doors and sunlit pathways near the temples.',
  //   image: visitor7Img,
  //   size: '',
  // },
  // {
  //   id: 'gal-9',
  //   title: 'Saryu Evening Lamp',
  //   region: 'Ayodhya',
  //   caption: 'Glowing marigold diya drifting across calm twilight water.',
  //   image: visitor8Img,
  //   size: '',
  // },
]

export const FEATURED_PACKAGE = {
  id: 'spiritual-essence-4n5d',
  badge: 'Verified Signature Package',
  title: 'Discover the Spiritual Essence of India',
  subtitle: 'Varanasi, Ayodhya & Prayagraj Circuit',
  duration: '4 Nights / 5 Days',
  route: 'Round trip from Hyderabad to Hyderabad',
  image: varanasiHeroImg,
  imageAlt: 'Sunrise over the ghats of Varanasi',
  description:
    'A complete guided journey through North India’s most revered cities — combining Varanasi’s riverfront rituals, Ayodhya’s devotional heritage, Sarnath’s stillness, and Prayagraj’s Triveni Sangam.',
  inclusions: [
    'Comfortable stays in 3-star hotels (double occupancy)',
    'Daily breakfast and dinner (authentic Indian cuisine)',
    'Air-conditioned vehicles for all transfers and sightseeing',
    'Guided tours to all mentioned attractions',
    'All applicable taxes and service charges',
  ],
  exclusions: [
    'Personal expenses, tips, and gratuities',
    'Entry fees to monuments and attractions',
    'Any services not explicitly mentioned in inclusions',
  ],
  itinerary: [
    {
      day: 'Day 1',
      title: 'Arrival in Varanasi',
      details:
        'Arrive in Varanasi and check in to your hotel. Evening: Witness the mesmerizing Ganga Aarti at Dashashwamedh Ghat. Overnight stay in Varanasi.',
    },
    {
      day: 'Day 2',
      title: 'Varanasi Sightseeing',
      details:
        'Morning boat ride on the Ganges at sunrise. Visit Kashi Vishwanath Temple, Sankat Mochan Temple, and Bharat Mata Mandir. Explore Sarnath. Overnight in Varanasi.',
    },
    {
      day: 'Day 3',
      title: 'Varanasi to Ayodhya',
      details:
        'Morning drive to Ayodhya (approx. 5 hours). Visit Ram Janmabhoomi, Hanuman Garhi, and Kanak Bhavan Temple. Overnight stay in Varanasi.',
    },
    {
      day: 'Day 4',
      title: 'Varanasi to Prayagraj',
      details:
        'Morning drive to Prayagraj (approx. 3 hours). Visit Triveni Sangam, Allahabad Fort (exterior view), and Anand Bhavan. Return and overnight in Varanasi.',
    },
    {
      day: 'Day 5',
      title: 'Departure',
      details:
        'Morning free for local shopping or leisure in Varanasi. Check-out and return departure.',
    },
  ],
}

export const PACKAGES = [
  {
    id: 'plan-1',
    label: 'Plan 1',
    duration: '4 Nights / 5 Days',
    image: plan1Img,
    imageAlt: '4 Nights / 5 Days',
    variant: 'featured',
    ctaLabel: 'Book Now',
  },
  {
    id: 'plan-2',
    label: 'Plan 2',
    duration: '3 Nights / 4 Days',
    image: plan2Img,
    imageAlt: '3 Nights / 4 Days',
    variant: 'default',
    ctaLabel: 'Book Now',
  },
  {
    id: 'plan-3',
    label: 'Plan 3',
    duration: '2 Nights / 3 Days',
    image: plan3Img,
    imageAlt: '2 Nights / 3 Days',
    variant: 'default',
    ctaLabel: 'Book Now',
  },
  {
    id: 'plan-4',
    label: 'Plan 4',
    duration: 'Customise Your Plan',
    image: plan4Img,
    imageAlt: 'Customise Your Plan',
    variant: 'default',
    ctaLabel: 'Book Now',
  },
]

export const TRUST_PILLARS = [
  {
    id: 'planning',
    icon: 'compass',
    title: 'Travel Planning Expertise',
    description:
      'Well-paced circuits across Varanasi, Ayodhya, Prayagraj and Sarnath so each landmark gets the time it deserves.',
  },
  {
    id: 'personalized',
    icon: 'calendar',
    title: 'Personalized Itineraries',
    description:
      'Dates, group size, room preferences and sightseeing rhythm can all be customized around your travel intentions.',
  },
  {
    id: 'comfort',
    icon: 'car',
    title: 'Comfortable Arrangements',
    description:
      'Air-conditioned vehicles for transfers and sightseeing paired with comfortable 3-star double-occupancy stays.',
  },
  {
    id: 'support',
    icon: 'headset',
    title: 'Experienced Travel Support',
    description:
      'Guided tours to temples and historic sites, plus three direct phone lines to reach our team quickly.',
  },
  {
    id: 'clarity',
    icon: 'receipt',
    title: 'Clear Inclusions',
    description:
      'Upfront clarity on what is included and excluded, with every detail discussed openly before booking.',
  },
  {
    id: 'care',
    icon: 'heart',
    title: 'Customer-Focused Service',
    description:
      'From Hyderabad round-trip coordination to daily breakfast and dinner planning, details are handled with care.',
  },
]

export const ABOUT_CONTENT = {
  image: visitor8Img,
  imageAlt: 'Traveller offering a glowing diya on the Saryu River at dusk',
  floatTitle: 'Hyderabad → Kashi',
  floatSubtitle: 'Complete round-trip coordination across 3 sacred cities & Sarnath.',
  introduction:
    'BharatGlory (Kashi Passage) brings together thoughtful planning and grounded local coordination for travellers seeking the spiritual and cultural heart of North India.',
  philosophy:
    'Some destinations ask you to slow down rather than tick items off a list. We design space for sunrise river crossings, evening Ganga Aarti, temple heritage, and quiet reflection in Sarnath.',
  mission:
    'To deliver well-organized, transparent, and comfortable spiritual journeys that honor the living traditions of Varanasi, Ayodhya, Prayagraj and Sarnath.',
  vision:
    'To be a trusted travel companion for families, couples, and groups looking for meaningful Indian heritage journeys built on clarity and care.',
}

export const PLAN_OPTIONS = [
  'Plan 1 — 4 Nights / 5 Days',
  'Plan 2 — 3 Nights / 4 Days',
  'Plan 3 — 2 Nights / 3 Days',
  'Plan 4 — Customise Your Plan',
]

export const DESTINATION_OPTIONS = [
  'Varanasi',
  'Ayodhya',
  'Prayagraj',
  'Sarnath',
]

export const GROUP_SIZE_OPTIONS = [
  '1–2 travellers',
  '3–5 travellers',
  '6+ travellers',
]
