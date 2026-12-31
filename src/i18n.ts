export type Lang = 'en'

export const seo = {
  en: {
    title: 'Parth Chitroda | AI & Backend Engineer',
    description:
      'SDE II at Amazon. Building AI tools for incident investigation and distributed inventory systems. Seattle, WA. Java, Kotlin, Python, TypeScript.',
  },
};

export const translations = {
  en: {
    greeting: 'Software Development Engineer II at Amazon',
    greetingRoles: ['AI-powered incident investigation', 'Distributed inventory systems', 'Event-driven microservices'],
    email: 'parthchitroda@gmail.com',
    role: '',
    story: {
      context: 'I build systems for engineers on call and teams running stores.',
      reflections: ['An incident arrives.', 'Where do you look first?'],
      hookParagraphs: [
        ['An engineer used to spend 30–60 minutes gathering evidence.'],
        ['I built an investigator that ranks likely causes in *about a minute*.'],
      ],
      why: 'At Amazon WW Grocery, I build distributed services and AI tools. My ticket investigator combines production evidence with runbooks to give on-call engineers a starting point.',
      seeking: [
        'I measured precision against 136 labeled tickets.',
        'Prompt tuning and retrieval raised it from 62% to 89%.',
        'That saves about seven hours per on-call rotation.',
      ],
      nav: [
        { icon: 'briefcase', label: 'My path', href: '#experience' },
        { icon: 'folder', label: 'Projects', href: '#projects' },
        { icon: 'zap', label: 'Applied AI', href: '#ai-automation' },
        { icon: 'mail', label: "Let's talk", href: '#contact' },
        { icon: 'bot', label: 'Ask me', href: '#chat', highlight: true },
      ],
      skills: [
        'System Design',
        'Cloud Architecture',
        'Distributed Systems',
        'LLM Integration',
        'Performance Optimization',
        'Technical Leadership',
      ],
      skipButton: 'Skip intro',
    },
    taglines: [] as readonly string[],
    location: 'Seattle, WA · USA',
    roles: ['Software Development Engineer II', 'AWS Specialist', 'Systems Architect'],
    summary: {
      title: 'Professional Summary',
      p1: 'SDE II at Amazon focused on',
      p1Highlight: 'high-scale distributed systems and operational excellence',
      p1End:
        '. I design and build systems that handle millions of operations daily, from predictive analytics platforms to serverless microservices.',
      p2: 'End-to-end ownership across',
      p2Highlight: 'architecture → implementation → optimization → operations',
      p2End: ', collaborating across product, infrastructure, and leadership teams.',
      cards: [
        {
          title: 'Systems Thinking',
          desc: 'Design complex systems that scale: hybrid architectures, distributed tracing, performance optimization',
        },
        {
          title: 'Execution Excellence',
          desc: 'Deliver at scale: zero-downtime migrations, measurable impact (35% MTTR reduction, 49% perf improvement)',
        },
        {
          title: 'Technical Leadership',
          desc: 'Lead teams through system design, code reviews, and incident response. Build for production.',
        },
      ],
    },
    coreCompetencies: {
      title: 'Core Competencies',
      items: [
        {
          title: 'Distributed Systems Design',
          desc: 'Microservices, serverless architectures, event-driven systems, data consistency patterns',
        },
        {
          title: 'Performance Optimization',
          desc: 'Latency reduction, throughput scaling, resource efficiency, monitoring and profiling',
        },
        {
          title: 'Database Architecture',
          desc: 'SQL/NoSQL design, data modeling, migration strategies, query optimization',
        },
        {
          title: 'Team Leadership',
          desc: 'System design reviews, code reviews, mentoring engineers, incident response',
        },
      ],
    },
    projects: {
      title: 'Engineering highlights',
      desc: 'Deep dives into systems I designed and shipped — architecture, trade-offs, and impact.',
      cta: 'Read case study',
      askCta: 'Ask my chatbot',
    },
    aiAutomation: {
      title: 'Applied AI Engineering',
      desc: 'How I built and evaluated the ticket investigator.',
      sections: [
        { icon: 'sparkles', title: 'Workflow design', desc: 'LangGraph coordinates classification, OCR and redaction before Claude receives the evidence.' },
        { icon: 'zap', title: 'Retrieval', desc: 'A curated S3 knowledge base supplies runbooks and similar incidents to the model on Amazon Bedrock.' },
        { icon: 'bot', title: 'Human review', desc: 'Schema checks validate findings. For Sev-2 and higher severity tickets, Slack alerts the on-call engineer before customer communication.' },
        { icon: 'trending-up', title: 'Evaluation', desc: 'I tracked precision on 136 labeled tickets alongside latency and cost per investigation.' },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      categories: [
        {
          name: 'Languages',
          items: ['Java', 'Kotlin', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
        },
        {
          name: 'Cloud & Infrastructure',
          items: ['AWS (Lambda, API Gateway, DynamoDB, SQS, SageMaker, EC2)', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'],
        },
        {
          name: 'Databases',
          items: ['DynamoDB', 'PostgreSQL', 'ElastiCache', 'MySQL'],
        },
        {
          name: 'AI & ML',
          items: ['Amazon Bedrock', 'Claude', 'LangGraph', 'RAG', 'Guardrails', 'Prompt Engineering', 'LLM Integration'],
        },
        {
          name: 'Backend',
          items: ['Spring Boot', 'Kafka', 'REST APIs', 'Microservices', 'Distributed Systems'],
        },
      ],
    },
    experience: {
      title: 'Work Experience',
      amazonGrocery: {
        company: 'Amazon WW Grocery',
        location: 'Seattle, WA',
        role: 'Software Development Engineer II',
        period: 'October 2023 – Present',
        highlights: [
          'Built an AI ticket investigator that ranks root causes in about 60 seconds at roughly $0.30 per ticket. I lead one developer and am driving adoption across three teams.',
          'Coordinated three partner teams and mentored 5+ engineers to automate inventory transfers across 600+ stores, with projected annual savings of $1.55M.',
          'Designed inventory accounting and online reservations for 15 planned US sites, covering about $1M of previously untracked stock.',
          'Led three engineers delivering a grocery event service that handles 10K–100K updates daily for 6+ services without consumer code changes.',
        ],
      },
      amazonStores: {
        company: 'Amazon Physical Stores',
        location: 'Seattle, WA',
        role: 'SDE to SDE II',
        period: 'July 2021 – October 2023',
        highlights: [
          'Led the migration of 3+ tools from AngularJS to React using feature flags and automated tests for reversible releases.',
          'Improved performance by 49%, saving $68 per user. Separately, workflow automation saved $63K per month.',
        ],
      },
    },
    education: {
      title: 'Education',
      items: [
        {
          year: '2019 - 2021',
          org: 'University of Florida',
          title: 'M.S., Computer and Information Sciences',
          desc: 'Gainesville, FL',
        },
      ],
    },
    certifications: {
      title: 'Certifications',
      items: [],
    },
    skills: {
      title: 'Skills',
      languages: 'Languages',
      english: 'English',
      native: 'Native',
      technical: 'Technical Skills',
      soft: 'Soft Skills',
      softSkills: [
        'System Design',
        'Leadership',
        'Problem Solving',
        'E2E Ownership',
        'Bias for Action',
        'Cross-functional Collaboration',
        'Dealing with Ambiguity',
      ],
    },
    cta: {
      title: "Let's talk",
      desc: 'Passionate about building systems that scale. Always interested in discussing distributed systems challenges, cloud architecture, operational excellence, and AI-driven automation.',
      contact: 'Contact',
      book: 'Book 30 mins with me',
    },
    ui: {
      languageBanner: '',
      languageBannerSwitch: '',
      languageBannerSwitchPrefix: '',
      languageBannerSwitchLang: '',
      languageToggle: 'EN',
      typingIndicator: 'Parth is typing...',
    },
    chat: {
      placeholder: 'Type your question...',
      title: 'Parth',
      subtitle: 'Ask me about my experience',
      greeting:
        "Hi! I'm **Parth Chitroda**. Ask me about my experience at Amazon, system design, distributed systems, or AI/automation interests.",
      error: 'Error sending message. Try again.',
      offline: 'No internet connection. Check your network and try again.',
      voice: {
        toggle: 'Voice',
        search: 'Searching my knowledge base...',
        searching: 'Searching my knowledge base...',
        thinking: 'Thinking...',
        listening: 'Listening...',
        speaking: 'Speaking...',
        connection: 'Connecting...',
        connecting: 'Connecting to voice...',
        start: 'Start voice',
        stop: 'Stop',
        switchToText: 'Switch to text',
      },
      prompts: [
        { query: "What's your experience with distributed systems?", icon: 'zap', label: 'Distributed Systems' },
        { query: 'How does the AI ticket investigator work?', icon: 'brain', label: 'AI ticket investigator' },
        { query: 'How do you approach system design?', icon: 'target', label: 'System Design' },
        { query: 'What interests you about AI and automation?', icon: 'sparkles', label: 'AI & Automation' },
      ],
      contactCtaTitle: "Let's work together",
    },
  },
};
