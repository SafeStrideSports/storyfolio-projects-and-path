import { tissueCredit, type PhotoKey } from './photos';

export const profile = {
  name: 'Dev Lochan',
  url: 'https://devlochan.com',
  linkedin: 'https://www.linkedin.com/in/devlochan/',
  safestride: 'https://safestridesports.com/',
  identity: 'Medical student · Inventor · Founder',
  headline: 'Medicine needs builders.',
  introduction: 'Dev Lochan is a medical student, inventor, biomedical researcher and founder exploring how engineering thinking can become a more accessible part of medicine and healthcare innovation.',
  // Set to a confirmed public address (for example on devlochan.com) to show it on the Contact page.
  email: null as string | null,
};

// Perspectives is added by the header only once an approved article is published (src/content/articles.ts).
export const navigation = [
  { label: 'About', to: '/about' },
  { label: 'Philosophy', to: '/philosophy' },
  { label: 'Work', to: '/work' },
  { label: 'Speaking', to: '/speaking' },
  { label: 'CV', to: '/cv' },
] as const;
export const workLinks = [
  { label: 'Research', to: '/research' },
  { label: 'Ventures', to: '/ventures' },
  { label: 'Leadership', to: '/leadership' },
] as const;

export const currentRoles = [
  { title: 'Medical Student', org: 'Penn State College of Medicine', note: 'MD anticipated 2029' },
  { title: 'Inventor & Biomedical Researcher', org: 'Three-time ISEF finalist', note: 'Biomedical research at Penn State' },
  { title: 'Founder & CEO', org: 'SafeStride', note: 'Sports technology, since 2024', href: profile.safestride },
];

export const recognition = [
  { year: 'ISEF', title: 'Three-time International Science and Engineering Fair finalist', source: 'Regeneron ISEF' },
  { year: '2021', title: 'Second Award in Biomedical Engineering', source: 'Regeneron ISEF Grand Awards', href: 'https://www.societyforscience.org/press-release/2021-regeneron-isef-grand-awards/' },
  { year: '2024', title: 'Inaugural Penn State Presidential Intern', source: 'Penn State' },
  { year: '2024', title: 'Co-author, Ushering in the Era of Regenerative Surgery', source: 'Minerva Surgery', href: 'https://pubmed.ncbi.nlm.nih.gov/38088753/' },
  { year: '2026', title: 'Translational Science Fellowship', source: 'Penn State College of Medicine' },
];

export const interests = [
  { name: 'Regenerative medicine and tissue engineering', status: 'Laboratory experience' },
  { name: 'Biomechanics', status: 'Early research' },
  { name: 'Computer vision', status: 'Early research' },
  { name: 'Translational science', status: 'Current fellowship' },
  { name: 'Artificial intelligence in medicine', status: 'Interest and venture work' },
  { name: 'Wearable sensing technologies', status: 'Interest and venture work' },
  { name: 'Musculoskeletal and orthopedic research', status: 'Area of interest' },
  { name: 'Medical technology', status: 'Area of interest' },
];

export type Section = { heading: string; body: string[] };

export type Project = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  context: string;
  period: string;
  photo?: PhotoKey;
  photoCaption?: string;
  sections: Section[];
  areas: string[];
  links?: { label: string; url: string }[];
  tier: 'flagship' | 'initiative' | 'research' | 'program';
};

