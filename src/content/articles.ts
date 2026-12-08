// Perspectives content. Only entries with status 'published' reach navigation, routes, prerendering and the sitemap.
export type ArticleSection = { heading?: string; paragraphs: string[] };
export type Article = {
  slug: string; title: string; subtitle: string; description: string; author: string;
  status: 'draft' | 'published'; published?: string; revised?: string; topics: string[];
  image?: string; sources: { label: string; url: string }[]; related: string[]; sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    // PRIVATE DRAFT awaiting Dev's approval of the exact wording. Do not change status without approval.
    slug: 'medicine-needs-builders', status: 'draft', author: 'Dev Lochan',
    title: 'Medicine Needs Builders',
    subtitle: 'What engineering thinking can offer the next generation of healthcare professionals.',
    description: 'A reflection on how engineering thinking can complement medical training and make responsible innovation more accessible.',
    topics: ['Engineering thinking in medicine', 'Medical innovation education'], sources: [], related: [],
    sections: [{ paragraphs: [
      'I started building things long before I entered medical school.',
      'As a teenager, much of my time was spent working on robotics, exploring scientific questions and experimenting with biomedical inventions. One of those projects brought magnetic levitation and computer vision together in an effort to explore a different approach to footwear biomechanics.',
      'What stayed with me was the process. An idea would lead to a question. That question would lead to an experiment. The result would often challenge something I had initially assumed.',
      'Learning to work through that uncertainty was one of the most valuable parts of my education.',
      'As I continue my medical training, I find myself thinking about how those experiences might complement the way future healthcare professionals learn and approach problems.',
      'Medical education develops an extraordinary foundation of scientific knowledge, clinical reasoning and responsibility toward patients. Those capabilities are essential. I am interested in how we can build on that foundation by giving more students opportunities to practice identifying unmet needs, collaborating across disciplines and evaluating potential solutions.',
      'Engineering thinking offers a useful perspective.',
      'It encourages us to define a problem carefully, examine the constraints around it, consider different approaches and use evidence to determine whether an idea actually works.',
      'These principles are relevant far beyond engineering laboratories. They can inform how we approach clinical workflows, medical technologies, research questions and the systems in which healthcare takes place.',
      'Through my experience in biomedical research and entrepreneurship, I have also learned to appreciate the distance between an interesting idea and a useful solution.',
      'Technology can be impressive without addressing a meaningful need. A prototype can demonstrate technical feasibility without fitting into an actual clinical environment. An algorithm can perform well under certain conditions while remaining unsuitable for the people who would need to use it.',
      'That is why innovation in medicine requires collaboration, scientific rigor, humility and an understanding of human needs.',
      'I do not believe every medical student should start a company or pursue an engineering degree. Nor should innovation become another obligation in an already demanding educational environment.',
      'I do believe that students who are interested in creating solutions should have opportunities to explore those interests earlier, with appropriate mentorship and support.',
      'Some may become researchers. Others may contribute to quality improvement, develop medical devices, collaborate with engineers or help redesign how healthcare is delivered.',
      'The specific path matters less than the ability to recognize that problems can be understood, questioned and improved.',
      'My own path is still developing. I am learning medicine while continuing to explore research, technology development and entrepreneurship.',
      'Through those experiences, I hope to contribute to a broader conversation about how people in healthcare can become active participants in responsible innovation.',
      'Medicine needs builders because healthcare will always encounter problems that require thoughtful people, working together, to develop better answers.',
      'We should make it easier for those people to begin.',
    ] }],
  },
];

export const publishedArticles = articles.filter(a => a.status === 'published');
export const perspectivesEnabled = publishedArticles.length > 0;

export function readingMinutes(article: Article) {
  const words = article.sections.flatMap(s => s.paragraphs).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
