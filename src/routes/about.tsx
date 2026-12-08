import { createFileRoute, Link } from '@tanstack/react-router';
import { journey, pageHead } from '@/content/site';
import { PageIntro, Photo } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';
export const Route = createFileRoute('/about')({ head: () => pageHead('About', 'Dev Lochan’s path from robotics and early biomedical invention to regenerative medicine research, SafeStride and medical school at Penn State.', '/about'), component: About });

const story = [
  { heading: 'Engineering first', body: ['My interest in science started with building things. In high school I was part of FIRST Tech Challenge robotics, where I took on engineering and team leadership roles and learned how to design, test and fix something under a deadline.'] },
  { heading: 'A research question about feet', body: ['That habit of building turned into a research question: could a shoe reduce the forces that contribute to foot pain? Over three years I developed a footwear design using magnetic levitation, and later added computer vision to estimate the angle of the rear foot and customize the design.', 'The project took me to the International Science and Engineering Fair three times. In 2021 it received the Second Award in Biomedical Engineering. Around the same time I founded IndiYouth, a youth-led community organization, and co-founded ANANTA, a nonprofit supporting humanitarian initiatives in India.'] },
  { heading: 'Penn State and the laboratory', body: ['At Penn State I studied Biochemistry and Molecular Biology through the Schreyer Honors College. From November 2021 through 2025 I worked as a research assistant with the Brown and Ravnic laboratories on tissue engineering and regenerative medicine, including scaffold fabrication, electrospinning and stem cell interactions. That work led to my co-authorship of a 2024 review in Minerva Surgery.', 'Outside the lab I served as a Lion Ambassador and New Member Education Chair, took part in THON and orientation leadership, and was a Health Equity Leadership Scholar. My honors thesis examined physician burnout through the ethics of care.'] },
  { heading: 'Building and leading', body: ['In 2024 I founded SafeStride, a sports technology company working on how athlete health information can be brought together for the people making sports medicine decisions. The same year I was selected as Penn State’s first Presidential Intern, working with university and College of Medicine leadership on academic and clinical collaboration.'] },
  { heading: 'Medicine', body: ['I am now a medical student at Penn State College of Medicine, with an anticipated MD in 2029. My summer 2026 translational science fellowship connects my laboratory background with the question I keep coming back to: how a scientific or technical idea becomes something that actually helps patients.'] },
];

function About() {
  return <>
    <PageIntro eyebrow="About" title="From building robots to studying medicine" description="I’m a medical student at Penn State College of Medicine, a biomedical researcher and the founder of SafeStride. This is how those parts of my work came together." />
    <div className="wrap about-lead"><Photo name="outdoor" caption="Penn State, University Park." priority /></div>
    <div className="wrap about-body">
      <aside className="about-facts">
        <Photo name="bw" className="bw-portrait" />
        <dl><dt>Now</dt><dd>Medical student, Penn State College of Medicine (MD anticipated 2029)</dd><dt>Undergraduate</dt><dd>B.S. Biochemistry and Molecular Biology, Schreyer Honors College</dd><dt>Company</dt><dd>Founder & CEO, SafeStride</dd><dt>Research</dt><dd>Regenerative medicine, biomechanics, computer vision, translational science</dd></dl>
      </aside>
      <div className="story">{story.map(s => <section key={s.heading} className="reveal"><h2>{s.heading}</h2>{s.body.map(p => <p key={p}>{p}</p>)}</section>)}</div>
    </div>
    <section className="timeline-section tone-dark"><div className="wrap">
      <div className="split-heading"><p className="eyebrow">Career timeline</p><h2>My Journey</h2></div>
      <ol className="timeline">{journey.map(j => <li key={j.period} className="reveal"><p className="t-period">{j.period}</p><div><h3><Link to={j.to} {...(j.hash ? { hash: j.hash } : {})}>{j.title} <Arrow /></Link></h3>{j.photo && <Photo name={j.photo} className="timeline-photo" />}<ul>{j.items.map(i => <li key={i}>{i}</li>)}</ul></div></li>)}</ol>
    </div></section>
    <div className="wrap page-end"><Link to="/research" className="text-link">Research and publications <Arrow /></Link><Link to="/cv" className="text-link">Full CV <Arrow /></Link></div>
  </>;
}