export const ventures: Project[] = [
  {
    slug: 'safestride', tier: 'flagship', category: 'Sports technology', title: 'SafeStride', period: 'Founded 2024', context: 'Founder & CEO',
    subtitle: 'Bringing an athlete’s health history into one clear picture for the people who care for them.',
    description: 'A sports technology company exploring how wearable sensing, intelligent software and longitudinal athlete information can support better informed decisions in sports medicine.',
    photo: 'safestride', photoCaption: 'SafeStride brand concept visual. It is not a record of athlete testing, team partnerships or clinical deployment.',
    sections: [
      { heading: 'The problem', body: ['Information about an athlete’s health is often spread across training logs, injury reports, rehabilitation notes and wearable devices. Each piece is useful, but the context between them is easy to lose, especially when athletes change teams, coaches or care providers.'] },
      { heading: 'What we are building', body: ['SafeStride is exploring how longitudinal athlete information can be organized and presented so that practitioners can review it in context. The current Athlete Briefing workflow brings an athlete’s history together into source-grounded summaries for practitioner review.', 'The work sits where biomechanics, wearable technology and artificial intelligence meet. Predictive applications remain a research direction, not a claim of validated clinical performance.'] },
      { heading: 'Real workflows first', body: ['Sports medicine decisions happen in busy training rooms and on the sideline. Any useful tool has to fit the way athletic trainers, physicians and coaches already work, which shapes how we approach product development.'] },
      { heading: 'My role', body: ['As Founder and CEO, I lead company vision and strategy, product direction and the early work of turning a research-informed idea into a company.'] },
    ],
    areas: ['Longitudinal athlete health', 'Wearable sensing', 'Biomechanics', 'Artificial intelligence', 'Sports medicine workflows'],
    links: [{ label: 'Visit safestridesports.com', url: profile.safestride }],
  },
  {
    slug: 'indiyouth', tier: 'initiative', category: 'Youth leadership', title: 'IndiYouth', period: 'Began in high school', context: 'Founder & Executive Director, later Senior Advisor',
    subtitle: 'A youth-led organization, and my first experience of building one.',
    description: 'Youth-led community involvement, mentorship and service, started while I was in high school.',
    sections: [
      { heading: 'Starting an organization', body: ['I founded IndiYouth to give young people a way to take part in community leadership and service. As Founder and Executive Director, I learned the practical side of turning an idea into an organization: recruiting people, planning programs and keeping the work going.'] },
      { heading: 'Handing it on', body: ['I later moved into a Senior Advisor role so that other young leaders could take ownership of the work. Supporting that transition taught me as much as starting the organization did.'] },
    ],
    areas: ['Youth leadership', 'Community service', 'Mentorship'],
  },
  {
    slug: 'ananta', tier: 'initiative', category: 'Humanitarian service', title: 'ANANTA', period: 'Began December 2020', context: 'Co-founder · Director of Operations & Finance',
    subtitle: 'Nonprofit operations behind international humanitarian work.',
    description: 'Co-founded nonprofit supporting international humanitarian initiatives, including hygiene education for children in rural India.',
    sections: [
      { heading: 'The work', body: ['ANANTA supports international humanitarian initiatives, including hygiene education for children in rural India. I co-founded the organization and served as Director of Operations & Finance.'] },
      { heading: 'My role', body: ['My responsibilities focused on operations, financial stewardship and fundraising coordination: the less visible work that allows service programs to run reliably.', 'The experience continues to shape how I think about health equity and the responsibility that comes with building institutions.'] },
    ],
    areas: ['Hygiene education', 'Nonprofit operations', 'Fundraising', 'International service'],
  },
];

