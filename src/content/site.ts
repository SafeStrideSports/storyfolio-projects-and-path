export const profile = {
  name: 'Dev Lochan',
  url: 'https://devlochan.com',
  linkedin: 'https://www.linkedin.com/in/devlochan/',
  headline: 'Building at the intersection of medicine and technology.',
  introduction: "I'm Dev, a medical student, researcher and founder exploring how emerging technologies can change the way we understand and improve human health.",
};

export const navigation = [
  { label: 'About', to: '/about' },
  { label: 'Research', to: '/research' },
  { label: 'Ventures', to: '/ventures' },
  { label: 'Leadership & Impact', to: '/leadership' },
  { label: 'Media & Speaking', to: '/media' },
  { label: 'Writing', to: '/writing' },
] as const;

export const interests = ['Artificial intelligence in medicine', 'Musculoskeletal & orthopedic research', 'Biomechanics & computer vision', 'Wearable sensing technologies', 'Regenerative medicine & tissue engineering', 'Translational science'];

export type Project = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  visual: 'stride' | 'scaffold' | 'presidential' | 'invention' | 'indiyouth' | 'ananta';
  context: string;
  paragraphs: string[];
  areas: string[];
  link?: { label: string; url: string };
};

export const ventures: Project[] = [
  {
    slug: 'safestride', category: 'Entrepreneurship · Sports technology', title: 'SafeStride',
    subtitle: 'A more complete picture of the athlete.',
    description: 'Connecting athlete history, intelligent technology and the people making decisions in sports medicine.',
    visual: 'stride', context: 'Founder & CEO',
    paragraphs: [
      'SafeStride began with a question: how can technology help us understand the full story of an athlete’s health? Training, recovery, injury and rehabilitation rarely exist in isolation. The context between them matters.',
      'As Founder and CEO, I work at the intersection of sports medicine and technology. SafeStride’s current Athlete Briefing workflow brings longitudinal athlete history into source-grounded context for practitioner review.',
      'My broader interests in artificial intelligence, wearable sensing and biomechanics inform this work. Predictive applications are a research direction, not a claim of validated clinical performance.'
    ],
    areas: ['Longitudinal athlete history', 'Sports medicine', 'Source-grounded context', 'Artificial intelligence'],
    link: { label: 'Visit SafeStride', url: 'https://safestridesports.com/' },
  },
  {
    slug: 'indiyouth', category: 'Community · Youth leadership', title: 'IndiYouth',
    subtitle: 'Creating space for young people to lead.',
    description: 'Youth-led community work, shaped by the belief that meaningful contribution can begin early.',
    visual: 'indiyouth', context: 'Founder · Executive Director · Senior Advisor',
    paragraphs: ['I founded IndiYouth to bring young people into community leadership and service. The work gave me an early opportunity to learn how to turn an idea into an organization, and how to build alongside others.', 'After serving as Executive Director, I moved into a Senior Advisor role. That progression reflects a part of leadership I value: helping others take ownership of the work and carry it forward.'],
    areas: ['Youth leadership', 'Community service', 'Mentorship'],
  },
  {
    slug: 'ananta', category: 'Service · Humanitarian initiatives', title: 'ANANTA',
    subtitle: 'Service that extends beyond borders.',
    description: 'Nonprofit leadership and international humanitarian work supporting communities in need.',
    visual: 'ananta', context: 'Co-founder · Director of Operations & Finance',
    paragraphs: ['As a co-founder and Director of Operations & Finance at ANANTA, my work connected organizational leadership with international humanitarian initiatives. It has broadened my understanding of the practical work behind service: coordination, stewardship and sustained attention to community needs.', 'That experience continues to inform how I think about health equity and the responsibilities that come with building institutions and technologies.'],
    areas: ['Humanitarian service', 'Nonprofit leadership', 'International community initiatives'],
  },
];

