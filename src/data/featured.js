// The four featured projects: the hero cards, the project index and the scroll
// scenes. Copy here is drawn from projects.js, caseStudies.js, aiCaseStudies.js,
// experiments.js and launchPages.js. Do not add outcomes, metrics or features
// that are not documented in those sources.
//
// `ratio` is shared by the hero cards and the index so a card keeps its shape
// while it travels between the two layouts.
// `thumb` is the small image for hero and index cards; `image` is for the
// large scroll scenes.

const OPT = '/images/opt';

export const featuredProjects = [
  {
    id: 'bizdecode',
    title: 'Bizdecode',
    category: 'AI product / Business discovery',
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
    href: null,
    hrefLabel: 'Case study in progress',
  },
  {
    id: 'shyne',
    title: 'Shyne',
    category: 'Creative infrastructure / AI',
    status: 'Live',
    description:
      'Digital infrastructure for African creative academies and their students, with AI-powered experiences such as a virtual try-on studio that turns an uploaded garment into a realistic model preview.',
    contribution: 'Website design / Information architecture / AI UX',
    stack: ['Responsive web', 'Lovable', 'AI Vision'],
    stackLabel: 'Built with',
    image: `${OPT}/shyne-africa.webp`,
    thumb: `${OPT}/shyne-africa-sm.webp`,
    alt: 'Shyne website: launch a professional portfolio, CV or resume website in minutes',
    ratio: '4 / 3',
    href: '/ai-playground/shyne-virtual-try-on',
    hrefLabel: 'Virtual try-on notes',
  },
  {
    id: 'applyflow',
    title: 'ApplyFlow',
    category: 'AI product / SaaS',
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
    href: '/work/applyflow',
    hrefLabel: 'Case study',
  },
  {
    id: 'nuvotrain',
    title: 'Nuvotrain',
    category: 'AI infrastructure / Full-stack',
    status: 'Live',
    description:
      'An evaluation workspace for AI-generated output. Evaluators score quality and aesthetics across six AI responses per task, while admins manage invitations, deadlines, rework and audit history.',
    contribution: 'Product design / Database design / Frontend architecture',
    stack: ['TypeScript', 'Supabase', 'PostgreSQL', 'RLS'],
    stackLabel: 'Stack',
    image: `${OPT}/nuvotrain.webp`,
    thumb: `${OPT}/nuvotrain-sm.webp`,
    alt: 'Nuvotrain evaluation workspace scoring six AI responses',
    ratio: '8 / 5',
    href: '/work/nuvotrain',
    hrefLabel: 'Case study',
  },
];

// Everything else, shown as the secondary archive on the homepage.
export const archiveProjects = [
  {
    id: 'adsight',
    title: 'AdSight',
    category: 'Generative AI / Ad review',
    image: `${OPT}/adsight-1.webp`,
    href: '/work/adsight',
    internal: true,
  },
  {
    id: 'moneylink',
    title: 'MoneyLink',
    category: 'Fintech / Mobile app',
    image: `${OPT}/moneylink-1.webp`,
    href: '/case-study/moneylink',
    internal: true,
  },
  {
    id: 'loodle',
    title: 'Loodle',
    category: 'EdTech / Inclusive design',
    image: `${OPT}/loodle-hero.webp`,
    href: '/case-study/loodle',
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