export const research: Project[] = [
  {
    slug: 'regenerative-medicine', tier: 'research', category: 'Laboratory research', title: 'Regenerative medicine and tissue engineering', period: 'November 2021–2025', context: 'Penn State · Brown and Ravnic laboratories',
    photo: 'tissue', photoCaption: tissueCredit.caption,
    subtitle: 'Biomaterial scaffolds that could help the body rebuild lost tissue.',
    description: 'Research assistant work on PLLA-based tissue scaffolds, electrospinning, stem cell interactions and angiogenesis across Penn State biomedical engineering and plastic surgery research.',
    sections: [
      { heading: 'The scientific problem', body: ['Trauma, cancer surgery and disease can leave patients with tissue loss that current reconstructive options cannot fully replace. Tissue engineering asks whether a designed scaffold, combined with the right cells and blood supply, could help the body regenerate what was lost.'] },
      { heading: 'The research approach', body: ['The laboratories I have worked with study how scaffold materials and structure influence cell behavior, and how engineered tissue can be integrated with surgical care. A central challenge is vascularization: new tissue needs a blood supply to survive.'] },
      { heading: 'Methods I have worked with', body: ['My experience includes PLLA-based scaffolds made through thermally induced phase separation, near-field electrospinning, collagen scaffolds, mesenchymal stem cell interactions with scaffold materials, and approaches related to angiogenesis.'] },
      { heading: 'My contribution', body: ['As an undergraduate research assistant, I took part in laboratory work across these projects and contributed to a review article on integrating surgery and tissue engineering, published in Minerva Surgery in 2024. Unpublished findings are not shared here.'] },
      { heading: 'Clinical relevance', body: ['The long-term goal of this field is reconstructive care that restores tissue rather than only replacing it. That translational question, how a laboratory idea becomes something useful for patients, now guides my summer 2026 translational science fellowship at Penn State College of Medicine.'] },
    ],
    areas: ['PLLA scaffolds', 'Thermally induced phase separation', 'Near-field electrospinning', 'Mesenchymal stem cells', 'Angiogenesis', 'Collagen scaffolds'],
    links: [{ label: 'Read the publication on PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/38088753/' }],
  },
  {
    slug: 'early-inventions', tier: 'research', category: 'Invention case study', title: 'A shoe built around how we stand', period: '2019–2021', context: 'Regeneron ISEF · three-time finalist',
    subtitle: 'Three years of science fair research on foot pain, magnetic levitation and computer vision.',
    description: 'A multi-year project combining customizable magnetic levitation in footwear with computer vision pose estimation. Second Award in Biomedical Engineering at Regeneron ISEF 2021.',
    photo: 'ankle', photoCaption: 'Annotated rear-foot photograph showing how an ankle angle can be measured from an image. It illustrates the research concept and is not a clinically validated measurement system.',
    sections: [
      { heading: 'The problem', body: ['I became interested in why ordinary shoes can contribute to foot pain. Two factors stood out: how well a shoe dampens ground reaction forces with each step, and how it supports the arch in people whose feet roll inward, known as overpronation.'] },
      { heading: 'The approach', body: ['My idea was to place magnets within the sole so that opposing magnetic fields could add cushioning. In the first version, magnets sat in three areas of the sole chosen using published gait data and conversations with physicians.'] },
      { heading: 'Research and development', body: ['Over three years, the project moved from a fixed design to a customizable one. By the third year, a computer vision system estimated the angle of the rear foot from an image, and that measurement guided where magnets were placed across the arch.', 'Testing combined simulated foot-drop trials with an accelerometer and feedback from people who wore the shoes. The official abstracts describe the methods and reported results. These were student science fair studies, not peer-reviewed clinical research.'] },
      { heading: 'Recognition', body: ['I was a finalist at the International Science and Engineering Fair three times. In 2021 the Year 3 project received the Second Award in Biomedical Engineering at the Regeneron ISEF Grand Awards.'] },
      { heading: 'Where it led', body: ['The project is where my interest in human movement, engineering and computer vision began. Those same questions run through my later interest in sports medicine and medical technology, and through the founding of SafeStride. The shoe itself remained a research prototype.'] },
    ],
    areas: ['Biomechanics', 'Magnetic levitation', 'Computer vision', 'Pose estimation', 'Ground reaction forces'],
    links: [
      { label: 'ISEF 2021 abstract', url: 'https://abstracts.societyforscience.org/Home/FullAbstract?projectId=20625' },
      { label: 'ISEF 2019 abstract', url: 'https://abstracts.societyforscience.org/Home/FullAbstract?projectId=17937' },
      { label: '2021 Grand Awards announcement', url: 'https://www.societyforscience.org/press-release/2021-regeneron-isef-grand-awards/' },
      { label: 'Podcast interview on the project', url: 'https://www.youtube.com/watch?v=qzCihc7t3J4' },
    ],
  },
];

// STEM education and mentorship: documented roles described qualitatively. Figures below come from
// historical résumés and stay hidden until Dev confirms them (set verified: true and a value).
export type ImpactMetric = { label: string; value: string | null; verified: boolean; note: string };
export const stemMetrics: ImpactMetric[] = [
  { label: 'Robotics teams helped establish, in the US and abroad', value: '22', verified: false, note: 'Reported on an earlier résumé.' },
  { label: 'Students in the research mentorship network', value: '130', verified: false, note: 'Reported on an earlier résumé.' },
  { label: 'Elementary science fair participants', value: null, verified: false, note: 'Résumés report 45 and 120 in different years.' },
  { label: 'IndiYouth community members', value: '200', verified: false, note: 'Approximate figure from historical records.' },
];
export const publicMetrics = (list: ImpactMetric[] = stemMetrics) => list.filter(m => m.verified && m.value);

