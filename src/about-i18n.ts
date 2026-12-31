import { articleRegistry } from './articles/registry'

export type AboutLang = 'en'

export const aboutContent = {
  en: {
    seo: { title: 'About Parth Chitroda', description: 'SDE II at Amazon. Building AI tools for incident investigation and distributed inventory systems.' },
    slug: 'about',
    heading: 'Parth Chitroda',
    subtitle: 'AI & Backend Engineer · SDE II at Amazon',
    location: 'Seattle, WA',
    lastUpdated: '2026',
    manifesto: 'I build AI tools for engineers on call and distributed inventory systems for Amazon stores.',
    bio: [
      'I have 5+ years of experience shipping microservices and automation with Java, Spring Boot, Kafka and Python.',
      'At Amazon WW Grocery I work across teams, mentor engineers and own services from design through production support.',
    ],
    seeking: '',
    roles: [] as any[],
    timelineHeading: 'Experience',
    timeline: [
      { period: 'Oct 2023 – Present', role: 'Software Development Engineer II', company: 'Amazon WW Grocery', desc: 'Built an AI ticket investigator and designed systems for inventory transfers, accounting and grocery event processing.' },
      { period: 'Jul 2021 – Oct 2023', role: 'SDE to SDE II', company: 'Amazon Physical Stores', desc: 'Led the migration of 3+ tools to React and improved performance by 49%.' },
    ],
    projectsHeading: 'Projects',
    projects: articleRegistry.filter(a => a.summary).map(a => ({ name: a.titles.en, href: '/' + a.id, desc: a.summary!.blurb })),
    educationHeading: 'Education',
    education: [
      {
        period: '2019–2021',
        school: 'University of Florida',
        degree: 'MS in Computer and Information Sciences',
        desc: ''
      },
    ],
    certificationsHeading: 'Certifications',
    certifications: [] as any[],
    pressHeading: 'Press',
    press: [] as any[],
    communityHeading: 'Community',
    community: [] as any[],
    faqHeading: 'FAQ',
    faq: [] as any[],
    connectHeading: 'Connect',
    email: 'parthchitroda@gmail.com',
    awards: [] as never[],
    testimonials: [] as never[],
  },
}
