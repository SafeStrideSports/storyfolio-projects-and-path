// Version 3 brand architecture and approved public copy. Edit wording here, not in route files.
export const brand = {
  signature: 'Medicine needs builders.',
  perspective: 'Bringing engineering thinking into medicine.',
  territory: 'The builder mindset in medicine',
  tagline: 'Learning medicine. Building its future.',
  label: 'Medical student · Inventor · Founder',
  heroCopy: 'I began building biomedical technologies years before entering medical school. Today, I explore how engineering thinking can help more people in healthcare participate in creating the solutions they need.',
  mission: 'To make innovation more accessible to people in healthcare by encouraging engineering thinking, interdisciplinary collaboration and responsible problem-solving.',
};

export const principles = [
  { title: 'Think like an inventor.', body: 'Question assumptions, identify meaningful problems, experiment and learn from failure.' },
  { title: 'Build across disciplines.', body: 'Bring together people and ideas from medicine, engineering, science, design and entrepreneurship.' },
  { title: 'Create for people.', body: 'Start with genuine human needs. Evaluate solutions through evidence, clinical relevance, safety and practical value.' },
];

export const philosophyIntro = [
  'Before entering medical school, I spent years working on engineering projects, developing biomedical inventions and learning how scientific ideas are tested. Those experiences taught me to approach problems by questioning assumptions, bringing together different perspectives and learning through experimentation.',
  'As I continue my medical training, I want to explore how that mindset can complement the way we learn, practice and improve medicine. I believe more people in healthcare should have opportunities to participate in responsible innovation, regardless of their previous technical or entrepreneurial experience.',
];

export const convictions = [
  { title: 'Innovation is a learnable skill.', body: 'Creative problem-solving can be developed through observation, experimentation, reflection and collaboration.' },
  { title: 'Engineering thinking can be accessible.', body: 'Medical professionals do not need to become professional engineers to benefit from learning how engineers approach problems. They can develop complementary skills while working with people who bring deeper technical expertise.' },
  { title: 'Innovation can begin during training.', body: 'Students should have opportunities to explore supervised research, design and interdisciplinary problem-solving before their professional training is complete.' },
  { title: 'The problem should determine the technology.', body: 'Artificial intelligence, medical devices and software are tools. Their value depends on whether they address a meaningful need safely and effectively.' },
  { title: 'Building better healthcare goes beyond startups.', body: 'Meaningful contributions can involve a research discovery, a redesigned workflow, an improved educational experience or a more supportive environment for patients and clinicians.' },
];

// Illustrative summary of familiar engineering and scientific problem-solving, not a proprietary method.
export const builderProcess = [
  { step: 'Observe', body: 'Understand the problem in its actual human, technical or clinical context.' },
  { step: 'Question', body: 'Identify assumptions and investigate what is already known.' },
  { step: 'Design', body: 'Work across disciplines to explore possible solutions.' },
  { step: 'Test', body: 'Evaluate ideas through appropriate evidence, feedback and controlled experimentation.' },
  { step: 'Improve', body: 'Learn from the results, revise the approach and repeat as needed.' },
];

export type SpeakingTopic = { title: string; summary: string; body: string; audiences: string };
// Proposed discussion topics. None of these is presented as a previously delivered keynote.
export const speakingTopics: SpeakingTopic[] = [
  { title: 'Medicine Needs Builders', summary: 'What medicine can learn from the way inventors think.', body: 'An exploration of how curiosity, engineering thinking, interdisciplinary collaboration and responsible experimentation can complement medical education and healthcare.', audiences: 'Universities, healthcare innovation events, engineering communities, medical educators and professional audiences.' },
  { title: 'Innovation Starts in Training', summary: 'Why innovation skills can begin developing before professional training ends.', body: 'Accessible and appropriately supervised opportunities for medical students to participate in research, design and interdisciplinary collaboration.', audiences: 'Medical educators, medical schools, premedical organizations and student conferences.' },
  { title: 'What Engineers and Doctors Can Learn From Each Other', summary: 'Collaboration between technical and clinical disciplines.', body: 'The different forms of expertise required to develop useful healthcare technologies.', audiences: 'Engineering schools, biomedical technology organizations and interdisciplinary events.' },
  { title: 'The Prototype Is Not the Solution', summary: 'Lessons from research and technology entrepreneurship.', body: 'The distinction between technical feasibility, clinical relevance and real-world usefulness.', audiences: 'Startup communities, technology conferences and founder podcasts.' },
  { title: 'From Consumers of Technology to Participants in Its Creation', summary: 'Healthcare professionals and emerging technology.', body: 'How healthcare professionals can develop the literacy and collaborative relationships needed to take part in the responsible development and evaluation of emerging technologies.', audiences: 'AI events, digital health organizations and medical education audiences.' },
  { title: 'You Don’t Need Permission to Be Curious', summary: 'Early research, invention and mentorship.', body: 'Reflections on early scientific research, invention, mentorship and the value of exploring interests across disciplines.', audiences: 'Youth STEM programs, science fairs, schools and student leadership organizations.' },
];

export const bios = {
  short: 'Dev Lochan is a medical student, inventor and Founder & CEO of SafeStride exploring what medicine can learn from the way engineers think. His interests include biomedical research, responsible healthcare innovation and making interdisciplinary problem-solving more accessible to the next generation of healthcare professionals.',
  extended: [
    'Dev Lochan is a medical student at Penn State College of Medicine, biomedical researcher, inventor and Founder & CEO of SafeStride.',
    'Having begun developing biomedical technologies years before entering medical school, Dev is interested in bringing engineering thinking and the mindset of an inventor into medicine.',
    'His experience spans biomechanics, computer vision, regenerative medicine, scientific research, entrepreneurship and institutional leadership. He is a three-time International Science and Engineering Fair finalist and received the Second Award in Biomedical Engineering at the 2021 Regeneron International Science and Engineering Fair.',
    'Through his developing research, entrepreneurial work and public communication, Dev explores how responsible innovation and interdisciplinary collaboration can become more accessible throughout medical education and healthcare.',
  ],
};

// The three-part narrative behind the brand. Pages paraphrase it rather than repeating these lines verbatim.
export const narrative = [
  { label: 'Learning to build', body: 'Robotics, a three-year biomedical invention and early scientific research taught me to treat every prototype as a question.', link: { to: '/research/$slug', slug: 'early-inventions' } as const, linkLabel: 'Early inventions' },
  { label: 'Helping others build', body: 'Robotics team development, a research mentorship program and a new elementary school science fair gave other students a place to start.', link: { to: '/work/stem-education' } as const, linkLabel: 'STEM education & mentorship' },
  { label: 'Bringing that mindset into medicine', body: 'Regenerative medicine research, SafeStride, institutional leadership and medical school are where those habits now meet patient care.', link: { to: '/work' } as const, linkLabel: 'Selected work' },
];

// Parts of the philosophy diagram, each with a short explanation shown on selection and in the static list.
export const diagramParts = [
  { key: 'eng', label: 'Engineering thinking', body: 'Framing a problem precisely, building something testable and learning from what fails.' },
  { key: 'med', label: 'Medical knowledge', body: 'The clinical understanding, evidence and judgment that decide whether an idea is safe and relevant.' },
  { key: 'hum', label: 'Human needs', body: 'What patients, clinicians and students actually experience, which decides which problems are worth solving.' },
  { key: 'core', label: 'Responsible healthcare innovation', body: 'Where the three meet: useful ideas, developed carefully, for real people.' },
] as const;