export const stemProgram: Project = {
  slug: 'stem-education', tier: 'program', category: 'STEM education & mentorship', title: 'Helping others build', period: 'Began in high school', context: 'Robotics team leader, mentor, organizer and speaker',
  subtitle: 'Years spent opening robotics, research and science fairs to other students.',
  description: 'Robotics team development, a research mentorship program, an elementary school science fair and STEM outreach, created so more students could try building and research for themselves.',
  sections: [
    { heading: 'The context', body: ['While I was doing my own science fair research, I kept meeting students who were curious about engineering or research but had no obvious way to begin. Many of them did not have a team, a mentor or a science fair nearby. A lot of my time in high school went into changing that.'] },
    { heading: 'Robotics', body: ['In FIRST Tech Challenge I served as team captain and lead engineer. Beyond my own team, I helped new robotics teams get started, both nationally and internationally, sharing what we had learned about organizing, designing and competing.'] },
    { heading: 'Research mentorship', body: ['I started a Research Mentorship and Collaboration Program that connected students beginning their own projects with peers and mentors who had been through the process: forming a question, designing an experiment and presenting the results.'] },
    { heading: 'Science fairs and outreach', body: ['I founded a science fair at a local elementary school so that younger students could present a project of their own. I also mentored and judged at science fairs, spoke to students as a guest of Society for Science, and advocated for youth STEM opportunities in my community. IndiYouth, the youth-led organization I founded, grew out of the same interest in giving young people a way to lead.'] },
    { heading: 'Why it matters to my work now', body: ['These programs were not medical innovation programs. They were about access: helping more young people take part in building and research. That experience is where my current interest comes from, in making responsible innovation something more people in healthcare can take part in.'] },
  ],
  areas: ['FIRST Tech Challenge robotics', 'Robotics team development', 'Research mentorship', 'Science fair organization', 'STEM outreach and advocacy'],
};

export type PublicationType = 'Journal article' | 'Honors thesis' | 'Science fair research';
export type Publication = {
  title: string; authors?: string[]; year?: string; venue: string; type: PublicationType;
  doi?: string; url: string; summary: string;
};

// Bibliographic details checked against PubMed, Penn State University Libraries and Society for Science.
export const publications: Publication[] = [
  { type: 'Journal article', title: 'Ushering in the era of regenerative surgery', authors: ['Waldron OP', 'El-Mallah JC', 'Lochan D', 'Wen C', 'Landmesser ME', 'Asgardoon M', 'Dawes J', 'Horchler SN', 'Schlidt K', 'Agrawal S', 'Wang Y', 'Ravnic DJ'], year: '2024', venue: 'Minerva Surgery 79(2):166–182', doi: '10.23736/S2724-5691.23.10113-4', url: 'https://pubmed.ncbi.nlm.nih.gov/38088753/', summary: 'A review of how surgical techniques and tissue engineering can be brought together to address tissue loss and the limits of current reconstructive approaches.' },
  { type: 'Honors thesis', title: 'First, Do No Harm - To Our Own: Addressing Physician Burnout Through the Ethics of Care', authors: ['Lochan D'], venue: 'Schreyer Honors College, Penn State University Libraries · Premedicine', url: 'https://honors.libraries.psu.edu/catalog/9848dql5550', summary: 'Applies the ethics of care to medical education, examining how burnout affects students, physicians and other providers, and proposing care-based reforms to training and institutional culture.' },
  { type: 'Science fair research', title: 'A Step Towards Solving Foot Pain: A Novel Shoe with Customizable Magnetic Levitation to Reduce Ground Reaction Forces through Pronation-Targeted Computer Vision Pose Estimation, Year 3', authors: ['Lochan D'], year: '2021', venue: 'Regeneron ISEF · Biomedical Engineering · Second Award', url: 'https://abstracts.societyforscience.org/Home/FullAbstract?projectId=20625', summary: 'Computer vision estimates rear-foot pronation, which guides the placement of magnets in the sole for arch support and cushioning.' },
  { type: 'Science fair research', title: 'A Step Towards Solving Foot Pain: A Revolutionary Shoe with Magnetic Levitation to Reduce Ground Reaction Force', authors: ['Lochan D'], year: '2019', venue: 'ISEF · Biomedical Engineering · Finalist', url: 'https://abstracts.societyforscience.org/Home/FullAbstract?projectId=17937', summary: 'The first version of the design, with magnets in three areas of the sole, tested against unmodified shoes using a simulated leg and an accelerometer.' },
];

