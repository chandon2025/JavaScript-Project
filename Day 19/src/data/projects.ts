export type ProjectCategory = 'Design' | 'Development';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  services: string;
  categories: ProjectCategory[];
  year: string;
  color: string;
  textColor?: string;
  featured: boolean;
  role: string;
  credits: string;
  liveUrl: string;
  summary: string;
  mockupSubtitle: string;
  mockupTag: string;
  mockupHeadline: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'twice',
    slug: 'twice',
    title: 'TWICE',
    location: 'Spain',
    services: 'Interaction & Development',
    categories: ['Development'],
    year: '2024',
    color: '#F1F1F1',
    textColor: '#1C1D20',
    featured: true,
    role: 'Interaction & Development',
    credits: 'Design by Studio Freight',
    liveUrl: 'https://twice.studio',
    summary:
      'TWICE is a multidisciplinary creative studio crafting bold brand experiences. Engineered custom page transitions, smooth kinetic typography, and fluid WebGL-inspired scroll interactions from scratch.',
    mockupSubtitle: 'Creative Studio',
    mockupTag: 'BRANDING & DIGITAL',
    mockupHeadline: 'Shaping culture through motion',
  },
  {
    id: 'the-damai',
    slug: 'the-damai',
    title: 'The Damai',
    location: 'Bali, Indonesia',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2024',
    color: '#E0D9D1',
    textColor: '#1C1D20',
    featured: true,
    role: 'Design & Development',
    credits: 'Photography by The Damai',
    liveUrl: 'https://thedamai.com',
    summary:
      'An intimate boutique resort nestled in the hills of North Bali. Designed and built a serene editorial website with tactile transitions, rich atmospheric imagery, and an intuitive villa booking flow.',
    mockupSubtitle: 'Lovina, Bali',
    mockupTag: 'BOUTIQUE SANCTUARY',
    mockupHeadline: 'Peaceful luxury above the Bali Sea',
  },
  {
    id: 'fabric',
    slug: 'fabric',
    title: 'FABRIC™',
    location: 'United Kingdom',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2023',
    color: '#48494A',
    textColor: '#FFFFFF',
    featured: true,
    role: 'Design & Development',
    credits: 'Art Direction by FABRIC™',
    liveUrl: 'https://fabric.uk',
    summary:
      'FABRIC™ is an architectural innovation collective pushing sustainable material science. Built a sharp Swiss-grid digital flagship featuring crisp micro-interactions and modular project indexes.',
    mockupSubtitle: 'Material Lab',
    mockupTag: 'ARCHITECTURAL SYSTEMS',
    mockupHeadline: 'Next-generation structural textiles',
  },
  {
    id: 'aanstekelijk',
    slug: 'aanstekelijk',
    title: 'Aanstekelijk',
    location: 'The Netherlands',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2023',
    color: '#D4D2CF',
    textColor: '#1C1D20',
    featured: true,
    role: 'Design & Development',
    credits: 'Agency: Aanstekelijk',
    liveUrl: 'https://aanstekelijk.nl',
    summary:
      'A Dutch creative marketing agency with infectious energy. Crafted an expressive visual system combining magnetic cursor interactions, editorial case studies, and playful motion physics.',
    mockupSubtitle: 'Creative Agency',
    mockupTag: 'CAMPAIGNS & STRATEGY',
    mockupHeadline: 'Ideas that spark real momentum',
  },
  {
    id: 'base-create',
    slug: 'base-create',
    title: 'Base Create',
    location: 'Hong Kong',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2023',
    color: '#212428',
    textColor: '#FFFFFF',
    featured: false,
    role: 'Design & Development',
    credits: 'Base Creative HK',
    liveUrl: 'https://basecreate.com',
    summary:
      'A branding and design consultancy operating across Asia and Europe. Developed a refined monochrome portfolio with instant category filtering and seamless route transitions.',
    mockupSubtitle: 'Brand Consultancy',
    mockupTag: 'IDENTITY & PACKAGING',
    mockupHeadline: 'Building enduring brand foundations',
  },
  {
    id: 'avvr',
    slug: 'avvr',
    title: 'AVVR',
    location: 'The Netherlands',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2023',
    color: '#363637',
    textColor: '#FFFFFF',
    featured: false,
    role: 'Design & Development',
    credits: 'AVVR Studio',
    liveUrl: 'https://avvr.nl',
    summary:
      'Spatial and experiential architecture studio creating immersive exhibition spaces. Designed a brutalist-minimal showcase highlighting scale, light, and spatial storytelling.',
    mockupSubtitle: 'Spatial Design',
    mockupTag: 'EXHIBITION & ARCHITECTURE',
    mockupHeadline: 'Environments built for human wonder',
  },
  {
    id: 'graphichunters',
    slug: 'graphichunters',
    title: 'GraphicHunters',
    location: 'The Netherlands',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2022',
    color: '#B1A994',
    textColor: '#1C1D20',
    featured: false,
    role: 'Design & Development',
    credits: 'GraphicHunters',
    liveUrl: 'https://graphichunters.nl',
    summary:
      'Curated art prints and limited-edition visual editions. Engineered an editorial e-commerce experience with fluid filtering, crisp typography, and tactile hover details.',
    mockupSubtitle: 'Art Editions',
    mockupTag: 'CURATED PRINTS',
    mockupHeadline: 'Limited works by independent artists',
  },
  {
    id: 'future-goals',
    slug: 'future-goals',
    title: 'Future Goals',
    location: 'The Netherlands',
    services: 'Interaction & Development',
    categories: ['Development'],
    year: '2022',
    color: '#101010',
    textColor: '#FFFFFF',
    featured: false,
    role: 'Interaction & Development',
    credits: 'In collaboration with AFC Ajax & Sandals Foundation',
    liveUrl: 'https://futuregoals.org',
    summary:
      'Transforming discarded fishing nets from the Caribbean sea into football goals for youth communities. Built an interactive storytelling experience honored with Awwwards Site of the Day.',
    mockupSubtitle: 'Impact Initiative',
    mockupTag: 'SUSTAINABILITY & SPORT',
    mockupHeadline: 'Turning ocean waste into new goals',
  },
  {
    id: 'atypikal',
    slug: 'atypikal',
    title: 'Atypikal',
    location: 'United States',
    services: 'Interaction & Development',
    categories: ['Development'],
    year: '2021',
    color: '#2D3136',
    textColor: '#FFFFFF',
    featured: false,
    role: 'Interaction & Development',
    credits: 'Design by Atypikal',
    liveUrl: 'https://atypikal.co',
    summary:
      'An independent creative production company in Los Angeles. Developed custom horizontal scroll galleries, responsive video players, and subtle kinetic cursor choreography.',
    mockupSubtitle: 'Production House',
    mockupTag: 'FILM & COMMERCIAL',
    mockupHeadline: 'Unconventional visual narratives',
  },
  {
    id: 'one-nil',
    slug: 'one-nil',
    title: 'One:Nil',
    location: 'The Netherlands',
    services: 'Interaction & Development',
    categories: ['Development'],
    year: '2021',
    color: '#E5E7E9',
    textColor: '#1C1D20',
    featured: false,
    role: 'Interaction & Development',
    credits: 'Design by One:Nil',
    liveUrl: 'https://onenil.com',
    summary:
      'Sports marketing and creative agency uniting athletes, clubs, and global brands. Built high-velocity scroll animations and structured case study templates.',
    mockupSubtitle: 'Sports Marketing',
    mockupTag: 'GLOBAL CAMPAIGNS',
    mockupHeadline: 'Where sport meets cultural impact',
  },
  {
    id: 'andy-hardy',
    slug: 'andy-hardy',
    title: 'Andy Hardy',
    location: 'Australia',
    services: 'Design & Development',
    categories: ['Design', 'Development'],
    year: '2021',
    color: '#626D6E',
    textColor: '#FFFFFF',
    featured: false,
    role: 'Design & Development',
    credits: 'Cinematography by Andy Hardy',
    liveUrl: 'https://andyhardy.co',
    summary:
      'Portfolio for Melbourne-based filmmaker and photographer Andy Hardy. Crafted a widescreen cinematic showcase with seamless fullscreen reels and understated editorial typography.',
    mockupSubtitle: 'Filmmaker & Photographer',
    mockupTag: 'DIRECTING & CINEMA',
    mockupHeadline: 'Stories captured across wild landscapes',
  },
];

export const HORIZONTAL_SHOWCASE_ROW_1 = [
  { id: 'h1', slug: 'twice', bg: '#D6D8DA', projectTitle: 'TWICE' },
  { id: 'h2', slug: 'the-damai', bg: '#212428', projectTitle: 'The Damai' },
  { id: 'h3', slug: 'fabric', bg: '#C9C6BF', projectTitle: 'FABRIC™' },
  { id: 'h4', slug: 'aanstekelijk', bg: '#2C2E33', projectTitle: 'Aanstekelijk' },
];

export const HORIZONTAL_SHOWCASE_ROW_2 = [
  { id: 'h5', slug: 'future-goals', bg: '#D4D2CF', projectTitle: 'Future Goals' },
  { id: 'h6', slug: 'base-create', bg: '#E3DFD8', projectTitle: 'Base Create' },
  { id: 'h7', slug: 'graphichunters', bg: '#202225', projectTitle: 'GraphicHunters' },
  { id: 'h8', slug: 'andy-hardy', bg: '#C7CFD1', projectTitle: 'Andy Hardy' },
];