export const research: Project[] = [
  {
    slug: 'regenerative-medicine', category: 'Research · Regenerative medicine', title: 'Regenerative medicine',
    subtitle: 'Understanding how we can help tissue rebuild.',
    description: 'Exploring tissue scaffolds, cellular behavior and the foundations of regenerative medicine at Penn State.',
    visual: 'scaffold', context: 'Penn State · Brown & Ravnic laboratories',
    paragraphs: ['My laboratory experience at Penn State has centered on questions in tissue engineering and regenerative medicine, with work through the Brown and Ravnic laboratories.', 'This experience has included PLLA-based tissue scaffolds, electrospinning, mesenchymal stem cells, angiogenesis and collagen scaffolding. These approaches connect material properties and cellular behavior to the broader question of how tissue can be supported as it regenerates.', 'A summer 2026 translational science fellowship at Penn State College of Medicine provided an opportunity to deepen my engagement with research and its connection to human health. Only public, approved project information is included here.'],
    areas: ['PLLA-based scaffolds', 'Electrospinning', 'Mesenchymal stem cells', 'Angiogenesis', 'Collagen scaffolding'],
  },
  {
    slug: 'early-inventions', category: 'Invention · Biomedical engineering', title: 'Early scientific inventions',
    subtitle: 'Where a question about movement became an invention.',
    description: 'Bringing magnetic levitation and computer vision together in a novel approach to shoe design.',
    visual: 'invention', context: 'Regeneron ISEF · 2021',
    paragraphs: ['An early question about foot mechanics led me to explore a shoe design incorporating magnetic levitation and computer vision-based pose estimation. The project connected an everyday problem with biomechanics, engineering and experimentation.', 'In 2021, the work received a Second Award in Biomedical Engineering at the Regeneron International Science and Engineering Fair. It was one chapter in three years of participation as an ISEF finalist.', 'The project helped shape my interest in building technologies around human health. Its experimental findings should not be interpreted as established clinical outcomes.'],
    areas: ['Biomechanics', 'Magnetic levitation', 'Computer vision', 'Pose estimation'],
    link: { label: 'Read the ISEF abstract', url: 'https://abstracts.societyforscience.org/Home/FullAbstract?projectId=20625' },
  },
];

export const leadership = [
  { title: 'Inaugural Presidential Internship', organization: 'Penn State University & College of Medicine', description: 'Working across university and College of Medicine leadership to advance academic and clinical collaboration. An opportunity to understand how institutional decisions can connect research, education and health.', period: 'Selected in 2024' },
  { title: 'Lion Ambassador & New Member Education Chair', organization: 'Penn State', description: 'Representing the university and helping new members prepare for their role in its community. This work brought together communication, mentorship and a shared commitment to Penn State.', period: 'University leadership' },
  { title: 'Health Equity Leadership Scholar', organization: 'Penn State', description: 'Exploring how leadership and a deeper understanding of inequity can inform a more thoughtful approach to human health.', period: 'Health & community' },
  { title: 'STEM advocacy & science fair mentorship', organization: 'Society for Science & community outreach', description: 'Sharing the experience of scientific inquiry through guest speaking, outreach, mentorship and science fair judging.', period: 'Science communication' },
  { title: 'Service, engineering & campus community', organization: 'FIRST Tech Challenge · THON · Schreyer Honors College', description: 'Earlier experiences in engineering team leadership, THON and alumni engagement, and honors college orientation helped shape how I work with teams and support others.', period: 'Foundations' },
];

export const timeline = [
  { period: '2026', title: 'Translational Science Fellowship', organization: 'Penn State College of Medicine', description: 'Summer fellowship connecting biomedical research and translational science.' },
  { period: 'MD · 2029 anticipated', title: 'Medical education', organization: 'Penn State College of Medicine', description: 'Current medical student with interests in research, musculoskeletal health and emerging technologies.' },
  { period: 'Since 2024', title: 'Founder & CEO', organization: 'SafeStride', description: 'Sports technology at the intersection of athlete history, artificial intelligence and sports medicine.' },
  { period: '2024', title: 'Inaugural Presidential Intern', organization: 'Penn State', description: 'Collaboration across university and College of Medicine leadership.' },
  { period: 'Undergraduate', title: 'Biochemistry & Molecular Biology', organization: 'Penn State · Schreyer Honors College', description: 'An undergraduate foundation in molecular science, research and university leadership.' },
  { period: 'Research began Nov 2021', title: 'Research Assistant', organization: 'Penn State · Brown & Ravnic laboratories', description: 'Biomedical engineering and plastic surgery research involving tissue scaffolds, electrospinning and regenerative medicine.' },
  { period: 'Initiative began Dec 2020', title: 'Co-founder · Operations & Finance', organization: 'ANANTA', description: 'Nonprofit leadership supporting international humanitarian initiatives and hygiene education for children in rural India.' },
  { period: '2021', title: 'Second Award · Biomedical Engineering', organization: 'Regeneron ISEF', description: 'Recognized for a novel shoe incorporating magnetic levitation and computer vision-based pose estimation.' },
];

export function pageHead(title: string, description: string, path: string) {
  const fullTitle = title === 'Home' ? 'Dev Lochan — Medicine, Science & Technology' : `${title} — Dev Lochan`;
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${profile.url}${path}` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: `${profile.url}${path}` }],
  };
}