export type MediaCategory = 'Podcasts & interviews' | 'Media coverage' | 'Scientific recognition' | 'Institutional announcements' | 'STEM outreach';
export type MediaItem = { category: MediaCategory; title: string; organization: string; date?: string; description: string; url?: string; linkLabel?: string };

export const podcast = {
  title: 'Novel Shoe Design Using Magnetic Levitation and Machine Learning',
  show: 'Drop the STEM Podcast', episode: 'Season 2, Episode 4', youtubeId: 'qzCihc7t3J4',
  podcastUrl: 'https://podcasts.nu/avsnitt/drop-the-stem-podcast/24-novel-shoe-design-using-magnetic-levitation-and-machine-learning-dev-lochan-4GSxNm4dpr',
  description: 'A conversation about my footwear invention, the research behind it and getting started in science.',
};

export const media: MediaItem[] = [
  { category: 'Podcasts & interviews', title: podcast.title, organization: `${podcast.show} · ${podcast.episode}`, description: podcast.description, url: `https://www.youtube.com/watch?v=${podcast.youtubeId}`, linkLabel: 'Watch on YouTube' },
  { category: 'Scientific recognition', title: '2021 Regeneron ISEF Grand Awards', organization: 'Society for Science', date: '2021', description: 'Second Award in Biomedical Engineering for the Year 3 magnetic levitation and computer vision footwear project.', url: 'https://www.societyforscience.org/press-release/2021-regeneron-isef-grand-awards/', linkLabel: 'Official announcement' },
  { category: 'Media coverage', title: 'Virtual science fair coverage', organization: 'ABC27 News', description: 'Local television coverage of my science fair research.', url: 'https://www.abc27.com/local-news/virtual-science-fair-dev-lochan/', linkLabel: 'Read on abc27.com' },
  { category: 'Institutional announcements', title: 'Selected as an inaugural Presidential Intern', organization: 'Penn State', date: '2024', description: 'My announcement of the first Presidential Internship connecting Penn State University and College of Medicine leadership.', url: 'https://www.linkedin.com/posts/devlochan_im-thrilled-and-honored-to-announce-that-activity-7197256766869389313-Y9AA', linkLabel: 'Read on LinkedIn' },
  { category: 'STEM outreach', title: 'Guest speaking and science fair mentorship', organization: 'Society for Science and community outreach', description: 'Speaking to students, mentoring young researchers and judging science fairs.' },
];
// Historical appearances (for example Good Day PA) are listed on older résumés. Add them to `media`
// only once the title, outlet, date and link are verified.

export type Leadership = { title: string; organization: string; period: string; points: string[]; photo?: PhotoKey; photoCaption?: string };

export const featuredLeadership: Leadership = {
  title: 'Inaugural Presidential Internship', organization: 'Penn State University and Penn State College of Medicine', period: 'Selected 2024',
  points: [
    'I was selected for the first Presidential Internship, working across Penn State University and College of Medicine leadership, including the Office of the President and the College of Medicine Dean.',
    'The work centered on academic and clinical collaboration connected to the university’s strategic goal of transforming health through academic and clinical synergy.',
    'I also contributed to stewardship, philanthropy and other institutional initiatives, which showed me how decisions at a university level shape research, education and care.',
  ],
  photo: 'seal', photoCaption: 'At Penn State during the Presidential Internship. Shared as personal photography; it does not imply endorsement by the university or any individual.',
};

