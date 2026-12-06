// The six projects that drive the homepage: the floating gallery, the project
// index and the scroll scenes. Copy here is drawn from projects.js,
// caseStudies.js, aiCaseStudies.js and experiments.js. Do not add outcomes,
// metrics or features that are not documented in those sources.
//
// `ratio` is shared by the gallery and the index so the card keeps its shape
// while it travels between the two layouts.
// `stackLabel` is 'Stack' for built products and 'Tools' for design work.
// `thumb` is the small image for gallery and index cards; `image` is for the
// large scroll scenes.

const OPT = '/images/opt';

export const featuredProjects = [
  {
    id: 'bizdecode',
    title: 'Bizdecode',
    category: 'AI product engineering',
    group: 'ai',
    status: 'In development',
    inDevelopment: true,
    description:
      'An AI-powered business discovery and validation platform. It is in active development, so details will be shared as the work ships.',
    contribution: 'AI product engineering',
    stack: [],
    stackLabel: 'Stack',
    image: null,
    alt: '',
    ratio: '5 / 4',
    tint: '#c7f464',
    href: null,
    hrefLabel: 'Case study in progress',
  },
  {
    id: 'shyne',
    title: 'Shyne',
    category: 'AI experiment / Creative technology',
    group: 'ai',
    status: 'Experiment',
    description:
      'An AI-powered creative technology and virtual try-on exploration: upload a garment, pick a model and generate a realistic preview.',
    contribution: 'AI UX / Product design',
    stack: ['Lovable', 'AI Vision'],
    stackLabel: 'Built with',
    image: `${OPT}/shyne-tryon.webp`,
    thumb: `${OPT}/shyne-tryon-sm.webp`,
    alt: 'Shyne virtual try-on interface with garment upload guidance',
    ratio: '16 / 9',
    tint: '#e9805a',
    href: '/ai-playground/shyne-virtual-try-on',
    hrefLabel: 'Lab notes',
  },
  {
    id: 'applyflow',
    title: 'ApplyFlow',
    category: 'AI product / SaaS',
    group: 'ai',
    status: 'Live',
    description:
      'An AI-assisted job application workspace that brings discovery, tracking, research and follow-ups into one dashboard.',
    contribution: 'Product design / Frontend / AI integration',
    stack: ['React', 'Supabase', 'Gemini', 'Tavily'],
    stackLabel: 'Stack',
    image: `${OPT}/applyflow-dashboard.webp`,
    thumb: `${OPT}/applyflow-dashboard-sm.webp`,
    alt: 'ApplyFlow dashboard showing a job application pipeline',
    ratio: '3 / 2',
    tint: '#8aa4ff',
    href: '/work/applyflow',
    hrefLabel: 'Case study',
  },
  {
    id: 'adsight',
    title: 'AdSight',
    category: 'Generative AI / Ad review',
    group: 'ai',
    status: 'Live',
    description:
      'An AI creative review tool. Upload a flyer, poster or social ad and get a structured review of messaging, audience fit, strengths and improvements.',
    contribution: 'Product design / Frontend engineering / AI integration',
    stack: ['Next.js', 'TypeScript', 'Genkit', 'Gemini'],
    stackLabel: 'Stack',
    image: `${OPT}/adsight-1.webp`,
    thumb: `${OPT}/adsight-1-sm.webp`,
    alt: 'AdSight analysing an uploaded advertisement',
    ratio: '5 / 4',
    tint: '#b9a6f2',
    href: '/work/adsight',
    hrefLabel: 'Case study',
  },
  {
    id: 'moneylink',
    title: 'MoneyLink',
    category: 'Fintech / Mobile app',
    group: 'design',
    status: 'Case study',
    description:
      'A fintech app that brings multi-currency balances, conversion, transfers and bill payments into one place for Nigerian professionals.',
    contribution: 'Product design / Mobile UX',
    stack: ['Figma', 'ProtoPie', 'Notion'],
    stackLabel: 'Tools',
    image: `${OPT}/moneylink-1.webp`,
    thumb: `${OPT}/moneylink-1-sm.webp`,
    alt: 'MoneyLink home screen showing NGN and USD balances',
    ratio: '1 / 1',
    tint: '#5fe3b4',
    href: '/case-study/moneylink',
    hrefLabel: 'Case study',
  },
  {
    id: 'loodle',
    title: 'Loodle',
    category: 'EdTech / Inclusive design',
    group: 'design',
    status: 'Case study',
    description:
      'A calm, adaptive mobile learning app for neurodiverse children, designed to reduce sensory overload while keeping kids engaged.',
    contribution: 'UI design lead / UX research (team project)',
    stack: ['Figma', 'FigJam', 'Jitter', 'LottieFiles'],
    stackLabel: 'Tools',
    image: `${OPT}/loodle-hero.webp`,
    thumb: `${OPT}/loodle-hero-sm.webp`,
    alt: 'Loodle welcome screen with its friendly mascot',
    ratio: '16 / 9',
    tint: '#38b3ea',
    href: '/case-study/loodle',
    hrefLabel: 'Case study',
  },
];

export const indexFilters = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI products' },
  { id: 'design', label: 'Product design' },
];

// Extra screens that float in the back of the gallery for depth. They are
// decorative only and are hidden from assistive technology.
export const ambientShots = [
  { id: 'amb-nuvotrain', image: `${OPT}/nuvotrain-sm.webp`, ratio: '16 / 10' },
  { id: 'amb-shove', image: `${OPT}/shove-sm.webp`, ratio: '3 / 2' },
  { id: 'amb-research', image: `${OPT}/applyflow-research-sm.webp`, ratio: '3 / 2' },
];

// Everything else, shown as the hover-preview archive on the homepage.
export const archiveProjects = [
  {
    id: 'nuvotrain',
    title: 'Nuvotrain',
    category: 'AI evaluation workspace',
    image: `${OPT}/nuvotrain.webp`,
    href: '/work/nuvotrain',
    internal: true,
  },
  {
    id: 'shove-bet',
    title: 'Shove.bet',
    category: 'Web3 gaming product',
    image: `${OPT}/shove.webp`,
    href: '/case-study/shove-bet',
    internal: true,
  },
  {
    id: 'rivalens',
    title: 'Rivalens',
    category: 'AI competitive intelligence',
    image: `${OPT}/rivalens.webp`,
    href: 'https://rivalens-xi.vercel.app/',
    internal: false,
  },
  {
    id: 'datewave',
    title: 'Datewave',
    category: 'Consumer mobile app',
    image: `${OPT}/datewave.webp`,
    href: '/case-study/datewave',
    internal: true,
  },
  {
    id: 'maxmall',
    title: 'MaxMall',
    category: 'Ecommerce / Product management',
    image: `${OPT}/maxmall.webp`,
    href: 'https://maxmall.ng',
    internal: false,
  },
  {
    id: 'shyne-africa',
    title: 'Shyne Africa',
    category: 'Website design',
    image: `${OPT}/shyne-africa.webp`,
    href: 'https://shyne.africa',
    internal: false,
  },
  {
    id: 'hub360',
    title: 'Hub360',
    category: 'Ecommerce website',
    image: `${OPT}/hub360.webp`,
    href: 'https://hub360.cc/',
    internal: false,
  },
  {
    id: 'velvet-vine',
    title: 'Velvet Vine Bakery',
    category: 'Shopify website',
    image: `${OPT}/velvet-vine.webp`,
    href: null,
    internal: false,
  },
];
