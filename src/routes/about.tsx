import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/content/site';
import { Documentary } from '@/components/site/brand';
import { Photo } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';
export const Route = createFileRoute('/about')({ head: () => pageHead('About', 'Dev Lochan’s path from robotics and early biomedical invention to mentoring other students, regenerative medicine research, SafeStride and medical school at Penn State.', '/about'), component: About });

// Narrative for each chapter in `journey` (src/content/site.ts), in the same order. Chapters overlap in time.
const chapters = [
  { heading: 'Learning to build', body: ['My interest in science started with building things. In FIRST Tech Challenge robotics I became team captain and lead engineer, and learned how to design, test and fix something under a deadline.', 'That habit turned into a research question: could a shoe reduce the forces that contribute to foot pain? Over three years I developed a footwear design using magnetic levitation, then added computer vision to estimate the angle of the rear foot. The project took me to the International Science and Engineering Fair three times, and in 2021 it received the Second Award in Biomedical Engineering.'] },
  { heading: 'Helping others build', body: ['Running alongside my own research was something I came to care about just as much: helping other students get started. I helped new robotics teams form in the US and abroad, started a Research Mentorship and Collaboration Program, and founded a science fair at a local elementary school.', 'I mentored and judged at science fairs, spoke to students with Society for Science, and founded IndiYouth, a youth-led community organization. None of this was about medicine yet. It was about access to building.'] },
  { heading: 'Learning through science', body: ['At Penn State I studied Biochemistry and Molecular Biology through the Schreyer Honors College. From November 2021 through 2025 I worked as a research assistant in the Brown and Ravnic laboratories on tissue engineering and regenerative medicine, from scaffold fabrication to stem cell interactions, and co-authored a 2024 review in Minerva Surgery.', 'My honors thesis took a different direction: physician burnout, examined through the ethics of care.'] },
  { heading: 'Putting ideas into practice', body: ['In 2024 I founded SafeStride, a sports technology company working on how athlete health information can be brought together for the people making sports medicine decisions. The same year I was selected as Penn State’s first Presidential Intern, working with university and College of Medicine leadership on academic and clinical collaboration.', 'I also served as a Lion Ambassador and New Member Education Chair, and continued the operations and finance work I had taken on as a co-founder of ANANTA.'] },
  { heading: 'Bringing that mindset into medicine', body: ['I am now a medical student at Penn State College of Medicine, with an anticipated MD in 2029. My summer 2026 translational science fellowship connected my laboratory background with the question I keep coming back to: how a scientific or technical idea becomes something that actually helps patients.'] },
];

function About() {
  return <>
    <section className="about-hero">
      <div className="wrap-wide about-hero-grid">
        <div className="about-hero-copy"><p className="eyebrow">About</p><h1>From building robots to studying medicine</h1><p className="intro-description">I’m a medical student at Penn State College of Medicine, an inventor, a biomedical researcher and the founder of SafeStride. These five chapters overlap in time, but together they explain how I came to approach medicine the way I do.</p>
          <dl className="about-facts-inline"><div><dt>Now</dt><dd>Medical student, MD anticipated 2029</dd></div><div><dt>Undergraduate</dt><dd>B.S. Biochemistry and Molecular Biology, Schreyer Honors College</dd></div><div><dt>Company</dt><dd>Founder & CEO, SafeStride</dd></div></dl></div>
        <Photo name="outdoor" caption="Penn State, University Park." priority className="about-hero-photo photo-reveal" />
      </div>
    </section>
    <section className="wrap-wide doc-section" aria-label="Professional journey in five chapters"><Documentary chapters={chapters} /></section>
    <div className="wrap page-end"><Link to="/philosophy" className="text-link">The philosophy <Arrow /></Link><Link to="/work" className="text-link">Selected work <Arrow /></Link><Link to="/research" className="text-link">Research and publications <Arrow /></Link><Link to="/cv" className="text-link">Full CV <Arrow /></Link></div>
  </>;
}