export const leadership: Leadership[] = [
  { title: 'Lion Ambassador · New Member Education Chair', organization: 'Penn State Student Alumni Corps', period: 'Joined 2023', points: ['Representing the university to visitors, alumni and donors.', 'As New Member Education Chair, preparing and mentoring new members for their role in the organization.'] },
  { title: 'Health Equity Leadership Scholar', organization: 'Penn State', period: 'Undergraduate', points: ['A program exploring health equity, leadership and the institutional side of human health.'] },
  { title: 'STEM advocacy and science fair mentorship', organization: 'Society for Science and community outreach', period: 'Ongoing', points: ['Guest speaking, youth STEM education, helping organize and judge science fairs, and supporting students starting their own research.'] },
];

export const otherLeadership = [
  'FIRST Tech Challenge robotics, engineering and team leadership',
  'Penn State THON, donor and alumni relations',
  'Penn State Infusion',
  'Schreyer Honors College orientation leadership',
  'Undergraduate learning assistant',
  'Community volunteering',
];

export type JourneyLink = { to: '/research/$slug' | '/ventures/$slug'; slug: string } | { to: '/research' | '/leadership' | '/cv' | '/work/stem-education'; hash?: string };
export type JourneyMilestone = { chapter: string; period: string; title: string; summary: string; items: string[]; reflection?: string; link: JourneyLink; linkLabel: string; photo?: PhotoKey; photoCaption?: string };
// Chapters overlap on purpose: mentoring ran alongside early research, and SafeStride continues into medical school.
export const journey: JourneyMilestone[] = [
  { chapter: 'Learning to build', link: { to: '/research/$slug', slug: 'early-inventions' }, linkLabel: 'The invention case study', photo: 'ankle', period: '2016–2021', title: 'Robotics, invention and a first research question', summary: 'FIRST Tech Challenge robotics and a three-year footwear invention that combined magnetic levitation with computer vision.', items: ['FIRST Tech Challenge captain and lead engineer', 'Magnetic levitation footwear research, 2019–2021', 'Three-time ISEF finalist', 'Second Award in Biomedical Engineering, Regeneron ISEF 2021'], reflection: 'Where the habit of turning a question into something testable began.' },
  { chapter: 'Helping others build', link: { to: '/work/stem-education' }, linkLabel: 'STEM education & mentorship', period: 'High school onward', title: 'Opening the door for other students', summary: 'Robotics team development, a research mentorship program, an elementary school science fair and youth STEM outreach.', items: ['Helped new robotics teams start, nationally and internationally', 'Research Mentorship and Collaboration Program', 'Founded an elementary school science fair', 'Society for Science guest speaking, mentoring and judging', 'Founded IndiYouth'] },
  { chapter: 'Learning through science', link: { to: '/research/$slug', slug: 'regenerative-medicine' }, linkLabel: 'Laboratory research', photo: 'tissue', photoCaption: tissueCredit.caption, period: '2021–2025', title: 'Penn State, biochemistry and regenerative medicine', summary: 'Biochemistry and Molecular Biology through the Schreyer Honors College, and four years of tissue engineering research.', items: ['B.S. Biochemistry and Molecular Biology, Schreyer Honors College', 'Research assistant, Brown and Ravnic laboratories, November 2021–2025', 'Co-author, 2024 Minerva Surgery review', 'Honors thesis on physician burnout and the ethics of care'] },
  { chapter: 'Putting ideas into practice', link: { to: '/leadership' }, linkLabel: 'Leadership', photo: 'seal', period: '2024 onward', title: 'A company and an institution-wide view', summary: 'Founding SafeStride and serving as Penn State’s inaugural Presidential Intern, during the final undergraduate years.', items: ['Founded SafeStride, 2024', 'Inaugural Penn State Presidential Intern, 2024', 'Lion Ambassador and university leadership', 'ANANTA operations and finance, from December 2020'] },
  { chapter: 'Bringing that mindset into medicine', link: { to: '/cv' }, linkLabel: 'Full CV', photo: 'medical', period: '2025–present', title: 'Medical school and translational science', summary: 'Penn State College of Medicine, a completed translational science fellowship and continued work on SafeStride.', items: ['Penn State College of Medicine, MD anticipated 2029', 'Translational Science Fellowship, summer 2026', 'Continuing to build SafeStride'] },
];

export type CvEntry = { title: string; org: string; period?: string; detail?: string };
// Entries from historical résumés that still need Dev's confirmation (minors, GPA, honor societies, other
// awards, emergency medicine experience, impact figures) are listed in .lovable/reviews/v3-1-facts.md, not here.
export const cv: { heading: string; entries: CvEntry[] }[] = [
  { heading: 'Education', entries: [
    { title: 'Doctor of Medicine (anticipated 2029)', org: 'Penn State College of Medicine', detail: 'Current medical student.' },
    { title: 'B.S., Biochemistry and Molecular Biology', org: 'Penn State · Eberly College of Science · Schreyer Honors College', detail: 'Honors thesis in Premedicine.' },
  ] },
  { heading: 'Current positions', entries: [
    { title: 'Medical Student', org: 'Penn State College of Medicine', period: 'Since 2025' },
    { title: 'Founder & CEO', org: 'SafeStride', period: 'Since 2024', detail: 'Sports technology connecting longitudinal athlete history with source-grounded context for practitioner review. See Entrepreneurship.' },
  ] },
  { heading: 'Research experience', entries: [
    { title: 'Translational Science Fellow', org: 'Penn State College of Medicine', period: 'Summer 2026', detail: 'Completed fellowship in biomedical research and translational science.' },
    { title: 'Research Assistant', org: 'Penn State · Brown and Ravnic laboratories', period: 'November 2021–2025', detail: 'Tissue engineering and regenerative medicine: PLLA scaffolds, thermally induced phase separation, near-field electrospinning, mesenchymal stem cells, angiogenesis, collagen scaffolds.' },
    { title: 'Independent science fair research', org: 'Magnetic levitation footwear and computer vision', period: '2019–2021', detail: 'Three-time Regeneron ISEF finalist.' },
  ] },
  { heading: 'Entrepreneurship & nonprofit leadership', entries: [
    { title: 'Co-founder · Director of Operations & Finance', org: 'ANANTA', period: 'From December 2020', detail: 'Operations, financial stewardship and fundraising coordination for international humanitarian initiatives, including hygiene education for children in rural India.' },
    { title: 'Founder & Executive Director, later Senior Advisor', org: 'IndiYouth', detail: 'Youth-led community leadership and service organization.' },
  ] },
  { heading: 'STEM education & mentorship', entries: [
    { title: 'Captain & Lead Engineer', org: 'FIRST Tech Challenge robotics', detail: 'Team leadership and engineering; helped establish new robotics teams nationally and internationally.' },
    { title: 'Founder', org: 'Research Mentorship and Collaboration Program', detail: 'Connected students beginning research projects with peers and mentors.' },
    { title: 'Founder', org: 'Elementary school science fair', detail: 'Created a science fair for students at a local elementary school.' },
    { title: 'Guest speaker, mentor and judge', org: 'Society for Science and community science fairs' },
  ] },
  { heading: 'Institutional & university leadership', entries: [
    { title: 'Inaugural Presidential Intern', org: 'Penn State University and College of Medicine', period: '2024' },
    { title: 'Lion Ambassador · New Member Education Chair', org: 'Penn State Student Alumni Corps', period: 'Joined 2023' },
    { title: 'Health Equity Leadership Scholar', org: 'Penn State' },
    { title: 'Inaugural Peer Leader, orientation', org: 'Schreyer Honors College' },
    { title: 'Undergraduate Learning Assistant', org: 'Penn State' },
  ] },
  { heading: 'Selected honors and awards', entries: [
    { title: 'Second Award, Biomedical Engineering', org: 'Regeneron International Science and Engineering Fair', period: '2021' },
    { title: 'Three-time ISEF finalist', org: 'Society for Science', period: '2019–2021' },
  ] },
  { heading: 'Community involvement', entries: [
    { title: 'THON, Penn State Infusion and community volunteering', org: 'Penn State and community' },
  ] },
];

export const shareImage = `${profile.url}/og-image.png`;
export function pageHead(title: string, description: string, path: string, type: 'website' | 'article' = 'website') {
  const fullTitle = title === 'Home' ? 'Dev Lochan | Medicine Needs Builders' : `${title} | Dev Lochan`;
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:image', content: shareImage },
      { name: 'twitter:image', content: shareImage },
      { property: 'og:url', content: `${profile.url}${path}` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: `${profile.url}${path}` }],
  };
}
